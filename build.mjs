import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { airport, aircraftPlate } from './airport.mjs';
import { dossiers, dossierCSS } from './dossiers.mjs';
import { instrument, instrumentCSS } from './instruments.mjs';
import { header, home, footer, icon, brain } from './shell.mjs';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
await mkdir('dist',{recursive:true});
await mkdir('dist/plates',{recursive:true});
const illustrations=[];
illustrations.push(writeFile('dist/plates/connectome.svg',brain()));
for(const [project,airframe] of Object.entries({filevault:'777',proscript:'787',argus:'A320',radiance:'747'})){
 illustrations.push(writeFile('dist/plates/'+project+'-airframe.svg',aircraftPlate(airframe)));
}
const content=dossiers().replace(/<div data-instrument="([^"]+)"><\/div>/g,(_,name)=>{
 let index=0;
 const html=instrument(name).replace(/<svg class="ins-drawing"[^>]*>[\s\S]*?<\/svg>/g,svg=>{
   const filename=name+'-'+(++index)+'.svg';
   if(name==='hangar'||svg.includes('data-link-weight')||svg.includes('tabindex='))return svg;
   illustrations.push(writeFile('dist/plates/'+filename,svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')));
   const alt=svg.match(/aria-label="([^"]+)"/)?.[1]||'Technical illustration';
   return '<img class="ins-drawing" src="./plates/'+filename+'" loading="lazy" decoding="async" width="640" height="270" alt="'+alt+'">';
 });
 return '<div data-instrument="'+name+'">'+html+'</div>';
});
await Promise.all(illustrations);
const markup='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#f7f7f2"><title>Shreesh Patil</title><meta name="application-name" content="Shreesh Patil"><meta name="author" content="Shreesh Patil"><meta property="og:site_name" content="Shreesh Patil"><meta name="description" content="Shreesh Patil’s portfolio of software engineering, applied AI and computational neuroscience research."><meta property="og:title" content="Shreesh Patil"><meta property="og:type" content="website"><meta property="og:description" content="Software projects, internships and ongoing research by Shreesh Patil in Mumbai, India."><link rel="icon" href="./mark.svg"><link rel="stylesheet" href="./site.css"><script defer src="./client.js"></script><script defer src="./instrument-ui.js"></script></head><body>'+header()+'<main id="main" tabindex="-1">'+home(airport())+'<div class="backline"><a href="#shreesh-patil">'+icon('back',15)+' OVERVIEW</a><a href="#quick">PORTFOLIO INDEX '+icon('list',15)+'</a></div>'+content+'</main>'+footer()+'</body></html>';
const css=(await readFile('style.css','utf8'))+'\n'+dossierCSS+'\n'+instrumentCSS;
await Promise.all([writeFile('dist/index.html',markup),writeFile('dist/shreesh-patil.html',markup),writeFile('dist/site.css',css),writeFile('dist/mark.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#262a25"/><text x="20" y="27" text-anchor="middle" font-family="Arial,sans-serif" font-size="21" font-weight="700" fill="white">SP</text></svg>'),...['client.js','instrument-ui.js'].map(f=>copyFile(f,'dist/'+f))]);
console.log('Built dist/ with '+Buffer.byteLength(markup).toLocaleString()+' bytes HTML ('+gzipSync(markup).length.toLocaleString()+' bytes gzipped).');
