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
  // The videos in one language at a time. Without this script both stand there.
  const tongue = document.querySelector('.tongue'), speak = (l) => { for (const b of all('[data-tongue]')) b.setAttribute('aria-pressed', b.dataset.tongue === l); for (const v of all('video[data-in]')) { v.hidden = v.dataset.in !== l; if (v.hidden) v.pause(); } };
  if (tongue) { tongue.hidden = false; for (const b of all('[data-tongue]')) b.onclick = () => speak(b.dataset.tongue); speak(own); }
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

  // The bird. It keeps to the edge of the window while the reader comes nearer, then lands on the bell in the picture. The button sends it round once more.
  const bird = $('bird'), perch = $('perch');
  if (bird && perch) {
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches, shot = perch.querySelector('.shot'), part = perch.dataset.bell / 100, W = 46, H = 40;
    let bell = {x: 0, y: 0}, x = null, y = 0, right = true, tour = false, asked = 0;
    document.body.append(bird); perch.style.setProperty('--bell', perch.dataset.bell + '%'); $('fly').hidden = still;
    const put = (dx, dy, tilt = 0) => { bird.style.transform = `translate(${dx}px,${dy}px)`; bird.firstElementChild.style.transform = `scaleX(${right ? 1 : -1}) rotate(${tilt}deg)`; };
    const measure = () => { let left = 0, top = 0; for (let e = shot; e; e = e.offsetParent) { left += e.offsetLeft; top += e.offsetTop; } bell = {x: left + shot.offsetWidth * part - W / 2, y: top + shot.offsetHeight * .031 - H}; bird.style.left = bell.x + 'px'; bird.style.top = bell.y + 'px'; };
    const sit = () => { const flew = bird.classList.contains('flying'); bird.classList.remove('flying'); if (flew) { bird.classList.add('landed'); setTimeout(() => bird.classList.remove('landed'), 400); } right = true; x = null; put(0, 0); };
    const step = () => {
      asked = 0; if (tour) return;
      const top = bell.y - scrollY, rest = innerHeight * .62, u = (top - rest) / (innerHeight * 1.5), edge = document.documentElement.clientWidth - W - 4;
      bird.hidden = u > 1; if (bird.hidden) { x = null; return; }
      if (u <= 0 && x === null) return;                                  // It sits, and the page carries it.
      const near = Math.max(0, Math.min(1, u * 2)), ease = near * near * (3 - 2 * near), wave = Math.sin(u * 14) * 26 * Math.min(1, near * 3);
      const wantX = bell.x + (edge - bell.x) * ease, wantY = u <= 0 ? top : rest + (innerHeight * .3 - rest) * Math.min(1, u) + wave;
      if (x === null) { x = u > .9 ? edge + W + 10 : bell.x; y = u > .9 ? wantY : top; bird.classList.add('flying'); }
      const dx = (wantX - x) * .16, dy = (wantY - y) * .2; x += dx; y += dy; if (Math.abs(dx) > .4) right = dx > 0;
      if (u <= 0 && Math.hypot(wantX - x, wantY - y) < 1.5) return sit();
      put(Math.min(x, edge) - bell.x, y - top, Math.max(-18, Math.min(18, dy * 2)));
      asked = requestAnimationFrame(step);
    };
    const wake = () => { asked ||= requestAnimationFrame(step); };
    // The program's own bird, a little quieter. Only after a press of the button: browsers allow no sound before one.
    const sing = () => {
      try {
        const sound = new AudioContext();
        for (const [at, from, top, to, long] of [[0, 3100, 4700, 3500, .11], [.15, 3300, 5000, 3700, .1], [.29, 4400, 5200, 2900, .19], [.62, 3100, 4700, 3500, .11], [.77, 3300, 5000, 3700, .1], [.91, 4900, 4100, 4900, .07], [1, 4900, 4100, 4900, .07], [1.09, 4900, 5300, 2800, .22]]) {
          const note = sound.createOscillator(), loud = sound.createGain(), start = sound.currentTime + .03 + at;
          note.frequency.setValueAtTime(from, start); note.frequency.exponentialRampToValueAtTime(top, start + long * .4); note.frequency.exponentialRampToValueAtTime(to, start + long);
          loud.gain.setValueAtTime(.0001, start); loud.gain.exponentialRampToValueAtTime(.25, start + long * .25); loud.gain.exponentialRampToValueAtTime(.0001, start + long);
          note.connect(loud).connect(sound.destination); note.start(start); note.stop(start + long + .01);
        }
        setTimeout(() => sound.close(), 2000);
      } catch { /* No sound: it flies all the same. */ }
    };
    $('fly').onclick = () => {
      if (tour) return; tour = true; cancelAnimationFrame(asked); asked = 0; measure(); bird.hidden = false; bird.classList.add('flying'); sing();
      const start = performance.now(), wide = document.documentElement.clientWidth, sx = x === null ? 0 : x - bell.x, sy = x === null ? 0 : y - (bell.y - scrollY); let last = sx;
      const round = (now) => {
        const p = Math.min(1, (now - start) / 3600), e = p < .5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2, a = e * Math.PI * 2, top = bell.y - scrollY;
        // Once along a figure of eight around the middle of the window, away from the bell and back to it.
        const away = Math.sin(e * Math.PI), midX = (wide - W) / 2, midY = innerHeight * .45, toX = midX + Math.sin(a * 2) * midX * .9, toY = midY - Math.sin(a) * innerHeight * .3;
        const dx = (toX - bell.x) * away + sx * (1 - p) ** 3, dy = (toY - top) * away + sy * (1 - p) ** 3;
        if (Math.abs(dx - last) > .5) right = dx > last; last = dx; put(Math.max(4 - bell.x, Math.min(wide - W - 4 - bell.x, dx)), dy);
        if (p < 1) return requestAnimationFrame(round); tour = false; sit(); wake();
      };
      requestAnimationFrame(round);
    };
    new ResizeObserver(() => { measure(); if (!still) wake(); }).observe(document.body); measure();
    if (still) bird.hidden = false; else addEventListener('scroll', wake, {passive: true});
  }
  // Counts for the owner: which page and which button, never who. Off where the browser asks for privacy.
  const stats = document.documentElement.dataset.stats, count = (event) => { if (stats && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1') navigator.sendBeacon(stats, JSON.stringify({event, page: location.pathname, lang: own})); };
  count('visit');
  document.addEventListener('click', (e) => { const a = e.target.closest('[data-ev]'); if (a) count(a.dataset.ev); });
}
