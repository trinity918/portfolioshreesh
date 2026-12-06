import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, sep, extname } from 'node:path';
import { gzipSync } from 'node:zlib';
import './build.mjs';
const base=fileURLToPath(new URL('./dist/',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml'};
const port=Number(process.env.PORT||4173);
createServer(async(req,res)=>{
 try{
 const url=new URL(req.url,'http://localhost');
 const file=resolve(base,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));
 if(!file.startsWith(resolve(base)+sep))throw Error('path');
 const data=await readFile(file);
 const gzip=/\bgzip\b/.test(req.headers['accept-encoding']||'');
 res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Vary':'Accept-Encoding',...(gzip?{'Content-Encoding':'gzip'}:{})});res.end(gzip?gzipSync(data):data);
 }catch{res.writeHead(404);res.end('File not found')}
}).listen(port,'127.0.0.1',()=>console.log('Shreesh Patil: http://127.0.0.1:'+port+'/shreesh-patil.html'));
