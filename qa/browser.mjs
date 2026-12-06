import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const base=process.env.TEST_URL||'http://127.0.0.1:4173';
const browser=process.env.CDP_URL||'http://127.0.0.1:9478';
const tab=await(await fetch(browser+'/json/new?about:blank',{method:'PUT'})).json();
const socket=new WebSocket(tab.webSocketDebuggerUrl);
await new Promise(resolve=>socket.onopen=resolve);
let seq=0;const pending=new Map(),errors=[];
socket.onmessage=e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown'||(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error'))errors.push(m.params);if(m.id){const [ok,fail]=pending.get(m.id);pending.delete(m.id);m.error?fail(Error(m.error.message)):ok(m.result);}};
function cmd(method,params={}){const id=++seq;return new Promise((ok,fail)=>{pending.set(id,[ok,fail]);socket.send(JSON.stringify({id,method,params}));});}
const sleep=n=>new Promise(r=>setTimeout(r,n));
async function run(expression){const r=await cmd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;}
async function size(width,height){await cmd('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});}
async function snap(name){await sleep(180);const {data}=await cmd('Page.captureScreenshot',{format:'png'});await writeFile('.qa/'+name+'.png',Buffer.from(data,'base64'));}
await mkdir('.qa',{recursive:true});
try{
await cmd('Page.enable');await cmd('Runtime.enable');await size(1440,900);
await cmd('Page.navigate',{url:base+'/shreesh-patil.html'});for(let i=0;i<100;i++){if(await run('document.documentElement?.classList.contains("js")'))break;await sleep(70);}
async function clickGateLabel(id){
 const point=await run(`(()=>{const t=document.querySelector('#model a[data-place="${id}"] .airport-tag text');const r=t.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
 await cmd('Input.dispatchMouseEvent',{type:'mousePressed',...point,button:'left',clickCount:1});
 await cmd('Input.dispatchMouseEvent',{type:'mouseReleased',...point,button:'left',clickCount:1});
 await sleep(700);assert.equal(await run('location.hash'),'#'+id);
 assert(await run('document.body.classList.contains("reading-route")'));assert.match(await run('document.title'),/^Shreesh Patil/);
 await run('location.hash="airport"');await sleep(650);
}
assert(await run(`Math.abs(document.querySelector('.airfield').getBoundingClientRect().height-innerHeight)<2`));
const motionA=await run(`getComputedStyle(document.querySelector('.taxi-flight')).transform`);await sleep(90);
assert.notEqual(await run(`getComputedStyle(document.querySelector('.taxi-flight')).transform`),motionA);
await run(`document.querySelector('[data-map=motion]').click()`);
assert.equal(await run(`getComputedStyle(document.querySelector('.taxi-flight')).animationPlayState`),'paused');
await run(`document.querySelector('[data-map=motion]').click()`);
await snap('desktop');await clickGateLabel('projects');await size(390,844);await sleep(100);await snap('mobile');await clickGateLabel('research');
const ids=await run('[...document.querySelectorAll(".dossier")].map(x=>x.id)');
const gateTargets=await run(`[...document.querySelectorAll('.gate')].map(a=>a.hash)`);
for(const hash of gateTargets){
 await run('location.hash="directory"');await sleep(60);
 await run(`document.querySelector('.gate[href="${hash}"]').click()`);await sleep(60);
 assert.equal(await run('location.hash'),hash);
}
for(const id of ids){await run('location.hash='+JSON.stringify(id));await sleep(60);assert.equal(await run('document.querySelector(".dossier:not([hidden])")?.id'),id);assert.equal(await run('document.documentElement.scrollWidth<=innerWidth'),true,'overflow on '+id);}
await size(1440,900);await run('location.hash="research"');await sleep(100);await snap('research');
await run('location.hash="radiance"');await sleep(120);
assert.equal(await run('document.title'),'Shreesh Patil | Radiance');
assert.equal(await run('document.querySelector("meta[property=\'og:title\']").content'),'Shreesh Patil');
await snap('radiance');
await run('location.hash="argus"');await sleep(120);assert.equal(await run('document.title'),'Shreesh Patil | Argus');await snap('argus');
await run('location.hash="ongoing-research"');await sleep(80);await run('document.querySelector("#ongoing-research [data-instrument]").scrollIntoView({behavior:"instant"})');await snap('hangar');
await run('location.hash="airport"');await sleep(80);
const places=await run('[...new Set([...document.querySelectorAll("#model [data-place]")].map(x=>x.dataset.place))]');
for(const id of places){await run('document.querySelector("#model [data-place='+id+']").dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true}))');await sleep(650);assert.equal(await run('location.hash'),'#'+id);await run('location.hash="airport"');await sleep(80);}
await run('document.querySelector("[data-map=plus]").click()');assert.match(await run('document.querySelector("#model").style.transform'),/1.2/);
await run('document.querySelector("[data-map=layers]").click()');assert(await run('document.querySelector("#airport").classList.contains("wire")'));
await run('document.querySelector("[data-map=reset]").click()');assert(!await run('document.querySelector("#airport").classList.contains("wire")'));
await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'/',code:'Slash'});await sleep(70);assert.equal(await run('location.hash'),'#quick');
await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});await sleep(70);assert.equal(await run('location.hash'),'#shreesh-patil');
const missing=await run(`[...document.links].map(a=>a.getAttribute('href')).filter(h=>h?.startsWith('#')&&!document.getElementById(h.slice(1)))`);assert.deepEqual(missing,[]);
const timing=await run(`({paint:performance.getEntriesByType('paint').map(p=>[p.name,Math.round(p.startTime)]),domReady:Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)})`);
const stages=await run(`[...document.querySelectorAll('.instrument')].map(f=>[f.closest('article').id,f.querySelectorAll('.ins-tab').length])`);
for(const [id,count] of stages){
 await run('location.hash='+JSON.stringify(id));await sleep(70);
 for(let i=0;i<count;i++){
  const selected=await run(`(()=>{const p=document.querySelector('#${id} .instrument');p.querySelector('.ins-t${i}').click();return getComputedStyle(p.querySelector('.ins-p${i}')).display!=='none'&&p.querySelector('.ins-r${i}').checked})()`);assert(selected,id+' '+i);
 }
}
await run('location.hash="ongoing-research"');await sleep(70);
await run(`document.querySelector('#ongoing-research .ins-t0').click();document.querySelector('#ongoing-research .ins-p0 [data-part="wing"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))`);
assert.equal(await run('document.activeElement.dataset.part'),'wing');
await run(`document.querySelector('#ongoing-research .ins-p2 [data-part="engine"]').focus()`);
await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter'});
assert.match(await run(`document.querySelector('#ongoing-research .ins-p2 .ins-part-detail').textContent`),/adapter parameters/i);
await run('location.hash="research"');await sleep(80);
await run(`document.querySelector('#research .ins-t4').click();let r=document.querySelector('#research .ins-p4 input');r.value=65;r.dispatchEvent(new Event('input',{bubbles:true}))`);
assert.equal(await run(`document.querySelector('#research .ins-p4 output').value`),'65%');
await run('location.hash="quick"');await sleep(70);
await run(`const filter=document.querySelector('#destination-filter');filter.value='Transpure';filter.dispatchEvent(new Event('input'));filter.focus()`);
assert.equal(await run(`document.querySelectorAll('#quick .fleet-entry:not([hidden])').length`),1);
await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter'});await sleep(90);assert.equal(await run('location.hash'),'#experience');
await run(`document.querySelector('.skip').click()`);assert.equal(await run('document.activeElement.id'),'title-experience');
await run('location.hash="resume"');await sleep(70);await cmd('Emulation.setEmulatedMedia',{media:'print'});
assert.deepEqual(await run(`[...document.querySelectorAll('h1')].filter(h=>h.getClientRects().length).map(h=>h.textContent)`),['Shreesh Patil']);
await cmd('Emulation.setEmulatedMedia',{media:'screen',features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await run('location.hash="airport"');await sleep(80);
assert(await run(`matchMedia('(prefers-reduced-motion:reduce)').matches`));
assert(await run(`parseFloat(getComputedStyle(document.querySelector('#model')).transitionDuration)<.001`));
for(const width of [320,620,768,1024]){
 await size(width,850);
 for(const id of ['airport',...ids]){await run('location.hash='+JSON.stringify(id));await sleep(35);assert(await run('document.documentElement.scrollWidth<=innerWidth'),width+'px width, '+id);}
}
await cmd('Emulation.setScriptExecutionDisabled',{value:true});
await cmd('Page.navigate',{url:base+'/?fallback=1#projects'});await sleep(600);
await cmd('Emulation.setScriptExecutionDisabled',{value:false});
assert(!await run('document.documentElement?.classList.contains("js")'));
assert.equal(await run(`[...document.querySelectorAll('.dossier')].filter(a=>a.getClientRects().length).length`),14);
await run(`document.querySelector('#research .ins-t1').click()`);
assert(await run(`document.querySelector('#research .ins-p1').getClientRects().length>0`));
const result={routes:ids.length,terminalLinks:gateTargets.length,mapDestinations:places.length,inspectionStages:stages.reduce((n,row)=>n+row[1],0),widths:[320,390,620,768,1024,1440],noJavaScript:true,reducedMotion:true,print:true,timing,errors:errors.length};
console.log(JSON.stringify(result,null,2));
await writeFile('.qa/browser-results.json',JSON.stringify(result,null,2));
assert.equal(errors.length,0);
}finally{socket.close();await fetch(browser+'/json/close/'+tab.id);}


