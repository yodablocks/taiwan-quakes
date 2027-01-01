// Smoke test in a headless Chromium-based browser, offline. Writes screenshots to shots/.
import {spawn} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const [,,bin,dir]=process.argv;if(!dir){console.error('Usage: node src/check.mjs CHROMIUM_BINARY REPO_DIR');process.exit(1)}fs.mkdirSync(dir+'/shots',{recursive:true});const prof=fs.mkdtempSync(path.join(os.tmpdir(),'quake-'));
const c=spawn(bin,['--headless=new','--no-first-run','--remote-debugging-port=0','--user-data-dir='+prof,'--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1','--window-size=1440,900','about:blank'],{stdio:'ignore'});
const sl=ms=>new Promise(r=>setTimeout(r,ms));const kill=setTimeout(()=>{c.kill();console.log('TIMEOUT');process.exit(1)},300000);
let port;for(let i=0;i<60&&!port;i++){await sl(250);try{port=fs.readFileSync(prof+'/DevToolsActivePort','utf8').split('\n')[0]}catch{}}
const tab=(await (await fetch('http://127.0.0.1:'+port+'/json')).json()).find(x=>x.type==='page');
const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const w={};const errs=[];
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id)w[m.id](m);else if(m.method==='Runtime.exceptionThrown')errs.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text)};
const cmd=(method,params={})=>new Promise(r=>{w[++id]=r;ws.send(JSON.stringify({id,method,params}))});
const ev=async x=>{const r=await cmd('Runtime.evaluate',{expression:x,returnByValue:true});return r.result.exceptionDetails?'ERR '+r.result.exceptionDetails.exception?.description:r.result.result.value};
const shot=async n=>{const r=await cmd('Page.captureScreenshot',{format:'png'});fs.writeFileSync(dir+'/shots/'+n+'.png',Buffer.from(r.result.data,'base64'))};
await cmd('Runtime.enable');await cmd('Page.enable');await cmd('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
const vis="num.filter(q=>q.e.getAttribute('visibility')!=='hidden').length";
for(const y of fs.readdirSync(dir+'/docs').map(f=>f.match(/^(\d{4})\.html$/)?.[1]).filter(Boolean))for(const a of ['','-tous']){const tag=y+a;
await cmd('Page.navigate',{url:'file://'+dir+'/docs/'+tag+'.html'});await sl(1200);
const out=[tag,'autoplay',await ev('playing'),await ev('((t-T0)/864e5).toFixed(1)')+'d'];
await ev("window.fc=0;(function z(){window.fc++;requestAnimationFrame(z)})();t=Date.parse(YEAR+'-04-02T00:00:00+08:00');playing=true");await sl(1500);
out.push('fps',await ev('Math.round(fc/1.5)'));await ev('playing=false;render()');await shot(tag+'-avril');
await ev('t=TE;picked=null;render()');await shot(tag+'-fin');
out.push('frozen waves',await ev("[...gw.children].filter(e=>e.getAttribute('visibility')==='visible').length"),'timeline below axis',await ev("num.filter(q=>q.g.querySelector('circle').cy.baseVal.value>tl.clientHeight-20).length"));out.push('end',await ev("$('count').textContent+' drawn '+"+vis+"+' of '+num.length"),await ev("$('off').textContent"));
await ev("pick(num[9])");out.push('pick10 drawn',await ev(vis));await ev('step(-1)');out.push('back',await ev(vis));
await ev("$('un').click();t=TE;picked=null;render()");out.push('toggle',await ev("$('count').textContent+' '+$('cs').textContent"));
console.log(out.join(' | '))}
console.log('errors',JSON.stringify(errs));clearTimeout(kill);ws.close();c.kill();