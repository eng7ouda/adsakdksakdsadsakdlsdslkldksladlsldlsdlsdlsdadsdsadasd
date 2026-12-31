{
  const $ = (id) => document.getElementById(id), all = (q) => document.querySelectorAll(q);
  // The visitor's own choice of language is kept; the start page reads it.
  for (const a of all('[data-lang]')) a.onclick = () => { try { localStorage.setItem('lang', a.dataset.lang); } catch { /* A private window: it lasts for this visit. */ } if (location.hash) a.hash = location.hash; };

  // The browser speaks another language of the site and the visitor has not chosen yet: offer it, once.
  const own = document.documentElement.lang, offer = $('offer'), saved = () => { try { return localStorage.getItem('lang'); } catch { return own; } };
  const wanted = navigator.languages.map((l) => l.toLowerCase().split('-')[0]).find((l) => offer.querySelector(`[data-lang="${l}"]`)) || 'en';
  if (!saved() && wanted !== own) { offer.querySelector(`[data-lang="${wanted}"]`).hidden = false; offer.hidden = false; }
  offer.lastElementChild.onclick = () => { offer.hidden = true; try { localStorage.setItem('lang', own); } catch { /* It comes again on the next visit. */ } };

  const menu = (open) => { $('nav').classList.toggle('open', open); $('menu').setAttribute('aria-expanded', open); };
  $('menu').onclick = () => menu(!$('nav').classList.contains('open'));
  $('nav').onclick = (e) => { if (e.target.closest('a')) menu(false); };
  const lang = document.querySelector('.lang');
  document.addEventListener('click', (e) => { if (!lang.contains(e.target)) lang.open = false; if (!e.target.closest('.top')) menu(false); });
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (lang.open) { lang.open = false; lang.firstElementChild.focus(); } if ($('nav').classList.contains('open')) { menu(false); $('menu').focus(); } });

  // Customer or technician: without this script both answers stand on the page.
  const pick = (who) => { for (const b of all('[data-who]')) { const on = b.dataset.who === who; b.setAttribute('aria-pressed', on); $('for-' + b.dataset.who).hidden = !on; } };
  for (const b of all('[data-who]')) b.onclick = () => pick(b.dataset.who);
  pick('tech');

  const viewer = $('viewer'), big = viewer.querySelector('img');
  for (const b of all('[data-zoom]')) b.onclick = () => { const img = b.firstElementChild; big.src = img.currentSrc || img.src; big.alt = img.alt; viewer.classList.toggle('tall', img.height > img.width); viewer.showModal(); };
  viewer.onclick = (e) => { if (e.target !== big) viewer.close(); };

  // The download button of the phone: after the first screen, and out of the way where the downloads are.
  const seen = new Map(), dock = $('dock');
  const watch = new IntersectionObserver((list) => { for (const e of list) seen.set(e.target, e.isIntersecting); dock.hidden = [...seen.values()].some(Boolean); });
  for (const e of [document.querySelector('.hero .act'), $('editions'), $('download'), $('support'), document.querySelector('footer')]) if (e) watch.observe(e);

  // An offer ends with its last day, on the visitor's own calendar.
  const now = new Date(), today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  for (const o of all('[data-until]')) if (o.dataset.until < today) o.remove();

  // Counts for the owner: which page and which button, never who. Off where the browser asks for privacy.
  const stats = document.documentElement.dataset.stats, count = (event) => { if (stats && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1') navigator.sendBeacon(stats, JSON.stringify({event, page: location.pathname, lang: own})); };
  count('visit');
  document.addEventListener('click', (e) => { const a = e.target.closest('[data-ev]'); if (a) count(a.dataset.ev); });
}
