#!/usr/bin/env node
/* Makes the still pictures that stand in for the ride where there is no WebGL: one for each beat (a place, then each of its
   projects), written into src/stills.json under the id of the beat's section.
   Run it when the places are finished, then build again:

     node ride/build.mjs --out ride/.preview/viaje.html && node ride/stills.mjs

   It opens viaje.html in a headless Edge or Chrome (which must draw WebGL), stops the clock at every rest and keeps the picture
   without the words' shade, as a WebP of 1360 x 850: the first one inside src/stills.json, the others as img/still-<id>.webp.
     --page <file>    the built page (default .preview/viaje.html) --json <file>  where to write (default src/stills.json)
     --only lima,sally-dress   these beats only (ids of their sections); the others keep what they have
     --port <n>       debugging port (default 9377)               --browser <path to msedge or chrome>
     --tall           the same beats as a phone sees them, 540 x 1168, kept as img/still-m-<id>.webp (run it once without and once with)
     --size 1360x850  --quality 0.62  --wait 500 (ms between the start of the ride and the first picture)
   Needs Node 22 or later. No dependencies. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import {spawn} from 'node:child_process'; import {fileURLToPath,pathToFileURL} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url)), arg=process.argv.slice(2), opt=(n,d)=>{const i=arg.indexOf('--'+n);return i>=0&&arg[i+1]?arg[i+1]:d};
const page=path.resolve(opt('page',path.join(here,'.preview','viaje.html'))), json=path.resolve(opt('json',path.join(here,'src','stills.json'))), port=+opt('port',9377);
const tall=arg.includes('--tall'), key=id=>(tall?'m-':'')+id, [W,H]=opt('size',tall?'540x1168':'1360x850').split('x').map(Number), quality=+opt("quality",.62), only=opt('only')?.split(',');
const exe=[opt('browser'),process.env.BROWSER,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/microsoft-edge'].find(p=>p&&fs.existsSync(p));
if(!exe){console.error('No Edge or Chrome found. Say where it is with --browser <path>.');process.exit(1)}
if(!fs.existsSync(page)){console.error('No page at '+page+'. Run "node ride/build.mjs --out ride/.preview/viaje.html" first.');process.exit(1)}
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'viaje-stills-')), sleep=ms=>new Promise(r=>setTimeout(r,ms));
const b=spawn(exe,['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+dir,'--no-first-run','--hide-scrollbars','--enable-unsafe-swiftshader','about:blank'],{stdio:'ignore'});
let code=0;
try{
  let up=false;for(let i=0;i<80&&!up;i++){try{await fetch(`http://127.0.0.1:${port}/json/version`);up=true}catch{await sleep(250)}}
  if(!up)throw new Error('the browser did not answer on port '+port);
  const tab=await(await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json(), ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((r,e)=>{ws.onopen=r;ws.onerror=e});
  let id=0;const wait=new Map(),errs=[];
  ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id)wait.get(d.id)?.(d);else if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.exception?.description??d.params.exceptionDetails.text)};
  const send=(method,params={})=>new Promise(r=>{wait.set(++id,r);ws.send(JSON.stringify({id,method,params}))});
  const run=async js=>{const r=await send('Runtime.evaluate',{expression:js,awaitPromise:true,returnByValue:true});if(r.result.exceptionDetails)throw new Error(r.result.exceptionDetails.exception?.description||'the page threw');return r.result.result.value};
  await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:false});
  await send('Page.navigate',{url:pathToFileURL(page).href});for(let i=0;i<150&&!await run('!!window.viaje').catch(()=>false);i++)await sleep(200);await sleep(+opt('wait',500));
  const beats=await run(`window.viaje&&viaje.beats?JSON.stringify(viaje.beats):''`).then(t=>t?JSON.parse(t):[]), n=beats.length;
  if(!n)throw new Error('the ride did not start in this browser (no WebGL, or the library did not load)'+(errs.length?':\n  '+errs.join('\n  '):''));
  let old={};try{const o=JSON.parse(fs.readFileSync(json,'utf8'));if(o&&!Array.isArray(o))old=o}catch{}
  const out={};for(const q of beats)for(const k of[q.id,'m-'+q.id])if(old[k])out[k]=old[k];
  for(const q of beats){if(only&&!only.includes(q.id))continue;
    const s=await run(`viaje.still(${JSON.stringify(q.key)},${quality},${q.s})`);
    if(!/^data:image\/webp/.test(s))throw new Error('the beat '+q.id+' gave no WebP picture');
    /* the first picture stays in the page, since it is shown while the scene loads; the others are files beside it, fetched while a place is not ready yet, and where WebGL is missing */
    if(key(q.id)==='top')out.top=s;else{const f='img/still-'+key(q.id)+'.webp';fs.mkdirSync(path.join(here,'img'),{recursive:true});fs.writeFileSync(path.join(here,f),Buffer.from(s.slice(s.indexOf(',')+1),'base64'));out[key(q.id)]=f}
    console.log(`${q.id.padEnd(13)} ${q.key.padEnd(10)} at ${String(q.s).padStart(4)} m  ${(s.length/1024).toFixed(0)} KB`)}
  fs.writeFileSync(json,JSON.stringify(out));
  console.log(`${path.relative(process.cwd(),json)||json}  ${(JSON.stringify(out).length/1024).toFixed(0)} KB for ${Object.keys(out).length} of ${n} beats. Now run: npm run ride`);
  if(errs.length)console.warn('The page reported:\n  '+errs.slice(0,5).join('\n  '));
  ws.close();
}catch(e){console.error('stills: '+e.message);code=1}
finally{b.kill();await sleep(400);try{fs.rmSync(dir,{recursive:true,force:true})}catch{}}
process.exit(code);
