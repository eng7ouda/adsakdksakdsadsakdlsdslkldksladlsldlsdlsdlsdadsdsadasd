// The pages that are written as texts: services, comparisons and the blog. content/pages/<id>.<language>.md
import {site} from './config.mjs';
import {esc, footer, icon} from './page.mjs';

// A price reads the same in both directions of writing.
const sums = (html) => html.replace(/\$(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\$/g, (_, a, b) => `<bdi dir="ltr">$${a || b}</bdi>`);
const homes = ['download', 'server', 'mac', 'price', 'support', 'editions'], size = {tech: [1680, 1050], boxes: [1680, 1050], server: [1680, 1050], mac: [1680, 1050], take: [1200, 750], taken: [1200, 750]};
export const shots = ['address', 'boxes', 'choose', 'mac', 'plug', 'server', 'service', 'take', 'taken', 'tech'];

/** The head lines "name: value" and the text after them. */
export function split(file) {
  const [head, ...rest] = file.replace(/\r/g, '').split('\n\n'), out = {body: rest.join('\n\n')};
  for (const l of head.split('\n')) { const i = l.indexOf(': '); if (i > 0) out[l.slice(0, i)] = l.slice(i + 2).trim(); }
  for (const k of ['title', 'desc', 'h1', 'intro']) if (!out[k]) throw new Error('no ' + k);
  return out;
}

/**
 * The text as HTML. It knows: ## and ### headings, - and 1. lists, | tables |, > warnings, !picture caption, "? question" with its answer,
 * **bold** and [text](place), where a place is another page's id, a part of the start page (#download) or an https address.
 * Everything else is plain text, HTML too.
 */
export function render(body, {link, words, root, lang}) {
  const toc = [], faq = [], out = [], cell = (v) => v === '+' ? `<span class="yes">${icon('check')}${esc(words.yes)}</span>` : v === '-' ? `<span class="nope">${icon('dash')}${esc(words.no)}</span>` : line(v);
  const line = (s) => sums(esc(s)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, to) => { const [href, more] = link(to.replace(/&amp;/g, '&')); return `<a href="${esc(href)}"${more}>${text}</a>`; });
  const plain = (s) => s.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  for (const block of body.split(/\n{2,}/)) for (const part of block.split(/\n(?=\? |#{2,3} |\| |!)|(?<=^#{2,3} .*)\n|(?<=^!.*)\n|(?<=^\|.*)\n(?!\|)/).reduce((all, p) => { if (p.startsWith('|') && all.at(-1)?.startsWith('|')) all[all.length - 1] += '\n' + p; else all.push(p); return all; }, [])) {
    const text = part.trim(); if (!text) continue; const rows = text.split('\n');
    if (text.startsWith('## ')) { const id = 's' + (toc.length + 1); toc.push([id, text.slice(3)]); out.push(`<h2 id="${id}">${line(text.slice(3))}</h2>`); }
    else if (text.startsWith('### ')) out.push(`<h3>${line(text.slice(4))}</h3>`);
    else if (text.startsWith('? ')) faq.push([plain(rows[0].slice(2)), plain(rows.slice(1).join(' ')), `<details><summary><span>${line(rows[0].slice(2))}</span>${icon('chevron')}</summary><p>${line(rows.slice(1).join(' '))}</p></details>`]);
    else if (text.startsWith('> ')) out.push(`<p class="warn">${line(rows.map((r) => r.replace(/^> ?/, '')).join(' '))}</p>`);
    else if (text.startsWith('!')) { const [, name, caption] = text.match(/^!(\w+) (.+)$/) || []; if (!shots.includes(name)) throw new Error('no such picture: ' + text); const [w, h] = size[name] || [840, 1120], src = `${root}assets/shots/${name}-${lang === 'ar' ? 'ar' : 'en'}.webp`;
      out.push(`<figure${h > w ? ' class="upright"' : ''}><button class="shot" type="button" data-zoom aria-label="${esc(words.zoom)}: ${esc(caption)}"><img src="${src}" alt="${esc(caption)}" width="${w}" height="${h}" loading="lazy" decoding="async"></button><figcaption>${esc(caption)}</figcaption></figure>`); }
    else if (text.startsWith('|')) { const [head, ...cells] = rows.map((r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim())); if (cells.some((r) => r.length !== head.length)) throw new Error('a table row has another number of cells: ' + head.join(' | ')); out.push(table(head, cells, cell)); }
    else if (/^- /.test(text)) out.push(`<ul>${rows.map((r) => `<li>${line(r.replace(/^- /, ''))}</li>`).join('')}</ul>`);
    else if (/^\d+\. /.test(text)) out.push(`<ol>${rows.map((r) => `<li>${line(r.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`);
    else out.push(`<p>${line(rows.join(' '))}</p>`);
  }
  return {html: out.join('\n'), toc, faq};
}
const table = (head, rows, cell) => `<table class="stack${head.length < 4 ? ' versus' : ''}"><thead><tr>${head.map((h) => h ? `<th scope="col">${esc(h)}</th>` : '<td></td>').join('')}</tr></thead><tbody>${rows.map(([h, ...r]) => `<tr><th scope="row">${cell(h)}</th>${r.map((c, i) => `<td data-l="${esc(head[i + 1])}"><span>${cell(c)}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`;

const prices = (s, data) => s.replace(/\{(tech|server|mac)\}/g, (_, id) => '$' + data.programs[id].price);
const day = (d, lang) => new Date(d).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', {dateStyle: 'long', timeZone: 'UTC'});

/** What every one of these pages has around its text. `has` are the languages that this page is written in. */
function shell(t, w, {lang, path, has, title, desc, type, crumbs, schema, css, js, index, data, main}) {
  const rtl = lang === 'ar', at = (l) => site + (l === 'en' ? '' : l + '/') + path + '/', deep = (lang === 'en' ? '' : lang + '/') + path, root = '../'.repeat(deep.split('/').length), home = root + (lang === 'en' ? '' : lang + '/') + index;
  const names = Object.fromEntries(data.languages), there = (l) => root + (l === 'en' ? '' : l + '/') + path + '/' + index, shown = has.filter((l) => names[l]);
  const trail = [[t.foot.home, home, ''], ...crumbs.map(([n, p]) => [n, root + (lang === 'en' ? '' : lang + '/') + p + '/' + index, p])];
  const nav = [[w.compare, 'compare'], [w.blog, 'blog']].map(([n, p]) => `<a href="${root}${lang === 'en' ? '' : lang + '/'}${p}/${index}"${path === p ? ' aria-current="page"' : ''}>${esc(n)}</a>`).join('');
  const graph = {'@context': 'https://schema.org', '@graph': [...schema(at(lang)), {'@type': 'BreadcrumbList', itemListElement: [...trail.map(([name, , p]) => [name, site + (lang === 'en' ? '' : lang + '/') + (p && p + '/')]), [title, at(lang)]].map(([name, item], i) => ({'@type': 'ListItem', position: i + 1, name, item}))}]};
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}"${data.stats ? ` data-stats="${esc(data.stats)}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#6126d6">
<link rel="canonical" href="${at(lang)}">
${shown.map((l) => `<link rel="alternate" hreflang="${l}" href="${at(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${at(shown.includes('en') ? 'en' : lang)}">
<link rel="icon" href="${root}img/logo.png" type="image/png">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="Fixxxo Share"><meta property="og:url" content="${at(lang)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${site}assets/og-${rtl ? 'ar' : 'en'}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${root}css/site.css?${css}">
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.ui.skip)}</a>
<header class="top" id="top"><div class="wide">
  <a class="brand" href="${home}"><img src="${root}img/logo.png" alt="" width="36" height="36"><b dir="ltr">Fixxxo Share</b></a>
  <nav id="nav" aria-label="${esc(t.ui.menu)}"><a href="${home}">${esc(t.foot.home)}</a><a href="${home}#editions">${esc(t.nav[0])}</a>${nav}<a href="${home}#price">${esc(t.nav[3])}</a><a href="${home}#support">${esc(t.nav[5])}</a></nav>
  <details class="lang"><summary aria-label="${esc(t.ui.language)}: ${lang.toUpperCase()} ${esc(names[lang])}">${icon('globe')}<span data-code="${lang.toUpperCase()}">${esc(names[lang])}</span></summary><div>${shown.map((l) => `<a href="${there(l)}" lang="${l}" hreflang="${l}" data-lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${esc(names[l])}</a>`).join('')}</div></details>
  <a class="btn small-btn" href="${home}#download">${esc(t.ui.now)}</a>
  <button id="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="${esc(t.ui.menu)}">${icon('menu')}</button>
</div></header>
<main id="main" class="wide text">
<nav class="crumbs" aria-label="${esc(w.crumbs)}">${trail.map(([n, href]) => `<a href="${href}">${esc(n)}</a>`).join('')}</nav>
${main({root, home, to: (p) => root + (lang === 'en' ? '' : lang + '/') + p + '/' + index})}
</main>
${footer(t, {lang, root, index, data, inner: home})}
<div class="dock" id="dock" role="region" aria-label="${esc(t.ui.now)}" hidden><a class="btn" href="${home}#download">${icon('down')}<span>${esc(t.ui.now)}</span></a></div>
<aside id="offer" hidden>${shown.map((l) => `<a href="${there(l)}" lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}" data-lang="${l}" hidden>${esc(data.offer[l])}</a>`).join('')}<button type="button" aria-label="${esc(t.ui.close)}">${icon('close')}</button></aside>
<dialog id="viewer" aria-label="${esc(t.ui.zoom)}"><button type="button" aria-label="${esc(t.ui.close)}">${icon('close')}</button><div><img alt=""></div></dialog>
<script src="${root}js/site.js?${js}"></script>
</body>
</html>
`;
}

const card = (p, a, to, w, data) => `<li><a href="${to(p.path)}"><span class="kind">${esc(p.kind === 'blog' ? w.categories[p.category] : p.kind === 'compare' ? w.compare : 'Fixxxo Share')}</span><b>${esc(prices(a.h1, data))}</b><span>${esc(prices(a.desc, data))}</span></a></li>`;

/** One written page. `all` has every page: id to {path, kind, …, texts: {language: split file}}. */
export function article(t, w, id, {lang, all, css, js, index, data}) {
  const p = all[id], a = p.texts[lang], has = Object.keys(p.texts), hub = {compare: [[w.compare, 'compare']], blog: [[w.blog, 'blog']]}[p.kind] || [];
  return shell(t, w, {lang, path: p.path, has, title: prices(a.title, data), desc: prices(a.desc, data), type: 'article', crumbs: hub, css, js, index, data,
    schema: (url) => { const {faq} = render(prices(a.body, data), {link: () => ['', ''], words: t.ui, root: '', lang});
      return [{'@type': p.kind === 'blog' ? 'BlogPosting' : 'Article', headline: prices(a.h1, data), description: prices(a.desc, data), inLanguage: lang, datePublished: p.published, dateModified: p.updated, image: `${site}assets/shots/${p.picture}-${lang === 'ar' ? 'ar' : 'en'}.webp`, mainEntityOfPage: url, author: {'@type': 'Organization', name: 'Fixxxo', url: site}, publisher: {'@type': 'Organization', name: 'Fixxxo', url: site, logo: {'@type': 'ImageObject', url: site + 'img/logo.png'}}},
        ...(faq.length ? [{'@type': 'FAQPage', inLanguage: lang, mainEntity: faq.map(([q, x]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: x}}))}] : [])]; },
    main: ({root, home, to}) => {
      const link = (place) => { if (place.startsWith('https://')) return [place, ' target="_blank" rel="noopener"']; if (place[0] === '#' && homes.includes(place.slice(1))) return [home + place, '']; const other = all[place]; if (!other?.texts[lang]) throw new Error(`${id}.${lang}: no page ${place}`); return [to(other.path), '']; };
      const {html, toc, faq} = render(prices(a.body, data), {link, words: t.ui, root, lang}), related = p.related.filter((r) => all[r]?.texts[lang]);
      return `<div class="page"><article>
<h1>${esc(prices(a.h1, data))}</h1><p class="lead">${sums(esc(prices(a.intro, data)))}</p>
<p class="small">Fixxxo · ${esc(w.updated)} <time datetime="${p.updated}">${day(p.updated, lang)}</time></p>
${html}
${faq.length ? `<h2 id="faq">${esc(w.faq)}</h2><div class="asked">${faq.map((f) => f[2]).join('')}</div>` : ''}
${p.sources.length ? `<div class="origin"><h2>${esc(w.sources)}</h2><p>${esc(w.checked.replace('{date}', day(p.updated, lang)))}</p><p>${p.sources.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener nofollow"><bdi>${esc(n)}</bdi></a>`).join(' · ')}</p>${p.name ? `<p>${esc(w.marks.replace('{name}', p.name))}</p>` : ''}</div>` : ''}
</article>
<div class="side"><div class="buy"><b>${esc(w.card)}</b><p>${sums(esc(prices(w.from, data)))}</p><a class="btn" href="${home}#download">${icon('down')}<span>${esc(t.ui.now)}</span></a><a class="btn quiet" href="${esc(data.links.whatsapp)}" target="_blank" rel="noopener" data-ev="whatsapp">${esc(w.ask)}</a></div>
<nav aria-label="${esc(w.contents)}"><b>${esc(w.contents)}</b>${toc.map(([i, n]) => `<a href="#${i}">${esc(n)}</a>`).join('')}${faq.length ? `<a href="#faq">${esc(w.faq)}</a>` : ''}</nav></div></div>
${related.length ? `<section class="more"><h2>${esc(w.related)}</h2><ul class="cards">${related.map((r) => card(all[r], all[r].texts[lang], to, w, data)).join('')}</ul></section>` : ''}`; }});
}

/** The start page of the comparisons or of the blog. */
export function hub(t, w, kind, {lang, all, css, js, index, data}) {
  const list = Object.values(all).filter((p) => p.kind === kind && p.texts[lang]).sort((a, b) => b.published.localeCompare(a.published)), has = ['en', 'ar'].filter((l) => Object.values(all).some((p) => p.kind === kind && p.texts[l]));
  return shell(t, w, {lang, path: kind, has, title: w[kind + 'Title'], desc: w[kind + 'Desc'], type: 'website', crumbs: [], css, js, index, data,
    schema: (url) => [{'@type': kind === 'blog' ? 'Blog' : 'CollectionPage', name: w[kind + 'H'], description: w[kind + 'Desc'], url, inLanguage: lang}],
    main: ({to}) => `<h1>${esc(w[kind + 'H'])}</h1><p class="lead">${esc(w[kind + 'P'])}</p>
${kind === 'compare' ? table(w.table[0], w.table.slice(1).map((r) => r.map((c) => prices(c, data))), (c) => sums(esc(c))) : ''}
<ul class="cards">${list.map((p) => card(p, p.texts[lang], to, w, data)).join('')}</ul>`});
}
