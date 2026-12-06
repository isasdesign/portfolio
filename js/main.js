/* isa design · Portfolio — interazioni e animazioni (vanilla JS, nessuna dipendenza) */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;

  /* ---------- Loader ---------- */
  const ready = () => {
    body.classList.remove('is-loading');
    setTimeout(() => body.classList.add('is-ready'), reduce ? 0 : 650);
  };
  if (reduce) ready();
  else {
    const logo = document.querySelector('.hero__logo img');
    const go = () => setTimeout(ready, 900);
    if (logo.complete) go(); else { logo.addEventListener('load', go, { once: true }); logo.addEventListener('error', go, { once: true }); }
  }
  setTimeout(() => body.classList.contains('is-loading') && ready(), 2500); // sicurezza

  const y = $('[data-year]'); if (y) y.textContent = new Date().getFullYear();

  /* ---------- Nav: sfondo e hide on scroll ---------- */
  const nav = $('.nav');
  let lastY = 0;
  const onScroll = () => {
    const sy = window.scrollY;
    nav.classList.toggle('is-solid', sy > 40);
    nav.classList.toggle('is-hidden', sy > 400 && sy > lastY && !menu.classList.contains('is-open'));
    lastY = sy;
  };

  /* ---------- Menu mobile ---------- */
  const burger = $('.nav__burger');
  const menu = $('#menu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); body.style.overflow = 'hidden'; }
    else { menu.classList.remove('is-open'); body.style.overflow = ''; setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 700); }
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Slideshow automatico (nessun click) ---------- */
  const slides = $$('.slide');
  const dotsWrap = $('.hero__dots');
  const dots = slides.map((_, i) => { const d = document.createElement('span'); if (!i) d.classList.add('is-active'); dotsWrap.appendChild(d); return d; });
  let cur = 0;
  const show = (n) => {
    slides[cur].classList.remove('is-active'); dots[cur].classList.remove('is-active');
    cur = n;
    const img = slides[cur];
    if (img.loading === 'lazy') img.loading = 'eager';
    img.classList.add('is-active'); dots[cur].classList.add('is-active');
  };
  let timer = setInterval(() => show((cur + 1) % slides.length), 3800);
  document.addEventListener('visibilitychange', () => {
    clearInterval(timer);
    if (!document.hidden) timer = setInterval(() => show((cur + 1) % slides.length), 3800);
  });
  // precarica la slide successiva
  slides.slice(1, 3).forEach((s) => { s.loading = 'eager'; });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------- Effetto macchina da scrivere ---------- */
  const typeEl = $('.intro__type');
  const typed = $('.intro__typed');
  const text = typeEl.dataset.type;
  const runType = () => {
    if (reduce) { typed.textContent = text; return; }
    let i = 0;
    const step = () => {
      i++;
      typed.textContent = text.slice(0, i);
      if (i < text.length) {
        const ch = text[i - 1];
        setTimeout(step, /[,.:!]/.test(ch) ? 260 : 26 + Math.random() * 34);
      }
    };
    step();
  };
  const tio = new IntersectionObserver((e) => { if (e[0].isIntersecting) { runType(); tio.disconnect(); } }, { threshold: 0.35 });
  tio.observe(typeEl);

  /* ---------- Parallax leggero ---------- */
  const script = $('.intro__script img');
  const drift = $('[data-drift]');
  const intro = $('.intro');
  const work = $('.work');
  const parallax = () => {
    if (reduce) return;
    const vh = window.innerHeight;
    const r1 = intro.getBoundingClientRect();
    if (r1.bottom > 0 && r1.top < vh) {
      const p = (vh - r1.top) / (vh + r1.height);
      script.style.transform = `translateX(${(p - 0.5) * -12}%)`;
    }
    const r2 = work.getBoundingClientRect();
    if (r2.bottom > 0 && r2.top < vh) {
      const p = (vh - r2.top) / (vh + r2.height);
      drift.style.transform = `translateX(${10 - p * 60}%)`;
    }
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { onScroll(); parallax(); ticking = false; });
  }, { passive: true });
  onScroll(); parallax();

  /* ---------- Cursore "Guarda" sulle card (desktop) ---------- */
  const cursor = $('.cursor');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce) {
    let on = false;
    window.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.card__media');
      if (card !== null) {
        cursor.classList.add('is-on');
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(1)`;
        on = true;
      } else if (on) {
        cursor.classList.remove('is-on');
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(0)`;
        on = false;
      }
    }, { passive: true });
  }

  /* ---------- Galleria popup ---------- */
  const lb = $('.lightbox');
  const lbImg = $('.lb__img');
  const lbCounter = $('.lb__counter');
  const lbThumbs = $('.lb__thumbs');
  let gallery = []; let gi = 0; let cat = ''; let opener = null;
  const pad = (n) => String(n).padStart(2, '0');

  const render = (animate = true) => {
    const set = () => {
      lbImg.src = gallery[gi];
      lbImg.alt = `Progetto di ${cat}, immagine ${gi + 1} di ${gallery.length}`;
      lbCounter.textContent = `${pad(gi + 1)} / ${pad(gallery.length)}`;
      $$('button', lbThumbs).forEach((b, k) => b.setAttribute('aria-current', String(k === gi)));
      // precarica la successiva
      const nx = new Image(); nx.src = gallery[(gi + 1) % gallery.length];
    };
    if (!animate || reduce) { set(); return; }
    lbImg.classList.add('is-swapping');
    setTimeout(() => { set(); lbImg.onload = () => lbImg.classList.remove('is-swapping'); if (lbImg.complete) lbImg.classList.remove('is-swapping'); }, 180);
  };
  const go = (d) => { gi = (gi + d + gallery.length) % gallery.length; render(); };

  const open = (btn) => {
    opener = btn;
    gallery = JSON.parse(btn.dataset.gallery);
    cat = btn.dataset.cat; gi = 0;
    lbThumbs.innerHTML = '';
    gallery.forEach((src, k) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', `Vedi immagine ${k + 1}`);
      const im = document.createElement('img'); im.src = src.replace('.webp', '-sm.webp'); im.alt = ''; im.loading = 'lazy';
      b.appendChild(im); b.addEventListener('click', () => { gi = k; render(); });
      lbThumbs.appendChild(b);
    });
    render(false);
    lb.hidden = false; body.style.overflow = 'hidden';
    requestAnimationFrame(() => lb.classList.add('is-open'));
    $('.lb__close').focus();
  };
  const close = () => {
    lb.classList.remove('is-open'); body.style.overflow = '';
    setTimeout(() => { lb.hidden = true; }, reduce ? 0 : 400);
    if (opener) opener.focus();
  };

  $$('.card__btn').forEach((b) => b.addEventListener('click', () => open(b)));
  $('.lb__close').addEventListener('click', close);
  $('.lb__prev').addEventListener('click', () => go(-1));
  $('.lb__next').addEventListener('click', () => go(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); return; }
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'Tab') { // focus trap
      const f = $$('button', lb).filter((b) => b.offsetParent !== null);
      const first = f[0]; const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // swipe su smartphone
  let sx = 0; let sy0 = 0;
  const fig = $('.lb__figure');
  fig.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy0 = e.touches[0].clientY; }, { passive: true });
  fig.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sx; const dy = e.changedTouches[0].clientY - sy0;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
  }, { passive: true });
})();
