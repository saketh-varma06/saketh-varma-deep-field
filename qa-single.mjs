import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: process.env.HOME+'/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell', args:['--use-gl=swiftshader','--enable-unsafe-swiftshader'] });
for (const [w,h] of [[1440,900],[390,844]]) {
  const page = await browser.newPage({viewport:{width:w,height:h}});
  const errors=[]; page.on('pageerror',e=>errors.push(String(e)));
  await page.goto('file://'+process.env.HOME+'/workspace/your_files/Saketh-Varma-Deep-Field-Portfolio.html',{waitUntil:'domcontentloaded'});
  await page.waitForTimeout(2400);
  console.log(w, await page.evaluate(()=>({canvas:!!document.querySelector('.universe canvas'),h1:document.querySelector('h1')?.innerText.replace(/\n/g,' '),overflow:document.documentElement.scrollWidth-window.innerWidth,links:document.querySelectorAll('a[href]').length})), 'errors', errors);
  await page.screenshot({path:`qa-shots/single-${w}.png`});
  await page.close();
}
await browser.close();
