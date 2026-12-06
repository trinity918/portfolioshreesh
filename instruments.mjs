// Each plate is generated at build time so its geometry and controls work offline.
const ink = '#26332f';
const accent = '#ad3d26';
const num = value => Number(value.toFixed(2));
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
function path(d, fill='none', stroke=ink, width=1, extra='') {
  return '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round" '+extra+'/>';
}
function line(x,y,X,Y,color=ink,width=1,extra='') {return path('M'+[x,y]+'L'+[X,Y],'none',color,width,extra)}
function circle(x,y,r,fill='white',stroke=ink,width=1){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'"/>'}
function labels(x,y,str,size=10, color=ink, anchor='start'){return '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" fill="'+color+'" font-family="ui-monospace,Consolas,monospace" font-size="'+size+'">'+escape(str)+'</text>'}
function drawing(id, body, title){
  const grid=id+'-grid';
  const role=id.startsWith('ins-hangar-')?'group':'img';
  return '<svg class="ins-drawing" viewBox="0 0 640 270" role="'+role+'" aria-label="'+escape(title)+'"><defs><pattern id="'+grid+'" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#cdd4ca" stroke-width=".58"/></pattern></defs><rect width="640" height="270" fill="#f7f8f2"/><rect width="640" height="270" fill="url(#'+grid+')"/>'+body+'</svg>';
}
function electrodes(n=129) {
  return Array.from({length:n},(_,i)=>{
    const r=Math.sqrt((i+.5)/n), a=i*2.39996;
    return [num(75*r*Math.cos(a)),num(91*r*Math.sin(a))];
  });
}
const networkPoints=electrodes(24);
function networkWeight(i,j){
  if(i===j)return 100;
  const low=Math.min(i,j),high=Math.max(i,j);
  const [x,y]=networkPoints[low],[X,Y]=networkPoints[high];
  if(Math.hypot(x-X,y-Y)>108 || (low+2*high)%3!==0)return 0;
  return Math.round(25+(Math.sin(17*low+high)+1)*35);
}
function cap(cx,cy,network) {
  let out=path('M'+(cx-9)+' '+(cy-88)+'l9 -12 9 12','none',ink,1.3);
  out+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="79" ry="94" fill="#f5f6ee" stroke="'+ink+'"/>';
  const points=network?networkPoints:electrodes();
  if(network) points.forEach(([x,y],i)=>{
    for(let j=i+1;j<points.length;j++){
      const [X,Y]=points[j], weight=networkWeight(i,j);
      if(weight)out+=line(cx+x,cy+y,cx+X,cy+Y,weight>80?accent:'#86958b',weight>80?1.3:.85,'data-link-weight="'+weight+'"');
    }
  });
  points.forEach(([x,y],i)=>{out+=circle(cx+x,cy+y,network?2.8:1.55,i%9===0?accent:ink,'none')});
  return out;
}
function trace(x,y,w,count,clean) {
  let out='';
  for(let c=0;c<count;c++) {
    const top=y+c*24;
    out+=line(x,top,x+w,top,'#b9c2b6',.65);
    let d='';
    for(let i=0;i<=w;i+=1.5){
      const t=i*.098, artifact=clean?0:18*Math.exp(-((i/w-.49)**2)/.00055);
      const v=3*Math.sin(t+c)+2.5*Math.sin(t*2.83+c*.3)+2*Math.sin(t*.6+c*1.7)+(clean?0:2.3*Math.sin(t*9+c))-artifact;
      d+=(i?'L':'M')+num(x+i)+','+num(top+v);
    }
    out+=path(d,'none',c===0?accent:ink,.95);
  }
  return out;
}
function matrix(x,y,scale,shift=0){
  let out='';
  for(let r=0;r<16;r++)for(let c=0;c<16;c++){
    const min=Math.min(r,c),max=Math.max(r,c);
    const v=r===c?31:Math.round(225-(Math.cos(min*2.18+max+shift)*.5+.5)*66-(Math.floor(c/4)===Math.floor(r/4)?77:0));
    out+='<rect x="'+(x+c*scale)+'" y="'+(y+r*scale)+'" width="'+scale+'" height="'+scale+'" fill="rgb('+v+','+(v+5)+','+v+')"/>';
  }
  return out;
}
function connectivityMatrix(x,y){
  let out='<rect x="'+x+'" y="'+y+'" width="168" height="168" fill="#e3e8dd"/>';
  for(let r=0;r<24;r++)for(let c=0;c<24;c++){
    const w=networkWeight(r,c);
    if(!w)continue;
    const v=Math.round(224-w*1.95);
    out+='<rect x="'+(x+7*c)+'" y="'+(y+7*r)+'" width="7" height="7" fill="rgb('+v+','+(v+6)+','+v+')" data-link-weight="'+w+'"/>';
  }
  return out;
}
const researchNames=['Raw EEG','Preprocessing','Artifact removal','Spectral analysis','Functional connectivity','Connectome construction','Subject identification'];
const researchNotes=[
  'The recordings span 129 channels. This procedural scalp layout and these example time series illustrate how samples from many sensors enter the pipeline.',
  'Filtering changes the frequency content of the signal. Re-referencing expresses each channel relative to a shared reference.',
  'Independent component analysis helps isolate artifacts. Compare the coincident deflection across channels with the illustrative cleaned traces.',
  'A spectral representation describes how signal power varies with frequency. The plotted curves illustrate the change of representation.',
  'Pairwise estimates describe relationships between channels. Matrix rows and columns identify sensors. Dark cells indicate stronger simulated relationships.',
  'A connectome represents sensors as nodes and estimated relationships as edges. The matrix and network encode relationships in different forms.',
  'Connectivity features can be compared across recordings to identify an individual. Reported identification accuracy was 94.3% within the evaluated HBN cohort.'
];
function eeg(i) {
  let a='',l='',r='';
  if(i===0){a=cap(150,146,false)+trace(316,81,291,6,false); l='129-SENSOR ARRAY';r='MULTICHANNEL TIME SERIES'}
  if(i===1||i===2){a=trace(28,83,255,6,false)+trace(350,83,252,6,true);l='INPUT / RAW';r=i===1?'OUTPUT / FILTERED':'OUTPUT / ARTIFACT REMOVED';
    if(i===2)a+=path('M139 58v172h25V58Z','#ad3d2615',accent,.7,'stroke-dasharray="3 3"');
  }
  if(i===3){
    l='TIME DOMAIN';r='FREQUENCY DOMAIN';a=trace(28,83,255,6,true);
    a+=path('M353 67V219H608','none',ink);
    for(let c=0;c<4;c++){
      let d='';
      for(let x=0;x<247;x+=2){
        const y=211-90*Math.exp(-x/(41+c*4))-50*Math.exp(-((x-54-c*4)**2)/130)-14*Math.exp(-((x-115)**2)/160)-c*3-2*Math.sin(x*.35+c);
        d+=(x?'L':'M')+[353+x,num(y)];
      }
      a+=path(d,'none',c===0?accent:'#596b5f',1.4);
    }
    a+=labels(607,236,'FREQUENCY →',9,ink,'end');
  }
  if(i===4||i===5){l=i===4?'SENSOR RELATIONSHIPS':'CONNECTIVITY MATRIX';r=i===4?'PAIRWISE ESTIMATES':'NETWORK TOPOLOGY';a=i===4?cap(150,146,true)+connectivityMatrix(388,58):connectivityMatrix(72,58)+cap(474,146,true);}
  if(i===6){l='REFERENCE RECORDING';r='COMPARISON RECORDINGS';a=matrix(80,65,9)+matrix(362,64,5,1.8)+matrix(476,64,5,.12)+labels(402,166,'SUBJECT B',10,ink,'middle')+labels(516,166,'SUBJECT A',10,accent,'middle')+path('M477 177H557','none',accent,2)+labels(152,230,'SUBJECT A',10,ink,'middle');}
  return labels(24,28,l)+labels(343,28,r)+line(320,45,320,237,'#95a298',.7,'stroke-dasharray="4 5"')+a;
}
function box(x,y,w,h,title,sub,sel) {
  const c=sel?accent:ink;
  return path('M'+[x,y]+'h'+w+'v'+h+'h-'+w+'Z',sel?'#fff1df':'#f9faf5',c,sel?1.8:1)+labels(x+w/2,y+h*.46,title,12,c,'middle')+labels(x+w/2,y+h*.73,sub,9,c,'middle');
}
function arrow(x,y,X,Y,on=false) {
  const c=on?accent:'#7d897e',theta=Math.atan2(Y-y,X-x);
  return line(x,y,X,Y,c,on?1.8:1)+path('M'+[X-7*Math.cos(theta-.45),Y-7*Math.sin(theta-.45)]+'L'+[X,Y]+'L'+[X-7*Math.cos(theta+.45),Y-7*Math.sin(theta+.45)],'none',c,1.4);
}
const vaultNames=['First upload','Repeated upload','Indexed retrieval','Cloud deployment'];
const vaultNotes=[
  'The application hashes the incoming bytes with SHA-256. New content requires a blob and a metadata record.',
  'Matching content resolves to the existing blob. The metadata path can reference stored content without writing redundant bytes.',
  'PostgreSQL uses B-tree indexes for metadata lookups with O(log n) lookup complexity. The matching record identifies the stored content.',
  'GitHub Actions and Cloud Build automate deployment. Cloud Run hosts the application, Cloud SQL hosts PostgreSQL, and Secret Manager supplies secrets under least-privilege IAM.'
];
function vault(i) {
  if(i===3)return box(24,92,119,57,'GitHub Actions','CI/CD',true)+arrow(143,120,178,120,true)+box(178,92,118,57,'Cloud Build','BUILD',true)+arrow(296,120,333,120,true)+box(334,92,109,57,'Cloud Run','APPLICATION',true)+arrow(443,115,489,77,true)+box(489,46,129,56,'Cloud SQL','POSTGRESQL',true)+arrow(489,178,443,135)+box(489,150,129,56,'Secret Manager','SECRETS',false)+labels(334,225,'ACCESS BOUNDARY / LEAST-PRIVILEGE IAM',10);
  const retrieval=i===2;
  return box(17,104,113,58,retrieval?'Request':'Upload',retrieval?'FILE ID':'FILE BYTES',true)
    +arrow(130,133,162,133,true)+box(162,104,110,58,retrieval?'Lookup':'SHA-256',retrieval?'INDEX QUERY':'CONTENT HASH',true)
    +arrow(272,133,305,133,true)+box(305,104,125,58,retrieval?'PostgreSQL':'Deduplication',retrieval?'B-TREE INDEX':'HASH MATCH?',true)
    +arrow(430,121,483,72,i===0||retrieval)+box(484,43,136,57,'Blob storage',i===1?'EXISTING BLOB':retrieval?'READ CONTENT':'WRITE BYTES',i!==1)
    +arrow(430,144,483,194,!retrieval)+box(484,166,136,57,'Metadata',i===1?'REFERENCE BLOB':'FILE RECORD',!retrieval)
    +labels(18,240,i===1?'MATCH / REUSE STORED CONTENT':retrieval?'READ / RESOLVE STORED CONTENT':'MISS / STORE NEW CONTENT',10,accent);
}
const experienceNames=['Backend services','Workflow inspection','Deployment readiness'];
const experienceNotes=[
  'At Transpure I worked on the Java and Spring Boot backend of an online form generation platform.',
  'JUnit and Postman helped me validate seven end-to-end workflows. Each inspection marker stands for one workflow. Individual workflow names were not supplied.',
  'Testing complete user journeys showed how failures can emerge when individual components operate together.'
];
function inspection(i) {
  let out=box(24,66,144,55,'Form platform','USER WORKFLOW',i===0)+arrow(168,94,213,94,i===0)+box(213,66,154,55,'Spring Boot','JAVA BACKEND',i===0)+arrow(367,94,417,94,i>0)+box(417,66,192,55,'JUnit / Postman','INSPECTION TOOLS',i>0);
  out+=line(513,121,513,157)+line(70,157,570,157);
  for(let j=0;j<7;j++){
    const x=70+j*83;out+=line(x,157,x,183)+circle(x,198,15,i>0?'#f4eada':'white',i>0?accent:ink)+labels(x,201,String(j+1).padStart(2,'0'),10,ink,'middle');
  }
  return out+labels(24,245,'SEVEN END-TO-END WORKFLOWS',10);
}
const scriptNames=['Document intake','Evidence retrieval','Rule checks','Evaluation'];
const scriptNotes=[
  'GPT-4o Vision handles OCR in this evidence-first prescription prototype. The extracted text enters the retrieval and checking workflow.',
  'The evidence collection contains 2,045 OpenFDA labels, 3,040 interactions and 346 adverse events. FAISS supports retrieval.',
  'Seven rule checks contribute to the prototype. The model options include GPT-4o-mini and Llama 3.1 served with vLLM.',
  'Across 20 test cases, the proportion of evidence-backed recommendations rose from 36% to 100%. This evaluation measures evidence support.'
];
function proscript(i){
  if(i===3)return labels(42,60,'EVIDENCE-BACKED RECOMMENDATIONS')+
    labels(40,110,'BASELINE')+path('M155 90h422v27H155Z','#e5e8df','none')+path('M155 90h152v27H155Z',ink,'none')+labels(315,109,'36%')+
    labels(40,177,'PROTOTYPE')+path('M155 156h422v27H155Z',accent,'none')+labels(567,175,'100%',12,'white','end')+labels(42,230,'EVALUATION SET / 20 CASES');
  let out='';
  for(let j=0;j<3;j++)out+=box(25,27+j*78,169,52,['OpenFDA labels','Interactions','Adverse events'][j],['2,045','3,040','346'][j],i===1)+arrow(194,53+j*78,245,128,i===1);
  return out+box(245,99,124,59,'FAISS','RETRIEVAL',i===1)+arrow(369,128,440,128,true)+box(441,100,162,59,'Evidence review','7 RULE CHECKS',i===2)+box(269,194,149,52,'GPT-4o Vision','DOCUMENT OCR',i===0)+arrow(418,220,509,159,i===0);
}
const argusNames=['Market feeds','Rule detection','Advisory ML','Signed audit','Delivery'];
const argusNotes=[
 'Each Go ingestor normalizes its venue’s depth and trade events. Binance aligns buffered U/u updates with a REST snapshot; OKX checks sequence continuity and CRC32 checksums. Gaps trigger resynchronization. Prices and sizes use fixed-point integers.',
 'Symbol-sharded Go detectors consume md.<symbol> events. Sliding-window state machines track five footprints. Cooldowns limit repeated spoofing and layering notifications while preserving the underlying observations.',
 'On features.<symbol>, an optional Python Isolation Forest scores unusual order flow. Its alerts.ml stream reaches the dashboard independently of the signed rule history.',
 'The detector writes each rule alert to a SHA-256 hash chain before publishing alerts.rule. Ed25519 signatures bind periodic Merkle checkpoints. An independent verifier recomputes the hashes and verifies the signatures.',
 'The API subscribes to rule and ML alerts and exposes the WebSocket dashboard, /api/audit/verify and /metrics. The single-binary demo and distributed NATS stack use the same detectors.'
];
function argusFlow(i){
 const nodes=[[14,96,114,'Venue feeds','Binance / OKX'],[167,96,122,'Detector','Go · per symbol'],[333,20,126,'ML scorer','Python · advisory'],[333,168,126,'Audit chain','SHA-256 · Ed25519'],[506,96,120,'API + WebSocket','alerts / verify']];
 let out=arrow(128,125,164,125,i===1)+arrow(289,111,332,54,i===2)+arrow(289,143,332,190,i===3)+arrow(460,51,504,106,i===4)+arrow(460,191,504,146,i===4);
 nodes.forEach(([x,y,w,title,sub],j)=>{out+=box(x,y,w,57,title,sub,i===j)});
 return out;
}
const hangarNames=['Research question','Framework','Precision & adapters','Evaluation','Proposed studies'];
const hangarNotes=[
  'The blueprint poses the research question. When two client scores nearly tie, can the approximation error in CKKS change which update is selected?',
  'The fuselage represents the shared framework for cryptographic operations, global aggregation and model evaluation. The same experimental structure supports five aggregation rules.',
  'Two assemblies represent the precision and adapter studies. One examines score margins and selective higher-precision recomputation. The other examines the geometry of LoRA and QLoRA updates.',
  'The inspection stage represents the evaluation design. Writer-, speaker- and participant-level clients provide natural heterogeneity. Controlled IID and Dirichlet-based non-IID partitions provide comparison conditions.',
  'The final drawing illustrates proposed extensions: conversational fine-tuning with WildChat-1M and clinical-domain validation with CAP Sleep. Both remain proposed experiments.'
];
function hangar(stage){
  const base=stage===4?354:307;
  function p(x,y,z=0){return [num(base+x*.87-y*.72),num(169+x*.285+y*.35-z*.85)]}
  const L=(a,b,c=ink,w=1,extra='')=>line(...p(...a),...p(...b),c,w,extra);
  const poly=(pts,fill,stroke=ink,w=1)=>path('M'+pts.map(a=>p(...a).join(',')).join('L')+'Z',fill,stroke,w);
  let out=poly([[-193,-102],[190,-102],[190,111],[-193,111]],'#eef1e9','#809083');
  for(let x=-175;x<191;x+=25)out+=L([x,-100],[x,110],'#c4cec2',.7);
  for(let y=-90;y<111;y+=25)out+=L([-191,y],[188,y],'#c4cec2',.7);
  // Raised overhead runway with a moving trolley and twin hoist lines.
  for(const x of [-163,111]){
    out+=L([x,-88],[x,-88,101],ink,2)+L([x,-82],[x,-82,101],ink,1);
    for(let z=0;z<95;z+=17)out+=L([x,-88,z],[x,-82,z+13],'#879386',.7);
  }
  out+=poly([[-169,-90,99],[118,-90,99],[118,-90,107],[-169,-90,107]],'#ced6c8');
  for(let x=-160;x<110;x+=19)out+=L([x,-90,99],[x+14,-90,107],ink,.65);
  out+=poly([[-24,-96,99],[-6,-96,99],[-6,-80,99],[-24,-80,99]],'#939e90')+L([-19,-86,96],[-19,-86,53])+L([-13,-86,96],[-13,-86,53])+L([-19,-86,53],[-13,-86,50]);
  // Service platforms with cross bracing.
  for(const [x,y] of [[-102,39],[47,-47]]){
    out+=poly([[x,y,18],[x+34,y,18],[x+34,y+12,18],[x,y+12,18]],'#c9d1c3');
    for(const dx of [0,34])for(const dy of [0,12])out+=L([x+dx,y+dy],[x+dx,y+dy,25]);
    out+=L([x,y+12,25],[x+34,y+12,25])+L([x,y+12,2],[x+34,y+12,17])+L([x+34,y+12,2],[x,y+12,17]);
  }
  // An articulated floor-mounted arm reaches across the fixture table.
  out+=poly([[-8,58],[13,58],[13,78],[-8,78]],'#bbc5b4');
  const pivot=[4,66,5],elbow=[-8,66,26],wrist=[-29,58,20],tip=[-33,57,13];
  for(const [a,b,w] of [[pivot,elbow,5],[elbow,wrist,4],[wrist,tip,2]]){
    out+=L(a,b,ink,w+1.4)+L(a,b,'#dbe0d4',w);
    out+=circle(...p(...a),w*.72,'#ecefe7',ink,.8);
  }
  for(const [dx,dy] of [[0,0],[24,0],[0,12],[24,12]])out+=L([-67+dx,56+dy],[-67+dx,56+dy,13]);
  out+=poly([[-69,54,13],[-40,54,13],[-40,71,13],[-69,71,13]],'#d1dac9');
  out+=poly([[-66,56,14],[-54,56,14],[-54,56,22],[-66,56,22]],'#657564')+L([-65,58,14],[-51,58,14]);
  const fz=stage===0?1:17, diverge=stage===2?14:0;
  const stations=[[-127,.7],[-118,5],[-103,9],[-81,12],[-60,13],[-38,13],[-16,13],[6,13],[28,13],[50,13],[72,12],[92,10],[108,7],[119,3],[123,.8]];
  function ring(x,r,j){const a=j*Math.PI/8;return [x,r*Math.cos(a),fz+r*Math.sin(a)]}
  if(stage!==1)for(const sign of [-1,1]){
    const o=sign*diverge;
    out+=poly([[-23,sign*7+o,fz],[-38,sign*18+o,fz],[22,sign*107+o,fz+3],[34,sign*109+o,fz+5],[16,sign*31+o,fz],[39,sign*8+o,fz]],stage===0?'none':'#e5eadf');
    out+=poly([[84,sign*4,fz],[101,sign*40,fz+2],[111,sign*41,fz+3],[107,sign*4,fz]],stage===0?'none':'#e2e7da');
    if(stage>=2)out+=poly([[-24,sign*43+o,fz-3],[-17,sign*48+o,fz-3],[6,sign*48+o,fz-5],[9,sign*42+o,fz-5],[4,sign*38+o,fz-4],[-18,sign*38+o,fz-3]],'#c6d0bd');
  }
  if(stage>=2){
    for(let k=stations.length-2;k>=0;k--){
      const [x,r]=stations[k],[X,R]=stations[k+1];
      for(let j=8;j>=0;j--)out+=poly([ring(x,r,j),ring(X,R,j),ring(X,R,j+1),ring(x,r,j+1)],j<3?'#d3ddce':'#f0f3ed','#8f9a8d',.35);
    }
    out+=poly([[75,0,fz+9],[102,0,fz+45],[111,0,fz+47],[107,0,fz+8]],'#e2e8dc');
    for(let x=-87;x<71;x+=7){const [X,Y]=p(x,10,fz+5);out+=circle(X,Y,1.12,ink,'none');}
    for(const [x,y] of [[-76,0],[18,7],[19,-7]]){out+=L([x,y,fz-9],[x,y,1]);const [X,Y]=p(x,y,1);out+=circle(X,Y,2.5,ink,'none');}
  }else{
    for(const [x,r] of stations)out+=poly(Array.from({length:16},(_,j)=>ring(x,r,j)),'none',stage===0?'#748679':ink,.9);
    for(let j=0;j<16;j+=2)out+=path('M'+stations.map(([x,r])=>p(...ring(x,r,j)).join(',')).join('L'),'none',ink,.8);
  }
  if(stage===3)out+=poly([[-143,-62],[141,-62],[141,65],[-143,65]],'none',accent,1.4);
  const name=['STATION GRID','FRAME ASSEMBLY','ENGINE / WING FIT','INSPECTION BAY','ROLLOUT LANE'][stage];
  function callout(key,title,anchor,x,y){
    const [ax,ay]=p(...anchor);
    const right=x>ax,w=key==='fuselage'?79:65,edge=right?x:x+w;
    return '<g class="ins-part" aria-label="Inspect '+title.toLowerCase()+'" data-part="'+key+'">'+path('M'+[ax,ay]+'L'+[edge+(right?-9:9),y+11]+'H'+edge,'none',accent,.85)+circle(ax,ay,2.2,accent,'none')+path('M'+[x,y]+'h'+w+'v22h-'+w+'Z','#fcfcf5',accent,1)+labels(x+w/2,y+14,title,10,accent,'middle')+'</g>';
  }
  out+=callout('fuselage','FUSELAGE',[-65,2,fz+9],58,77)+callout('wing','WING',[18,-67-diverge,fz],494,68)+callout('engine','ENGINE',[-13,44+diverge,fz-4],95,205);
  return out+labels(21,28,'H01 / ASSEMBLY FLOOR',10)+labels(619,247,name,10,accent,'end');
}
const skillGroups=[
  ['Programming',['Java','Python','OOP','C++','JavaScript','TypeScript']],
  ['Backend',['Spring Boot','FastAPI','Node.js','Express.js','REST APIs']],
  ['Frontend',['React.js','JavaScript','TypeScript']],
  ['Databases',['MySQL','SQL','PostgreSQL','MongoDB']],
  ['Cloud',['Docker','Google Cloud','Microsoft Azure']],
  ['AI & research',['MNE-Python','FAISS','EfficientNet','OpenAI models']],
  ['Developer tooling',['Git','GitHub','Docker']]
];
const skillNotes=[
  'Proficient in Java, Python and object-oriented programming. Comfortable with C++, JavaScript and TypeScript.',
  'Comfortable building services with Spring Boot, FastAPI, Node.js, Express.js and REST APIs.',
  'Comfortable building interfaces with React.js, JavaScript and TypeScript.',
  'Proficient in MySQL. Comfortable with SQL, PostgreSQL and MongoDB.',
  'Comfortable with Docker, Google Cloud Platform and Microsoft Azure.',
  'Research and project applications include MNE-Python for EEG analysis, FAISS for retrieval, EfficientNet for image features and OpenAI models for OCR and generation.',
  'Comfortable using Git, GitHub and Docker.'
];
function skills(i){
  const [name,items]=skillGroups[i],xs=items.map((_,j)=>Math.round(50+j*536/Math.max(1,items.length-1)));
  let out=box(224,35,192,58,name,i===5?'PROJECT APPLICATIONS':'ENGINEERING SYSTEMS',true);
  out+=line(320,93,320,125)+line(xs[0],125,xs.at(-1),125);
  items.forEach((t,j)=>{out+=line(xs[j],125,xs[j],164)+circle(xs[j],172,6,'#f7f8ef',accent,1.4)+labels(xs[j],199,t,11,ink,'middle');});
  return out;
}
const plates={
  research:{title:'EEG signal inspection',tag:'Synthetic illustration · illustrative signals and relationships',names:researchNames,notes:researchNotes,draw:eeg},
  experience:{title:'Workflow inspection',tag:'Transpure / systems inspection',names:experienceNames,notes:experienceNotes,draw:inspection},
  filevault:{title:'Storage architecture',tag:'FileVault / request paths',names:vaultNames,notes:vaultNotes,draw:vault},
  proscript:{title:'Prescription evidence pipeline',tag:'ProScript / system schematic',names:scriptNames,notes:scriptNotes,draw:proscript},
  argus:{title:'Follow a market event',tag:'Streaming architecture / Go + Python',names:argusNames,notes:argusNotes,draw:argusFlow},
  radiance:{
    title:'Radiance architecture',tag:'Four services / shared Python runtime',
    names:['Skin Analysis Gateway','Recommendation Engine','History Service','Intelligent Chat Assistant'],
    notes:[
      'The Skin Analysis Gateway accepts a facial image. MediaPipe extracts facial features, and the cached analysis models classify skin type and identify visible concerns.',
      'The Recommendation Engine combines the skin profile with ingredient-level product vectors. Cosine similarity ranks formulations; compatibility and allergy rules refine the shortlist.',
      'The History Service stores earlier analyses and recommendations so the platform can use them for future personalization.',
      'The Intelligent Chat Assistant provides ingredient insights, compatibility checks and skincare guidance.'
    ],
    draw(i){
      const blocks=[[40,36,'Skin analysis','image to skin profile'],[360,36,'Recommendations','profile + ingredients'],[40,168,'History','analyses + shortlists'],[360,168,'Chat assistant','ingredient guidance']];
      return arrow(259,67,357,67,i===1)+arrow(150,99,150,165,i===2)+arrow(470,99,470,165,i===3)+blocks.map(([x,y,title,sub],j)=>box(x,y,220,62,title,sub,j===i)).join('');
    }
  },
  hangar:{title:'Explore the research design',tag:'Ongoing work / interactive assembly',names:hangarNames,notes:hangarNotes,draw:hangar},
  skills:{title:'Engineering inventory',tag:'Skills / working proficiency',names:skillGroups.map(x=>x[0]),notes:skillNotes,draw:skills}
};
let serial=0;
export function instrument(name){
  const plate=plates[name];
  if(!plate)return '';
  const id='ins-'+name+'-'+(++serial), nameAttr=id+'-stage';
  const choices=plate.names.map((label,i)=>'<input class="ins-choice ins-r'+i+'" type="radio" name="'+nameAttr+'" id="'+id+'-r'+i+'" aria-controls="'+id+'-p'+i+'"'+(i?'':' checked')+'>').join('');
  const tabs=plate.names.map((label,i)=>'<label class="ins-tab ins-t'+i+'" for="'+id+'-r'+i+'">'+escape(label)+'</label>').join('');
  const pages=plate.names.map((label,i)=>{
    const lens=name==='research'&&(i===4||i===5)?'<label class="ins-lens" hidden>Link display threshold <input type="range" min="0" max="100" value="0" step="5" aria-label="Illustrative network link threshold"><output>0%</output></label>':'';
    const zoom='<button type="button" class="ins-zoom" aria-pressed="false" hidden>Enlarge diagram</button>';
    const detail=name==='hangar'?'<p class="ins-part-detail" role="status" hidden></p>':'';
    return '<figure class="ins-page ins-p'+i+'" id="'+id+'-p'+i+'"><div class="ins-canvas">'+drawing(id+'-'+i,plate.draw(i),label+' — '+plate.notes[i])+'</div>'+zoom+lens+'<figcaption>'+escape(plate.notes[i])+detail+'</figcaption></figure>';
  }).join('');
  return '<fieldset class="instrument" data-instrument="'+name+'"><legend>'+escape(plate.title)+'</legend><p class="ins-tag">'+escape(plate.tag)+'</p>'+choices+'<div class="ins-tabs">'+tabs+'</div><div class="ins-plates">'+pages+'</div></fieldset>';
}
export const instrumentCSS=`
.instrument{margin:28px 0 22px;padding:0;min-width:0;border:0;color:#26332f;position:relative}
.instrument legend{padding:0;font:600 clamp(18px,2.5vw,25px)/1.2 system-ui,sans-serif;letter-spacing:-.045em}
.ins-tag{font:10px/1.5 ui-monospace,Consolas,monospace!important;letter-spacing:.05em;text-transform:uppercase;margin:6px 0 13px!important;color:#506154}
.ins-tabs{display:flex;align-items:stretch;flex-wrap:wrap;gap:0;border-top:1px solid #9ba69d}
.ins-tab{cursor:pointer;display:flex;align-items:center;justify-content:center;min-height:36px;padding:6px 12px;font:11px/1.25 ui-monospace,Consolas,monospace;color:#36473a;box-sizing:border-box;border:1px solid transparent}
.ins-tab:hover{background:#e5e9df}
.ins-choice{width:1px;height:1px;position:absolute;clip-path:inset(50%);overflow:hidden;margin:0}
.ins-plates{border:1px solid #a9b3a8}.ins-page{display:none;margin:0}.ins-drawing{width:100%;height:auto;display:block}
.ins-canvas{overflow-x:auto}.ins-zoom{display:none}
.ins-part{cursor:pointer}.ins-part:hover text,.ins-part:focus text{font-weight:bold}.ins-part:focus{outline:2px solid #ad3d26}.ins-part[aria-pressed=true] path:last-of-type{fill:#efe1d0}.ins-part-detail:not([hidden]){padding:10px 0 0;margin:8px 0 0;border-top:1px solid #b8c2b6;font:14px/1.55 system-ui,sans-serif;color:#683322}
.ins-lens:not([hidden]){display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:8px 16px;background:#f7f8f2;color:#354238;font:11px/1.5 ui-monospace,monospace}.ins-lens input{accent-color:#ad3d26;min-height:26px;max-width:100%}.ins-lens output{min-width:4ch}
@media(prefers-reduced-motion:no-preference){.ins-drawing [data-link-weight]{transition:opacity .22s ease}.ins-r4:checked~.ins-plates .ins-p4 [data-link-weight],.ins-r5:checked~.ins-plates .ins-p5 [data-link-weight]{animation:ins-link-reveal .45s ease-out both}@keyframes ins-link-reveal{from{stroke-dasharray:80;stroke-dashoffset:80}to{stroke-dasharray:80;stroke-dashoffset:0}}}
.ins-page figcaption{padding:14px 16px;border-top:1px solid #b8c2b6;font:14px/1.6 system-ui,sans-serif;color:#334038;background:#fff}
@media(max-width:540px){.ins-tab{min-height:44px;padding:6px 9px}.ins-page figcaption{font-size:13px;padding:12px}.ins-tabs{margin-bottom:4px}.ins-zoom:not([hidden]){display:block;background:#f7f8f2;border:0;border-top:1px solid #bec8bc;padding:6px 12px;min-height:38px;width:100%;text-align:left;text-decoration:underline;text-underline-offset:2px;font:11px/1.5 ui-monospace,monospace}.ins-enlarged .ins-drawing{width:640px;max-width:none}}
@media print{.ins-tab,.ins-choice{display:none!important}.ins-page{display:block!important;break-inside:avoid}.ins-drawing{max-height:160px}}
`+Array.from({length:7},(_,i)=>
  '.ins-r'+i+':checked~.ins-plates .ins-p'+i+'{display:block}.ins-r'+i+':checked~.ins-tabs .ins-t'+i+'{background:#26332f;color:#fff}.ins-r'+i+':focus-visible~.ins-tabs .ins-t'+i+'{outline:3px solid #ad3d26;outline-offset:-3px}'
).join('');
