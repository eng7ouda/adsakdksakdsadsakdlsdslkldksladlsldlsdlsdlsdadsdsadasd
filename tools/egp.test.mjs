// node tools/egp.test.mjs: the price in pounds against a server that plays Binance.
import assert from 'node:assert';
import {spawn} from 'node:child_process';
import {existsSync, mkdtempSync, readFileSync, writeFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

const file = join(mkdtempSync(join(tmpdir(), 'egp-')), 'egp.json'), today = new Date().toISOString().slice(0, 10), ago = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
let reply, asked = 0;
const server = createServer((q, r) => { asked++; r.statusCode = reply.status || 200; r.end(JSON.stringify(reply)); }).listen(0), offers = (...p) => ({data: p.map((price) => ({adv: {price: String(price)}}))});
await new Promise((go) => server.on('listening', go));
const run = (...a) => new Promise((go) => { const p = spawn(process.execPath, [join(import.meta.dirname, 'egp.mjs'), ...a], {env: {...process.env, EGP_FILE: file, EGP_URL: `http://127.0.0.1:${server.address().port}/`, NO_PROXY: '*'}}); p.on('exit', go); });
const kept = () => JSON.parse(readFileSync(file, 'utf8')), put = (rate, date) => writeFileSync(file, JSON.stringify({rate, date}));

reply = offers(50, 51); assert.notEqual(await run(), 0); assert.ok(!existsSync(file));                       // Too few offers.
reply = offers(50, 50.2, 50.4, 50.6, 90); assert.equal(await run(), 0); assert.deepEqual(kept(), {rate: 50.4, date: today});
put(50, ago(2)); asked = 0; assert.equal(await run(), 0); assert.equal(asked, 0); assert.equal(kept().rate, 50);   // Two days old: not yet.
put(50, ago(3)); assert.equal(await run(), 0); assert.deepEqual(kept(), {rate: 50.4, date: today});
put(20, ago(5)); assert.notEqual(await run(), 0); assert.equal(kept().rate, 20); assert.equal(await run('now'), 0); assert.equal(kept().rate, 50.4);
put(50, ago(9)); reply = {status: 451}; assert.notEqual(await run(), 0); assert.equal(kept().rate, 50);
server.close(); console.log('PASS');
