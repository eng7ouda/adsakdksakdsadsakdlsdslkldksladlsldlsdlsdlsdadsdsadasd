// The site on this computer, as GitHub Pages serves it.
const http = require('node:http'), {readFileSync} = require('node:fs'), {extname, join, normalize} = require('node:path');
const types = {'.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.zip': 'application/zip', '.mp4': 'video/mp4'};
module.exports = () => new Promise((ready) => {
  const server = http.createServer((req, res) => {
    let file = normalize(decodeURIComponent(req.url.split('?')[0])); if (file.endsWith('/')) file += 'index.html';
    try { const body = readFileSync(join(__dirname, '..', file)); res.writeHead(200, {'Content-Type': types[extname(file)] || 'application/octet-stream'}); res.end(body); } catch { res.writeHead(404); res.end(); }
  }).listen(Number(process.env.PORT) || 0, '127.0.0.1', () => ready({url: `http://127.0.0.1:${server.address().port}/`, close: () => server.close()}));
});
if (require.main === module) module.exports().then(({url}) => console.log(url));
