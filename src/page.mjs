import {checked, site, sources} from './config.mjs';

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const path = {
  chat: 'M4 4h16a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H10l-5 4v-4H4a1.5 1.5 0 0 1-1.5-1.5v-10A1.5 1.5 0 0 1 4 4zM7 8.5h10M7 12.5h6',
  image: 'M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4M15 8.5h.01',
  voice: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7',
  bell: 'M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4M12 5V3',
  arrow: 'M5 12h14m-6-6 6 6-6 6', down: 'M12 4v11m-5-5 5 5 5-5M5 20h14', globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3.5 6 3.5 9s-.5 6-3.5 9c-3-3-3.5-6-3.5-9S9 6 12 3',
  play: 'M8 5v14l11-7z', menu: 'M4 7h16M4 12h16M4 17h16', close: 'M6 6l12 12M18 6 6 18', check: 'M5 12.5l4.5 4.5L19 7.5', dash: 'M7 12h10', chevron: 'M6 9l6 6 6-6',
};
const apple = '<svg class="apple" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';
export const icon = (name, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${path[name]}"/></svg>`;
/** The orange button of every page's head. It opens the videos in the language of the page. */
export const guide = (data, lang, root, index, here) => `<a class="guide" href="${root}${lang === 'en' ? '' : lang + '/'}videos/${index}"${here ? ' aria-current="page"' : ''}>${icon('play')}${esc(data.guide.label[lang] || data.guide.label.en)}</a>`;
// The three things of the trade, drawn once.
const phone = '<svg class="thing" viewBox="0 0 64 96" aria-hidden="true"><rect x="9" y="3" width="46" height="82" rx="9" fill="#2b2140"/><rect x="13" y="8" width="38" height="72" rx="5" fill="#a98bf0"/><path d="M13 58 51 22v53a5 5 0 0 1-5 5H18a5 5 0 0 1-5-5z" fill="#8a63e8"/><rect x="26" y="11" width="12" height="3" rx="1.5" fill="#2b2140"/><path d="M27 85h10v8H27z" fill="#d6d1e0"/></svg>';
const box = '<svg class="thing" viewBox="0 0 96 72" aria-hidden="true"><path d="M8 14h80a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6" fill="#0b7a4b"/><path d="M2 44h92v12a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6z" fill="#08603b"/><rect x="12" y="24" width="34" height="12" rx="3" fill="#d9f3e6"/><circle cx="60" cy="30" r="4" fill="#ffd95a"/><circle cx="73" cy="30" r="4" fill="#7fe3b3"/><path d="M12 48h16v8H12zM34 48h16v8H34z" fill="#042f1d"/><path d="M12 62h10v5H12zM74 62h10v5H74z" fill="#2b2140"/></svg>';
const plug = '<svg class="plug" viewBox="0 0 48 24" aria-hidden="true"><path d="M0 9h6v6H0z" fill="currentColor"/><rect x="6" y="2" width="24" height="20" rx="4" fill="currentColor"/><path d="M30 5h15v14H30z" fill="#e9e5f2"/><path d="M35 8h5v3h-5zM35 13h5v3h-5z" fill="#6d6580"/></svg>';

/** One language of the page. `root` leads from the page to the site's own folder, `index` is added to links to folders in a preview from files. */
export function page(t, {lang, root, index, css, js, here, data}) {
  const {links, languages, sections, notice, stats} = data, on = (...ids) => ids.filter((id) => programs[id].shown);
  const egp = lang === 'ar' ? data.egp : null, inPounds = (cost) => egp ? (Math.round(cost * egp.rate / 5) * 5).toLocaleString('en-US') + ' جنيه' : '', pounds = (cost) => egp ? `<small dir="rtl">${esc(inPounds(cost))}</small>` : '';
  // An offer has a last day, so only a price that stays is written into the order.
  const programs = egp ? Object.fromEntries(Object.entries(data.programs).map(([id, p]) => [id, p.price && p.order && !p.offer ? {...p, order: p.order.replace(/%0A|$/, (rest) => encodeURIComponent('\n' + inPounds(p.price)) + rest)} : p])) : data.programs;
  const rtl = lang === 'ar', shots = rtl ? 'ar' : 'en', home = lang === 'en' ? site : site + lang + '/', dir = (l) => (l === 'en' ? root || './' : root + l + '/') + index;
  const cell = (v) => v === '+' ? `<span class="yes">${icon('check')}${esc(t.ui.yes)}</span>` : v === '-' ? `<span class="nope">${icon('dash')}${esc(t.ui.no)}</span>` : `<bdi>${esc(v)}</bdi>`;
  const table = (cls, head, rows, name) => `<table class="${cls}" aria-label="${esc(name)}"><thead><tr>${head.map((h) => `<th scope="col">${h === 'Mac' ? apple : ''}<bdi>${esc(h)}</bdi></th>`).join('')}</tr></thead><tbody>${rows.map(([h, ...cells]) => `<tr><th scope="row">${esc(h)}</th>${cells.map((c, i) => `<td data-l="${esc(head[i + 1])}">${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const ready = parseFloat(programs.tech.version) >= 7;     // The chat and the bird came with 7.0.
  const logo = (name) => social(name, root), size = {chat: [1680, 1050], bell: [1680, 1050], tech: [1680, 1050], boxes: [1680, 1050], server: [1680, 1050], mac: [1680, 1050], take: [1200, 750], taken: [1200, 750]};
  const shot = (name, alt, eager) => { const [w, h] = size[name] || [840, 1120]; return `<button class="shot" type="button" data-zoom aria-label="${esc(t.ui.zoom)}: ${esc(alt)}"><img src="${root}assets/shots/${name}-${shots}.webp" alt="${esc(alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></button>`; };
  const out = (href, text, cls, more = '') => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener"${more}>${text}</a>`;
  const go = (id, cls = 'btn') => { const p = programs[id], text = p.download && ['server', 'mac'].includes(id) ? t.ui.now : t[id].b; return p.state === 'off' || !(p.download || p.order) ? `<span class="${cls} dead">${esc(t.ui.off)}</span>` : out(p.download || p.order, (p.download ? icon('down') : logo('whatsapp')) + `<span>${esc(text)}</span>`, p.download ? cls : 'btn whatsapp', ` data-ev="${p.download ? 'download' : p.state === 'soon' ? 'notify' : 'order'}-${id}"`); };
  // Where an edition is presented: the subscription first, the download beside it.
  const both = (id, gold = '') => { const p = programs[id]; return p.state === 'available' && p.order && p.download ? out(p.order, logo('whatsapp') + `<span>${esc(id === 'server' ? t.server.b : t.price.b)}</span>`, 'btn whatsapp', ` data-ev="order-${id}"`) + go(id, 'btn quiet') : go(id, 'btn' + gold); };
  const state = (id) => programs[id].state === 'soon' ? t.ui.soon : programs[id].state === 'off' ? t.ui.off : id === 'client' ? t.ui.free : id === 'mac' ? t.macs.status : t.ui.available;
  // The Arabic page also names the price in pounds, to the nearest five, and its orders carry it.
  // An offer stands beside the usual price, and js/site.js takes it away after its last day.
  const sum = (id) => { const {price, offer} = programs[id]; return `<b dir="ltr" class="usual">$${price}${pounds(price)}</b>${offer ? `<b dir="ltr" class="offer" data-until="${esc(offer.until)}">$${offer.price}${pounds(offer.price)}</b>` : ''}`; };
  const picture = (id) => programs[id].picture ? `<button class="shot" type="button" data-zoom aria-label="${esc(t.ui.zoom)}: ${esc(programs[id].name)}"><img src="${root}${esc(programs[id].picture)}" alt="${esc(programs[id].name)}" width="1680" height="1050" loading="lazy" decoding="async"></button>` : shot(programs[id].shot, programs[id].name);
  const list = (items) => `<ul class="ticks">${items.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>`;
  const facts = (items) => `<dl class="facts">${items.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  const steps = (items, pictures) => `<ol class="steps">${items.map(([a, b], i) => `<li>${shot(pictures[i], a)}<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div></li>`).join('')}</ol>`;
  const edition = (id) => `<article class="edition ${id}"><p class="fits">${esc(t[id].t)}</p><h3>${id === 'mac' ? apple : ''}<bdi>${programs[id].name}</bdi></h3>${programs[id].state === 'available' ? '' : `<span class="tag">${esc(state(id))}</span>`}<p>${esc(t[id].d)}</p>${list(t[id].f)}${id === 'server' && programs.server.order && programs.server.state === 'available' ? out(programs.server.order, logo('whatsapp') + `<span>${esc(t.server.b)}</span>`, 'btn whatsapp', ' data-ev="order-server"') : id === 'mac' && programs.mac.order && programs.mac.state === 'available' ? out(programs.mac.order, logo('whatsapp') + `<span>${esc(t.mac.b)}</span>`, 'btn whatsapp', ' data-ev="order-mac"') : go(id)}</article>`;
  // 3 and 6 months from content/plans.json, the year from content/site.json. Every plan has its own order, and the style sheet shows the one of the chosen plan.
  const plans = (id) => Object.entries(data.plans?.[id] || {}).map(([months, cost], i) => ({months, cost, name: t.price.plans[i + 1]}));
  const choice = (id) => `<fieldset><legend>${esc(t.price.plans[0])}</legend>${plans(id).map((p) => `<label><input type="radio" name="plan-${id}" class="m${p.months}"><span>${esc(p.name)}</span><b dir="ltr">$${p.cost}${pounds(p.cost)}</b></label>`).join('')}<label><input type="radio" name="plan-${id}" class="m12" checked><span>${esc(t.price.plans[3])}<small>${esc(t.price.plans[4])}</small></span>${sum(id)}</label></fieldset>`;
  const orders = (id, text) => plans(id).map((p) => out(data.links.whatsapp + '?text=' + encodeURIComponent(`${programs[id].name}, ${p.months} months: $${p.cost}` + (inPounds(p.cost) && '\n' + inPounds(p.cost))), text, `btn whatsapp o${p.months}`, ` data-ev="order-${id}"`)).join('') + out(programs[id].order, text, 'btn whatsapp o12', ` data-ev="order-${id}"`);
  const sold = (id) => plans(id).length && programs[id].state === 'available' && programs[id].order;
  const price = (id, text, note, button) => `<article class="${id}"><h3>${id === 'mac' ? apple : ''}<bdi>${programs[id].name}</bdi></h3><p>${esc(text)}</p>${sold(id) ? choice(id) : `<p class="sum">${sum(id)} <span>${esc(t.ui.year)}</span></p>`}${note ? `<p class="small">${esc(note)}</p>` : ''}${button}</article>`;
  const row = (id, need, note) => { const p = programs[id], data = [p.version && `${esc(t.ui.version)} <bdi>${p.version}</bdi>`, p.size && `<bdi>${p.size}</bdi>`].filter(Boolean).join(' · ');
    return `<li class="${id}">${picture(id)}<div><h3>${id === 'mac' ? apple : ''}<bdi>${p.name}</bdi></h3><p>${esc(need)}${id === 'mac' ? '' : ` · <bdi>${esc(t.ui.bit)}</bdi>`}</p>${note ? `<p class="small">${esc(note)}</p>` : ''}</div><p class="data"><b>${esc(state(id))}</b>${data ? ` <br>${data}` : ''}</p>${go(id)}</li>`; };
  const nav = `<a href="#top">${esc(t.foot.home)}</a>` + t.nav.map((n, i) => { const id = ['editions', 'how', 'compare', 'price', 'download', 'support'][i]; const blog = id === 'download' && data.written?.[lang]?.find(([p]) => p === 'blog'); // The button beside the menu is the download already.
    return blog ? `<a href="${dir(lang).slice(0, -index.length || undefined)}blog/${index}">${esc(blog[1])}</a>` : sections.includes(id) ? `<a href="#${id}">${esc(n)}</a>` : ''; }).join('');
  const compared = on('client', 'tech', 'server', 'mac'), column = {client: 1, tech: 2, server: 3, mac: 4};
  const editions = [...t.ed.rows.map((r) => [r[0], ...compared.map((id) => r[column[id]])]), [t.ed.state, ...compared.map((id) => id === 'client' && programs.client.state === 'available' ? t.ui.available : state(id))], [t.ed.price, ...compared.map((id) => id === 'client' ? t.ui.free : programs[id].state === 'soon' ? t.ed.launch.replace('{price}', '$' + programs[id].price) : '$' + programs[id].price)]];
  const langs = languages.map(([l, name]) => `<a href="${dir(l)}" lang="${l}" hreflang="${l}" data-lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${name}</a>`).join('');
  const known = {'@context': 'https://schema.org', '@graph': [
    ...on('client', 'tech', 'server').filter((id) => programs[id].state === 'available').map((id) => ({'@type': 'SoftwareApplication', name: programs[id].name, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Windows 10, Windows 11', softwareVersion: programs[id].version, description: t[id].d, url: home, offers: [...plans(id).map((p) => ({'@type': 'Offer', name: p.name, price: String(p.cost), priceCurrency: 'USD'})), {'@type': 'Offer', ...(id !== 'client' && {name: t.price.plans[3]}), price: String(programs[id].price || 0), priceCurrency: 'USD'}]})),
    ...(sections.includes('faq') ? [{'@type': 'FAQPage', inLanguage: lang, mainEntity: t.faq.q.map(([q, a]) => ({'@type': 'Question', name: q, acceptedAnswer: {'@type': 'Answer', text: a}}))}] : [])]};
  // The start page follows the language that the visitor chose before. Nobody is sent away by the language of the browser: js/site.js offers it.
  const choose = lang === 'en' ? `<script>try{var s=localStorage.getItem('lang');if(${JSON.stringify(languages.slice(1).map(([l]) => l))}.indexOf(s)>=0)location.replace(s+'/${index}'+location.hash)}catch(e){}</script>` : '';

  const parts = {
    editions: `<section class="wide" id="editions">
  <h2>${esc(t.choose.h)}</h2><p class="lead">${esc(t.choose.q)}</p>
  <div class="who">${['cust', 'tech'].map((k) => `<button type="button" data-who="${k}" aria-pressed="${k === 'tech'}" aria-controls="for-${k}">${k === 'cust' ? phone : box}<span><b>${esc(t.choose[k][0])}</b>${esc(t.choose[k][1])}</span></button>`).join('')}</div>
  <div id="for-cust" class="only">${on('client').map(edition).join('')}<div class="beside">${shot('choose', 'Fixxxo Share Client')}${shot('plug', 'Fixxxo Share Client')}</div></div>
  <div id="for-tech"><div class="three">${on('tech', 'server', 'mac').map(edition).join('')}</div>
  <h3 class="mid">${esc(t.ed.h)}</h3>${table('stack editions', [t.ed.col, ...compared.map((id) => ({client: 'Client', tech: 'Technician', server: 'SERVER', mac: 'Mac'})[id])], editions, t.ed.h)}
  <p class="freebar">${esc(t.price.client)}</p><p class="ours-too"><b>${esc(t.price.old[0])}</b> ${esc(t.price.old[1])}</p></div>
</section>`,
    how: `<section class="band port" id="how"><div class="wide">
  <h2>${esc(t.port.h)}</h2><p class="lead">${esc(t.port.p)}</p>
  ${steps(t.port.steps, ['choose', 'address', 'plug'])}
  <div class="show">${shot('tech', 'Fixxxo Share Technician')}${facts(t.port.f)}</div>
  <p class="warn">${esc(t.port.warn)}</p>
</div></section>`,
    boxes: `<section class="box" id="boxes"><div class="wide">
  <h2>${esc(t.box.h)}</h2><p class="lead">${esc(t.box.p)}</p>
  ${steps(t.box.steps, ['boxes', 'take', 'taken'])}
  ${facts(t.box.f)}
  <p class="warn">${esc(t.box.warn)}</p>
</div></section>`,
    chat: `<section class="wide talk" id="chat">
  ${ready ? '' : `<p class="tag">${esc(t.chat.tag)}</p>`}<h2>${esc(t.chat.h)}</h2><p class="lead">${esc(t.chat.p)}</p>
  <div class="show">${shot('chat', t.chat.h)}${facts(t.chat.f)}</div>
  <div class="show bird"><div><h3>${esc(t.chat.b)}</h3><p>${esc(t.chat.bp)}</p>${facts(t.chat.g)}</div><div class="perch" id="perch" data-bell="${rtl ? 39.4 : 34.1}"><button type="button" class="btn quiet" id="fly" hidden>${esc(t.chat.fly)}</button>${shot('bell', t.chat.b)}</div></div>
  <div class="flyer" id="bird" aria-hidden="true" hidden>${bird}</div>
</section>`,
    server: `<section class="night" id="server"><div class="wide">
  <div><p class="gold"><bdi>FIXXXO SHARE SERVER</bdi></p><h2>${esc(t.srv.h)}</h2><p class="lead">${esc(t.srv.p)}</p>${facts(t.srv.f)}<p class="act">${both('server', ' goldbtn')}</p><p class="small">${esc(t.srv.note)}</p></div>
  ${picture('server')}
</div></section>`,
    mac: `<section class="macs" id="mac"><div class="wide">
  ${picture('mac')}
  <div><p class="name">${apple}<bdi>${esc(programs.mac.name)}</bdi></p><h2>${esc(t.macs.h)}</h2><p class="tag">${esc(state('mac'))}</p><p class="lead">${esc(t.macs.p)}</p><p>${esc(t.macs.note)}</p><p class="act">${both('mac')}</p></div>
</div></section>`,
    privacy: `<section class="band" id="privacy"><div class="wide"><h2>${esc(t.safe.h)}</h2>${facts(t.safe.f)}</div></section>`,
    compare: `<section class="wide" id="compare">
  <h2>${esc(t.cmp.h)}</h2><p class="lead">${esc(t.cmp.p)}</p>
  ${table('stack versus', [t.cmp.col, 'Fixxxo Share', 'USB Redirector', 'VirtualHere', t.cmp.vpn], t.cmp.rows, t.cmp.h)}
  <p class="small">${esc(t.cmp.note)}<br>${esc(t.cmp.src)} ${sources.map(([n, u]) => out(u, `<bdi>${n}</bdi>`, '')).join(' · ')} <time datetime="${checked}" hidden></time></p>
  <p class="lead end">${esc(t.cmp.end)}</p>${data.written?.[lang] ? `<p class="act">${data.written[lang].filter(([p]) => p.startsWith('compare/')).map(([p, n]) => `<a class="btn quiet" href="${root}${lang === 'en' ? '' : lang + '/'}${p}/${index}"><bdi>${esc(n)}</bdi></a>`).join('')}</p>` : ''}
</section>`,
    price: `<section class="band" id="price"><div class="wide">
  <h2>${esc(t.price.h)}</h2>
  <div class="prices">${on('tech', 'server', 'mac').map((id) => price(id, t.price[id[0]], programs[id].state === 'soon' ? t.price.ms : id === 'mac' ? t.price.mn : '', sold(id) ? orders(id, logo('whatsapp') + `<span>${esc(t.price.b)}</span>`) : programs[id].state === 'available' && programs[id].order ? out(programs[id].order, logo('whatsapp') + `<span>${esc(t.price.b)}</span>`, 'btn whatsapp', ` data-ev="order-${id}"`) : go(id, 'btn quiet'))).join('')}</div>
  ${egp ? `<p class="small rate">${`الأسعار بالجنيه المصري محسوبة على سعر الدولار في Binance P2P: الدولار = ${esc(egp.rate)} جنيه، بتاريخ ${new Date(egp.date).toLocaleDateString('ar-EG-u-nu-latn', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'})}. بتتحدّث كل 3 أيام.`}</p>` : ''}
  <p class="freebar">${esc(t.price.client)}</p>
  ${facts([t.price.pay, t.price.key, t.price.old])}
</div></section>`,
    download: `<section class="wide" id="download">
  <h2>${esc(t.dl.h)}</h2><p class="lead">${esc(t.dl.p)}</p>
  <ul class="files">${on('client', 'tech', 'server', 'mac').map((id) => row(id, id === 'mac' ? t.dl.mac : t.dl.win, id === 'client' ? t.dl.note : ['server', 'mac'].includes(id) && programs[id].state === 'available' && !programs[id].download ? t.dl.sn : '')).join('')}</ul>
  <p>${out(links.telegram, logo('telegram') + `<span>${esc(t.dl.tg)}</span>`, 'btn telegram', ' data-ev="telegram"')}</p>
</section>`,
    faq: `<section class="band" id="faq"><div class="wide faq"><h2>${esc(t.faq.h)}</h2><div>${t.faq.q.map(([q, a]) => `<details><summary><span>${esc(q)}</span>${icon('chevron')}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>`,
    support: `<section class="wide help" id="support"><div><h2>${esc(t.help.h)}</h2><p class="lead">${esc(t.help.p)}</p></div>
  <p class="act">${out(links.whatsapp, logo('whatsapp') + `<span>${esc(t.help.wa)}</span>`, 'btn whatsapp', ' data-ev="whatsapp"')}${out(links.telegram, logo('telegram') + `<span>${esc(t.help.tg)}</span>`, 'btn telegram', ' data-ev="telegram"')}${out(links.facebook, logo('facebook') + '<span>Facebook</span>', 'btn facebook', ' data-ev="facebook"')}${out(rtl ? links.feedbackAr : links.feedback, logo('whatsapp') + `<span>${esc(t.help.exp)}</span>`, 'btn whatsapp')}</p></section>`,
  };

  return `<!DOCTYPE html>
<html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}"${stats ? ` data-stats="${esc(stats)}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${choose}
<title>${esc(t.meta.title)}</title>
<meta name="description" content="${esc(t.meta.desc)}">
<meta name="theme-color" content="#6126d6">
<link rel="canonical" href="${home}">
${languages.map(([l]) => `<link rel="alternate" hreflang="${l}" href="${l === 'en' ? site : site + l + '/'}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${site}">
<link rel="icon" href="${root}img/logo.png" type="image/png">
<link rel="apple-touch-icon" href="${root}img/logo.png">
<meta property="og:type" content="website"><meta property="og:site_name" content="Fixxxo Share"><meta property="og:url" content="${home}">
<meta property="og:title" content="${esc(t.meta.title)}"><meta property="og:description" content="${esc(t.meta.desc)}">
<meta property="og:image" content="${site}assets/og-${shots}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="${root}fonts/${rtl ? 'cairo-arabic' : 'inter-latin'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}css/site.css?${css}">
<script type="application/ld+json">${JSON.stringify(known).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">${esc(t.ui.skip)}</a>
${notice.shown ? `<p class="notice">${notice.link ? `<a href="${esc(notice.link)}">${esc(t.notice)}</a>` : esc(t.notice)}</p>` : ''}
<header class="top" id="top"><div class="wide">
  <a class="brand" href="#top" aria-label="Fixxxo Share, ${esc(t.foot.home)}"><img src="${root}img/logo.png" alt="" width="36" height="36"><b dir="ltr">Fixxxo Share</b></a>
  <nav id="nav" aria-label="${esc(t.ui.menu)}">${nav}</nav>
  ${guide(data, lang, root, index)}
  <details class="lang"><summary aria-label="${esc(t.ui.language)}: ${lang.toUpperCase()} ${languages.find(([l]) => l === lang)[1]}">${icon('globe')}<span data-code="${lang.toUpperCase()}">${languages.find(([l]) => l === lang)[1]}</span></summary><div>${langs}</div></details>
  <a class="btn small-btn" href="#download">${esc(t.ui.now)}</a>
  <button id="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="${esc(t.ui.menu)}">${icon('menu')}</button>
</div></header>
<main id="main">
<section class="hero"><div class="wide">
  <div class="say">
    <h1>${t.hero.h.map(esc).join('<br>')}</h1>
    <p class="lead">${esc(t.hero.p)}</p>
    <p class="sum-up"><b>${esc(t.hero.s)}</b>${esc(t.hero.p2)}</p>
    <ul class="tags">${t.hero.tags.map((x) => `<li><bdi>${esc(x)}</bdi></li>`).join('')}</ul>
    <p class="act"><a class="btn" href="#editions">${esc(t.hero.b[0])}</a><a class="btn quiet" href="#download">${esc(t.hero.b[1])}</a></p>
  </div>
  <div class="stage">
    <figure class="theirs"><figcaption>${esc(t.hero.cust)}</figcaption>${shot('service', t.hero.cust + ', Fixxxo Share Client', true)}</figure>
    <figure class="ours"><figcaption>${esc(t.hero.you)}</figcaption>${shot('tech', t.hero.you + ', Fixxxo Share Technician', true)}</figure>
    <ul class="lanes"><li class="lane">${phone}<span class="wire"><b>${esc(t.hero.port)}</b><i></i></span>${plug}</li><li class="lane back">${plug}<span class="wire"><b>${esc(t.hero.box)}</b><i></i></span>${box}</li></ul>
    <p class="sample">${esc(t.hero.sample)}</p>
  </div>
</div></section>
${sections.includes('chat') ? `<section class="fresh" aria-label="${esc(t.chat.new)}"><div class="wide"><p><b>${esc(t.chat.new)}</b>${ready ? '' : `<span>${esc(t.ui.soon)}</span>`}</p><ul>${t.chat.top.map(([a, b], i) => `<li><a href="#${i === 3 ? 'perch' : 'chat'}">${icon(['chat', 'image', 'voice', 'bell'][i])}<span><b>${esc(a)}</b>${esc(b)}</span></a></li>`).join('')}</ul></div></section>` : ''}

${sections.map((id) => parts[id]).join('\n\n')}
</main>
${footer(t, {lang, root, index, data})}
<div class="dock" id="dock" hidden><a class="btn" href="#download">${icon('down')}<span>${esc(t.ui.now)}</span></a></div>
<aside id="offer" hidden>${here.map(([l, text]) => `<a href="${dir(l)}" lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}" data-lang="${l}" hidden>${esc(text)}</a>`).join('')}<button type="button" aria-label="${esc(t.ui.close)}">${icon('close')}</button></aside>
<dialog id="viewer" aria-label="${esc(t.ui.zoom)}"><button type="button" aria-label="${esc(t.ui.close)}">${icon('close')}</button><div><img alt=""></div></dialog>
<script src="${root}js/site.js?${js}"></script>
</body>
</html>
`;
}

/** The bird of the bell. It looks to the right; js/site.js flies it to the picture and turns it. */
const bird = `<svg viewBox="0 0 64 56"><path class="wing far" d="M35 27C31 14 22 7 12 5c1 11 6 20 17 26z" fill="#4a1aa8"/><path d="M4 33l17-7 4 11-19 5 5-5z" fill="#4a1aa8"/><path d="M29 45v8m-3 1h7M37 45v8m-3 1h7" fill="none" stroke="#c46a00" stroke-width="2" stroke-linecap="round"/><path d="M17 32c2-10 11-13 19-14 2-7 7-10 12-10 7 0 11 5 11 11 0 14-10 27-25 27-10 0-18-5-17-14z" fill="#6126d6"/><path d="M27 40c8 2 19-3 23-14 3 11-5 20-16 20-3 0-7-3-7-6z" fill="#ffb020"/><path d="M58 15l6 4-7 3z" fill="#ff8a00"/><circle cx="50" cy="16" r="3.2" fill="#fff"/><circle cx="51" cy="16" r="1.7" fill="#1c1430"/><path class="wing" d="M39 30C36 15 26 7 15 4c0 13 5 24 18 31z" fill="#9a72f0"/><path class="shut" d="M20 30c6-6 14-7 21-4-3 9-10 13-20 12z" fill="#9a72f0"/></svg>`;

/** The mark of WhatsApp, Telegram or Facebook, white on the colour behind it. */
export const social = (name, root) => `<img class="social" src="${root}icons/${name}.svg" alt="" width="20" height="20">`;

export function footer(t, {lang, root, index, data, inner = ''}) {
  const {links, sections} = data;
  const at = inner + '#', own = root + (lang === 'en' ? '' : lang + '/'), more = data.written?.[lang] || [];
  return `<footer><div class="wide"><div><a class="brand" href="${at}top"><img src="${root}img/logo.png" alt="" width="40" height="40" loading="lazy"><b dir="ltr">Fixxxo Share</b></a><p>${esc(t.foot.line)}</p></div>
<nav aria-label="Fixxxo"><a href="${at}top">${esc(t.foot.home)}</a>${[['download', 4], ['price', 3], ['support', 5]].map(([id, i]) => sections.includes(id) ? `<a href="${at}${id}">${esc(t.nav[i])}</a>` : '').join('')}</nav>
<nav aria-label="${esc(t.nav[5])}">${[[links.whatsapp, 'WhatsApp', 'whatsapp'], [links.telegram, 'Telegram', 'telegram'], [links.facebook, 'Facebook', 'facebook'], [links.reseller, t.foot.res, 'whatsapp']].map(([u, n, k]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${social(k, root)}${esc(n)}</a>`).join('')}</nav>
<nav aria-label="${esc(t.foot.lic)}"><a href="${root}static-ip/${index}">Fixxxo Static IP</a><a href="${root}${lang === 'en' ? '' : lang + '/'}licenses/${index}">${esc(t.foot.lic)}</a>${more.map(([path, name]) => `<a href="${own}${path}/${index}">${esc(name)}</a>`).join('')}</nav>
<p class="small">© 2026 Fixxxo<br><span lang="en" dir="ltr">Apple, Mac and iPhone are trademarks of Apple Inc. Fixxxo is not affiliated with Apple.</span></p></div><a class="wa" href="${esc(links.whatsapp)}" target="_blank" rel="noopener" data-ev="whatsapp" aria-label="${esc(t.help.wa)}"><img src="${root}icons/whatsapp.svg" alt="" width="26" height="26"></a></footer>`;
}

/** The open source page of one language, in <language>/licenses/. */
export function licenses(t, {lang, root, index, css, bsd, data}) {
  const {languages} = data;
  const rtl = lang === 'ar', self = site + (lang === 'en' ? '' : lang + '/') + 'licenses/', files = root + 'licenses/';
  const part = (name, text, license, links) => `<section><h2><bdi>${name}</bdi></h2><p>${esc(text)}</p><p>${esc(t.lic.by)}: <bdi>${license}</bdi></p><p class="act">${links.map(([u, n]) => `<a href="${esc(u)}">${esc(n)}</a>`).join('')}</p></section>`;
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.lic.h)} | Fixxxo Share</title>
<meta name="description" content="${esc(t.lic.p)}">
<link rel="canonical" href="${self}">
${languages.map(([l]) => `<link rel="alternate" hreflang="${l}" href="${site}${l === 'en' ? '' : l + '/'}licenses/">`).join('\n')}
<link rel="icon" href="${root}img/logo.png" type="image/png">
<link rel="stylesheet" href="${root}css/site.css?${css}">
</head>
<body>
<header class="top"><div class="wide"><a class="brand" href="../${index}"><img src="${root}img/logo.png" alt="" width="36" height="36"><b dir="ltr">Fixxxo Share</b></a>${guide(data, lang, root, index)}<a class="back" href="../${index}">${esc(t.lic.back)}</a></div></header>
<main class="wide lic" id="top"><h1>${esc(t.lic.h)}</h1><p class="lead">${esc(t.lic.p)}</p>
${part('Fixxxo USB Send 1.0.0', t.lic.send, 'GPL-3.0-only, © 2026 Fixxxo', [[files + 'fixxxo-usb-send-1.0.0-source.zip', t.lic.src], [files + 'GPL-3.0.txt', t.lic.text], ['https://github.com/dorssel/usbipd-win/tree/v5.3.0', 'usbipd-win 5.3.0']])}
${part('VirtualBox 7.2.2 USB', t.lic.vbox, 'GPL-3.0, © Oracle', [['https://download.virtualbox.org/virtualbox/7.2.2/', t.lic.src], [files + 'GPL-3.0.txt', t.lic.text]])}
${part('usbip-win2 0.9.8.1', t.lic.usbip, 'BSD-2-Clause, © 2021-2026 Vadym Hrynchyshyn', [['https://github.com/vadimgrn/usbip-win2/tree/v.0.9.8.1', t.lic.src]])}
<details class="full"><summary><span>${esc(t.lic.text)}: <bdi>BSD-2-Clause</bdi></span>${icon('chevron')}</summary><pre dir="ltr" lang="en">${esc(bsd)}</pre></details>
${part('frp 0.61.0', t.lic.frp, 'Apache-2.0, © The frp Authors', [['https://github.com/fatedier/frp/tree/v0.61.0', t.lic.src], [files + 'Apache-2.0.txt', t.lic.text]])}
<p>${esc(t.lic.site)} <a href="${root}fonts/LICENSE">${esc(t.lic.text)}</a></p>
</main>
${footer(t, {lang, root, index, data, inner: '../' + index})}
</body>
</html>
`;
}
