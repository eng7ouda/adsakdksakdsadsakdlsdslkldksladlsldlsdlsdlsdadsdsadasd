// Makes the pages of the site from src/ and i18n/. No packages needed:
//   node build.mjs            the site itself, in this folder, as GitHub Pages serves it
//   node build.mjs <folder>   a copy for a look at it, with links that also work without a server
import {createHash} from 'node:crypto';
import {cpSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {languages, site} from './src/config.mjs';
import {licenses, page} from './src/page.mjs';

const base = import.meta.dirname, to = process.argv[2] || base, index = process.argv[2] ? 'index.html' : '';
const read = (f) => readFileSync(join(base, f), 'utf8'), put = (f, s) => { mkdirSync(join(to, f, '..'), {recursive: true}); writeFileSync(join(to, f), s); };
const mark = (f) => createHash('sha256').update(read(f)).digest('hex').slice(0, 8), css = mark('css/site.css'), js = mark('js/site.js');
const english = JSON.parse(read('i18n/en.json')), missing = [];
/** The English text wherever the other language has none. */
function fill(en, own, where) {
  if (own === undefined) { missing.push(where); return en; }
  if (typeof en !== 'object') return own;
  const keys = Object.keys(en).map((k) => [k, fill(en[k], own[k], where + '.' + k)]);
  return Array.isArray(en) ? keys.map(([, v]) => v) : Object.fromEntries(keys);
}
const texts = {};
for (const [lang] of languages) {
  let own = {}; try { own = JSON.parse(read(`i18n/${lang}.json`)); } catch (e) { if (e.code !== 'ENOENT') throw new Error(lang + ': ' + e.message); }
  texts[lang] = fill(english, own, lang);
}
const here = languages.map(([l]) => [l, texts[l].ui.here]);
for (const [lang] of languages) {
  const t = texts[lang], folder = lang === 'en' ? '' : lang + '/', root = lang === 'en' ? '' : '../';
  put(folder + 'index.html', page(t, {lang, root, index, css, js, here}));
  put(folder + 'licenses/index.html', licenses(t, {lang, root: root + '../', index, css, bsd: read('licenses/BSD-2-Clause.txt')}));
}
const urls = ['', 'licenses/'].map((p) => languages.map(([l]) => `<url><loc>${site}${l === 'en' ? '' : l + '/'}${p}</loc>${languages.map(([a]) => `<xhtml:link rel="alternate" hreflang="${a}" href="${site}${a === 'en' ? '' : a + '/'}${p}"/>`).join('')}</url>`).join('\n')).join('\n');
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n<url><loc>${site}static-ip/</loc></url>\n</urlset>\n`);
put('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}sitemap.xml\n`);
if (index) for (const f of ['css', 'js', 'img', 'icons', 'fonts', 'assets', 'static-ip', 'licenses']) cpSync(join(base, f), join(to, f), {recursive: true, filter: (p) => !p.endsWith('licenses/index.html')});
console.log(`${languages.length} languages` + (missing.length ? `, in English because the translation is missing: ${missing.join(' ')}` : ', all complete'));
