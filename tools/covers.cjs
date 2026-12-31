// The pictures of the articles on the cards and in the slider: the program's own screens from assets/shots, close up.
//   node tools/covers.cjs      writes assets/covers/<page>-<ar|en>.png; make WebP of them afterwards (README)
const {chromium} = require('playwright'), fs = require('fs'), path = require('path'), base = path.join(__dirname, '..');
// [ground, [screen, width, distance from the side where reading starts, from the top]...]; the last one lies in front.
const COVERS = {
  'share-gsm-boxes': ['#cfeadb', ['boxes', 1750, 70, 56]],
  'dongle-not-detected': ['#ffe0a6', ['taken', 1420, 70, 56]],
  'usb-or-desktop': ['#d9ccff', ['tech', 1080, 420, 70], ['plug', 400, 90, 40]],
  'gsm-box-sharing': ['#b9dfca', ['boxes', 1150, 60, 60], ['take', 700, 640, 170]],
  'remote-mobile-repair': ['#cbb8ff', ['tech', 1300, 60, 60], ['service', 380, 830, 60]],
  'usb-redirector-technician': ['#6126d6', ['tech', 1650, 70, 60]],
  flexihub: ['#e6defa', ['choose', 370, 60, 60], ['address', 370, 455, 60], ['plug', 370, 850, 60]],
  ngs: ['#0b7a4b', ['take', 1500, 70, 60]],
  virtualhere: ['#1c1430', ['server', 1500, 70, 60]],
};
(async () => {
  const pages = Object.keys(JSON.parse(fs.readFileSync(path.join(base, 'content/pages/pages.json')))), out = path.join(base, 'assets/covers'), browser = await chromium.launch(), page = await browser.newPage({viewport: {width: 1280, height: 600}});
  for (const id of pages) for (const lang of ['ar', 'en']) {
    if (!COVERS[id]) throw new Error('no cover for ' + id);
    const [ground, ...screens] = COVERS[id], img = ([name, w, x, y]) => `<img src="data:image/webp;base64,${fs.readFileSync(path.join(base, `assets/shots/${name}-${lang}.webp`)).toString('base64')}" style="width:${w}px;inset-inline-start:${x}px;top:${y}px">`;
    await page.setContent(`<html dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><style>body{margin:0}main{width:1280px;height:600px;position:relative;overflow:clip;background:${ground}}img{position:absolute;border-radius:16px;box-shadow:0 18px 50px #1c143059,0 0 0 1px #1c14301f}</style><body><main>${screens.map(img).join('')}</main></body></html>`);
    await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth)); await page.screenshot({path: path.join(out, `${id}-${lang}.png`)});
  }
  await browser.close();
})();
