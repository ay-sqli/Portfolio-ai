const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('http://localhost:5173');
  await new Promise(r => setTimeout(r, 2000));
  const canvasInfo = await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return { width: rect.width, height: rect.height, parentWidth: canvas.parentElement.clientWidth, parentHeight: canvas.parentElement.clientHeight, display: window.getComputedStyle(canvas).display, opacity: window.getComputedStyle(canvas.parentElement).opacity };
  });
  console.log('CANVAS INFO:', canvasInfo);
  await browser.close();
})();
