# ip.fixxxo.com

The website of Fixxxo Share, in ten languages, served by GitHub Pages from `main`. Plain HTML, CSS and JavaScript.

| Path | What it is |
| --- | --- |
| `i18n/<language>.json` | All texts of one language. A missing text shows in English, and the build names it |
| `content/plans.json` | Prices of the 3 and 6 month plans. Only this file changes them, not the dashboard |
| `content/egp.json` | The dollar in Egyptian pounds on Binance P2P, for the Arabic page. `.github/workflows/egp.yml` renews it every third day with `tools/egp.mjs` (test: `node tools/egp.test.mjs`) |
| `content/site.json` | Programs, prices, offers, versions, links, the order of the sections, the languages. The dashboard writes this file and `i18n` |
| `src/config.mjs` | The address of the site and the sources of the comparison |
| `src/page.mjs` | The page and the open source page |
| `css/site.css`, `js/site.js` | The look and the behaviour |
| `assets/shots` | Pictures of the real programs with sample names and documentation addresses. Made by `tools/shots.cjs` from the programs' own screens |
| `assets/covers` | The pictures of the articles, close-ups of the screens in `assets/shots`. Made by `tools/covers.cjs`, then saved as WebP at 1280 and 640 wide. A new article needs its line in that file |
| `assets/videos`, `content/pages/videos.json` | The video guide in every language, and the texts of its page `videos/` |
| `licenses` | License texts and the source of Fixxxo USB Send |
| `static-ip` | The page of Fixxxo Static IP. Not made by the build |

`index.html`, `<language>/`, `licenses/index.html`, `sitemap.xml`, `robots.txt`, `versions.json` (the programs read it to show that an update is up) and `llms.txt` are written by the build. Change the sources and run:

```
node build.mjs
node tools/check.cjs
```

On `main`, `.github/workflows/build.yml` builds after every change of the content.

A new release: change `version`, `size` and, for SERVER, `download` in `content/site.json`, then build.
Without a `download` the button orders on WhatsApp.
The page offers the language of the browser and never forces it. The visitor's own choice is kept in `localStorage` under `lang`.
Before this check: `tools/og.cjs` makes the pictures for shared links.
