// What the pages need besides the texts. Everything that the owner changes is in content/site.json.
export const site = 'https://ip.fixxxo.com/';
export const checked = '2026-12-31';
export const sources = [['USB Redirector', 'https://www.incentivespro.com/usb-redirector.html'], ['USB Redirector Technician Edition', 'https://www.incentivespro.com/helps/usb-redirector-technician/terminology.htm'], ['VirtualHere', 'https://www.virtualhere.com/purchase'], ['EasyFind', 'https://www.virtualhere.com/easyfind']];
const pictures = {client: 'choose', tech: 'tech', server: 'server', mac: 'mac'};

/** content/site.json as the pages use it: orders become WhatsApp links, and only what is shown stays. */
export function ready(content) {
  const wa = (text) => content.links.whatsapp + '?text=' + encodeURIComponent(text), programs = {};
  // Nothing but an available program can be downloaded, whatever is in its field.
  for (const [id, p] of Object.entries(content.programs)) programs[id] = {...p, order: p.order && wa(p.order), download: p.state === 'available' ? p.download : '', shot: pictures[id]};
  return {programs, languages: content.languages.filter((l) => l.shown).map((l) => [l.id, l.name]), sections: content.sections.filter((s) => s.shown).map((s) => s.id), notice: content.notice, stats: content.stats,
    links: {...content.links, feedback: wa('My experience with Fixxxo Share was '), feedbackAr: wa('تجربتي مع Fixxxo Share كانت '), reseller: wa('Hi, I want to become a Fixxxo reseller')}};
}

/** The English text wherever the other language has none. `missing` collects where that was. */
export function fill(en, own, missing = [], where = '') {
  if (own === undefined || own === null || (own === '' && en !== '')) { missing.push(where); return en; }
  if (typeof en !== 'object') return own;
  const keys = Object.keys(en).map((k) => [k, fill(en[k], own[k], missing, where ? where + '.' + k : k)]);
  return Array.isArray(en) ? keys.map(([, v]) => v) : Object.fromEntries(keys);
}
