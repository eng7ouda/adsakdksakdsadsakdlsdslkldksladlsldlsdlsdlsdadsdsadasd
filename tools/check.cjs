// Opens the built site in Chromium and tries it: node tools/check.cjs
// In parts, side by side: node tools/check.cjs start | en | ar | zh,es,hi,fr | pt,ru,id,bn
const {chromium} = require('playwright'), assert = require('node:assert/strict');
const serve = require('./serve.cjs');
const fs = require('node:fs'), path = require('node:path'), base = path.join(__dirname, '..');
const langs = ['en', 'ar', 'zh', 'es', 'hi', 'fr', 'pt', 'ru', 'id', 'bn'];
const part = process.argv[2], chosen = part === 'start' ? [] : part ? part.split(',') : langs;
(async () => {
  const {url, close} = await serve(), browser = await chromium.launch(), problems = [], outside = new Set();
  const open = async (locale, width = 1280, more = {}) => { const page = await (await browser.newContext({locale, viewport: {width, height: 800}, ...more})).newPage();
    await page.route(/fixxxo-site-stats/, (r) => r.fulfill({status: 204}));     // The counter of the live site takes nothing from a check.
    page.on('pageerror', (e) => problems.push(e.message)); page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(page.url() + ' ' + m.text()); }); page.on('response', (r) => { if (r.status() >= 400) problems.push(r.url()); }); return page; };

  // The language: the browser's is offered, never forced. The visitor's own choice is kept.
  let page;
  if (!part || part === 'start') {
  for (const [locale, offered] of [['ar-EG', 'ar'], ['pt-BR', 'pt'], ['zh-CN', 'zh'], ['en-US', ''], ['de-DE', '']]) { page = await open(locale); await page.goto(url); await page.waitForLoadState(); assert.equal(page.url(), url, locale);
    assert.equal(await page.isVisible('#offer'), !!offered, locale); if (offered) { await page.click('#offer a:visible'); await page.waitForURL(url + offered + '/'); assert.ok(!await page.isVisible('#offer')); await page.goto('about:blank'); await page.goto(url + '#price'); await page.waitForURL(url + offered + '/#price'); } await page.context().close(); }
  page = await open('ar-EG'); await page.goto(url + 'fr/'); await page.click('#offer button'); await page.reload(); assert.ok(!await page.isVisible('#offer'), 'closed for good');
  await page.click('.lang summary'); await page.click('.lang [data-lang=en]'); await page.waitForURL(url); await page.goto('about:blank'); await page.goto(url); await page.waitForLoadState(); assert.equal(page.url(), url); await page.context().close();

  page = await open('en'); await page.goto(url);
  assert.ok(await page.isVisible('#for-tech') && !await page.isVisible('#for-cust'));
  await page.click('[data-who=cust]'); assert.ok(!await page.isVisible('#for-tech') && await page.isVisible('#for-cust')); assert.equal(await page.locator('#editions .edition:visible').count(), 1);
  await page.keyboard.press('Tab'); await page.keyboard.press('Enter'); assert.ok(await page.isVisible('#for-tech'), 'with the keyboard');
  await page.locator('#server .shot').click(); await page.waitForSelector('#viewer img', {state: 'visible'}); await page.keyboard.press('Escape'); assert.ok(!await page.isVisible('#viewer'));
  // Each plan opens WhatsApp with its own order, and the Mac has the year alone.
  for (const [id, costs] of [['tech', [10, 15, 20]], ['server', [25, 35, 50]]]) for (const [i, cost] of costs.entries()) { const card = page.locator(`.prices .${id}`); await card.locator('label').nth(i).click(); assert.ok((await card.locator('label').nth(i).innerText()).includes('$' + cost), id + cost);
    const order = card.locator('.btn:visible'); assert.equal(await order.count(), 1); if (i < 2) { const text = decodeURIComponent(await order.getAttribute('href')); assert.ok(text.includes(['3', '6'][i] + ' months: $' + cost), text); } }
  assert.equal(await page.locator('.prices .mac label').count(), 0); assert.equal(await page.locator('.prices .mac .btn:visible').count(), 1);
  // Pounds stand on the Arabic page alone, and its orders carry the same sum.
  { const {rate} = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '../content/egp.json'))), want = (c) => (Math.round(c * rate / 5) * 5).toLocaleString('en-US') + ' جنيه', ar = await open('ar'); await ar.goto(url + 'ar/'); assert.equal(await page.locator('.prices b small').count(), 0);
    assert.deepEqual(await ar.locator('.prices b small').allInnerTexts(), [10, 15, 20, 25, 35, 50, 50].map(want)); const text = async (c) => decodeURIComponent(await ar.locator('.prices .tech ' + c).getAttribute('href'));
    assert.ok((await text('.o6')).endsWith('$15\n' + want(15))); assert.ok((await text('.o12')).endsWith('20$\n' + want(20))); await ar.context().close(); }
  await page.locator('#faq summary').first().click(); assert.ok(await page.locator('#faq details p').first().isVisible());
  assert.equal(new Set(await page.locator('[data-ev^=download-]').evaluateAll((all) => all.map((a) => a.href))).size, 1, 'one folder has every program');
  await page.setViewportSize({width: 390, height: 800}); await page.evaluate(() => scrollTo(0, 0)); await page.click('#menu'); await page.click('#nav a[href="#faq"], #nav a[href="#price"]'); assert.ok(!await page.isVisible('#nav')); await page.context().close();
  // The blog's slider: by itself, by hand, stopped; the arrows follow the direction of reading.
  for (const [place, next] of [['blog/', 1], ['ar/blog/', -1]]) { page = await open(place[0] === 'a' ? 'ar' : 'en'); await page.goto(url + place); const on = () => page.locator('.slide').evaluateAll((all) => all.findIndex((s) => s.classList.contains('on'))), n = await page.locator('.slide').count();
    assert.equal(await on(), 0); await page.waitForFunction(() => !document.querySelector('.slide').classList.contains('on'), null, {timeout: 8000}); assert.equal(await on(), 1); await page.click(`[data-turn="${next}"]`); assert.equal(await on(), 2 % n); await page.click(`[data-turn="${-next}"]`); assert.equal(await on(), 1);
    await page.click('.dots button >> nth=0'); await page.click('#hold'); assert.ok(await page.locator('#hold.held').count()); await page.mouse.move(5, 700); await page.evaluate(() => document.activeElement.blur()); await page.waitForTimeout(6500); assert.equal(await on(), 0, 'stopped');
    const kind = page.locator('.filter button').nth(1); await kind.click(); assert.equal(await page.locator('.posts li:visible').count(), await page.locator(`.posts li[data-of="${await kind.getAttribute('data-kind')}"]`).count()); }

  // The video guide: one language at a time, the page's own first, and every file is there.
  for (const [place, own, other] of [['videos/', 'en', 'ar'], ['ar/videos/', 'ar', 'en'], ['hi/videos/', 'hi', 'ar'], ['zh/videos/', 'zh', 'en']]) { page = await open(own); await page.goto(url + place); const on = () => page.locator('video:visible').evaluateAll((all) => all.map((v) => v.dataset.in).join());
    assert.equal(await on(), `${own},${own}`); await page.click(`[data-tongue=${other}]`); assert.equal(await on(), `${other},${other}`); assert.ok(await page.locator('.top .guide[aria-current]').isVisible());
    for (const src of await page.locator('video').evaluateAll((all) => all.flatMap((v) => [v.src, v.poster]))) assert.ok((await page.request.get(src)).ok(), src); await page.context().close(); }

  // Everything that waits for the reader comes when it is reached.
  for (const place of ['', 'ar/blog/', 'compare/']) { page = await open('en'); await page.goto(url + place); assert.ok(await page.locator('.wait').count() > 0, 'movement on /' + place); for (let y = 0; y < await page.evaluate(() => document.body.scrollHeight); y += 500) { await page.evaluate((to) => scrollTo({top: to, behavior: 'instant'}), y); await page.waitForTimeout(60); }
    await page.waitForFunction(() => !document.querySelector('.wait,.come'), null, {timeout: 5000}); }

  page = await open('en', 1280, {javaScriptEnabled: false}); await page.goto(url); assert.ok(await page.isVisible('#for-tech') && await page.isVisible('#for-cust'), 'without JavaScript'); await page.context().close();

  }

  // Services, comparisons and the blog: all that the map of the site names, in the two languages that have them.
  const both = ['', 'licenses/'], map = [...fs.readFileSync(path.join(base, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/ip\.fixxxo\.com\/([^<]*)<\/loc>/g)].map((m) => m[1]).filter((p) => !/(^|\/)licenses\/$|^static-ip|^([a-z]{2}\/)?$/.test(p));
  const written = (lang) => map.filter((p) => lang === 'en' ? !/^[a-z]{2}\//.test(p) : p.startsWith(lang + '/')).map((p) => lang === 'en' ? p : p.slice(3)); assert.equal(written('en').length, written('ar').length);

  // Every page at every width: nothing beside the screen, nothing cut, one main heading, all links lead somewhere.
  await Promise.all(chosen.map(async (lang) => {
    const page = await open(lang, 1280, {reducedMotion: 'reduce'}), home = url + (lang === 'en' ? '' : lang + '/');
    for (const place of [...both, ...written(lang)]) for (const width of [320, 390, 768, 1010, 1280, 1920]) {
      await page.setViewportSize({width, height: 800}); await page.goto(home + place);
      const bad = await page.evaluate(() => { const W = innerWidth, menu = document.querySelector('.lang'), found = []; if (menu) menu.open = true;
        for (const e of document.querySelectorAll('body *')) { const r = e.getBoundingClientRect(), skip = e.closest('.stage,.night,.skip,thead,pre'); if (r.width && !skip && (r.right > W + 1 || r.left < -1)) found.push('beside ' + e.outerHTML.slice(0, 80)); if (r.width && !skip && e.matches('a,button,summary,th,td,h1,h2,h3,p,dt,dd') && e.scrollWidth > e.clientWidth + 1 && e.clientWidth && getComputedStyle(e).display !== 'inline') found.push('cut ' + e.outerHTML.slice(0, 80)); }
        if (menu) menu.open = false;
        if (document.documentElement.scrollWidth > W) found.push('scrolls sideways'); if (document.querySelectorAll('h1').length !== 1) found.push('headings');
        if (W < 700) for (const e of document.querySelectorAll('.btn,.guide,#menu,.who button,summary,.top nav a')) { const h = e.getBoundingClientRect().height; if (h && h < 44) found.push('small ' + e.outerHTML.slice(0, 80)); }
        return found; });
      for (const b of bad) problems.push(`${lang}/${place} ${width}: ${b}`);
    }
    for (const place of [...both, ...written(lang)]) { await page.goto(home + place);
      assert.equal(await page.getAttribute('html', 'dir'), lang === 'ar' ? 'rtl' : 'ltr'); assert.equal(await page.locator('link[hreflang]').count(), both.includes(place) ? place ? 10 : 11 : place === 'videos/' ? 11 : 3, place); if (place !== 'licenses/') assert.equal(await page.locator('.lang a').count(), 10, 'every language on ' + place);
      const links = await page.$$eval('a[href]', (all) => all.map((a) => a.href));
      for (const link of new Set(links)) { if (!link.startsWith(url)) { outside.add(link); continue; } const [file, id] = link.split('#');
        if (file === page.url().split('#')[0]) { if (id && !await page.locator('#' + id).count()) problems.push(`${lang}/${place}: no #${id}`); } else if (!(await page.request.get(link)).ok()) problems.push(`${lang}/${place}: ${link}`); } }
  }));
  await browser.close(); close();
  console.log([...outside].sort().join('\n')); console.log(problems.length ? [...new Set(problems)].join('\n') : 'PASS'); process.exitCode = problems.length ? 1 : 0;
})().catch((e) => { console.error(e); process.exit(1); });
