export const places = [
 ['T01','About','about','Passenger manifest'],
 ['T02','Research & experience','research','Research terminal'],
 ['T03','Projects','projects','Aircraft inspection'],
 ['T04','Leadership & achievements','leadership','Operations log'],
 ['H01','Ongoing research','ongoing-research','Federated learning'],
 ['ATC','Contact','contact','Control tower']
];
const lines={
 plane:'<path d="m2 12 8-2 1-7c.2-1.4 1.8-1.4 2 0l1 7 8 2v2l-8-1-1 6 3 2v1l-4-1-4 1v-1l3-2-1-6-8 1z"/>',
 arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
 diagonal:'<path d="M6 18 18 6M6 6h12v12"/>',
 pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/>',
 grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
 layers:'<path d="m2 9 10-5 10 5-10 5zM2 13l10 5 10-5M2 17l10 5 10-5"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
 reset:'<path d="M4 9a8 8 0 1 1 0 6M4 3v6h6"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"/>',
 back:'<path d="M20 12H4m6-6-6 6 6 6"/>',
 radar:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 7-7"/>',
 cursor:'<path d="m4 3 4 16 3-6 6-3z"/>',
};
export function icon(n,s=18){return '<svg class="ui-icon" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+lines[n]+'</svg>'}
const logo='<svg viewBox="0 0 40 40" width="32" height="32" aria-hidden="true"><rect width="40" height="40" fill="currentColor"/><text x="20" y="27" text-anchor="middle" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="white">SP</text></svg>';
export function header(){return '<a class="skip" href="#main">Skip to content</a><header><a class="brand" href="#shreesh-patil" aria-label="Shreesh Patil home">'+logo+'<b>Shreesh Patil</b></a><nav aria-label="Primary"><a class="nav-air" href="#airport">Overview</a><a class="nav-dir" href="#directory">Portfolio index</a></nav><a class="quick" href="#quick">'+icon('grid',14)+' Quick access <kbd>/</kbd></a></header>'}
export function brain(){
 // Two folded hemispheres in oblique projection. The mesh is illustrative.
 const point=(lat,lon,side)=>{
   const x=Math.cos(lat)*Math.cos(lon), y=Math.cos(lat)*Math.sin(lon), z=Math.sin(lat);
   const fold=1+.045*Math.sin(lon*9+2*Math.sin(lat*5))+.025*Math.cos(lat*13-lon*3);
   const depth=side*(.42+.43*y)*fold;
   return [101+x*66*fold+depth*18,56-z*37*fold+depth*15+x*7+Math.max(0,z)*x*x*9].map(n=>n.toFixed(1)).join(',');
 };
 let mesh='',nodes='';
 for(const side of [-1,1])for(let j=0;j<14;j++)for(let k=0;k<25;k++){
   const lat=(j/14-.5)*Math.PI,lon=k/25*Math.PI*2, nextLat=lat+Math.PI/14,nextLon=lon+Math.PI*2/25;
   const a=point(lat,lon,side),b=point(nextLat,lon,side),c=point(nextLat,nextLon,side),d=point(lat,nextLon,side);
   mesh+='<path d="M'+a+'L'+b+' '+c+' '+d+'Z" fill="none" stroke="'+(side===1?'#d6d9c8':'#899487')+'" stroke-width=".34" opacity="'+(Math.sin(lon)>.15?.86:.40)+'"/>';
   if((k*7+j*19)%37===0){nodes+='<path d="M'+a+'L'+point(nextLat+.25,lon+.6,side)+'" stroke="#e48750" stroke-width=".7"/><circle cx="'+a.split(',')[0]+'" cy="'+a.split(',')[1]+'" r="1.55" fill="#fa9963"/>';}
 }
 return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Synthetic connectivity illustration of two hemispheres" viewBox="0 0 200 112">'+mesh+nodes+'</svg>';
}
export function home(map){return `<div id="airport"><span id="shreesh-patil"></span>
<section class="airfield" aria-label="Overview"><div class="chart-corner tl">+</div><div class="chart-corner tr">+</div><div class="chart-corner bl">+</div><div class="chart-corner br">+</div>
<div class="identity"><div class="eyebrow"><i></i> ENGINEERING PORTFOLIO</div><h1>SHREESH<br>PATIL<span>.</span></h1><p class="headline">Engineering systems.<br>Exploring intelligence.</p><p class="specialties">Computer Engineering / Software Engineering<br>/ AI Research</p><p class="location">${icon('pin',15)} Mumbai, India</p></div>
<div class="map-zone"><div class="mapcaption"><span class="crosshair">⊕</span> AIRFIELD MASTERPLAN</div><div id="map-viewport"><div id="model"><div id="camera">${map}</div></div></div>
<div class="map-bottom"><div id="map-note" aria-live="polite">${icon('cursor',13)} Select a building or aircraft</div><div class="map-tools" aria-label="Map tools"><button data-map="motion" aria-label="Pause airfield traffic" title="Pause airfield traffic" aria-pressed="false"><span aria-hidden="true">Ⅱ</span></button><button data-map="layers" aria-label="Toggle wireframe" aria-pressed="false" title="Wireframe">${icon('layers',16)}</button><button data-map="minus" aria-label="Zoom out" title="Zoom out">${icon('minus',15)}</button><button data-map="plus" aria-label="Zoom in" title="Zoom in">${icon('plus',15)}</button><button data-map="reset" aria-label="Reset map" title="Reset map">${icon('reset',15)}</button></div></div></div></section>
<div class="chart-strip"><a class="directory-jump" href="#directory">Portfolio index ↓</a><span><i class="orange-dot"></i> AIRFIELD ONLINE</span><span class="coords">19°04′ N &nbsp; 72°53′ E</span><span class="clock">MUMBAI &nbsp; <time id="ist">IST</time></span></div>
<section class="dispatch"><div id="directory"><div class="section-head"><h2>Portfolio index</h2><span class="mono">06 DESTINATIONS</span></div><div class="board"><div class="board-head"><span>GATE</span><span>DESTINATION</span><span>ACCESS</span></div>${places.map(([id,label,target])=>'<a class="gate" href="#'+target+'"><strong>'+id+'</strong><span>'+label+'</span><span>'+icon('diagonal',15)+'</span></a>').join('')}</div></div>
<aside class="spotlight"><div class="section-head"><h2>Research spotlight</h2>${icon('radar',20)}</div><a href="#research" class="research-feature"><div class="research-sketch"><span class="sketch-label">FIG. 01 / CONNECTOME</span><img class="brain" src="./plates/connectome.svg" width="200" height="112" alt="Synthetic model of connectivity across two hemispheres"><span class="sketch-code">SYNTHETIC MODEL</span></div><div class="research-copy"><span class="eyebrow"><i></i> IIT GANDHINAGAR</span><h3>EEG connectome<br>fingerprinting</h3><span class="research-link">Explore research ${icon('diagonal',13)}</span></div></a></aside></section>
</div>`}
export function footer(){return '<footer><span>Shreesh Patil</span><a href="#contact">Contact '+icon('diagonal',12)+'</a></footer>'}

