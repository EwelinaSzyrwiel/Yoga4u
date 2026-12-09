/* Yoga4U — site behaviour (no dependencies) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
  if (/[?&]capture\b/.test(location.search)) document.body.classList.add('capture');

  /* ---------- photos: show a calm placeholder until the file exists ---------- */
  $$('.ph > img').forEach(img => {
    const miss = () => img.parentElement.classList.add('missing');
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener('error', miss);
    img.addEventListener('load', () => img.parentElement.classList.remove('missing'));
  });

  /* ---------- nav ---------- */
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const mb = $('#menuBtn'), links = $('#links');
  if (mb) {
    mb.addEventListener('click', () => { const o = links.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
    $$('#links a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); mb.setAttribute('aria-expanded', false); }));
  }
  // highlight the section in view
  if ('IntersectionObserver' in window) {
    const map = new Map($$('#links a').map(a => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { map.forEach(a => a.classList.remove('active')); map.get(e.target.id)?.classList.add('active'); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ---------- breathing guide (4s in / 4s out) ---------- */
  const br = $('#breath'), bt = $('#breathTxt');
  if (br) {
    let inhale = true, paused = false, timer;
    const tick = () => { inhale = !inhale; bt.style.opacity = 0; setTimeout(() => { bt.textContent = inhale ? 'Breathe in' : 'Breathe out'; bt.style.opacity = 1; }, 300); };
    const start = () => { timer = setInterval(tick, 4000); };
    if (!reduce) start(); else bt.textContent = 'Breathe';
    br.addEventListener('click', () => {
      paused = !paused; br.classList.toggle('paused', paused);
      br.querySelector('.hint').textContent = paused ? 'Tap to resume' : 'Tap to pause';
      if (paused) { clearInterval(timer); bt.textContent = 'Pause'; }
      else { bt.textContent = inhale ? 'Breathe in' : 'Breathe out'; if (!reduce) start(); }
    });
  }

  /* ---------- retreat tabs ---------- */
  const tabs = $$('.tab'), ind = $('#tabInd');
  if (tabs.length) {
    const moveInd = t => { ind.style.width = t.offsetWidth + 'px'; ind.style.transform = `translateX(${t.offsetLeft}px)`; };
    const select = t => {
      tabs.forEach(x => {
        const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        const p = document.getElementById(x.getAttribute('aria-controls')); p.hidden = !on; p.classList.toggle('in', on);
      });
      moveInd(t);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
      });
    });
    const cur = () => $('.tab[aria-selected="true"]');
    requestAnimationFrame(() => moveInd(cur()));
    addEventListener('resize', () => moveInd(cur()));
    document.fonts?.ready.then(() => moveInd(cur()));
  }

  /* ---------- gallery ---------- */
  const tr = $('#gTrack');
  if (tr) {
    const step = () => tr.querySelector('.g-item').offsetWidth + 18;
    $('#gNext').onclick = () => tr.scrollBy({ left: step(), behavior: 'smooth' });
    $('#gPrev').onclick = () => tr.scrollBy({ left: -step(), behavior: 'smooth' });
    const lb = $('#lb'), lbImg = $('#lbImg');
    tr.addEventListener('click', e => {
      const ph = e.target.closest('.ph');
      if (!ph || ph.classList.contains('missing')) return;
      const img = ph.querySelector('img');
      lbImg.src = img.src; lbImg.alt = img.alt; lb.hidden = false; $('#lbClose').focus();
    });
    const closeLb = () => { lb.hidden = true; };
    $('#lbClose').onclick = closeLb;
    lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
  }

  /* ---------- "register interest" buttons pre-select the form ---------- */
  $$('[data-interest]').forEach(a => a.addEventListener('click', () => {
    const sel = $('#interest'); if (sel) sel.value = a.dataset.interest;
  }));

  /* ---------- Book & pay: class buttons ----------
     Uses the Bookwhen page in data-booking-url once it is set;
     until then each button opens WhatsApp with the class written in. */
  const book = $('#book');
  if (book) {
    const url = (book.dataset.bookingUrl || '').trim();
    $$('.slot, .slot-studio', book).forEach(a => {
      const what = a.dataset.time === 'studio'
        ? 'Hello Ewelina, what are the studio class times at Chelsea Theatre this week? I’d like to book.'
        : `Hello Ewelina, I’d like to book the online class on ${a.dataset.day} at ${a.dataset.time}. Please send me the payment details.`;
      a.href = url && a.dataset.time !== 'studio' ? url : 'https://wa.me/447956898745?text=' + encodeURIComponent(what);
      a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', a.dataset.time === 'studio' ? 'Ask for this week’s studio times' : `Book the online class on ${a.dataset.day} at ${a.dataset.time}`);
    });
  }

  /* ---------- contact and health forms (Formspree) ---------- */
  $$('form[data-form]').forEach(form => {
    const note = form.querySelector('.note');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const say = msg => { note.textContent = msg; note.hidden = false; note.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); };
      if (form.action.includes('YOUR_FORM_ID')) {
        say('Online forms are being set up. For now, please email ewelina@yoga4u.uk, or WhatsApp or call +44 7956 898745. Thank you!');
        return;
      }
      const btn = form.querySelector('button[type=submit]'); btn.disabled = true;
      try {
        const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error();
        form.reset(); say(form.dataset.thanks || 'Thank you! Your message has been sent. Ewelina will be in touch soon.');
      } catch {
        say('Sorry, something went wrong. Please email ewelina@yoga4u.uk, or WhatsApp or call +44 7956 898745.');
      } finally { btn.disabled = false; }
    });
  });
  /* ---------- gentle reveal on scroll ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    const els = $$('.rv').filter(el => el.getBoundingClientRect().top > innerHeight);
    els.forEach(el => el.classList.add('wait'));
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.remove('wait'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  }
})();
