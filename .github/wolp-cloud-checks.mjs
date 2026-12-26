import { appendFileSync, existsSync, readFileSync, realpathSync, mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import {join,resolve,sep} from "node:path";
import {tmpdir} from "node:os";
import {pathToFileURL} from "node:url";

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

function pageChecks(html,execute){
  const results=[];
  const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
  for(const [,attrs,source] of scripts){
    if(/\btype\s*=\s*["']application\/(?:ld\+)?json/i.test(attrs))continue;
    const mode=/\btype\s*=\s*["']?module/i.test(attrs)?"module":"commonjs";
    const r=execute(process.execPath,["--check","--input-type="+mode],{input:source,env:testEnv(),encoding:"utf8",timeout:10000});
    if(r.status!==0)return [{label:"JavaScript",ok:false,output:String(r.stderr||"Betik kontrolü tamamlanamadı").slice(-1800)}];
  }
  if(scripts.length)results.push({label:"JavaScript",ok:true,output:""});
  const dir=mkdtempSync(join(tmpdir(),"wolp-check-"));
  const file=join(dir,"screen.html");
  try{
    const id=crypto.randomUUID();
    // An opaque-origin frame runs only inline code. Set the frame width independently
    // of the minimum host window width and capture real layout and script errors.
    const probe='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:; font-src data:; form-action \'none\'; base-uri \'none\'">'+
      '<script>('+measure.toString()+')("'+id+'");</script>';
    const content=html.replace(/<head\b[^>]*>/i,s=>s+probe).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");
    for(const width of [390,1440]){
      const receiver='<script>addEventListener("message",e=>{const m=e.data;if(e.source!==frames[0]||m?.id!=="'+id+'"||m.w!=='+width+')return;'+
        'document.body.dataset.result=m.ok===true?"ok":"fail:"+encodeURIComponent(String(m.detail).slice(0,520).toWellFormed())})</script>';
      writeFileSync(file,'<!doctype html><body>'+receiver+'<iframe sandbox="allow-scripts" width="'+width+'" height="850" srcdoc="'+content+'"></iframe></body>');
      let measured,issue;
      for(const budget of [4000,8000]){
        const r=execute("google-chrome",["--headless","--disable-gpu","--disable-background-networking","--no-first-run","--window-size=1600,1000","--virtual-time-budget="+budget,"--dump-dom",pathToFileURL(file).href],{timeout:25000,env:testEnv(),encoding:"utf8",maxBuffer:8000000});
        measured=r.status===0&&r.stdout?.match(/<body data-result="(ok|fail:[^"]+)">/)?.[1];
        if(measured)break;
        issue=r.status===0?"ölçüm yanıtı alınamadı":r.error?.code==="ETIMEDOUT"?"zaman aşımı":"Chrome çalıştırılamadı";
      }
      if(!measured){
        results.push({label:"Tarayıcı",ok:false,output:width+"px: "+issue+" (2 deneme)."});
        break;
      }
      const ok=measured==="ok";
      results.push({label:width===390?"Mobil":"Masaüstü",ok,
        output:ok?"":"index.html: "+width+"px · "+decodeURIComponent(measured.slice(5))});
    }
  }finally{
    if(existsSync(file))unlinkSync(file);
    rmdirSync(dir);
  }
  return results;
}

export function runChecks(directory = process.cwd(), execute = spawnSync, target={}) {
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
    return pageChecks(readFileSync(path,"utf8"),execute);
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
    const results=runChecks(process.cwd(),spawnSync,event.client_payload?.wolp_checks??{});
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, "report=" + Buffer.from(JSON.stringify(results)).toString("base64") + "\n");
    process.exitCode = results.some((item) => !item.ok) ? 1 : 0;
  } catch { process.exitCode = 1; }
}
