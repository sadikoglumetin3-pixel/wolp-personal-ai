import { appendFileSync, existsSync, readFileSync, realpathSync, mkdtempSync, rmSync } from "node:fs";
import { spawnSync, spawn } from "node:child_process";
import { createServer } from "node:http";
import { once } from "node:events";
import {join,resolve,sep} from "node:path";
import {tmpdir} from "node:os";

// Run only in the unprivileged GitHub test job; never pass the job payload,
// callback token or GitHub workflow output variables to a child process.
const testEnv=()=>Object.fromEntries(Object.entries(process.env).filter(([k])=>
  /^(?:PATH|HOME|USER|LANG|TEMP|TMPDIR|CI|TZ|RUNNER_TEMP|XDG_RUNTIME_DIR)$/.test(k)));

function projectRoot(directory,root){
  const parent=realpathSync(directory);
  if(!root)return parent;
  if(typeof root!=="string"||!root.split("/").every(p=>/^[\p{L}\d_.-]+$/u.test(p)&&p!=="."&&!p.includes("..")))throw Error("Klasör sınırı");
  const target=resolve(parent,root);
  if(!target.startsWith(parent+sep)||realpathSync(target)!==target)throw Error("Proje klasörü doğrulanamadı.");
  return target;
}

// Serialized into the opaque frame. Keep the identifier out of the page's DOM.
function measure(id){
  const send=parent.postMessage.bind(parent);
  document.currentScript?.remove();
  const errors=[];
  function record(message){
    if(errors.length<2)errors.push(String(message).slice(0,160));
  }
  addEventListener("error",e=>record("JS "+(e?.lineno??"?")+":"+(e?.colno??"?")+" "+(e?.message||"hata")));
  addEventListener("unhandledrejection",e=>record("Promise: "+(e.reason?.message||"reddedildi")));
  addEventListener("load",()=>setTimeout(()=>{
    const d=document.documentElement;
    if(!document.body?.innerText.trim())errors.push("Görünür metin yok");
    if(d.scrollWidth>innerWidth+2){
      let offender="",right=innerWidth+2;
      for(const el of document.querySelectorAll("body *")){
        const rect=el.getBoundingClientRect();
        if(rect.right<=right)continue;
        right=rect.right;
        offender=el.localName+(el.id?"#"+el.id:el.classList.length?"."+el.classList[0]:"");
      }
      errors.push("Yatay taşma: "+(d.scrollWidth-innerWidth)+"px; içerik "+d.scrollWidth+"px; öğe "+offender.slice(0,80));
    }
    send({id,w:innerWidth,ok:!errors.length,detail:errors.join("; ")},"*");
  },1000));
}

// The parent and the untrusted page remain in separate origins. The page never
// receives the result URL. Do not race Chrome's DOM dump against a frame timer.
function receive(id,width,endpoint){
  const output=document.getElementById("status");
  let done=false;
  addEventListener("message",event=>{
    const m=event.data;
    if(done || event.source!==document.getElementById("screen")?.contentWindow ||
       event.origin!=="null" || m?.id!==id || typeof m.ok!=="boolean" || typeof m.detail!=="string")return;
    done=true;
    const detail=m.detail.slice(0,520);
    const result={width:m.w,ok:m.ok,detail};
    output.textContent=width+"px: "+(m.w!==width?"Boyut uyuşmadı":m.ok?"Geçti":detail);
    if(endpoint)fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify(result),credentials:"omit",redirect:"error"}).catch(()=>{output.textContent="Rapor iletilemedi";});
  });
}

export function screenDocument(html,width,endpoint){
  const id=crypto.randomUUID();
  const probe='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:; font-src data:; form-action \'none\'; base-uri \'none\'">'+
    '<script>('+measure.toString()+')("'+id+'");</script>';
  const content=html.replace(/<head\b[^>]*>/i,s=>s+probe).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");
  return '<!doctype html><meta charset="utf-8"><body><output id="status">Ölçülüyor</output><br>'+
    '<script>('+receive.toString()+')("'+id+'",'+width+','+JSON.stringify(endpoint)+');</script>'+
    '<iframe id="screen" sandbox="allow-scripts" referrerpolicy="no-referrer" width="'+width+'" height="850" srcdoc="'+content+'"></iframe></body>';
}

async function pageChecks(html,execute,launch){
  const results=[];
  const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
  for(const [,attrs,source] of scripts){
    if(/\btype\s*=\s*["']application\/(?:ld\+)?json/i.test(attrs))continue;
    const mode=/\btype\s*=\s*["']?module/i.test(attrs)?"module":"commonjs";
    const r=execute(process.execPath,["--check","--input-type="+mode],{input:source,env:testEnv(),encoding:"utf8",timeout:10000});
    if(r.status!==0)return [{label:"JavaScript",ok:false,output:String(r.stderr||"Betik kontrolü tamamlanamadı").slice(-1800)}];
  }
  if(scripts.length)results.push({label:"JavaScript",ok:true,output:""});
  for(const width of [390,1440]){
    let result;
    for(let attempt=1;attempt<=2;attempt++){
      result=await measureScreen(html,width,launch);
      if(!result.issue)break;
    }
    if(result.issue){
      results.push({label:"Tarayıcı",ok:false,output:width+"px: "+result.issue+" (2 deneme)"});
      continue;
    }
    results.push({label:width===390?"Mobil":"Masaüstü",ok:result.ok,
      output:result.ok?"":"index.html: "+width+"px · "+result.detail});
  }
  return results;
}

// Loopback only, one new profile and one authenticated response per measurement.
// No debugging port, no shared sessions, no virtual clock and no project files served.
async function measureScreen(html,width,launch){
  const profile=mkdtempSync(join(tmpdir(),"wolp-screen-"));
  const path="/screen/"+crypto.randomUUID(),endpoint="/result/"+crypto.randomUUID();
  let origin,child,timer,loaded=false;
  const {promise,resolve:finish}=Promise.withResolvers();
  const server=createServer((req,res)=>{
    if(req.method==="GET" && req.url===path && !loaded){
      loaded=true;
      res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Referrer-Policy":"no-referrer"});
      res.end(screenDocument(html,width,endpoint));
      return;
    }
    if(!loaded || req.method!=="POST" || req.url!==endpoint || req.headers.origin!==origin ||
       req.headers["content-type"]!=="application/json" || !(Number(req.headers["content-length"])<=4096)){
      res.writeHead(404).end();
      return;
    }
    let data="";
    req.setEncoding("utf8");
    req.on("data",chunk=>{data+=chunk;});
    req.on("end",()=>{
      try{
        const report=JSON.parse(data);
        if(report.width!==width || typeof report.ok!=="boolean" || typeof report.detail!=="string" ||
            report.ok!==(report.detail.length===0))throw Error();
        res.writeHead(204).end();
        finish({ok:report.ok,detail:report.detail.slice(0,520)});
      }catch{
        res.writeHead(400).end();
        finish({issue:"Ölçüm biçimi veya ekran genişliği uyuşmadı"});
      }
    });
  });
  try{
    server.listen(0,"127.0.0.1");
    await once(server,"listening");
    origin="http://127.0.0.1:"+server.address().port;
    timer=setTimeout(()=>finish({issue:loaded?"Sayfa açıldı ancak ölçüm zaman aşımına uğradı":"Chrome test sayfasını açamadı"}),20000);
    child=launch("google-chrome",["--headless","--disable-gpu","--disable-background-networking","--no-first-run",
      "--no-default-browser-check","--window-size=1600,1000","--user-data-dir="+profile,origin+path],
      {env:testEnv(),stdio:"ignore"});
    child.once("error",()=>finish({issue:"Chrome başlatılamadı"}));
    child.once("exit",()=>finish({issue:"Chrome ölçüm tamamlanmadan kapandı"}));
    return await promise;
  }catch{
    return {issue:"Tarayıcı test ortamı başlatılamadı"};
  }finally{
    clearTimeout(timer);
    server.close();
    server.closeAllConnections();
    if(child?.pid && child.exitCode===null && !child.signalCode){
      const closed=once(child,"close").catch(()=>{});
      const force=setTimeout(()=>child.kill("SIGKILL"),2000);
      child.kill();
      await closed;
      clearTimeout(force);
    }
    rmSync(profile,{recursive:true,force:true,maxRetries:3});
  }
}

export function runChecks(directory = process.cwd(), execute = spawnSync, target={}, launch=spawn) {
  directory=projectRoot(directory,target.root);
  const results = [];
  function run(label, command, args, timeout = 600_000) {
    const result = execute(command, args, { cwd: directory, encoding: "utf8", timeout, env: testEnv(), maxBuffer: 4 * 1024 * 1024 });
    results.push({ label, ok: result.status === 0, output: [result.stdout, result.stderr, result.error?.message].filter(Boolean).join("\n").slice(-2400) });
    return result.status === 0;
  }
  const has = (file) => existsSync(directory + "/" + file);
  if(target.single&&target.root){
    const path=join(directory,"index.html");
    if(realpathSync(path)!==path)throw Error("Geçersiz HTML yolu");
    return pageChecks(readFileSync(path,"utf8"),execute,launch);
  }
  if (has("package.json")) {
    if(target.root)results.push({label:"Uygulama dizini",ok:true,output:""});
    const scripts = JSON.parse(readFileSync(directory + "/package.json", "utf8")).scripts || {};
    let manager = "npm";
    if (has("pnpm-lock.yaml")) manager = "pnpm";
    else if (has("yarn.lock")) manager = "yarn";
    const corepackReady = manager === "npm" || run("Paket yöneticisi", "corepack", ["enable"], 120_000);
    const installed = corepackReady && run("Bağımlılıklar", manager, manager === "npm" ? [has("package-lock.json") ? "ci" : "install"] : manager === "pnpm" ? ["install", "--frozen-lockfile"] : ["install", "--immutable"], 900_000);
    if (installed) {
      for (const [name,label] of [["typecheck","Tür kontrolü"],["test","Test"],["build","Derleme"]]){
        if (scripts[name]) run(label, manager, ["run", name], 600_000);
        else if(target.root&&name!=="typecheck")results.push({label,ok:false,output:"package.json içinde "+name+" komutu yok."});
      }
    }
  }
  if (!results.some(r=>["Test","Derleme","Tür kontrolü"].includes(r.label))&&results.every(r=>r.ok))
    results.push({label:"Test yok",ok:false,output:"Çalıştırılabilir test veya derleme komutu bulunamadı."});
  return results;
}

if (process.env.WOLP_RUN_CHECKS === "1") {
  try {
    const event=JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,"utf8"));
    const results=await runChecks(process.cwd(),spawnSync,event.client_payload?.wolp_checks??{});
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, "report=" + Buffer.from(JSON.stringify(results)).toString("base64") + "\n");
    process.exitCode = results.some((item) => !item.ok) ? 1 : 0;
  } catch { process.exitCode = 1; }
}
