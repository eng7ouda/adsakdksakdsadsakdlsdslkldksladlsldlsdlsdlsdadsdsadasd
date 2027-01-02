"""Tells Bing and the other search engines of indexnow.org which pages changed since yesterday.
Google does not take part: it reads the sitemap. The key is public by design: the file with its name proves that the site is ours."""
import datetime, glob, json, os, re, urllib.request

key = next(os.path.basename(f)[:-4] for f in glob.glob('*.txt') if re.fullmatch('[0-9a-f]{32}[.]txt', f))
since = (datetime.datetime.now(datetime.timezone.utc).date() - datetime.timedelta(days=1)).isoformat()
site = urllib.request.urlopen('https://ip.fixxxo.com/sitemap.xml', timeout=30).read().decode()
urls = [u for u, d in re.findall('<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>', site) if d >= since]
print(len(urls), 'pages')
if urls:
    body = json.dumps({'host': 'ip.fixxxo.com', 'key': key, 'urlList': urls}).encode()
    ask = urllib.request.Request('https://api.indexnow.org/indexnow', body, {'Content-Type': 'application/json; charset=utf-8'})
    print(urllib.request.urlopen(ask, timeout=30).status)
