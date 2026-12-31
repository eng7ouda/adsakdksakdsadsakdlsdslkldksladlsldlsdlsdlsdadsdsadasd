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

  // The blog's slider. It turns by itself, but not under the pointer, not while it has the focus, and never where less movement is asked for.
  const slider = $('slider');
  if (slider) {
    const slides = [...slider.querySelectorAll('.slide')], dots = [...slider.querySelectorAll('.dots button')], hold = $('hold'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let at = 0, held = calm, over = false, from = null, swiped = false;
    const show = (n) => { at = (n + slides.length) % slides.length; slides.forEach((s, i) => s.classList.toggle('on', i === at)); dots.forEach((d, i) => i === at ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')); };
    const still = () => { hold.classList.toggle('held', held); hold.ariaLabel = held ? hold.dataset.go : hold.dataset.pause; };
    if (slides.length > 1) for (const e of slider.querySelectorAll('[hidden]')) e.hidden = false;
    for (const b of slider.querySelectorAll('[data-turn]')) b.onclick = () => show(at + b.dataset.turn * (document.dir === 'rtl' ? -1 : 1));
    dots.forEach((d, i) => { d.onclick = () => show(i); }); hold.onclick = () => { held = !held; still(); }; still();
    slider.onpointerenter = (e) => { over = e.pointerType === 'mouse'; }; slider.onpointerleave = () => { over = false; };
    slider.ontouchstart = (e) => { from = e.touches[0]; swiped = false; };
    slider.ontouchend = (e) => { const x = e.changedTouches[0].clientX - from.clientX, y = e.changedTouches[0].clientY - from.clientY; if (Math.abs(x) < 40 || Math.abs(x) < Math.abs(y)) return; swiped = true; show(at + (x < 0 ? 1 : -1) * (document.dir === 'rtl' ? -1 : 1)); };
    slider.addEventListener('click', (e) => { if (swiped) { swiped = false; e.preventDefault(); } }, true);
    setInterval(() => { if (!held && !over && !document.hidden && !slider.matches(':focus-within') && slides.length > 1) show(at + 1); }, 6000);
  }
  for (const f of all('.filter')) { f.hidden = false; f.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; for (const o of f.children) o.setAttribute('aria-pressed', o === b); for (const li of all('.posts li')) li.hidden = !!b.dataset.kind && li.dataset.of !== b.dataset.kind; }; }

  // What is below the first screen comes up when it is reached, one after the other. Without this script it simply stands there.
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const come = new IntersectionObserver((list) => { let n = 0; for (const e of list) if (e.isIntersecting || e.boundingClientRect.top < 0) { const t = e.target; come.unobserve(t); t.style.animationDelay = Math.min(n++, 5) * 90 + 'ms'; t.classList.replace('wait', 'come'); t.addEventListener('animationend', (x) => { if (x.target === t) { t.classList.remove('come'); t.style.animationDelay = ''; } }); } }, {rootMargin: '0px 0px -8% 0px'});
    for (const e of all('main h2,.edition,.show,.steps li,.lanes>li,.prices article,.files li,#compare table,.beside>*,.next,.macs .shot,.night .shot,.asked details,#faq details,.posts li,.cards li,.brief li,.follow,.magazine .buy,.page figure,.page table')) if (e.getBoundingClientRect().top > innerHeight && !e.parentElement.closest('.wait')) { e.classList.add('wait'); come.observe(e); }
  }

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
