// Takes the pictures of the programs for the site: the real pages of Fixxxo Share with sample names and addresses.
//   node tools/shots.cjs <fixxxo/fixxxo-usb-share/Ui> <folder for the pictures>
// Addresses are from the ranges reserved for documentation (RFC 5737). There is no key in them.
const {chromium} = require('playwright'), fs = require('fs'), path = require('path');
const [ui, out, ...only] = process.argv.slice(2);
// The version under the logo is the one the site offers.
const version = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/site.json'))).programs.tech.version;
const art = {
  unlock: ['#0b7a4b', '<rect x="34" y="58" width="60" height="44" rx="8"/><path d="M46 58V44a18 18 0 0 1 35-6" fill="none" stroke="#fff" stroke-width="9"/>'],
  repair: ['#c2541a', '<path d="M88 34a22 22 0 0 0-29 27L32 88a8 8 0 0 0 11 11l27-27a22 22 0 0 0 27-29L84 56l-11-11z"/>'],
  serial: ['#1f4fa8', '<path d="M22 46h84l-9 36H31z"/><g fill="#1f4fa8"><circle cx="42" cy="58" r="4"/><circle cx="57" cy="58" r="4"/><circle cx="71" cy="58" r="4"/><circle cx="86" cy="58" r="4"/><circle cx="50" cy="71" r="4"/><circle cx="64" cy="71" r="4"/><circle cx="78" cy="71" r="4"/></g>'],
  flash: ['#17083f', '<path d="M72 22L38 70h22l-6 36 36-50H67z" fill="#ffd95a"/>'],
};
const logo = (id) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="26" fill="${art[id][0]}"/><g fill="#fff">${art[id][1]}</g></svg>`;
const T = (ar) => ({ahmed: ar ? 'أحمد' : 'Ahmed', shop: ar ? 'محل النور' : 'Al Nour Shop', karim: ar ? 'كريم' : 'Karim'});
const names = {unlock: 'Unlock Box', repair: 'Repair Dongle', serial: 'Serial Box', flash: 'Flash Key'};
const chat = {open: true, can: true, unread: 0, changed: 1, bells: 0, empty: false, last: ''};
const hw = {unlock: '058f:9540', repair: '058f:9540', serial: '0403:6001', flash: '096e:0304'};
function tech(ar, {nonstop = false, mac = false, boxes = false}) {
  const n = T(ar), since = '2026-12-31T10:20:00Z', port = (id, name, address, phones, auto = true) => ({id, code: id, name, address, accepted: true, connected: true, known: true, auto, receives: false, phones, offers: [], looking: false, earlier: null, chat});
  const phone = (id, name, hardwareId, com) => ({id, name, hardwareId, com, status: 'attached'});
  const taker = (id, name, address, box, com, left) => ({id, code: id, name, address, accepted: true, connected: true, known: true, receives: true, phones: [{id: 'l' + box, ready: true, seen: true, filter: com}], offers: [], chat,
    lend: {loans: [{id: 'l' + box, name: names[box], hardwareId: hw[box], attached: true, boxLeft: left}], full: true, devices: []}});
  const incoming = mac ? [port('a', n.ahmed, '203.0.113.24', [phone('1', 'Apple iPhone', '05ac:12a8', '')])]
    : [port('a', n.ahmed, '203.0.113.24', [phone('1', 'OPPO Reno13 F 5G', '22d9:2769', '')], false), port('b', n.shop, '203.0.113.87', [phone('2', 'MediaTek USB Port', '0e8d:0003', 'COM7')]), port('c', n.karim, '203.0.113.150', [phone('3', 'Samsung Mobile USB', '04e8:685d', 'COM12')])];
  const outgoing = mac ? [] : [taker('d', n.ahmed, '203.0.113.24', 'unlock', 'COM5', 1775), taker('e', n.shop, '203.0.113.87', 'serial', 'COM9', 1130)];
  const box = (id, busId, holder) => ({id, name: names[id], logo: id, device: names[id], hardwareId: hw[id], serial: '', busId, offered: true, link: id === 'unlock' ? 'https://example.com' : '', holder});
  const held = (c, l, left) => ({customer: c.id, name: c.name, address: c.address, since, loan: 'l' + l, boxLeft: left});
  return {role: 'tech', mac, nonstop, version, language: ar ? 'ar' : 'en', log: [],
    technician: {active: true, customers: [...incoming, ...outgoing], mine: {installed: true, open: boxes, listed: true, preparing: false, problem: '', history: [], takers: [],
      boxes: mac ? [] : [box('unlock', '4-1', held(outgoing[0], 'unlock', 1775)), box('repair', '4-2', null), box('serial', '4-3', held(outgoing[1], 'serial', 1130)), box('flash', '4-4', null)]}},
    staticIp: {status: 'online', error: '', address: '198.51.100.20:32253', daysLeft: 298, expires: '2027-10-25', otherPc: false, nonstop, left: 3495, key: 'AB12'}};
}
const base = (ar, role, customer) => ({role, version, language: ar ? 'ar' : 'en', log: [], settings: {name: T(ar).ahmed, technician: '198.51.100.20:32253', saved: ['198.51.100.20:32253']}, customer});
const client = (ar, status, stage, devices = []) => base(ar, 'customer', {status, stage, devices, away: [], ended: '', problem: ''});
const receiver = (ar, mine) => base(ar, 'receiver', {status: 'connected', driver: true, broken: false, boxes: Object.keys(names).map((id) => ({id, name: names[id], logo: id, hardwareId: hw[id], link: id === 'unlock' ? 'https://example.com' : '',
  ...(mine && id === 'unlock' ? {state: 'mine', loan: 'l1', boxLeft: 1775, attached: true, seen: true, com: 'COM5'} : {state: 'free'})})), full: mine, ended: '', problem: '', over: '', progress: null});
const phone = [{name: 'OPPO Reno13 F 5G', share: true, attached: true}];
// The chat as the technician sees it, and a customer who waits for an answer.
const at = (m, s = 0) => new Date(Date.now() - m * 60000 + s * 1000).toISOString();
const lines = (ar) => [
  {id: '1', mine: false, words: ar ? 'السلام عليكم، الموبايل متوصل' : 'Hi, the phone is plugged in', at: at(9)}, {id: '2', mine: true, words: ar ? 'تمام، ظهر عندي 👍 سيب الكابل زي ما هو' : 'Got it, I can see it 👍 Leave the cable in', at: at(8), state: 'read'},
  {id: '3', mine: false, words: '', seconds: 14, picture: 'v', at: at(5)}, {id: '4', mine: true, words: ar ? 'دي معلومات الموبايل بعد ما خلصت' : 'Here is the phone after the repair', at: at(2), state: 'read'}, {id: '5', mine: true, words: '', picture: 'p', at: at(2), state: 'read'},
  {id: '6', mine: false, words: ar ? 'تسلم إيدك ❤️' : 'Great work, thank you ❤️', at: at(1)}].map((l) => ({words: '', picture: null, seconds: 0, bell: false, state: '', ...l}));
const sent = (ar) => `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="176"><rect width="480" height="176" fill="#101820"/><g font-family="monospace" font-size="21" fill="#7ee2a8"><text x="22" y="46">Model    : CPH2699</text><text x="22" y="84">Android  : 15</text><text x="22" y="140" fill="#ffd95a">Finished 100%</text></g></svg>`;
const talking = (ar) => { const s = tech(ar, {}); s.technician.customers.splice(3); return s; };
const waiting = (ar) => { const s = talking(ar), all = s.technician.customers; Object.assign(all[0], {accepted: false, known: false, auto: false, phones: []}); return s; };
const SHOTS = {
  chat: [1120, 700, talking, '.talk'], bell: [1120, 700, waiting],
  tech: [1120, 700, (ar) => tech(ar, {})], boxes: [1280, 800, (ar) => tech(ar, {boxes: true}), '#tab-out'], server: [1120, 700, (ar) => tech(ar, {nonstop: true})], mac: [1120, 700, (ar) => tech(ar, {nonstop: true, mac: true})],
  address: [420, 560, (ar) => client(ar, 'idle', '')], plug: [420, 560, (ar) => client(ar, 'connected', '')], service: [420, 560, (ar) => client(ar, 'connected', 'working', phone)],
  choose: [420, 560, (ar) => base(ar, 'choose', null)], take: [1000, 625, (ar) => receiver(ar, false)], taken: [1000, 625, (ar) => receiver(ar, true)],
};
(async () => {
  const browser = await chromium.launch(); fs.mkdirSync(out, {recursive: true});
  await Promise.all(['en', 'ar'].map(async (lang) => {
    for (const [name, [width, height, make, press]] of Object.entries(SHOTS)) if (!only.length || only.includes(name)) {
      const page = await browser.newPage({viewport: {width, height}, deviceScaleFactor: 2, colorScheme: 'light'}); page.on('pageerror', (e) => console.log(name, lang, e.message));
      await page.addInitScript(() => { if (!navigator.mediaDevices) Object.defineProperty(navigator, 'mediaDevices', {value: {getUserMedia: () => Promise.reject(new Error())}}); });     // The program's own page has it; this address is not a safe one.
      await page.route('http://app/**', (r) => {
        const u = new URL(r.request().url()), p = u.pathname.slice(1) || 'index.html';
        if (p === 'api/state') return r.fulfill({json: make(lang === 'ar')});
        if (p === 'api/chat') return r.fulfill({json: {changed: 1, lines: lines(lang === 'ar')}});
        if (p === 'api/chat/picture') return r.fulfill({contentType: 'image/svg+xml', body: sent()});
        if (p === 'api/engines') return r.fulfill({json: {client: true, works: true, risky: false}});
        if (p.endsWith('/logo')) return r.fulfill({contentType: 'image/svg+xml', body: logo(u.searchParams.get('id'))});
        if (/customer\/ip/.test(p)) return r.fulfill({json: {ip: '203.0.113.24', address: '203.0.113.24'}});
        if (p.startsWith('api/')) return r.fulfill({json: {}});
        return r.fulfill({path: path.join(ui, p)});
      });
      await page.goto('http://app/'); await page.waitForTimeout(900); if (press) { await page.locator(press).first().click(); await page.waitForTimeout(900); }
      await page.evaluate(() => { const l = document.getElementById('chat-lines'); l.scrollTop = l.scrollHeight; document.activeElement?.blur(); });
      if (/The app is not answering|البرنامج مش بيرد/.test(await page.evaluate(() => document.body.innerText))) throw new Error(name + ' ' + lang + ': the page did not show its sample');
      await page.screenshot({path: path.join(out, name + '-' + lang + '.png')}); await page.close();
    }
  }));
  await browser.close();
})();
