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

// Serialized into the opaque frame. Test local interactions only, never submit forms.
export async function probeControls(){
  const seen=new WeakSet();
  const selector='button, input[type=button], [role=button], [role=tab], a[href], details > summary';
  const visible=el=>el.getClientRects().length && getComputedStyle(el).visibility==="visible" &&
    !el.closest('[inert], [hidden]') && (!el.checkVisibility||el.checkVisibility({opacityProperty:true}));
  const isSkip=el=>el.localName==="a" && /^#.+/.test(el.getAttribute("href")?.trim()??"") &&
    /^(?:skip to (?:the )?(?:main )?content|(?:ana )?i[cç]eri[gğ]e (?:atla|ge[cç]))$/.test(
      (el.getAttribute("aria-label")||el.textContent||"").trim().toLowerCase().replace(/\u0307/g,"").replace(/\s+/g," "));
  const eligible=el=>{
    if(seen.has(el)||el.matches(':disabled, [aria-disabled=true]')||(!visible(el)&&!isSkip(el)))return false;
    if((el.form && ["submit","reset","image"].includes(el.type))||el.closest('[aria-hidden=true]'))return false;
    if(el.localName==="a"){
      const href=el.getAttribute("href")?.trim()??"";
      if(el.matches("[download]") || (href && !href.startsWith("#") && !/^javascript:\s*(?:void\s*\(\s*0\s*\))?;?$/i.test(href)))return false;
    }
    return true;
  };
  const snapshot=el=>{
    const style=getComputedStyle(document.body);
    const state=[...document.querySelectorAll(
      '[open], [aria-expanded], [aria-pressed], [aria-selected], [aria-checked], [aria-current], input, select, textarea, :target'
    )].map(node=>[node.id,node.open,node.checked,node.value,...["expanded","pressed","selected","checked","current"].map(k=>node.getAttribute("aria-"+k))]);
    const images=[...document.images].map(img=>[img.currentSrc,!!visible(img)]);
    return JSON.stringify([document.body.innerText,style.color,style.backgroundColor,scrollX,scrollY,images,
      state,el.isConnected,el.disabled,!!visible(el),document.activeElement?.matches("input,textarea,select,[contenteditable=true]")]);
  };
  const failures=[];
  // For disclosures, scrolling, incidental animation or an icon changing is
  // not evidence that the requested panel actually appeared and disappeared.
  function disclosure(el){
    const details=el.localName==="summary" ? el.closest("details") : null;
    const expanded=el.getAttribute("aria-expanded");
    const faq=el.closest('[id="sss" i], [id*="faq" i], [class*="faq" i], [class*="accordion" i], .sss');
    if(!details && !faq && expanded==null)return null;
    const id=el.getAttribute("aria-controls")?.trim();
    const rendered=node=>visible(node) && node.getBoundingClientRect().height>0;
    const state=()=>{
      if(details){
        const children=[...details.children].filter(node=>node!==el && !node.matches("script,style"));
        if(details.open && !(children.some(rendered) || [...details.childNodes].some(n=>n.nodeType===3 && n.textContent.trim())))return null;
        return details.open;
      }
      const aria=el.getAttribute("aria-expanded");
      const panel=id && !/\s/.test(id) ? document.getElementById(id) : null;
      if(id && !panel && aria!=="false")return null;
      if(panel){
        const open=!!(panel.isConnected && rendered(panel) && panel.getAttribute("aria-hidden")!=="true");
        if(aria!=null && aria!==String(open))return null;
        return open;
      }
      if(faq)return faq.innerText.replace(el.innerText,"").trim();
      return aria==="true"?true:aria==="false"?false:null;
    };
    return state;
  }
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const shown=node=>node?.isConnected && visible(node) && node.getBoundingClientRect().height>0 &&
    !node.closest('[aria-hidden=true]');
  const inView=node=>{
    if(!shown(node))return false;
    const r=node.getBoundingClientRect();
    return r.top<innerHeight && r.bottom>0 && r.left<innerWidth && r.right>0;
  };
  const isTab=node=>node.getAttribute("role")==="tab";
  const isToggle=node=>node.localName==="summary" || node.getAttribute("aria-expanded")!=null;
  // Test inactive tabs first so that the initial selection also gets exercised.
  const choose=nodes=>nodes.find(el=>isTab(el) && el.getAttribute("aria-selected")!=="true") ||
    nodes.find(isToggle) || nodes[0];
  const maxFailures=6;
  let remaining=48;
  async function exercise(el){
    if(--remaining<0)throw Error("Kontrol sınırı");
    seen.add(el);
    const label=(el.getAttribute("aria-label")||el.innerText?.trim()||el.value||el.title||el.localName).replace(/\s+/g," ").slice(0,54);
    const name="Buton “"+label+"”"+(el.id?"#"+el.id.slice(0,32):"");
    const reachable=()=>{
      el.scrollIntoView({block:"center",inline:"nearest",behavior:"instant"});
      const r=el.getBoundingClientRect();
      const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
      if(hit && el.contains(hit))return true;
      failures.push(name+(getComputedStyle(el).pointerEvents==="none"?": tıklama CSS ile engelli":
        hit?": üstünü kapatan öğe "+hit.localName+(hit.id?"#"+hit.id.slice(0,32):""):": ekran dışında, tıklanamıyor"));
      return false;
    };
    const href=el.localName==="a"?el.getAttribute("href")?.trim():"";
    async function checkTarget(){
      let id;
      try{id=decodeURIComponent(href.slice(1));}catch{failures.push(name+": geçersiz bölüm adresi");return;}
      el.click();
      await wait(300);
      const target=document.getElementById(id);
      if(!inView(target))await wait(500);
      if(!inView(target) || [...document.querySelectorAll("[id]")].filter(n=>n.id===id).length!==1)
        failures.push(name+": "+href.slice(0,48)+" hedefi eksik, tekrarlı veya ekranda görünmüyor");
    }
    // Skip links may be outside the viewport until focused. Don't give ordinary
    // navigation links a focus workaround: a covered logo must still fail.
    if(isSkip(el) && !isToggle(el) && !isTab(el)){
      try{
        el.focus({preventScroll:true,focusVisible:true});
        await wait(350);
        if(el.tabIndex<0 || document.activeElement!==el || !inView(el)){
          failures.push(name+": klavye odağında görünmüyor veya Tab ile erişilemiyor");
          return;
        }
        if(!reachable())return;
        await checkTarget();
        return;
      }finally{
        el.blur();
      }
    }else if(!reachable())return;
    const targetId=el.getAttribute("aria-controls")?.trim();
    if(isTab(el)){
      const group=el.closest('[role=tablist]');
      el.click();
      await wait(350);
      const otherActive=group && [...group.querySelectorAll('[role=tab]')].some(t=>t!==el &&
        (t.getAttribute("aria-selected")==="true" || shown(document.getElementById(t.getAttribute("aria-controls")))));
      if(!targetId || !shown(document.getElementById(targetId)) || el.getAttribute("aria-selected")!=="true" || otherActive)
        failures.push(name+": sekme kendi panelini tek başına açmadı (#"+(targetId||"hedef yok")+")");
      return;
    }
    if(href?.startsWith("#") && href.length>1 && !isToggle(el))return checkTarget();
    const read=disclosure(el);
    const initial=read?.();
    const before=snapshot(el);
    el.click();
    await wait(read?350:300);
    if(!read){
      if(before===snapshot(el))failures.push(name+": tıklama sonrası görünür tepki yok");
      return;
    }
    const changed=read();
    if(changed==null || initial==null || changed===initial){
      failures.push(name+": ilk tıklamada panel durumu değişmedi veya görünürlük uyuşmadı");
      return;
    }
    if(!el.isConnected || !visible(el) || el.matches(':disabled, [aria-disabled=true]')){
      failures.push(name+": ikinci tıklamada kontrol kullanılamıyor");
      return;
    }
    if(!reachable())return;
    el.click();
    await wait(350);
    if(read()!==initial){
      failures.push(name+": ikinci tıklamada panel ilk durumuna dönmedi");
      return;
    }
    // After checking both directions, revisit the menu for each action.
    // A link can close its own menu, hiding the rest from a flat DOM scan.
    const panel=()=>targetId?document.getElementById(targetId):el.localName==="summary"?el.closest("details"):null;
    const children=()=>[...(panel()?.querySelectorAll?.(selector)??[])].filter(n=>n!==el && !seen.has(n));
    if(initial!==false || (panel() && !children().length))return;
    async function toggle(expected){
      if(!el.isConnected || !visible(el) || !reachable())return false;
      el.click();
      await wait(350);
      if(read()===expected)return true;
      failures.push(name+": alt öğeler denendiğinde panel tekrar açılıp kapanmadı");
      return false;
    }
    if(!targetId && el.localName!=="summary")return;
    while(failures.length<maxFailures){
      if(read()!==true && !await toggle(true))return;
      const child=choose(children().filter(eligible));
      if(!child)break;
      await exercise(child);
      if(!children().length)break;
    }
    if(read()===true)await toggle(false);
  }
  while(failures.length<maxFailures){
    const modal=document.querySelector('dialog[open], [aria-modal=true]:not([hidden])');
    const el=choose([...(modal&&visible(modal)?modal:document).querySelectorAll(selector)].filter(eligible));
    if(!el)break;
    await exercise(el);
  }
  return failures;
}

// Serialized into the opaque frame. Keep the identifier out of the page's DOM.
function measure(id,probe){
  const send=parent.postMessage.bind(parent);
  document.currentScript?.remove();
  const errors=[];
  function record(message){
    if(errors.length<2)errors.push(String(message).slice(0,160));
  }
  addEventListener("error",e=>record("JS "+(e?.lineno??"?")+":"+(e?.colno??"?")+" "+(e?.message||"hata")));
  addEventListener("unhandledrejection",e=>record("Promise: "+(e.reason?.message||"reddedildi")));
  addEventListener("submit",e=>e.preventDefault(),true);
  addEventListener("click",e=>{
    const link=e.target.closest?.("a[href],area[href]");
    if(!link)return;
    e.preventDefault();
    const href=link.getAttribute("href").trim();
    if(href.startsWith("#") && href.length>1){
      try{document.getElementById(decodeURIComponent(href.slice(1)))?.scrollIntoView({behavior:"instant"});}catch{}
    }
  },true);
  addEventListener("load",()=>setTimeout(async()=>{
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
    if(!errors.length){
      try{errors.push(...await probe());}
      catch{send({id,w:innerWidth,ok:false,detail:"Buton ölçümü tamamlanamadı"},"*");return;}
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
    const detail=m.detail.slice(0,1100);
    const result={width:m.w,ok:m.ok,detail};
    output.textContent=width+"px: "+(m.w!==width?"Boyut uyuşmadı":m.ok?"Geçti":detail);
    if(endpoint)fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify(result),credentials:"omit",redirect:"error"}).catch(()=>{output.textContent="Rapor iletilemedi";});
  });
}

export function screenDocument(html,width,endpoint){
  const id=crypto.randomUUID();
  const probe='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; img-src data:; font-src data:; form-action \'none\'; base-uri \'none\'">'+
    '<script>('+measure.toString()+')("'+id+'",'+probeControls.toString()+');</script>';
  const content=html.replace(/<head\b[^>]*>/i,s=>s+probe).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;");
  return '<!doctype html><meta charset="utf-8"><body><output id="status">Ölçülüyor</output><br>'+
    '<script>('+receive.toString()+')("'+id+'",'+width+','+JSON.stringify(endpoint)+');</script>'+
    '<iframe id="screen" sandbox="allow-scripts" referrerpolicy="no-referrer" width="'+width+'" height="850" srcdoc="'+content+'"></iframe></body>';
}

// Keep logs independent of page content, environment variables and local paths.
function diagnostic(e){
  return /^(?:E[A-Z0-9_]{2,30}|SyntaxError|TypeError|RangeError)$/.test(e?.code??e?.name)
    ? (e.code??e.name) : "UNKNOWN";
}

async function pageChecks(html,execute,launch,alternate){
  const results=[];
  const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
  for(const [,attrs,source] of scripts){
    if(/\btype\s*=\s*["']application\/(?:ld\+)?json/i.test(attrs))continue;
    const mode=/\btype\s*=\s*["']?module/i.test(attrs)?"module":"commonjs";
    const r=execute(process.execPath,["--check","--input-type="+mode],{input:source,env:testEnv(),encoding:"utf8",timeout:10000});
    if(r.error || r.signal)return [{label:"Test motoru",ok:false,output:"JS denetimi çalışmadı: "+diagnostic(r.error)}];
    if(r.status!==0)return [{label:"JavaScript",ok:false,output:String(r.stderr||"Betik kontrolü tamamlanamadı").slice(-1800)}];
  }
  if(scripts.length)results.push({label:"JavaScript",ok:true,output:""});
  for(const width of [390,1440]){
    let result;
    const issues=[];
    for(const browser of alternate ? ["Firefox","Chrome"] : ["Chrome","Firefox"]){
      try { result=await measureScreen(html,width,launch,browser); }
      catch(e){ result={issue:"Ölçüm başlatılamadı: "+diagnostic(e)}; }
      if(!result.issue){
        console.info("[Wolp] "+width+"px "+browser+" "+(result.ok?"PASS":"FAIL"));
        break;
      }
      issues.push(browser+": "+result.issue);
      console.warn("[Wolp] "+width+"px "+issues.at(-1));
    }
    if(result.issue){
      results.push({label:"Tarayıcı",ok:false,output:width+"px: "+issues.join("; ")});
      continue;
    }
    results.push({label:width===390?"Mobil":"Masaüstü",ok:result.ok,
      output:result.ok?"":"index.html: "+width+"px · "+result.detail});
  }
  return results;
}

// Loopback only, one new profile and one authenticated response per measurement.
// No debugging port, no shared sessions, no virtual clock and no project files served.
async function measureScreen(html,width,launch,browser){
  const profile=mkdtempSync(join(tmpdir(),"wolp-screen-"));
  const path="/screen/"+crypto.randomUUID(),endpoint="/result/"+crypto.randomUUID();
  let origin,child,timer,loaded=false;
  const {promise,resolve:finish}=Promise.withResolvers();
  const document=screenDocument(html,width,endpoint);
  const server=createServer((req,res)=>{
    if(req.method==="GET" && req.url===path && !loaded){
      loaded=true;
      res.writeHead(200,{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Referrer-Policy":"no-referrer"});
      res.end(document);
      return;
    }
    if(!loaded || req.method!=="POST" || req.url!==endpoint || req.headers.origin!==origin ||
       req.headers["content-type"]!=="application/json" || !(Number(req.headers["content-length"])<=8192)){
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
        finish(report.detail==="Buton ölçümü tamamlanamadı"?{issue:report.detail}:{ok:report.ok,detail:report.detail.slice(0,1100)});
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
    timer=setTimeout(()=>finish({issue:loaded?"Sayfa açıldı ancak ölçüm zaman aşımına uğradı":"Test sayfası açılmadı"}),75000);
    child=browser==="Firefox" ? launch("firefox",["-headless","-no-remote","-profile",profile,origin+path],{env:testEnv(),stdio:"ignore"}) : launch("google-chrome",["--headless","--disable-gpu","--disable-background-networking","--no-first-run",
      "--no-default-browser-check","--window-size=1600,1000","--user-data-dir="+profile,origin+path],
      {env:testEnv(),stdio:"ignore"});
    child.once("error",e=>finish({issue:"Başlatılamadı: "+diagnostic(e)}));
    child.once("exit",code=>finish({issue:"Ölçüm tamamlanmadan kapandı ("+(code??"sinyal")+")"}));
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
    try { rmSync(profile,{recursive:true,force:true,maxRetries:3}); }
    catch(e){ console.warn("[Wolp] Profil temizliği: "+diagnostic(e)); }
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
    return pageChecks(readFileSync(path,"utf8"),execute,launch,target.alternate===true);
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

// Even an exception before the first browser launch must leave a failure report.
export async function reportChecks(env,run=runChecks,write=appendFileSync){
  let phase="Görev girdisi",results;
  try {
    const event=JSON.parse(readFileSync(env.GITHUB_EVENT_PATH,"utf8"));
    phase="Test yürütme";
    results=await run(process.cwd(),spawnSync,event.client_payload?.wolp_checks??{});
    if(!Array.isArray(results)||!results.length)throw Error();
  } catch(e){
    const output=phase+" tamamlanamadı: "+diagnostic(e);
    console.error("[Wolp] "+output);
    results=[{label:"Test motoru",ok:false,output}];
  }
  if(!env.GITHUB_OUTPUT){console.error("[Wolp] GITHUB_OUTPUT eksik");return 1;}
  const line="report="+Buffer.from(JSON.stringify(results)).toString("base64")+"\n";
  try { write(env.GITHUB_OUTPUT,line); }
  catch(e){
    console.error("[Wolp] Rapor yazılamadı: "+diagnostic(e));
    return 1;
  }
  console.info("[Wolp] Rapor kaydedildi: "+results.length+" kontrol");
  return results.some(item=>item.ok!==true)?1:0;
}

if(process.env.WOLP_RUN_CHECKS==="1")process.exitCode=await reportChecks(process.env);
