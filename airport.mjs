// Every drawing surface is projected from local airport coordinates (x, y, height).
const ink = '#343631', paper = '#fafaf6', metal = '#dcddd5', glass = '#939a95';
const orange = '#bc501f';
const p = ([x,y,z=0]) => [390 + .93*x - .83*y, 217 + .367*x + .414*y - .96*z];
const pair = (v) => v.map(n => +n.toFixed(2)).join(',');
const pts = (v) => v.map(q => pair(p(q))).join(' ');
const face = (v,fill=paper,stroke=ink,w=.72) => `<polygon points="${pts(v)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const line = (v,stroke=ink,w=.6,dash='') => `<polyline points="${pts(v)}" fill="none" stroke="${stroke}" stroke-width="${w}" ${dash ? 'stroke-dasharray="'+dash+'"' : ''} stroke-linejoin="round"/>`;
const flat = (x,y,w,d,z=0) => [[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]];
function box(x,y,w,d,h,z=0,colors=[paper,'#c9cbc4','#aeb2aa'],edge=.72){
  const b=flat(x,y,w,d,z), t=flat(x,y,w,d,z+h);
  return face([b[1],b[2],t[2],t[1]],colors[2],ink,edge)+face([b[2],b[3],t[3],t[2]],colors[1],ink,edge)+face(t,colors[0],ink,edge);
}
const place=(id,label,body)=>`<a class="airport-place" href="#${id}" data-place="${id}" data-label="${label}" aria-label="${label}"><title>${label}</title>${body}</a>`;
function plaque(x,y,z,id,code,label,dx=14,dy=-14){
  const [a,b]=p([x,y,z]), sx=a+dx,sy=b+dy;
  const names={about:'About',research:'Research + internships',projects:'Projects',leadership:'Leadership','ongoing-research':'Ongoing research',contact:'Contact'};
  code=code+'  /  '+names[id];
  const width=code.length*4.45+9;
  return place(id,label,`<path d="M${a} ${b} L${sx} ${sy} h6" stroke="${ink}" stroke-width=".85" fill="none"/><circle cx="${a}" cy="${b}" r="1.65" fill="${orange}"/><g transform="translate(${sx+4} ${sy})"><g class="airport-tag"><rect x="-3" y="-10" width="${width+6}" height="20" fill="transparent"/><rect y="-5.7" width="${width}" height="11.4" fill="${ink}"/><text x="4" y="2.6" font-family="monospace" font-weight="bold" font-size="7.3" fill="white">${code}</text></g></g>`);
}
// Louvres, roof seams and glass curtain walls remain attached to their host geometry.
function building(x,y,w,d,h,kind='terminal'){
  let s=face([[x+4,y+3],[x+w+11,y+4],[x+w+12,y+d+10],[x+6,y+d+10]],'#c5c8bf','none')+box(x,y,w,d,h);
  if(kind==='terminal'||kind==='concourse'){
    s+=face([[x+1,y+d+.1,2],[x+w-1,y+d+.1,2],[x+w-1,y+d+.1,h-2],[x+1,y+d+.1,h-2]],glass);
    s+=face([[x+w+.1,y+1,2],[x+w+.1,y+d-1,2],[x+w+.1,y+d-1,h-2],[x+w+.1,y+1,h-2]],'#7d8580');
    for(let i=3;i<w;i+=4.5)s+=line([[x+i,y+d+.2,2],[x+i,y+d+.2,h-2]],'#454a45',.55);
    for(let i=2;i<d;i+=4.5)s+=line([[x+w+.2,y+i,2],[x+w+.2,y+i,h-2]],'#41463f',.55);
    for(let z=6;z<h-1;z+=5)s+=line([[x,y+d+.3,z],[x+w,y+d+.3,z],[x+w+.3,y,z]],'#e9eae4',.9);
    s+=box(x-2,y-2,w+4,d+4,1.8,h,['#f1f2ed','#dedfd7','#b9bdb5']);
    // Parallel barrel vaults produce a legible shed silhouette and ribbed highlights.
    if(kind==='concourse'){
      // A folded canopy and a continuous glazed clerestory distinguish the fleet concourse.
      const fold=(u,v)=>[x+u*w,y+v*d,h+2+(v<=.46?8*v/.46:8*(1-v)/.54)];
      s+=face([fold(0,0),fold(1,0),fold(1,.46),fold(0,.46)],'#d5d9d1');
      s+=face([fold(0,.46),fold(1,.46),fold(1,1),fold(0,1)],'#f6f7ef');
      s+=face([fold(1,0),fold(1,1),fold(1,.46)],'#b8beb4');
      for(let i=2;i<w;i+=4.5)s+=line([fold(i/w,0),fold(i/w,.46),fold(i/w,1)],'#969e90',.4);
      s+=face([fold(.04,.55),fold(.96,.55),fold(.96,.70),fold(.04,.70)],'#a2aaa0',ink,.55);
      for(let i=6;i<w-4;i+=4.5)s+=line([fold(i/w,.55),fold(i/w,.70)],'#596257',.5);
      return s;
    }
    const count=Math.max(2,Math.round(w/21)), span=w/count;
    for(let i=0;i<count;i++){
      const a=x+i*span, crown=Math.min(7,span*.3);
      const roof=(u,v)=>[a+u*span,y+v*d,h+2+Math.sin(Math.PI*u)*crown];
      for(let j=0;j<8;j++){
        const l=j/8,r=(j+1)/8;
        s+=face([roof(l,0),roof(r,0),roof(r,1),roof(l,1)],['#f8f8f2','#f8f8f2','#fafaf6','#f1f2ec','#e8eae2','#d9dcd3','#c8cdc3','#b7bcb2'][j],'none');
      }
      const arch=Array.from({length:9},(_,j)=>roof(j/8,1));
      s+=face([roof(0,1),...arch,roof(1,1)],'#e9eae4',ink,.65);
      for(let yy=0;yy<=d;yy+=6)s+=line(Array.from({length:9},(_,j)=>roof(j/8,yy/d)),'#858a80',.38);
      s+=line([roof(0,0),roof(0,1)],ink,.65)+line(arch,ink,.7)+line([roof(.51,0),roof(.51,1)],'#fcfcf9',1);
    }
  }else{
    const roofH=h+1;
    s+=box(x-1,y-1,w+2,d+2,1,h);
    for(let i=2;i<w;i+=3)s+=line([[x+i,y,roofH],[x+i,y+d,roofH]],'#aeb2a8',.38);
    // Sliding doors with inlaid rails and one recessed open maintenance bay.
    for(let i=2;i<w-9;i+=12){
      const xx=x+i, color=i===14?'#5d645d':'#c8ccc4';
      s+=face([[xx,y+d+.2,1],[xx+10,y+d+.2,1],[xx+10,y+d+.2,h-2],[xx,y+d+.2,h-2]],color,ink,.5);
      for(let z=4;z<h-2;z+=3)s+=line([[xx,y+d+.3,z],[xx+10,y+d+.3,z]],'#747b72',.32);
    }
    for(let i=3;i<d-1;i+=5)s+=line([[x+w+.2,y+i,1],[x+w+.2,y+i,h-1]],'#6f766a',.45);
    for(let i=6;i<w-8;i+=18)s+=box(x+i,y+d*.3,9,5,2,roofH,['#d1d4cb','#b7bcb2','#a2a99d'],.45);
  }
  return s;
}
function bridge(x,y,w,d,h=7){
  let s=box(x+w*.62,y+d*.5,2,2,h-3)+box(x,y,w,d,3,h-3,['#eff0eb','#b1b7ad','#959d93'],.65);
  for(let i=2;i<w;i+=3)s+=line([[x+i,y+d,h-.4],[x+i,y+d,h-2.8]],'#62695f',.45);
  for(let i=2;i<d;i+=3)s+=line([[x+w,y+i,h-.4],[x+w,y+i,h-2.8]],'#62695f',.45);
  return s;
}
function tower(x,y){
  let s=box(x-8,y-8,16,16,3)+box(x-4,y-4,8,8,47,3,['#eeeeea','#d2d5cc','#a9afa4']);
  for(let z=8;z<49;z+=5)s+=line([[x-2,y+4.1,z],[x+2,y+4.1,z]],'#5e645a',.75);
  const ring=(r,z)=>Array.from({length:8},(_,i)=>[x+Math.cos(i*Math.PI/4)*r,y+Math.sin(i*Math.PI/4)*r,z]);
  const loft=(r,q,z,v,c)=>{const b=ring(r,z),a=ring(q,v);let t='';for(const i of [4,5,6,7,3,2,0,1])t+=face([b[i],b[(i+1)%8],a[(i+1)%8],a[i]],c[i%4],ink,.6);return t;};
  s+=loft(5,11,48,53,['#cdd0c8','#c8cec4','#b6bbaf','#989f94']);
  s+=loft(10.5,12.5,53,60,['#818a85','#9ea79f','#727e75','#b6bdb5']);
  s+=face(ring(13.5,61),'#f2f3ec')+box(x-3,y-2,6,4,1,61);
  s+=line([[x,y,62],[x,y,75]],ink,.85)+line([[x-2,y,70],[x+2,y,70]],ink,.6);
  return s;
}
const models={
  '787':{length:64,span:60,rad:2.94,engine:1.5,angle:.32,winglet:1.7},
  '777':{length:74,span:65,rad:3.1,engine:1.91,angle:.31,winglet:.3},
  'A320':{length:37.6,span:35.8,rad:1.98,engine:1.02,angle:.26,winglet:1.1},
  '747':{length:70.7,span:64.4,rad:3.24,engine:1.31,angle:.33,winglet:1.8}
};
function aircraft(x,y,heading,type,scale=1){
  const m=models[type],L=m.length,R=m.rad,W=m.span/2,ca=Math.cos(heading),sa=Math.sin(heading);
  const tr=([a,b,c=0])=>[x+scale*(a*ca-b*sa),y+scale*(a*sa+b*ca),scale*c];
  let shapes=[],s='';
  const surface=(v,col,edge=ink,w=.57,bias=0)=>{
    const v3=v.map(tr), depth=v3.reduce((n,[a,b,c])=>n+a*.78+b*.87+c*.36,0)/v3.length;
    shapes.push([depth+bias,face(v3,col,edge,w)]);
  };
  const mark=(v,col,w,bias=3)=>{const v3=v.map(tr);shapes.push([v3.reduce((n,[a,b,c])=>n+a*.78+b*.87+c*.36,0)/v3.length+bias,line(v3,col,w)]);};
  const H=R*1.9, nose=-L*.5;
  const wing=(sign)=>[
    [-.10*L,sign*R,H],[(m.angle-.1)*L,sign*.83*W,H+R*.55],
    [(m.angle-.045)*L,sign*W,H+R*.95+m.winglet],
    [(m.angle+.005)*L,sign*.985*W,H+R*.95+m.winglet],
    [.175*L,sign*.36*W,H+R*.16],[.19*L,sign*R,H]];
  const stabilizer=(k)=>[[.31*L,k*R*.55,H+.7],[.477*L,k*W*.36,H+1.7],[.51*L,k*W*.34,H+1.7],[.45*L,k*R*.37,H+1]];
  const shade=v=>v.map(a=>{const [aa,bb,c]=tr(a);return [aa+3+c*.21,bb+2+c*.18,0];});
  s+=face(shade([[nose,0,H],[-.39*L,-R,H],[.37*L,-R,H],[.5*L,0,H],[.37*L,R,H],[-.39*L,R,H]]),'#b3b8aa','none');
  for(const k of [-1,1])s+=face(shade(wing(k)),'#b3b8aa','none')+face(shade(stabilizer(k)),'#b3b8aa','none');
  for(const k of [-1,1]){
    const v=wing(k);
    surface(v,k===1?'#e9ebe5':'#ddddda',ink,.78);
    mark([[.09*L,k*R,H+.15],[.212*L,k*.64*W,H+R*.42],[.253*L,k*.88*W,H+R*.79]],'#737a70',.47);
    for(const vv of [.35,.52,.72]) mark([[L*(.075+vv*.15),k*W*vv,H+.65],[L*(.11+vv*.15),k*W*(vv+.04),H+.65]],'#62695f',.55);
    surface(stabilizer(k),'#dedfd8',ink,.65);
    for(const e of (type==='747'?[.38,.67]:[.38])){
      const ex=(e*m.angle-.16)*L,ey=k*W*e,r=m.engine,ez=H-r*.98;
      surface([[ex,ey,ez+r],[ex+.055*L,ey,ez+r],[ex+.07*L,ey,H+.2],[ex+.045*L,ey,H+.2]],'#a6ac9f');
      const eg=(aa,j,rr)=>[ex+aa,ey+Math.cos(j*Math.PI/5)*rr,ez+Math.sin(j*Math.PI/5)*rr];
      const len=r*3.7;
      for(let j=0;j<10;j++)surface([eg(-len*.48,j,r*.98),eg(-len*.48,j+1,r*.98),eg(len*.5,j+1,r*.7),eg(len*.5,j,r*.7)],j<5?'#e7e9e1':'#a6ac9f','#848a7f',.22);
      surface(Array.from({length:10},(_,j)=>eg(-len*.48,j,r*.98)),'#4e554e',ink,.45);
    }
  }
  // Fuselage loft. Distinct 747 upper-deck cross sections form the characteristic hump.
  const stations=[[-.5,.04],[-.483,.42],[-.45,.75],[-.39,.97],[-.31,1],[.08,1],[.25,.98],[.34,.8],[.425,.51],[.49,.14],[.505,.025]];
  const ring=(t,r,j)=>{
    const a=j*Math.PI/6;
    const hump=type==='747'&&t>=-.45&&t<=-.31?R*.62:0;
    return [t*L,Math.cos(a)*R*r,H+Math.sin(a)*R*r+(Math.sin(a)>0?hump*Math.sin(a)**2:0)+Math.max(0,t-.27)*R*2];
  };
  for(let i=0;i<stations.length-1;i++)for(let j=0;j<12;j++){
    const [a,r]=stations[i],[b,q]=stations[i+1];
    const c=['#e9ebe5','#f5f6ef','#ffffff','#ffffff','#f2f3ee','#d9dcd5','#cdd1c8','#bbbfb5','#b2b8ad','#c2c7bd','#d1d5ca','#d9dcd4'][j];
    surface([ring(a,r,j),ring(b,q,j),ring(b,q,j+1),ring(a,r,j+1)],c,c,.33);
  }
  for(const j of [0,6])mark(stations.map(([a,r])=>ring(a,r,j)), '#52594e',.5,.7);
  for(const k of [-1,1]){
    const j=k===1?0:6;
    const cockpit=[[-.464,.64,.36],[-.437,.77,.61],[-.411,.90,.57],[-.424,.88,.27]].map(([a,b,z])=>[L*a,k*b*R,H+z*R+(type==='747'?R*.42:0)]);
    surface(cockpit,'#424941','#424941',.3,2);
    for(let q=-.373;q<.28;q+=.023){
      const a=ring(q,1,j);a[2]+=R*.29;
      mark([a,[a[0]+.45,a[1],a[2]]],'#41483f',.64,1.7);
    }
  }
  surface([[.251*L,0,H+R*.69],[.397*L,0,H+R*3.6],[.453*L,0,H+R*3.7],[.47*L,0,H+R*.61]],'#c0c5ba',ink,.74,1);
  mark([[.416*L,0,H+R*3.16],[.423*L,0,H+R*1.28]],'#757b70',.45);
  shapes.sort((a,b)=>a[0]-b[0]).forEach(([,shape])=>s+=shape);
  return s;
}
export function aircraftPlate(type){
  const geometry=aircraft(0,0,2.72,type,2);
  const vertices=[...geometry.matchAll(/points="([^"]+)"/g)].flatMap(match=>match[1].split(' ').map(v=>v.split(',').map(Number)));
  const xs=vertices.map(v=>v[0]),ys=vertices.map(v=>v[1]);
  const left=Math.min(...xs)-12,top=Math.min(...ys)-13,width=Math.max(...xs)-left+12,height=Math.max(...ys)-top+13;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${left} ${top} ${width} ${height}" role="img" aria-label="${type} airframe"><g>${geometry}</g></svg>`;
}
function tug(x,y,w=6){
  return box(x,y,w,2.6,1.5,0,['#f2f2eb','#b4b9af','#949c8e'],.48)+box(x+.7,y+.2,w*.3,2.2,1.5,1.5,['#e1e4da','#869083','#697361'],.43);
}
export function airport(){
  let base='',objects=[],labels='';
  const add=(x,y,s)=>objects.push([.78*x+.87*y,s]);
  // The airfield extends beyond the camera in every direction.
  base+=face(flat(-2200,-2200,4400,4400),'#e9e9e5','none');
  for(let v=-1200;v<=1200;v+=32){
    base+=line([[v,-1200],[v,1200]],'#cbcbc7',.45)+line([[-1200,v],[1200,v]],'#cbcbc7',.45);
  }
  for(const y of [-219,247]){
    base+=face(flat(-1200,y,2400,14),'#c4c4bd','none');
    base+=line([[-1200,y+7],[1200,y+7]],'#fafafa',.85,'9 7');
  }
  for(const [x,y,w,d,h] of [[-368,-281,82,29,14],[-235,-296,39,46,12],[-62,-288,75,33,17],[153,-284,88,38,14],[302,-292,42,40,13]]){
    add(x,y,building(x,y,w,d,h,'shed'));
    for(let j=0;j<3;j++)add(x+9*j,y+d+6,tug(x+9*j,y+d+6));
  }
  for(const [x,y,r] of [[45,-273,15],[79,-275,15],[62,-309,13]]){
    const ring=(z)=>Array.from({length:32},(_,i)=>[x+r*Math.cos(i*Math.PI/16),y+r*Math.sin(i*Math.PI/16),z]);
    const lower=ring(0),upper=ring(16);
    let tank='';
    for(let i=0;i<32;i++)tank+=face([lower[i],lower[(i+1)%32],upper[(i+1)%32],upper[i]],'#d6d6d2','none');
    tank+=face(upper,'#ededeb',ink,.65)+line([upper[3],lower[3]],ink,.55);
    add(x,y,tank);
  }
  base+=face(flat(-305,-178,635,302),'#eeefe9','#b4b9ac',.7);
  // Expansion joints, painted traffic lanes and apron stand lead-in markings.
  for(let x=-300;x<330;x+=22)base+=line([[x,-177],[x,124]],'#cacfc3',.4);
  for(let y=-174;y<124;y+=21)base+=line([[-305,y],[330,y]],'#cacfc3',.4);
  base+=face(flat(-1200,128,2400,51),'#60655d',ink,1);
  for(const y of [131,176])base+=line([[-1200,y],[1200,y]],'#f4f5ed',1.05);
  base+=line([[-1200,153.5],[1200,153.5]],'#fbfbf4',1.65,'15 13');
  for(const x of [-262,230])for(let i=0;i<8;i++)base+=face(flat(x,134+i*5,15,2),'#f0f1e9','none');
  const runwayText=(x,y,t)=>{const [a,b]=p([x,y,0]);return `<text transform="matrix(.93 .367 -.83 .414 ${a} ${b})" fill="#f5f5ed" font-family="monospace" font-weight="900" font-size="15">${t}</text>`;};
  base+=runwayText(-237,151,'09')+runwayText(209,151,'27');
  for(const y of [-145,99]){
    base+=face(flat(-330,y,695,13),'#d7dbd0','none')+line([[-330,y+6.5],[365,y+6.5]],'#9a9676',.9);
    for(const d of [1,12])base+=line([[-330,y+d],[365,y+d]],'#b0b4a7',.45);
  }
  for(const x of [-187,152]){
    base+=face([[x-5,130],[x+13,102],[x+29,102],[x+11,130]],'#d7dbd0','none')+line([[x+3,129],[x+14,112],[x+20,106],[x+31,105.5]],'#8f8e6c',1);
  }
  for(const [x,y,k] of [[-203,-63,1],[-95,50,1],[24,-94,-1],[137,48,1],[218,-62,-1],[-179,26,1]]){
    base+=line([[x-23,y-18*k],[x+22,y-18*k],[x+22,y+18*k],[x-23,y+18*k]],'#b2afa1',.75,'3 2');
    base+=line([[x+36,y],[x-26,y]],'#bca68d',.8)+line([[x-21,y-3],[x-21,y+3]],'#a18f74',1.1);
  }
  const buildingAt=(id,label,x,y,w,d,h,type,extra='')=>add(x+w/2,y+d/2,place(id,label,building(x,y,w,d,h,type)+extra));
  buildingAt('leadership','T04 / Leadership',-225,-139,65,32,19,'shed');
  buildingAt('research','T02 / Research and experience',-106,-117,87,34,23,'terminal',bridge(-68,-84,6,16,8)+bridge(-68,-68,20,5,8));
  buildingAt('ongoing-research','H01 / Ongoing research',99,-147,79,50,32,'shed');
  buildingAt('about','T01 / About',-154,-42,106,37,22,'terminal');
  buildingAt('projects','T03 / Projects',-45,-35,104,36,19,'concourse');
  add(-15,-1,place('projects','T03 / Aircraft gates',bridge(-40,-6,96,7,9)+bridge(-27,0,7,20,9)+bridge(-27,16,17,5,9)+bridge(33,0,6,19,9)+bridge(33,16,15,5,9)));
  add(-129,4,place('about','T01 / Boarding bridges',bridge(-145,-5,7,27,9)+bridge(-145,16,25,6,8)+bridge(-80,-5,7,15,9)+bridge(-80,6,18,5,8)));
  add(-235,-45,place('contact','ATC / Contact',tower(-235,-45)));
  buildingAt('contact','ATC / Ground operations',-263,-45,24,22,8,'shed');
  const jets=[
    ['proscript','Boeing 787 Dreamliner / Proscript',-93,54,.17,'787',1.27],
    ['filevault','Boeing 777 / FileVault',40,50,Math.PI-.36,'777',1.35],
    ['argus','Airbus A320 / Argus',-201,33,2.5,'A320',1.4],
    ['radiance','Boeing 747 / Radiance',179,-48,-2.58,'747',1.29]
  ];
  for(const [id,label,x,y,a,type,scale] of jets)add(x,y,place(id,label,aircraft(x,y,a,type,scale)));
  // Independent taxi and service traffic stays clear of parked inspection targets.
  add(260,153,'<g class="taxi-flight" aria-hidden="true">'+aircraft(-255,153,Math.PI,'787',1.12)+'</g>');
  add(0,100,'<g class="service-run" aria-hidden="true">'+tug(-132,102,8)+tug(-142,102,6)+'</g>');
  for(const [x,y] of [[-183,-66],[-56,39],[-66,43],[83,16],[81,21],[164,-78],[173,-76],[-128,31],[-174,-95],[7,-68],[71,-22]]){
    add(x,y,tug(x,y));
  }
  for(const [x,y] of [[-182,8],[-167,-77],[95,64],[87,-65],[184,-95]]){
    add(x,y,line([[x,y],[x+8,y+6]],'#b9bfb1',1.2)+line([[x,y],[x,y,18]],ink,.75)+line([[x-3,y,18],[x+3,y,18]],ink,1.35));
  }
  for(const [x,y,z,id,code,label,dx,dy] of [
    [-207,-118,20,'leadership','T04','T04 / Leadership',-32,-26],
    [-72,-97,26,'research','T02','T02 / Research and experience',15,-21],
    [-104,-20,24,'about','T01','T01 / About',-63,-16],
    [23,-19,23,'projects','T03','T03 / Projects',22,-23],
    [146,-125,34,'ongoing-research','H01','H01 / Ongoing research',13,-20],
    [-235,-45,64,'contact','ATC','ATC / Contact',-58,-17]
  ])labels+=plaque(x,y,z,id,code,label,dx,dy);
  objects.sort((a,b)=>a[0]-b[0]);
  return `<svg class="airport-svg" xmlns="http://www.w3.org/2000/svg" viewBox="45 -30 690 440" role="group" aria-label="Interactive axonometric airport masterplan"><title>Shreesh Patil airport masterplan</title><desc>Select a building or aircraft to inspect its portfolio destination.</desc><g class="airport-world">${base}${objects.map(o=>o[1]).join('')}${labels}</g></svg>`;
}
