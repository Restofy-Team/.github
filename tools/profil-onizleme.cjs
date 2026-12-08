// Windows üzerinde: node tools/profil-gorselleri.cjs && node tools/profil-onizleme.cjs
// CHROME_PATH başka bir Chromium kurulumunu gösterebilir.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawn} = require('node:child_process');
const {pathToFileURL} = require('node:url');

const root = path.resolve(__dirname, '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'restofy-v2-'));
const fileUrl = name => pathToFileURL(path.join(root, name)).href;
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = spawn(chrome, ['--headless', '--remote-debugging-pipe', '--disable-gpu',
  '--disable-background-networking', '--no-first-run', '--user-data-dir=' + path.join(tmp, 'chrome')],
  {stdio: ['ignore','ignore','inherit','pipe','pipe'], windowsHide: true});
const pending = new Map();
let id = 0, buffer = '';
browser.stdio[4].setEncoding('utf8');
browser.stdio[4].on('data', chunk => {
  buffer += chunk;
  let end;
  while ((end = buffer.indexOf('\0')) >= 0) {
    const message = JSON.parse(buffer.slice(0,end));
    buffer = buffer.slice(end+1);
    const receive = pending.get(message.id);
    if (receive) { pending.delete(message.id); receive(message); }
  }
});
async function send(method, params = {}, sessionId) {
  const number = ++id;
  const reply = new Promise(resolve => pending.set(number,resolve));
  browser.stdio[3].write(JSON.stringify({id:number,method,params,sessionId})+'\0');
  const message = await reply;
  if (message.error) throw new Error(JSON.stringify(message.error));
  return message.result;
}
function renderPreview(){
  const base = 'https://raw.githubusercontent.com/Restofy-Team/.github/main/';
  const md = fs.readFileSync(path.join(root,'profile/README.md'),'utf8').trim();
  const inline = s => s.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g,'<em>$1</em>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>');
  const blocks = md.replaceAll(base,'../').split(/\r?\n\r?\n/);
  const article = blocks.map(block=>{
    if (block.startsWith('<')) return block;
    if (block.startsWith('- ')) return '<ul>'+block.split('\n').map(s=>'<li>'+inline(s.slice(2))+'</li>').join('')+'</ul>';
    if (block === '---') return '<hr>';
    const heading = block.match(/^(#+) (.+)$/);
    return heading ? '<h'+heading[1].length+'>'+heading[2]+'</h'+heading[1].length+'>' : '<p>'+inline(block)+'</p>';
  }).join('\n');
  const css = ':root{color-scheme:light dark;--bg:#fff;--fg:#1f2328;--line:#d1d9e0;--link:#0969da}@media(prefers-color-scheme:dark){:root{--bg:#0d1117;--fg:#f0f6fc;--line:#3d444d;--link:#58a6ff}}*{box-sizing:border-box}body{background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,sans-serif;max-width:976px;margin:20px auto;padding:0 16px}article{border:1px solid var(--line);border-radius:6px;padding:32px}p,details{margin:0 0 16px}img{max-width:100%;height:auto}h1,h2{border-bottom:1px solid var(--line);padding-bottom:.3em;line-height:1.25;margin:24px 0 16px}a{color:var(--link)}hr{border:0;border-top:2px solid var(--line)}@media(max-width:600px){body{margin:8px auto;padding:0 8px}article{padding:16px}}';
  fs.mkdirSync(path.join(root,'previews'),{recursive:true});
  const file = path.join(root,'previews','profil.html');
  fs.writeFileSync(file,'<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Restofy · Yerel profil önizlemesi</title><style>'+css+'</style><article>'+article+'</article></html>');
  return pathToFileURL(file).href;
}
async function main(){
  const {targetId}=await send('Target.createTarget',{url:'about:blank'});
  const {sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
  const run=(m,v)=>send(m,v,sessionId);
  const evaluate=async expression=>{
    const result=await run('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if(result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  async function open(url) {
    await run('Page.navigate',{url});
    await evaluate("new Promise(r=>{if(document.readyState==='complete')r();else addEventListener('load',r,{once:true})})");
  }
  async function viewport(width,height,motion,scheme='light'){
    await run('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
    await run('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:motion},{name:'prefers-color-scheme',value:scheme}]});
  }
  async function capture(file,width,height,format='png'){
    const {data}=await run('Page.captureScreenshot',{format,...(format==='jpeg'?{quality:86}:{}),captureBeyondViewport:true,clip:{x:0,y:0,width,height,scale:1}});
    fs.writeFileSync(file,Buffer.from(data,'base64'));
  }
  const frames=[];
  for(const variant of ['','-mobil']){
    for(const name of ['karsilama','deneyim','servisler','aileler']){
      const stem=name+variant;
      const local='assets/animations/'+stem;
      const svg=fs.readFileSync(path.join(root,local+'.svg'),'utf8');
      const [,sw,sh]=svg.match(/viewBox="0 0 (\d+) (\d+)"/);
      const w=Number(sw),h=Number(sh);
      await viewport(w,h,'reduce');
      await open(fileUrl(local+'.svg'));
      if(await evaluate('document.getAnimations().length')) throw Error('Hareket tercihi: '+stem);
      await capture(path.join(root,local+'.png'),w,h);
      await viewport(w,h,'no-preference');
      if(!await evaluate('document.getAnimations().length')) throw Error('Animasyon eksik: '+stem);
      const row=[];
      for(const time of [0,2400,5300]){
        await evaluate('document.getAnimations().forEach(a=>{a.pause();a.currentTime='+time+'})');
        const frame=path.join(tmp,stem+'-'+time+'.png');
        await capture(frame,w,h);
        row.push(pathToFileURL(frame).href);
      }
      const samples=[0,2400,5300].map(t=>fs.readFileSync(path.join(tmp,stem+'-'+t+'.png')));
      if(samples.every(frame=>frame.equals(samples[0]))) throw Error('Kareler aynı: '+stem);
      frames.push(row);
    }
  }
  const contact=path.join(tmp,'kareler.html');
  fs.writeFileSync(contact,'<style>*{box-sizing:border-box}body{margin:0;background:#ccc}section{display:flex;height:150px;margin-bottom:3px}img{width:33.33%;object-fit:contain;background:white}</style>'+frames.map(row=>'<section>'+row.map(url=>'<img src="'+url+'">').join('')+'</section>').join(''));
  await viewport(1080,1224,'reduce');
  await open(pathToFileURL(contact).href);
  await capture(path.join(tmp,'kareler.jpg'),1080,1224,'jpeg');
  const preview=renderPreview();
  fs.mkdirSync(path.join(root,'previews'),{recursive:true});
  for(const [width,motion,scheme,filename] of [[960,'no-preference','light','masaustu'],[375,'no-preference','dark','mobil'],[320,'reduce','light',null],[960,'reduce','dark',null]]){
    await viewport(width,800,motion,scheme);
    await open(preview);
    const report=await evaluate('({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,files:[...document.images].map(i=>i.naturalWidth&&decodeURI(i.currentSrc).split("/").pop())})');
    const suffix=(width<=600?'-mobil':'')+(motion==='reduce'?'.png':'.svg');
    if(report.width>width||report.files.length!==5||!report.files.slice(0,4).every(f=>f&&f.endsWith(suffix))||!report.files[4])throw Error(JSON.stringify(report));
    if(filename){
      const box = await evaluate('(()=>{const r=document.images[0].getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,scale:1}})()');
      const first=await run('Page.captureScreenshot',{clip:box});
      await new Promise(resolve=>setTimeout(resolve,2450));
      const second=await run('Page.captureScreenshot',{clip:box});
      if(first.data===second.data) throw Error('Profil içinde karşılama animasyonu ilerlemedi');
      await capture(path.join(root,'previews',filename+'.jpg'),width,report.height,'jpeg');
    }
    console.log(width,scheme,motion,report.files.join(', '));
  }
  console.log(tmp);
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>browser.kill());
