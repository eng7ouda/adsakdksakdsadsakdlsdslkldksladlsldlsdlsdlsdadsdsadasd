// The picture that WhatsApp, Facebook and others show for a link: the first screen of the page. Run after build.mjs.
const {chromium} = require('playwright'), {join} = require('node:path');
const serve = require('./serve.cjs');
(async () => {
  const {url, close} = await serve(), browser = await chromium.launch();
  for (const lang of ['en', 'ar']) {
    const page = await (await browser.newContext({viewport: {width: 1200, height: 630}, locale: lang, reducedMotion: 'reduce'})).newPage();
    await page.goto(url + (lang === 'en' ? '' : lang + '/'), {waitUntil: 'networkidle'});
    await page.addStyleTag({content: '.top nav,.lang,.small-btn,#menu,.say .act,.say p:not(.lead),.tags,.sample{display:none!important}.top{position:absolute!important;inset:0 auto auto 0;border:0!important;background:none!important}[dir=rtl] .top{inset:0 0 auto auto!important}.top>.wide{padding:28px 48px!important}.brand{font-size:26px!important}.brand img{width:52px;height:52px}.hero{height:630px;min-height:0!important}.say{padding-inline:48px 24px!important;padding-top:90px!important}h1{font-size:46px!important}.stage{padding-block:20px!important}.theirs{margin-top:90px!important}'});
    await page.screenshot({path: join(__dirname, `../assets/og-${lang}.jpg`), type: 'jpeg', quality: 86});
  }
  await browser.close(); close();
})();
