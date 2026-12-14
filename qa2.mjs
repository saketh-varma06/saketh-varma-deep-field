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
fs.mkdirSync('qa-shots',{recursive:true});
const browser = await chromium.launch({ executablePath: process.env.HOME+'/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell', args:['--use-gl=swiftshader','--enable-unsafe-swiftshader'] });
async function newPage(w,h,opts={}) {
  const page = await browser.newPage({ viewport:{width:w,height:h}, ...opts });
  await page.route('**/*', (route) => {
    const u = route.request().url();
    if (u.startsWith('http://127.0.0.1')) route.continue(); else route.abort();
  });
  return page;
}
const out = { widths: [], interactions: {} };
for (const w of [1440,1280,1024,768,430,390]) {
  const page = await newPage(w, 900);
  const errors = []; page.on('pageerror', e=>errors.push(String(e)));
  await page.goto(url, { waitUntil:'domcontentloaded', timeout:30000 });
  await page.waitForTimeout(1800);
  const info = await page.evaluate(()=>({
    canvas: !!document.querySelector('.universe canvas'),
    h1: document.querySelector('h1')?.innerText.replace(/\n/g,' '),
    overflowX: document.documentElement.scrollWidth - window.innerWidth,
    sections:[...document.querySelectorAll('main section')].map(s=>s.id),
    links:[...document.querySelectorAll('a[href]')].length,
  }));
  await page.screenshot({ path:`qa-shots/hero-${w}.png` });
  await page.evaluate(()=>document.getElementById('projects')?.scrollIntoView());
  await page.waitForTimeout(1100);
  await page.screenshot({ path:`qa-shots/projects-${w}.png` });
  out.widths.push({ w, ...info, errors });
  await page.close();
}
const page = await newPage(1440, 900);
const errors=[]; page.on('pageerror',e=>errors.push(String(e)));
await page.goto(url,{waitUntil:'domcontentloaded'}); await page.waitForTimeout(1600);
for (const id of ['about','skills','certifications','education','resume','contact']) {
  await page.evaluate((i)=>document.getElementById(i)?.scrollIntoView(), id);
  await page.waitForTimeout(1000);
  await page.screenshot({ path:`qa-shots/${id}-1440.png` });
}
await page.evaluate(()=>window.scrollTo(0,0)); await page.waitForTimeout(900);
await page.click('.recruiter-btn'); await page.waitForTimeout(500);
out.interactions.recruiter = await page.evaluate(()=>!!document.querySelector('.recruiter-sheet'));
await page.screenshot({ path:'qa-shots/recruiter-1440.png' });
await page.keyboard.press('Escape'); await page.waitForTimeout(300);
out.interactions.recruiterClosed = await page.evaluate(()=>!document.querySelector('.recruiter-sheet'));
// fast scroll down + up, check no jump/crash and hero canvas pauses offscreen
await page.evaluate(async()=>{ for(let i=0;i<10;i++){ window.scrollBy(0,1400); await new Promise(r=>setTimeout(r,60)); } });
await page.waitForTimeout(700);
out.interactions.fastScrollY = await page.evaluate(()=>Math.round(window.scrollY));
await page.evaluate(()=>window.scrollTo(0,0)); await page.waitForTimeout(1000);
out.interactions.backToTopY = await page.evaluate(()=>Math.round(window.scrollY));
out.interactions.errors = errors;
const rm = await newPage(390, 844, { reducedMotion:'reduce' });
await rm.goto(url,{waitUntil:'domcontentloaded'}); await rm.waitForTimeout(1200);
out.reducedMotion = await rm.evaluate(()=>({ canvas: !!document.querySelector('.universe canvas'), h1: !!document.querySelector('h1') }));
await rm.screenshot({ path:'qa-shots/reduced-390.png' });
console.log(JSON.stringify(out,null,2));
await browser.close(); server.close();
