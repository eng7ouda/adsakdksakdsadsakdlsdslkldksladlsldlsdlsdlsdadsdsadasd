// The pictures of the articles on the cards and in the slider: the program's own screens from assets/shots, close up.
//   node tools/covers.cjs      writes assets/covers/<page>-<ar|en>.png; make WebP of them afterwards (README)
const {chromium} = require('playwright'), fs = require('fs'), path = require('path'), base = path.join(__dirname, '..');
// [ground, [screen, width, distance from the side where reading starts, from the top]...]; the last one lies in front.
const COVERS = {
  services: ['#1c1430', ['boxes', 1250, 70, 60], ['service', 380, 830, 130]],
  'svc-flash': ['#ff9b54', ['service', 480, 120, 50], ['tech', 1300, 690, 130]],
  'svc-network': ['#12344d', ['tech', 1900, -620, -60]],
  'svc-locks': ['#f2d7d5', ['chat', 1250, 80, 50]],
  'svc-accounts': ['#d5e8d4', ['address', 430, 130, 60], ['chat', 1200, 650, 110]],
  'svc-managed': ['#2b2b38', ['plug', 430, 160, 50], ['choose', 430, 700, 90]],
  'svc-region': ['#bfe3e0', ['choose', 420, 90, 50], ['tech', 1400, 580, 130]],
  'svc-root': ['#5b1830', ['service', 560, 360, 40]],
  'svc-data': ['#e9e2cf', ['take', 1350, 70, 60]],
  'svc-clean': ['#c7d7ff', ['chat', 1700, -430, -120]],
  'svc-usb': ['#ffd76e', ['plug', 560, 110, 40], ['taken', 1100, 730, 120]],
  'choose-software': ['#d9ccff', ['tech', 820, 60, 70], ['choose', 380, 820, 60]],
  'customer-port': ['#ffe0a6', ['address', 480, 90, 50], ['tech', 1100, 620, 120]],
  'box-server': ['#2a1f0a', ['server', 1130, 75, 50]],
  'hotspot-router': ['#cfe0fb', ['plug', 430, 100, 50], ['address', 430, 700, 90]],
  adb: ['#17351f', ['tech', 1750, -520, 40]],
  'boxes-shops': ['#b9dfca', ['boxes', 1900, -560, 40]],
  'tools-reject': ['#f6cfc9', ['taken', 1700, -560, 50]],
  'mode-changes': ['#cbb8ff', ['plug', 420, 190, 60], ['service', 420, 670, 60]],
  'box-time': ['#fff0c9', ['taken', 1000, 140, 60]],
  'usb-disconnects': ['#ffd2b8', ['service', 560, 360, 40]],
  edl: ['#101820', ['tech', 1250, 90, 60]],
  'dongle-travel': ['#cfeadb', ['take', 1900, -760, 30]],
  'usb-slow': ['#e6defa', ['boxes', 1500, 60, -260]],
  fastboot: ['#3a1a8c', ['service', 420, 110, 60], ['tech', 1400, 600, 90]],
  privacy: ['#e6f0ea', ['chat', 1500, -260, -380]],
  'boxes-no-vpn': ['#0b7a4b', ['choose', 420, 120, 50], ['take', 1000, 600, 90]],
  'usb-drivers': ['#dfe3ee', ['plug', 520, 380, 40]],
  'usb-conflicts': ['#f3d9ec', ['choose', 400, 150, 90], ['choose', 400, 730, 50]],
  'com-ports': ['#6126d6', ['tech', 2300, -900, -330]],
  'ngs-port': ['#1c1430', ['bell', 1500, 70, 60]],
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
