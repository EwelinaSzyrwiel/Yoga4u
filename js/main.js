/* Yoga4U — site behaviour (no dependencies) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  /* ---------- old one-page links (yoga4u.uk/#book) open the new pages ---------- */
  const oldHash = location.hash.slice(1);
  if (['classes', 'timetable', 'book', 'about', 'retreats', 'gallery', 'faq', 'contact'].includes(oldHash) && !document.getElementById(oldHash)) {
    location.replace(oldHash + '.html'); return;
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // links like index.html#explore: scroll again once photos and fonts have loaded,
  // otherwise the page lands too far down while images are still arriving
  if (location.hash.length > 1) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      const settle = () => target.scrollIntoView({ block: 'start', behavior: 'instant' });
      addEventListener('load', settle);
      document.fonts?.ready.then(settle);
    }
  }
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
  if (/[?&]capture\b/.test(location.search)) document.body.classList.add('capture');

  /* ---------- language: English pages, Polish pages in /pl ---------- */
  const PL = document.documentElement.lang.startsWith('pl');
  const T = PL ? {
    in: 'Wdech', out: 'Wydech', breathe: 'Oddychaj', pause: 'Pauza', tapPause: 'Dotknij, by zatrzymać', tapResume: 'Dotknij, by wznowić',
    dark: 'Włącz tryb ciemny', light: 'Włącz tryb jasny',
    studioMsg: 'Dzień dobry Ewelino, w jakich godzinach są w tym tygodniu zajęcia w studiu w Chelsea Theatre? Chcę się zapisać.',
    classMsg: (d, t) => `Dzień dobry Ewelino, chcę się zapisać na zajęcia online: ${d}, godz. ${t}. Proszę o dane do płatności.`,
    studioLabel: 'Zapytaj o godziny zajęć w studiu w tym tygodniu', classLabel: (d, t) => `Zapisz się na zajęcia online: ${d}, ${t}`,
    setup: 'Formularze online są właśnie przygotowywane. Na razie napisz na ewelina@yoga4u.uk albo na WhatsAppie, lub zadzwoń: +44 7956 898745. Dziękuję!',
    thanks: 'Dziękuję! Wiadomość została wysłana. Ewelina wkrótce się odezwie.',
    error: 'Przepraszamy, coś poszło nie tak. Napisz na ewelina@yoga4u.uk albo na WhatsAppie, lub zadzwoń: +44 7956 898745.'
  } : {
    in: 'Breathe in', out: 'Breathe out', breathe: 'Breathe', pause: 'Pause', tapPause: 'Tap to pause', tapResume: 'Tap to resume',
    dark: 'Switch to dark mode', light: 'Switch to light mode',
    studioMsg: 'Hello Ewelina, what are the studio class times at Chelsea Theatre this week? I’d like to book.',
    classMsg: (d, t) => `Hello Ewelina, I’d like to book the online class on ${d} at ${t}. Please send me the payment details.`,
    studioLabel: 'Ask for this week’s studio times', classLabel: (d, t) => `Book the online class on ${d} at ${t}`,
    setup: 'Online forms are being set up. For now, please email ewelina@yoga4u.uk, or WhatsApp or call +44 7956 898745. Thank you!',
    thanks: 'Thank you! Your message has been sent. Ewelina will be in touch soon.',
    error: 'Sorry, something went wrong. Please email ewelina@yoga4u.uk, or WhatsApp or call +44 7956 898745.'
  };

  /* ---------- light / dark mode switch ---------- */
  const root = document.documentElement;
  const metaTheme = $('meta[name="theme-color"]');
  let themeBtn = null;
  const applyTheme = t => {
    root.dataset.theme = t;
    if (metaTheme) metaTheme.content = t === 'dark' ? '#121815' : '#2F5443';
    if (themeBtn) {
      const label = t === 'dark' ? T.light : T.dark;
      themeBtn.setAttribute('aria-label', label); themeBtn.title = label;
    }
  };
  const navWrap = $('.nav .wrap');
  if (navWrap) {
    let tools = $('.nav-tools', navWrap);
    if (!tools) { tools = document.createElement('div'); tools.className = 'nav-tools'; navWrap.insertBefore(tools, $('.menu-btn', navWrap)); }
    themeBtn = document.createElement('button');
    themeBtn.type = 'button'; themeBtn.className = 'theme-btn';
    themeBtn.innerHTML = '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'
      + '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
    const lang = $('.lang', tools);
    tools.insertBefore(themeBtn, lang ? lang.nextSibling : tools.firstChild);
    themeBtn.addEventListener('click', () => {
      const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(t);
      try { localStorage.setItem('theme', t); } catch {}
    });
  }
  const savedTheme = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
  const darkMq = matchMedia('(prefers-color-scheme: dark)');
  applyTheme(savedTheme() || (darkMq.matches ? 'dark' : 'light'));
  darkMq.addEventListener?.('change', e => { if (!savedTheme()) applyTheme(e.matches ? 'dark' : 'light'); });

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
    const map = new Map($$('#links a').filter(a => a.getAttribute('href').startsWith('#')).map(a => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { map.forEach(a => a.classList.remove('active')); map.get(e.target.id)?.classList.add('active'); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ---------- breathing guide (4s in / 4s out) ---------- */
  const br = $('#breath'), bt = $('#breathTxt');
  if (br) {
    let inhale = true, paused = false, timer;
    const tick = () => { inhale = !inhale; bt.style.opacity = 0; setTimeout(() => { bt.textContent = inhale ? T.in : T.out; bt.style.opacity = 1; }, 300); };
    const start = () => { timer = setInterval(tick, 4000); };
    if (!reduce) start(); else bt.textContent = T.breathe;
    br.addEventListener('click', () => {
      paused = !paused; br.classList.toggle('paused', paused);
      br.querySelector('.hint').textContent = paused ? T.tapResume : T.tapPause;
      if (paused) { clearInterval(timer); bt.textContent = T.pause; }
      else { bt.textContent = inhale ? T.in : T.out; if (!reduce) start(); }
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
  /* ---------- class cards: short on the page, full text + tips on click ----------
     A card with a description (.txt) and tip labels shows only its photo, title
     and labels. Clicking anywhere on it opens a panel with the whole story and
     every practical tip; clicking a label opens it at that tip. */
  const xCards = $$('.card').filter(c => $('.txt', c) && $('.chip[data-tip]', c));
  if (xCards.length) {
    const dlg = document.createElement('dialog');
    dlg.className = 'card-dlg';
    dlg.setAttribute('aria-labelledby', 'card-dlg-title');
    document.body.append(dlg);
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.card-dlg-close')) dlg.close(); });
    dlg.addEventListener('close', () => { document.documentElement.classList.remove('dlg-open'); dlg._from?.focus(); });
    const openCard = (card, chip) => {
      const img = $('.ph img', card);
      const chips = $$('.chip[data-tip]', card);
      dlg.innerHTML = `<div class="card-dlg-in">
        <button type="button" class="card-dlg-close" aria-label="${PL ? 'Zamknij' : 'Close'}">×</button>
        ${img ? `<figure class="card-dlg-ph"><img src="${img.src}" alt=""></figure>` : ''}
        <div class="card-dlg-body">
          <span class="tag"></span><h3 id="card-dlg-title"></h3><p class="sub"></p>
          <div class="txt"></div>
          <h4>${PL ? 'Praktyczne wskazówki' : 'Practical tips'}</h4>
          <dl class="card-dlg-tips"></dl>
        </div></div>`;
      $('.tag', dlg).textContent = $('.tag', card)?.textContent || '';
      $('h3', dlg).textContent = $('h3', card)?.textContent || '';
      $('.sub', dlg).textContent = $('.sub', card)?.textContent || '';
      $('.txt', dlg).innerHTML = $('.txt', card).innerHTML;
      const dl = $('.card-dlg-tips', dlg);
      let target = null;
      chips.forEach(c => {
        const wrap = document.createElement('div');
        const dt = document.createElement('dt'); dt.textContent = c.textContent;
        const dd = document.createElement('dd'); dd.textContent = c.dataset.tip;
        wrap.append(dt, dd); dl.append(wrap);
        if (c === chip) { target = wrap; wrap.classList.add('hl'); }
      });
      dlg._from = card;
      document.documentElement.classList.add('dlg-open');
      dlg.showModal();
      $('.card-dlg-in', dlg).scrollTop = 0;
      if (target) target.scrollIntoView({ block: 'center', behavior: 'instant' });
    };
    xCards.forEach(card => {
      card.classList.add('card-x');
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-haspopup', 'dialog');
      card.setAttribute('aria-label', `${$('.tag', card)?.textContent || ''}: ${PL ? 'czytaj więcej i zobacz wskazówki' : 'read more and see practical tips'}`);
      const more = document.createElement('span');
      more.className = 'card-more'; more.setAttribute('aria-hidden', 'true');
      more.innerHTML = `${PL ? 'Czytaj więcej i wskazówki' : 'Read more & tips'} <span class="arr">→</span>`;
      $('.chips', card).before(more);
      $$('.chip', card).forEach(c => { c.tabIndex = -1; });
      card.addEventListener('click', e => openCard(card, e.target.closest('.chip')));
      card.addEventListener('keydown', e => {
        if (e.target === card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openCard(card); }
      });
    });
  }

  /* ---------- tappable labels elsewhere: show practical info ----------
     Each <button class="chip" data-tip="…"> opens a small panel under its list. */
  $$('.chips').forEach((list, n) => {
    if (list.closest('.card-x')) return;
    const chips = $$('.chip[data-tip]', list);
    if (!chips.length) return;
    const panel = document.createElement('div');
    panel.className = 'chip-panel'; panel.id = `chip-panel-${n}`; panel.hidden = true;
    panel.setAttribute('role', 'region'); panel.setAttribute('aria-live', 'polite');
    panel.innerHTML = `<button type="button" class="chip-close" aria-label="${PL ? 'Zamknij' : 'Close'}">×</button><b></b><p></p>`;
    list.after(panel);
    const close = () => { panel.hidden = true; chips.forEach(c => c.setAttribute('aria-expanded', 'false')); };
    chips.forEach(chip => {
      chip.setAttribute('aria-expanded', 'false'); chip.setAttribute('aria-controls', panel.id);
      chip.addEventListener('click', () => {
        const open = chip.getAttribute('aria-expanded') === 'true';
        close();
        if (open) return;
        chip.setAttribute('aria-expanded', 'true');
        panel.querySelector('b').textContent = chip.textContent;
        panel.querySelector('p').textContent = chip.dataset.tip;
        panel.hidden = false;
        panel.classList.remove('show'); void panel.offsetWidth; panel.classList.add('show');
      });
    });
    panel.querySelector('.chip-close').addEventListener('click', () => { const was = chips.find(c => c.getAttribute('aria-expanded') === 'true'); close(); was?.focus(); });
    list.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    panel.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); chips[0].focus(); } });
  });

  /* ---------- social media + WhatsApp community ----------
     Paste the full addresses here; every page then shows the buttons
     (footer and contact page). An empty address keeps its button hidden. */
  const SOCIAL = {
    facebook: 'https://www.facebook.com/ewelina.szyrwiel.7',
    instagram: 'https://www.instagram.com/ewelinaszyrwiel/',
    community: ''   // WhatsApp community invite, e.g. https://chat.whatsapp.com/…
  };
  const socialIcons = {
    facebook: ['Facebook', '<path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5l.5-3.5h-3V9a.5.5 0 0 1 .5-.5z"/>'],
    instagram: ['Instagram', '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.2" cy="6.8" r="1.1"/>'],
    community: [PL ? 'Społeczność Yoga4U na WhatsAppie' : 'Yoga4U WhatsApp community', '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3z"/>']
  };
  const socialLinks = Object.keys(SOCIAL).filter(k => /^https:\/\//.test(SOCIAL[k]));
  if (socialLinks.length) {
    const makeRow = withText => {
      const ul = document.createElement('ul'); ul.className = 'social' + (withText ? ' with-text' : '');
      ul.setAttribute('aria-label', PL ? 'Media społecznościowe' : 'Social media');
      socialLinks.forEach(k => {
        const [label, path] = socialIcons[k];
        const li = document.createElement('li'); const a = document.createElement('a');
        a.href = SOCIAL[k]; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', label); a.title = label;
        a.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${path}</svg>` + (withText ? `<span>${k === 'community' ? (PL ? 'Dołącz do społeczności' : 'Join the community') : label}</span>` : '');
        li.append(a); ul.append(li);
      });
      return ul;
    };
    const footCol = $('footer .top > div'); if (footCol) footCol.append(makeRow(false));
    const contactCol = $('.contact .c-actions'); if (contactCol) contactCol.after(makeRow(true));
  }

  // cards and buttons link to contact.html?interest=… to pre-select the topic
  const wanted = new URLSearchParams(location.search).get('interest');
  const interestSel = $('#interest');
  if (wanted && interestSel && [...interestSel.options].some(o => o.value === wanted)) interestSel.value = wanted;

  /* ---------- Book & pay: class buttons ----------
     Uses the Bookwhen page in data-booking-url once it is set;
     until then each button opens WhatsApp with the class written in. */
  const book = $('#book');
  if (book) {
    const url = (book.dataset.bookingUrl || '').trim();
    $$('.slot, .slot-studio', book).forEach(a => {
      const what = a.dataset.time === 'studio'
        ? T.studioMsg
        : T.classMsg(a.dataset.day, a.dataset.time);
      a.href = url && a.dataset.time !== 'studio' ? url : 'https://wa.me/447956898745?text=' + encodeURIComponent(what);
      a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', a.dataset.time === 'studio' ? T.studioLabel : T.classLabel(a.dataset.day, a.dataset.time));
    });
  }

  /* ---------- contact and health forms (Formspree) ---------- */
  $$('form[data-form]').forEach(form => {
    const note = form.querySelector('.note');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const say = msg => { note.textContent = msg; note.hidden = false; note.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); };
      if (form.action.includes('YOUR_FORM_ID')) {
        say(T.setup);
        return;
      }
      const btn = form.querySelector('button[type=submit]'); btn.disabled = true;
      try {
        const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error();
        form.reset(); say(form.dataset.thanks || T.thanks);
      } catch {
        say(T.error);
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
  /* ---------- a thought to take away: one reflective sentence on every page ---------- */
  const THOUGHTS = PL ? [
    'Oddech to jedyne miejsce, do którego zawsze możesz wrócić.',
    'Yoga nie zaczyna się od elastyczności. Zaczyna się od tego, że przychodzisz.',
    'Wolno nie znaczy leniwie. Wolno to sposób, w jaki ciało słucha.',
    'Odpoczynek to nie nagroda. To część praktyki.',
    'Pozycja nie jest celem. Celem jest to, jak się w niej czujesz.',
    'Każdy wydech to małe odpuszczenie.',
    'Siła rośnie po cichu, oddech po oddechu.',
    'Mata to nie scena. To lustro.',
    'Równowagi się nie znajduje. Równowagę się ćwiczy.',
    'Dziesięć minut ciszy może zmienić kolejne dziesięć godzin.',
    'Słuchaj ciała, zanim będzie musiało krzyczeć.',
    'Nigdy nie jest za późno, by zacząć oddychać świadomie.'
  ] : [
    'Your breath is the one place you can always come home to.',
    'Yoga doesn’t start with flexibility. It starts with showing up.',
    'Slow is not lazy. Slow is how the body listens.',
    'Rest is not a reward. It is part of the practice.',
    'The pose is not the goal. How you feel in it is.',
    'Every exhale is a small letting go.',
    'Strength grows quietly, one breath at a time.',
    'Your mat is not a stage. It is a mirror.',
    'Balance isn’t something you find. It’s something you practise.',
    'Ten minutes of stillness can change the next ten hours.',
    'Listen to your body before it has to shout.',
    'It is never too late to start breathing with intention.'
  ];
  const thoughtSpot = $('.page-next') || $('[aria-labelledby="hg3"]') || $('footer');
  if (thoughtSpot && !document.body.classList.contains('legal-page') && !$('main.legal') && !$('.poster')) {
    // a different sentence per page, changing each day
    const seed = [...location.pathname].reduce((n, c) => n + c.charCodeAt(0), 0) + Math.floor(Date.now() / 864e5);
    let ti = seed % THOUGHTS.length;
    const box = document.createElement('aside');
    box.className = 'thought';
    box.setAttribute('aria-label', PL ? 'Myśl na dziś' : 'A thought for today');
    box.innerHTML = `<div class="wrap"><span class="th-k">${PL ? 'Myśl na dziś' : 'A thought for today'}</span>
      <blockquote aria-live="polite"><p></p></blockquote>
      <button type="button" class="th-next">${PL ? 'Kolejna myśl' : 'Another thought'} <span aria-hidden="true">↻</span></button></div>`;
    const p = box.querySelector('p');
    const show = () => { p.textContent = THOUGHTS[ti]; };
    show();
    box.querySelector('.th-next').addEventListener('click', () => {
      ti = (ti + 1) % THOUGHTS.length;
      p.classList.remove('th-in'); void p.offsetWidth; show(); p.classList.add('th-in');
    });
    thoughtSpot.parentNode.insertBefore(box, thoughtSpot);
  }

  /* ---------- business card: turn it over to see the QR side ---------- */
  $$('.bc-flip').forEach(btn => btn.addEventListener('click', () => {
    const back = btn.parentNode.querySelector('.bc-card').classList.toggle('is-back');
    btn.setAttribute('aria-pressed', back);
    btn.querySelector('span').textContent = back ? btn.dataset.back : btn.dataset.front;
  }));

})();
