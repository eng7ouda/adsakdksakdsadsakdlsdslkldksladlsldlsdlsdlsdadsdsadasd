// Writes the price of one dollar (USDT) in Egyptian pounds on Binance P2P to content/egp.json, and the pages show the plans in pounds with it.
//   node tools/egp.mjs          only when the last price is three days old
//   node tools/egp.mjs now      at once
// A price that cannot be read or looks wrong changes nothing: the site keeps the last one with its date, and the run fails so that GitHub writes to the owner.
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

const file = process.env.EGP_FILE || join(import.meta.dirname, '../content/egp.json'), at = process.env.EGP_URL || 'https://p2p.binance.com/bapi/c2c/v2/friendly/c2c/adv/search';
const days = 3, last = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null, today = new Date().toISOString().slice(0, 10);

/** The middle price of the first twenty offers. One strange offer does not move it. */
export function middle(answer) {
  const prices = (answer?.data || []).map((d) => Number(d?.adv?.price)).filter((p) => p > 0).sort((a, b) => a - b);
  if (prices.length < 5) throw new Error(`only ${prices.length} offers`);
  const half = prices.length / 2, mid = (prices[Math.floor(half)] + prices[Math.ceil(half) - 1]) / 2;
  return Math.round(mid * 100) / 100;
}

if (last && process.argv[2] !== 'now' && (Date.parse(today) - Date.parse(last.date)) / 864e5 < days) console.log(`${last.rate} of ${last.date} is still new`);
else {
  let rate, wrong;
  for (let i = 0; i < 3 && !rate; i++) try {
    const r = await fetch(at, {method: 'POST', headers: {'Content-Type': 'application/json'}, signal: AbortSignal.timeout(20000),
      body: JSON.stringify({asset: 'USDT', fiat: 'EGP', tradeType: 'BUY', page: 1, rows: 20, payTypes: [], publisherType: null})});
    if (!r.ok) throw new Error('Binance answered ' + r.status);
    rate = middle(await r.json());
  } catch (e) { wrong = e; await new Promise((go) => setTimeout(go, process.env.EGP_URL ? 0 : 5000)); }
  if (!rate) throw wrong;
  // The pound can fall fast, but not by a quarter in three days: a person looks at that first.
  if (last && process.argv[2] !== 'now' && Math.abs(rate / last.rate - 1) > .25) throw new Error(`${last.rate} became ${rate}: run it with "now" if that is right`);
  writeFileSync(file, JSON.stringify({rate, date: today}) + '\n'); console.log(`${last?.rate ?? '-'} -> ${rate}`);
}
