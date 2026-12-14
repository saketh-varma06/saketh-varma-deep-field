import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const types = { '.html':'text/html','.js':'text/javascript','.css':'text/css' };
const server = http.createServer((req,res)=>{
  let p = decodeURIComponent(req.url.split('?')[0]); if(p==='/') p='/index.html';
  fs.readFile(path.join(root,p),(e,d)=>{ if(e){res.writeHead(404);res.end();} else {res.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream'});res.end(d);} });
});
await new Promise(r=>server.listen(0,r));
const url = `http://127.0.0.1:${server.address().port}/`;
const browser = await chromium.launch({ executablePath: process.env.HOME+'/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell', args:['--use-gl=swiftshader','--enable-unsafe-swiftshader'] });
async function mk(w,h){ const page=await browser.newPage({viewport:{width:w,height:h}});
  await page.route('**/*',(r)=>{const u=r.request().url(); u.startsWith('http://127.0.0.1')?r.continue():r.abort();}); return page; }
const page = await mk(1440,900);
const errors=[]; page.on('pageerror',e=>errors.push(String(e)));
await page.goto(url,{waitUntil:'domcontentloaded'}); await page.waitForTimeout(2200);
await page.screenshot({path:'qa-shots/v3-hero-1440.png'});
for (const [label,name] of [['Skills','skills'],['Projects','project1'],['Certificates','certifications'],['Education','education'],['Contact','contact']]) {
  await page.getByRole('button',{name:label,exact:true}).first().click();
  await page.waitForTimeout(3400);
  console.log(name, await page.evaluate(()=>document.querySelector('.hud-station')?.textContent+' | '+document.querySelector('.hud-vel')?.textContent+' | y='+Math.round(window.scrollY)));
  await page.screenshot({path:`qa-shots/v3-${name}-1440.png`});
}
const mp = await mk(390,844);
await mp.goto(url,{waitUntil:'domcontentloaded'}); await mp.waitForTimeout(2000);
await mp.screenshot({path:'qa-shots/v3-hero-390.png'});
console.log('mobile overflow', await mp.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth));
console.log('errors',errors);
await browser.close(); server.close();
