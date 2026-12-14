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
const page = await browser.newPage({ viewport:{width:1440,height:900} });
await page.route('**/*', (route)=>{ const u=route.request().url(); u.startsWith('http://127.0.0.1') ? route.continue() : route.abort(); });
const errors=[]; page.on('pageerror',e=>errors.push(String(e)));
await page.goto(url,{waitUntil:'domcontentloaded'});
await page.waitForTimeout(2000);
await page.screenshot({path:'qa-shots/v2-hero-1440.png'});
const names=['about','skills','project1','project2','project3','certifications','education','resume','contact'];
for (let i=1;i<10;i++){
  await page.evaluate((idx)=>{
    const secs=[...document.querySelectorAll('main section')];
    const el=secs[idx];
    const max=document.documentElement.scrollHeight-window.innerHeight;
    const y = idx===secs.length-1 ? max : el.offsetTop + el.offsetHeight/2 - window.innerHeight/2;
    window.scrollTo(0,y);
  }, i);
  await page.waitForTimeout(2200);
  const hud = await page.evaluate(()=>document.querySelector('.hud-station')?.textContent + ' | ' + document.querySelector('.hud-vel')?.textContent);
  console.log(names[i-1], hud);
  await page.screenshot({path:`qa-shots/v2-${names[i-1]}-1440.png`});
}
// mobile hero + project
const mp = await browser.newPage({ viewport:{width:390,height:844} });
await mp.route('**/*', (route)=>{ const u=route.request().url(); u.startsWith('http://127.0.0.1') ? route.continue() : route.abort(); });
await mp.goto(url,{waitUntil:'domcontentloaded'}); await mp.waitForTimeout(1800);
await mp.screenshot({path:'qa-shots/v2-hero-390.png'});
await mp.evaluate(()=>{ const el=document.querySelectorAll('main section')[3]; window.scrollTo(0, el.offsetTop + el.offsetHeight/2 - window.innerHeight/2); });
await mp.waitForTimeout(2200);
await mp.screenshot({path:'qa-shots/v2-project1-390.png'});
console.log('errors', errors);
await browser.close(); server.close();
