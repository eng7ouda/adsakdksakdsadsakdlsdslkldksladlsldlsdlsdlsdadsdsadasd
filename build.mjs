// Makes the pages of the site from src/ and i18n/. No packages needed:
//   node build.mjs            the site itself, in this folder, as GitHub Pages serves it
//   node build.mjs <folder>   a copy for a look at it, with links that also work without a server
import {createHash} from 'node:crypto';
import {cpSync, existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {fill, ready, site} from './src/config.mjs';
import {licenses, page} from './src/page.mjs';
import {article, hub, split, videos} from './src/article.mjs';

const base = import.meta.dirname, to = process.argv[2] || base, index = process.argv[2] ? 'index.html' : '';
const read = (f) => readFileSync(join(base, f), 'utf8'), put = (f, s) => { mkdirSync(join(to, f, '..'), {recursive: true}); writeFileSync(join(to, f), s); };
const mark = (f) => createHash('sha256').update(read(f)).digest('hex').slice(0, 8), css = mark('css/site.css'), js = mark('js/site.js');
const content = JSON.parse(read('content/site.json')), data = ready(content), {languages} = data, english = JSON.parse(read('i18n/en.json')), missing = [];
const texts = {};
for (const [lang] of languages) {
  let own = {}; try { own = JSON.parse(read(`i18n/${lang}.json`)); } catch (e) { if (e.code !== 'ENOENT') throw new Error(lang + ': ' + e.message); }
  texts[lang] = fill(english, own, missing, lang);
}
// The written pages: only in the languages that have a text of their own, never half translated.
const words = JSON.parse(read('content/pages/words.json')), all = {};
for (const [id, p] of Object.entries(JSON.parse(read('content/pages/pages.json')))) if (p.shown) {
  const own = {}; for (const [lang] of languages) if (words[lang] && existsSync(join(base, `content/pages/${id}.${lang}.md`))) try { own[lang] = split(read(`content/pages/${id}.${lang}.md`)); } catch (e) { throw new Error(`${id}.${lang}: ${e.message}`); }
  if (Object.keys(own).length) all[id] = {...p, id, texts: own};
}
const written = languages.map(([l]) => l).filter((l) => words[l]), hubs = ['compare', 'blog'];
data.offer = Object.fromEntries(languages.map(([l]) => [l, texts[l].ui.here]));
data.written = Object.fromEntries(written.map((l) => [l, [['compare', words[l].compare], ['blog', words[l].blog], ...Object.values(all).filter((p) => p.texts[l] && p.kind !== 'blog').map((p) => [p.path, p.name || p.texts[l].short || p.texts[l].h1])]]));
// The shorter plans of an edition. The price of a year is in content/site.json, where the dashboard changes it.
data.plans = JSON.parse(read('content/plans.json'));
// What one dollar costs in pounds: tools/egp.mjs writes it. Without the file no price stands in pounds.
data.egp = existsSync(join(base, 'content/egp.json')) ? JSON.parse(read('content/egp.json')) : null;
data.guide = JSON.parse(read('content/pages/videos.json'));
const here = languages.map(([l]) => [l, texts[l].ui.here]);
for (const [lang] of languages) {
  const t = texts[lang], folder = lang === 'en' ? '' : lang + '/', root = lang === 'en' ? '' : '../';
  put(folder + 'index.html', page(t, {lang, root, index, css, js, here, data}));
  put(folder + 'licenses/index.html', licenses(t, {lang, root: root + '../', index, css, bsd: read('licenses/BSD-2-Clause.txt'), data}));
}
for (const id of Object.keys(all)) for (const lang of ['ar', 'en']) if (!existsSync(join(base, `assets/covers/${id}-${lang}.webp`))) throw new Error(`no cover for ${id}: see tools/covers.cjs`);
for (const [lang] of languages) put(`${lang === 'en' ? '' : lang + '/'}videos/index.html`, videos(texts[lang], words[lang] || {crumbs: texts[lang].ui.menu, ask: 'WhatsApp'}, {lang, css, js, index, data}));
for (const lang of written) {
  const o = {lang, all, css, js, index, data}, folder = lang === 'en' ? '' : lang + '/';
  for (const kind of hubs) put(`${folder}${kind}/index.html`, hub(texts[lang], words[lang], kind, o));
  for (const [id, p] of Object.entries(all)) if (p.texts[lang]) put(`${folder}${p.path}/index.html`, article(texts[lang], words[lang], id, o));
}
// A language that is switched off keeps its address and leads to the English page.
const away = (to) => `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Fixxxo Share</title><meta http-equiv="refresh" content="0;url=${to}"><a href="${to}">Fixxxo Share</a></html>\n`;
for (const {id} of content.languages.filter((l) => !l.shown)) { put(id + '/index.html', away('../' + index)); put(id + '/licenses/index.html', away('../../licenses/' + index)); }
if (content.admin) put('admin/index.html', away(content.admin));
const urls = ['', 'licenses/'].map((p) => languages.map(([l]) => `<url><loc>${site}${l === 'en' ? '' : l + '/'}${p}</loc>${languages.map(([a]) => `<xhtml:link rel="alternate" hreflang="${a}" href="${site}${a === 'en' ? '' : a + '/'}${p}"/>`).join('')}</url>`).join('\n')).join('\n');
const list = [...hubs.map((path) => ({path, langs: written})), {path: 'videos', langs: languages.map(([l]) => l), updated: data.guide.published}, ...Object.values(all).map((p) => ({path: p.path, langs: Object.keys(p.texts), updated: p.updated}))].map(({path, langs, updated}) => { const at = (l) => `${site}${l === 'en' ? '' : l + '/'}${path}/`; return langs.map((l) => `<url><loc>${at(l)}</loc>${updated ? `<lastmod>${updated}</lastmod>` : ''}${langs.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${at(a)}"/>`).join('')}</url>`).join('\n'); }).join('\n');
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n${list}\n<url><loc>${site}static-ip/</loc></url>\n</urlset>\n`);
// The programs look here whether a newer version is up. An edition without a number or a download is left out: no sign for it.
const offered = {client: 'client', technician: 'tech', server: 'server', mac: 'mac'};
put('versions.json', JSON.stringify(Object.fromEntries(Object.entries(offered).map(([name, id]) => [name, content.programs[id]]).filter(([, p]) => p.shown && p.state === 'available' && p.download && /^\d{1,4}(\.\d{1,4}){1,2}$/.test(p.version)).map(([name, p]) => [name, p.version]))) + '\n');
put('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`);
// What the program is and where each answer stands, for assistants that read a site before they name it: https://llmstxt.org
const cost = (k) => content.programs[k].price, plain = (s) => s.replace(/\{(tech|server|mac)\}/g, (_, k) => '$' + cost(k));
const lines = (kind, l) => Object.values(all).filter((p) => p.kind === kind && p.texts[l]).map((p) => `- [${plain(p.texts[l].h1)}](${site}${l === 'en' ? '' : l + '/'}${p.path}/): ${plain(p.texts[l].desc)}`).join('\n');
put('llms.txt', `# Fixxxo Share

> Windows software for mobile phone repair technicians. It shares USB devices over the internet: a technician uses a GSM box or dongle that is in another shop, or pulls a customer's USB port so that the phone appears on the technician's own PC. It connects the phone to the repair tool; it does not repair, unlock or bypass anything itself.

- Technician edition: $${data.plans.tech[3]} for 3 months, $${data.plans.tech[6]} for 6 months, $${cost('tech')} a year, sessions of 60 minutes that can be renewed
- FIXXXO SHARE SERVER: $${data.plans.server[3]} for 3 months, $${data.plans.server[6]} for 6 months, $${cost('server')} a year, made to run 24 hours a day
- Fixxxo Share for Mac: $${cost('mac')} a year, takes a customer's iPhone from a Windows PC to the Mac
- The customer's program is free
- Payment: USDT or Binance. The details are sent on WhatsApp
- Direct chat between customer and technician with pictures, voice messages and a bell
- Some box programs refuse USB sharing, so a box should be tried before relying on it
- Download, prices and support: ${site}
- Two short videos that show both jobs: ${site}videos/ (Arabic: ${site}ar/videos/, and eight more languages)

## Services

${lines('service', 'en')}

## Guides

${lines('blog', 'en')}

## Comparisons

${lines('compare', 'en')}

## بالعربي

${['service', 'blog', 'compare'].map((k) => lines(k, 'ar')).join('\n')}
`);
if (index) for (const f of ['css', 'js', 'img', 'icons', 'fonts', 'assets', 'static-ip', 'licenses']) cpSync(join(base, f), join(to, f), {recursive: true, filter: (p) => !p.endsWith('licenses/index.html')});
console.log(`${languages.length} languages` + (missing.length ? `, in English because the translation is missing: ${missing.join(' ')}` : ', all complete'));
