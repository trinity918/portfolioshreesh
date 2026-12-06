(()=>{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const articles=all('.dossier'),home=$('#airport'),model=$('#model'),note=$('#map-note'),noteDefault=note.innerHTML,tools=$('.map-tools');
let zoom=1,timer=0;
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const camera=$('#camera'),viewport=$('#map-viewport');
const stops={experience:'research',skills:'contact',resume:'about',quick:'contact'};
function aimAt(place,reading){
 if(!place)return;
 // Convert the object's SVG coordinates to the untransformed camera frame.
 const svg=model.querySelector('svg'),box=place.getBBox(),view=svg.viewBox.baseVal;
 const width=camera.clientWidth,height=camera.clientHeight,scale=Math.min(width/view.width,height/view.height);
 const x=(box.x+box.width/2-view.x-view.width/2)*scale;
 const y=(box.y+box.height/2-view.y-view.height/2)*scale;
 const magnification=reading?1.8:1.65;
 const targetX=viewport.scrollLeft+(reading&&innerWidth>760?viewport.clientWidth*.15:viewport.clientWidth*.5);
 const targetY=reading&&innerWidth<=760?height*.18:height*.48;
 camera.style.transform='translate('+(targetX-width/2-x*magnification)+'px,'+(targetY-height/2-y*magnification)+'px) scale('+magnification+')';
}
function show(focus=false){
 clearTimeout(timer);
 const fragment=location.hash.slice(1),key=fragment==='hangar'?'ongoing-research':fragment,article=articles.find(el=>el.id===key),dir=key==='directory';
 document.body.classList.toggle('reading-route',!!article);
 home.inert=!!article;$('.backline').hidden=!article;articles.forEach(el=>el.hidden=el!==article);
 document.body.classList.toggle('home-route',!article&&!dir);document.body.classList.toggle('dir-route',dir);
 const section=key==='resume'?'Résumé':key==='about'?'About':article?.querySelector('h1').textContent;
 document.title=section?'Shreesh Patil | '+section:'Shreesh Patil';
 const target=article?.querySelector('h1')||(dir?$('#directory h2'):home.querySelector('h1'));
 $('.airfield').inert=!!article||dir;
 if(focus||dir||article){target.tabIndex=-1;if(focus)target.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
 if(!article){camera.style.transform='';model.style.transformOrigin='50% 50%';setZoom(zoom);annotate(null);}
 else{setZoom(1);aimAt(model.querySelector('[data-place="'+(stops[key]||key)+'"]'),true);}
}
function setZoom(z){zoom=Math.max(.8,Math.min(2,Math.round(z*10)/10));model.style.transform='scale('+zoom+')';tools.querySelector('[data-map=minus]').disabled=zoom<=.8;tools.querySelector('[data-map=plus]').disabled=zoom>=2;}
function annotate(place){
 model.querySelectorAll('.associated').forEach(n=>n.classList.remove('associated'));
 if(!place){note.innerHTML=noteDefault;return;}
 note.textContent=place.dataset.label||place.getAttribute('aria-label')||place.dataset.place;
 const pair={about:'argus',research:'proscript',projects:'filevault','ongoing-research':'radiance'}[place.dataset.place];
 if(pair)model.querySelectorAll('[data-place="'+pair+'"]').forEach(n=>n.classList.add('associated'));
}
model.addEventListener('pointerover',e=>annotate(e.target.closest('[data-place]')));
model.addEventListener('pointerleave',()=>annotate(null));model.addEventListener('focusin',e=>annotate(e.target.closest('[data-place]')));model.addEventListener('focusout',()=>annotate(null));
model.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||reduced())return;
 e.preventDefault();clearTimeout(timer);setZoom(1);aimAt(a,false);timer=setTimeout(()=>location.hash=a.getAttribute('href'),520);
});
tools.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.map==='motion'){
  const paused=home.classList.toggle('traffic-paused');
  b.setAttribute('aria-pressed',String(paused));b.title=b.ariaLabel=paused?'Resume airfield traffic':'Pause airfield traffic';
  b.firstElementChild.textContent=paused?'▷':'Ⅱ';return;
 }
 switch(b.dataset.map){case 'layers':b.setAttribute('aria-pressed',String(home.classList.toggle('wire')));break;case 'minus':setZoom(zoom-.2);break;case 'plus':setZoom(zoom+.2);break;default:home.classList.remove('wire');tools.querySelector('[data-map=layers]').setAttribute('aria-pressed','false');model.style.transformOrigin='50% 50%';setZoom(1);}
});
model.addEventListener('pointermove',e=>{if(zoom<=1||e.pointerType!=='mouse')return;const r=$('#map-viewport').getBoundingClientRect();model.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%'});
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input:not([type=radio]),textarea,[contenteditable=true]'))return;if(e.key==='/'){e.preventDefault();location.hash='quick';}if(e.key==='Escape'){clearTimeout(timer);location.hash='shreesh-patil';}});
function tick(){const t=$('#ist');t.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())+' IST';}
$('.skip').addEventListener('click',e=>{
 e.preventDefault();
 const target=document.querySelector('.dossier:not([hidden]) h1')||$('#main');
 target.tabIndex=-1;target.focus();
});
const visitedPlaces=new Set();
const search=$('#destination-filter');
search.closest('label').hidden=false;
function filterDirectory(){
 const term=search.value.trim().toLowerCase();let count=0;
 all('#quick .fleet-entry').forEach(link=>{
  link.hidden=!link.textContent.toLowerCase().includes(term);
  if(!link.hidden)count++;
 });
 $('#no-destination').hidden=count>0;
}
search.addEventListener('input',filterDirectory);
search.addEventListener('keydown',e=>{
 if(e.key==='Enter')$('#quick .fleet-entry:not([hidden])')?.click();
 if(e.key==='Escape'){e.preventDefault();search.value='';filterDirectory();location.hash='shreesh-patil'}
});
document.addEventListener('keydown',e=>{
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.target!==search){setTimeout(()=>search.focus(),60)}
});
model.querySelectorAll('[data-place]').forEach(el=>{
 if(visitedPlaces.has(el.dataset.place))el.setAttribute('tabindex','-1');
 visitedPlaces.add(el.dataset.place);
});
let drag=null,skipTap=false;
function centerApron(){viewport.scrollLeft=(viewport.scrollWidth-viewport.clientWidth)/2;}
centerApron();
let frame=0;
window.addEventListener('resize',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
 centerApron();const current=articles.find(a=>!a.hidden);
 if(current)aimAt(model.querySelector('[data-place="'+(stops[current.id]||current.id)+'"]'),true);
});});
viewport.addEventListener('pointerdown',e=>{
 if(zoom<=1||e.pointerType==='mouse')return;
 const box=viewport.getBoundingClientRect();
 drag={x:e.clientX,y:e.clientY,box};
});
viewport.addEventListener('pointermove',e=>{
 if(!drag)return;
 if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6){
   skipTap=true;viewport.setPointerCapture(e.pointerId);
   const x=(drag.x-e.clientX)/drag.box.width*160+50,y=(drag.y-e.clientY)/drag.box.height*160+50;
   model.style.transformOrigin=Math.max(0,Math.min(100,x))+'% '+Math.max(0,Math.min(100,y))+'%';
 }
});
viewport.addEventListener('pointerup',()=>{drag=null;setTimeout(()=>skipTap=false,100)});
viewport.addEventListener('pointercancel',()=>{drag=null;skipTap=false});
viewport.addEventListener('click',e=>{if(skipTap){e.preventDefault();e.stopPropagation()}},true);
document.documentElement.classList.add('js');show();tick();setInterval(tick,30000);window.addEventListener('hashchange',()=>show(true));
})();
