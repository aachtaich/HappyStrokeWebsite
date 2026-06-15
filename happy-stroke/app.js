/* ==========================================================================
   Happy Stroke — app logic v2
   ========================================================================== */
(function () {
  const { BOOKS, PROGRAMS, T, CONTACT } = window.HS;
  const CUR = 'DH';
  const LS_KEY = 'hs_state_v1';

  const saved = (() => { try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch (e) { return {}; } })();
  const tw = window.__HS_TWEAKS || {};
  const state = {
    lang: saved.lang || 'en',
    cart: saved.cart || {},
    sheetOpen: false,
    sheetStep: 'order',     // order | form | confirm | detail
    detailBook: null,
    menuOpen: false,
    hero: tw.heroVariant || 'A',
    accent: tw.accent || '#ef5340',
    selectedCity: null,
    lastOrder: null,
  };
  function persist() { try { localStorage.setItem(LS_KEY, JSON.stringify({ lang: state.lang, cart: state.cart })); } catch (e) {} }

  const t = (k) => (T[state.lang] && T[state.lang][k] != null ? T[state.lang][k] : T.en[k] || k);
  const L = (obj) => (obj[state.lang] != null ? obj[state.lang] : obj.en);
  const bookTitle = (b) => b.title.en;  // titles stay in English across all languages
  const money = (n) => `${n} ${CUR}`;
  const fmt = (str, vars) => str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const el = (sel) => document.querySelector(sel);
  const cartCount = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
  const cartItems = () => BOOKS.filter((b) => state.cart[b.id] > 0).map((b) => ({ book: b, qty: state.cart[b.id] }));
  const cartSubtotal = () => cartItems().reduce((s, { book, qty }) => s + book.price * qty, 0);
  const DELIVERY = window.HS_DELIVERY;
  const deliveryFee = () => (state.selectedCity ? state.selectedCity.fee : 0);
  const orderTotal = () => cartSubtotal() + deliveryFee();
  const etaLabel = (code) => ((DELIVERY.etaLabels[state.lang] || DELIVERY.etaLabels.en)[code] || '');
  const normCity = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const ICON = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h4l1.5 5-2.5 1.5a12 12 0 0 0 5.5 5.5L16 17l5 1.5V22a2 2 0 0 1-2 2A17 17 0 0 1 2 7a2 2 0 0 1 2-2"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m4 12 5 5L20 6"/></svg>',
    cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    plus: '+', minus: '−',
  };
  const PALETTE = ['var(--c-red)', 'var(--c-blue)', 'var(--c-yellow)', 'var(--c-teal)', 'var(--c-pink)', 'var(--c-green)', 'var(--c-orange)'];
  const BOOK_COLORS = [
    { c: 'var(--c-red)', tint: '#fdeeec' },
    { c: 'var(--c-blue)', tint: '#eaf4fb' },
    { c: 'var(--c-yellow)', tint: '#fdf6e6' },
    { c: 'var(--c-teal)', tint: '#e7f7f5' },
    { c: 'var(--c-pink)', tint: '#fdeef4' },
  ];

  /* ---- confetti -------------------------------------------------------- */
  function confetti(specs) {
    const items = specs.map((s) => {
      const sz = s.s || 18;
      const cls = s.t === 'blob' ? 'cf-blob' : 'cf-dot';
      return `<i class="${cls}" style="width:${sz}px;height:${sz < 14 ? sz : sz * (s.r || 1)}px;background:${s.c};left:${s.x};top:${s.y};opacity:${s.o || 0.9};transform:rotate(${s.rot || 0}deg)"></i>`;
    }).join('');
    return `<div class="confetti">${items}</div>`;
  }

  /* ====================================================================== */
  function render() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = T[state.lang].dir;
    el('#app').innerHTML =
      header() + hero() + booksSection() + gallerySection() +
      programsSection() + bookingSection() + aboutSection() + contactSection() + footer();
    renderChrome();
    setupReveal();
    syncOrderBar();
  }

  function logoMarkup() {
    return `<div class="logo">
      <span class="logo-mark"><span>✦</span></span>
      <span class="logo-text"><b>Happy Stroke</b><small>Publishing</small></span>
    </div>`;
  }

  function header() {
    const langs = ['ar', 'fr', 'en'];
    const links = [['#books', 'nav_books'], ['#programs', 'nav_programs'], ['#about', 'nav_about'], ['#contact', 'nav_contact']];
    return `<header class="header"><div class="wrap">
      <a href="#top" aria-label="Happy Stroke">${logoMarkup()}</a>
      <nav class="nav-links">${links.map(([h, k]) => `<a href="${h}">${esc(t(k))}</a>`).join('')}</nav>
      <span class="header-spacer"></span>
      <div class="lang-switch">${langs.map((l) => `<button data-lang="${l}" class="${state.lang === l ? 'active' : ''}">${l.toUpperCase()}</button>`).join('')}</div>
      <button class="cart-btn" data-open-sheet>${ICON.bag}<span class="cart-label">${esc(t('order_title'))}</span><span class="badge" id="cart-badge">0</span></button>
      <button class="menu-btn" data-menu-toggle aria-label="Menu">${ICON.menu}</button>
    </div></header>`;
  }

  /* ---- hero ------------------------------------------------------------ */
  function hero() {
    const cf = confetti([
      { c: 'var(--c-yellow)', x: '6%', y: '14%', s: 26, t: 'blob', rot: 12 },
      { c: 'var(--c-blue)', x: '88%', y: '10%', s: 16 },
      { c: 'var(--c-pink)', x: '92%', y: '60%', s: 22, t: 'blob', rot: -20 },
      { c: 'var(--c-green)', x: '3%', y: '70%', s: 14 },
      { c: 'var(--c-red)', x: '78%', y: '86%', s: 12 },
      { c: 'var(--c-teal)', x: '46%', y: '6%', s: 10 },
      { c: 'var(--c-orange)', x: '14%', y: '44%', s: 9 },
    ]);
    const text = `<div class="hero-text">
        <span class="eyebrow">${esc(t('hero_eyebrow'))}</span>
        <h1>${heroTitleMarkup()}</h1>
        <p class="lead">${esc(t('hero_sub'))}</p>
        <div class="hero-cta">
          <a href="#books" class="btn btn-primary btn-lg">${esc(t('hero_cta_shop'))}</a>
          <a href="#programs" class="btn btn-ghost btn-lg">${esc(t('hero_cta_programs'))}</a>
        </div>
      </div>`;

    const skills = (T[state.lang] && T[state.lang].hero_skills) || T.en.hero_skills;
    const colors = ['var(--c-blue)', 'var(--c-pink)', 'var(--c-orange)', 'var(--c-green)', 'var(--c-teal)', 'var(--c-red)'];
    const pills = skills.map((s, i) => `<span class="skill-pill" style="--p:${colors[i % colors.length]}"><span class="d"></span>${esc(s)}</span>`).join('');
    const visual = `<div class="hero-skills">
        <div class="hs-card">
          <div class="hs-label">${esc(t('hero_skills_label'))}</div>
          <div class="hs-pills">${pills}</div>
        </div>
      </div>`;

    return `<section class="hero" id="top">${cf}<div class="wrap">${text}${visual}</div></section>`;
  }

  function heroTitleMarkup() {
    let html = esc(t('hero_title'));
    const verbs = (T[state.lang] && T[state.lang].hero_verbs) || T.en.hero_verbs;
    verbs.forEach(([word, color]) => {
      html = html.replace(esc(word), `<span class="hl" style="color:${color}">${esc(word)}</span>`);
    });
    return html;
  }

  /* ---- books product grid --------------------------------------------- */
  function productCard(b, i) {
    const col = BOOK_COLORS[i % BOOK_COLORS.length];
    const inCart = (state.cart[b.id] || 0) > 0;
    const soon = !b.available;
    return `<article class="product-card reveal${soon ? ' is-soon' : ''}" data-book="${b.id}" style="--tint:${col.tint};--bc:${col.c}">
      <div class="product-media">
        <span class="product-ages">${esc(t('book_ages'))} ${esc(b.ages)}</span>
        ${soon ? `<span class="soon-badge">${esc(t('book_soon'))}</span>` : ''}
        <img src="${b.cover}" alt="${esc(bookTitle(b))}" loading="lazy">
      </div>
      <div class="product-body">
        <div class="product-theme">${esc(L(b.theme))}</div>
        <div class="product-title">${esc(bookTitle(b))}</div>
        <div class="product-foot">
          <span class="product-price">${b.price}<span class="cur">${CUR}</span></span>
          <button class="add-pill ${soon ? 'is-soon' : ''} ${inCart ? 'in-cart' : ''}" data-add="${b.id}" aria-label="${esc(soon ? t('book_soon') : t('book_add'))}">${soon ? ICON.clock : (inCart ? ICON.check : ICON.bag)}</button>
        </div>
      </div>
    </article>`;
  }
  function booksSection() {
    return `<section class="books" id="books"><div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">${esc(t('books_eyebrow'))}</span>
        <h2>${esc(t('books_title'))}</h2>
        <p>${esc(t('books_sub'))}</p>
      </div>
      <div class="product-grid">${BOOKS.map(productCard).join('')}</div>
    </div></section>`;
  }

  /* ---- photo gallery --------------------------------------------------- */
  function gallerySection() {
    const tilts = ['-3deg', '2deg', '-2deg', '3deg', '-3deg'];
    const slots = [1, 2, 3, 4, 5].map((i) => `
      <div class="gallery-slot" style="--tilt:${tilts[i - 1]}">
        <image-slot id="hs-photo-${i}" shape="rect" placeholder="${esc(t('gallery_caption'))}"></image-slot>
      </div>`).join('');
    return `<section class="gallery band-2">
      <div class="wrap"><div class="section-head reveal">
        <span class="eyebrow">★</span>
        <h2>${esc(t('gallery_title'))}</h2>
        <p>${esc(t('gallery_sub'))}</p>
      </div></div>
      <div class="gallery-scroll">${slots}</div>
    </section>`;
  }

  /* ---- services (3C) --------------------------------------------------- */
  function serviceCard(p, i) {
    const skills = L(p.skills).map((s) => `<span class="chip skill">${esc(s)}</span>`).join('');
    const acts = L(p.activities).map((a) => `<span class="chip">${esc(a)}</span>`).join('');
    return `<article class="service-card ${p.id} reveal">
      <div class="service-photo">
        <span class="service-num">${i + 1}</span>
        <image-slot id="hs-prog-${p.id}" shape="rect" placeholder="${esc(L(p.program))} ${esc(t('gallery_caption')).toLowerCase()}"></image-slot>
        <div class="price-badge"><div class="amt">${money(p.price)}</div><div class="per">${esc(t('per_child'))}</div></div>
      </div>
      <div class="service-body">
        <span class="service-pillar">${esc(L(p.pillar))}</span>
        <h3>${esc(L(p.program))}</h3>
        <div class="service-tagline">${esc(L(p.tagline))}</div>
        <p class="desc">${esc(L(p.desc))}</p>
        <div class="chip-label">${esc(t('exp_skills'))}</div>
        <div class="chips">${skills}</div>
        <div class="chip-label">${esc(t('exp_activities'))}</div>
        <div class="chips">${acts}</div>
        <div class="service-actions">
          <a href="Program.html?p=${p.id}" class="btn service-more">${esc(t('more_info'))}</a>
          <a href="#booking" class="btn service-cta" data-request="${p.id}">${esc(t('program_request'))}</a>
        </div>
      </div>
    </article>`;
  }
  function programsSection() {
    return `<section class="programs" id="programs"><div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">${esc(t('exp_eyebrow'))}</span>
        <h2>${esc(t('exp_title'))}</h2>
        <p>${esc(t('exp_sub'))} ${esc(t('services_pricing_note'))}</p>
      </div>
      <div class="services-grid">${PROGRAMS.map(serviceCard).join('')}</div>
      <div class="complement reveal">
        <h3>${esc(t('exp_complement_title'))}</h3>
        <p>${esc(t('exp_complement'))}</p>
        <a href="#booking" class="btn">${esc(t('exp_cta'))}</a>
      </div>
    </div></section>`;
  }

  /* ---- booking --------------------------------------------------------- */
  function bookingSection() {
    const progOpts = [`<option value="">${esc(t('booking_any'))}</option>`]
      .concat(PROGRAMS.map((p) => `<option value="${p.id}">${esc(L(p.program))} · ${esc(L(p.pillar))} — ${money(p.price)}/${esc(t('per_child'))}</option>`)).join('');
    return `<section class="booking band-2" id="booking"><div class="wrap">
      <div class="section-head reveal">
        <span class="eyebrow">${esc(t('exp_cta'))}</span>
        <h2>${esc(t('booking_title'))}</h2>
        <p>${esc(t('booking_sub'))}</p>
      </div>
      <form class="form-card reveal" id="booking-form" novalidate>
        <div class="field" data-required>
          <label>${esc(t('booking_org'))} <span class="req">*</span></label>
          <input name="org" placeholder="${esc(t('booking_org_ph'))}"><span class="err">${esc(t('form_required'))}</span>
        </div>
        <div class="field-row">
          <div class="field" data-required>
            <label>${esc(t('booking_contact'))} <span class="req">*</span></label>
            <input name="name" placeholder="${esc(t('form_name_ph'))}"><span class="err">${esc(t('form_required'))}</span>
          </div>
          <div class="field"><label>${esc(t('booking_kids'))}</label><input name="kids" inputmode="numeric" placeholder="${esc(t('booking_kids_ph'))}"></div>
        </div>
        <div class="field" data-required data-email>
          <label>${esc(t('booking_email'))} <span class="req">*</span></label>
          <input name="email" type="email" placeholder="${esc(t('form_email_ph'))}"><span class="err">${esc(t('form_email_invalid'))}</span>
        </div>
        <div class="field"><label>${esc(t('booking_phone'))}</label><input name="phone" inputmode="tel" placeholder="${esc(t('form_phone_ph'))}"></div>
        <div class="field"><label>${esc(t('booking_program'))}</label><select name="program">${progOpts}</select></div>
        <div class="field"><label>${esc(t('booking_msg'))}</label><textarea name="msg" placeholder="${esc(t('booking_msg_ph'))}"></textarea></div>
        <button type="submit" class="btn btn-primary btn-block btn-lg">${esc(t('booking_submit'))}</button>
        <div class="booking-done" hidden></div>
      </form>
    </div></section>`;
  }

  /* ---- about ----------------------------------------------------------- */
  function aboutSection() {
    const q = t('about_quote');
    return `<section class="about" id="about"><div class="wrap"><div class="about-grid">
      <div class="about-photo-wrap reveal">
        <div class="about-photo"><image-slot id="hs-founder" shape="rect" placeholder="${esc(t('gallery_caption'))}"></image-slot></div>
      </div>
      <div class="reveal">
        <span class="eyebrow">${esc(t('about_eyebrow'))}</span>
        <h2>${esc(t('about_name'))}</h2>
        <div class="role">${esc(t('about_role'))}</div>
        <blockquote><span class="mark">“</span>${esc(q.replace(/^[“"]|[”"]$/g, ''))}<span class="mark">”</span></blockquote>
        <p class="body">${esc(t('about_bio1'))}</p>
        <p class="body">${esc(t('about_bio2'))}</p>
        <div class="team-note">${esc(t('about_team'))}</div>
      </div>
    </div></div></section>`;
  }

  /* ---- contact --------------------------------------------------------- */
  function contactSection() {
    const a = CONTACT.asmaa, im = CONTACT.imane;
    return `<section class="contact" id="contact"><div class="wrap">
      <div class="contact-head reveal">
        <span class="eyebrow">${esc(t('contact_eyebrow'))}</span>
        <h2 style="font-size:clamp(28px,7vw,40px);margin:10px 0 8px">${esc(t('contact_title'))}</h2>
        <p style="color:var(--ink-soft);max-width:52ch">${esc(t('contact_sub'))}</p>
      </div>
      <div class="reveal">
        <div class="contact-cards">
          <a class="contact-card" href="mailto:${a.email}"><span class="contact-ico mail">${ICON.mail}</span><span><span class="ct-label">${esc(t('contact_email'))}</span><span class="ct-val">${a.email}</span></span></a>
          <a class="contact-card" href="tel:${a.phone.replace(/[^+\d]/g, '')}"><span class="contact-ico phone">${ICON.phone}</span><span><span class="ct-label">${esc(t('contact_phone'))}</span><span class="ct-val">${a.phone}</span></span></a>
          <a class="contact-card" href="https://instagram.com/${CONTACT.instagram}" target="_blank" rel="noopener"><span class="contact-ico ig">${ICON.ig}</span><span><span class="ct-label">${esc(t('contact_ig'))}</span><span class="ct-val">@${CONTACT.instagram}</span></span></a>
        </div>
        <div class="contact-people">
          <div class="contact-person"><b>${esc(a.name)}</b><span>${esc(t('about_role'))}</span><a href="mailto:${a.email}">${a.email}</a></div>
          <div class="contact-person"><b>${esc(im.name)}</b><span>Community Manager</span><a href="mailto:${im.email}">${im.email}</a></div>
        </div>
      </div>
    </div></section>`;
  }

  function footer() {
    const dots = PALETTE.slice(0, 6).map((c) => `<i style="background:${c}"></i>`).join('');
    return `<footer class="footer"><div class="wrap">
      ${logoMarkup()}
      <div class="dots">${dots}</div>
      <p>${esc(t('footer_tag'))}</p>
      <small>© ${new Date().getFullYear()} Happy Stroke Publishing · Asmaa Achtaich</small>
    </div></footer>`;
  }

  /* ====================================================================== */
  function renderChrome() {
    let chrome = el('#chrome');
    if (!chrome) { chrome = document.createElement('div'); chrome.id = 'chrome'; document.body.appendChild(chrome); }
    const links = [['#books', 'nav_books'], ['#programs', 'nav_programs'], ['#about', 'nav_about'], ['#contact', 'nav_contact']];
    chrome.innerHTML = `
      <div class="menu-panel ${state.menuOpen ? 'open' : ''}" id="menu-panel">
        ${links.map(([h, k], i) => `<a href="${h}" data-nav><span class="dot" style="background:${PALETTE[i]}"></span>${esc(t(k))}</a>`).join('')}
      </div>
      <div class="order-bar" id="order-bar">
        <div class="ob-info"><div class="ob-count" id="ob-count"></div><div class="ob-total" id="ob-total"></div></div>
        <button class="ob-btn" data-open-sheet>${esc(t('bar_view'))}</button>
      </div>
      <div class="sheet-scrim" id="scrim"></div>
      <div class="sheet" id="sheet" role="dialog" aria-modal="true"></div>
      <div class="toast" id="toast"></div>`;
  }

  function syncOrderBar() {
    const n = cartCount();
    const bar = el('#order-bar');
    if (bar) {
      if (n > 0 && !state.sheetOpen) bar.classList.add('show'); else bar.classList.remove('show');
      el('#ob-count').textContent = `${n} ${n === 1 ? t('bar_item') : t('bar_items')}`;
      el('#ob-total').textContent = money(cartSubtotal());
    }
    const badge = el('#cart-badge');
    if (badge) { badge.textContent = n; badge.style.display = n > 0 ? 'grid' : 'none'; }
  }

  let toastTimer;
  function toast(msg) {
    const tEl = el('#toast'); if (!tEl) return;
    tEl.textContent = msg; tEl.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => tEl.classList.remove('show'), 1700);
  }

  /* ---- coming-soon popup ---------------------------------------------- */
  function showSoon() {
    let m = el('#soon-modal');
    if (!m) { m = document.createElement('div'); m.id = 'soon-modal'; document.body.appendChild(m); }
    m.className = 'soon-modal';
    m.innerHTML = `
      <div class="soon-scrim" data-soon-close></div>
      <div class="soon-card" role="dialog" aria-modal="true">
        <div class="soon-emoji">✨</div>
        <h3>${esc(t('soon_title'))}</h3>
        <p>${esc(t('soon_body'))}</p>
        <div class="soon-actions">
          <a class="btn btn-ghost" href="https://instagram.com/${CONTACT.instagram}" target="_blank" rel="noopener">${ICON.ig} @${CONTACT.instagram}</a>
          <button class="btn btn-primary" data-soon-close>${esc(t('soon_close'))}</button>
        </div>
      </div>`;
    document.documentElement.dir = T[state.lang].dir;
    requestAnimationFrame(() => m.classList.add('open'));
  }
  function closeSoon() { const m = el('#soon-modal'); if (m) m.classList.remove('open'); }

  /* ---- sheet ----------------------------------------------------------- */
  function openSheet(step, bookId) {
    state.sheetOpen = true; state.sheetStep = step || 'order';
    if (bookId) state.detailBook = bookId;
    renderSheet();
    el('#scrim').classList.add('open'); el('#sheet').classList.add('open');
    document.body.style.overflow = 'hidden'; syncOrderBar();
  }
  function closeSheet() {
    state.sheetOpen = false;
    el('#scrim').classList.remove('open'); el('#sheet').classList.remove('open');
    document.body.style.overflow = ''; syncOrderBar();
  }
  function renderSheet() {
    const sheet = el('#sheet');
    if (state.sheetStep === 'detail') sheet.innerHTML = sheetDetail();
    else if (state.sheetStep === 'order') sheet.innerHTML = sheetOrder();
    else if (state.sheetStep === 'form') sheet.innerHTML = sheetForm();
    else sheet.innerHTML = sheetConfirm();
    const body = sheet.querySelector('.sheet-body'); if (body) body.scrollTop = 0;
  }

  function sheetDetail() {
    const b = BOOKS.find((x) => x.id === state.detailBook);
    const qty = state.cart[b.id] || 0;
    const control = !b.available
      ? `<button class="btn btn-soon btn-block" data-soon="${b.id}">${ICON.clock} ${esc(t('book_soon'))}</button>`
      : qty > 0
      ? `<div class="stepper"><button data-dec="${b.id}">${ICON.minus}</button><span>${qty}</span><button data-inc="${b.id}">${ICON.plus}</button></div>
         <button class="btn btn-dark" data-open-order>${esc(t('bar_view'))}</button>`
      : `<button class="btn btn-primary btn-block" data-add="${b.id}">${esc(t('book_add'))}</button>`;
    return `<div class="sheet-handle"></div>
      <div class="sheet-head"><span class="header-spacer"></span><button class="sheet-close" data-close-sheet>×</button></div>
      <div class="sheet-body">
        <div class="detail-hero">
          <div class="detail-cover"><img src="${b.cover}" alt=""></div>
          <div class="detail-info">
            <span class="detail-theme">${esc(L(b.theme))}</span>
            <h3>${esc(bookTitle(b))}</h3>
            <div class="meta">${esc(t('book_ages'))} ${esc(b.ages)} · ${esc(t('book_illus'))} ${esc(b.illustrator)}</div>
          </div>
        </div>
        <p class="detail-blurb">${esc(L(b.blurb))}</p>
        <div class="detail-note">${esc(L(b.note))}</div>
      </div>
      <div class="sheet-foot">
        <div class="detail-foot-row">
          <span class="detail-price">${b.price}<span class="cur"> ${CUR}</span></span>
          <span class="header-spacer"></span>${control}
        </div>
      </div>`;
  }

  function sheetOrder() {
    const items = cartItems();
    let body;
    if (!items.length) body = `<div class="order-empty"><span class="emoji">📚</span>${esc(t('order_empty'))}</div>`;
    else {
      const lines = items.map(({ book, qty }) => `
        <div class="order-line">
          <div class="ol-cover"><img src="${book.cover}" alt=""></div>
          <div class="ol-info"><div class="ol-title">${esc(bookTitle(book))}</div><div class="ol-price">${money(book.price)} ${esc(t('order_each'))}</div></div>
          <div class="stepper"><button data-dec="${book.id}">${ICON.minus}</button><span>${qty}</span><button data-inc="${book.id}">${ICON.plus}</button></div>
        </div>`).join('');
      body = `${lines}
        ${summaryRows()}
        <div class="cod-note">${ICON.cash}<span>${esc(t('cod_explainer'))}</span></div>`;
    }
    const foot = items.length ? `<div class="sheet-foot"><button class="btn btn-primary btn-block btn-lg" data-goto-form>${esc(t('order_checkout'))}</button></div>` : '';
    return `<div class="sheet-handle"></div>
      <div class="sheet-head"><h3>${esc(t('order_title'))}</h3><button class="sheet-close" data-close-sheet>×</button></div>
      <div class="sheet-body">${body}</div>${foot}`;
  }

  function summaryRows() {
    const sub = cartSubtotal(), dvy = deliveryFee();
    const delRight = state.selectedCity
      ? money(dvy)
      : `<span style="color:var(--ink-faint);font-weight:700">${esc(t('delivery_calc'))}</span>`;
    return `<div class="summary-rows">
        <div class="sum-row"><span>${esc(t('order_subtotal'))}</span><span>${money(sub)}</span></div>
        <div class="sum-row"><span>${esc(t('delivery_fee'))} <span style="opacity:.55;font-weight:700">${esc(t('delivery_via'))}</span></span><span>${delRight}</span></div>
        <div class="sum-total"><span class="lbl">${esc(t('order_total'))}</span><span class="val">${money(sub + dvy)}</span></div>
      </div>`;
  }
  function cityChosenHTML() {
    const c = state.selectedCity; if (!c) return '';
    return `${ICON.check}<span><b>${esc(c.name)}</b> · ${money(c.fee)}</span><span class="ch-eta">${esc(t('delivery_eta'))}: ${esc(etaLabel(c.eta))}</span>`;
  }
  function footSummaryHTML() {
    const sub = cartSubtotal(), dvy = deliveryFee();
    return `<div class="sum-row" style="padding:3px 0"><span>${esc(t('order_subtotal'))}</span><span>${money(sub)}</span></div>
      <div class="sum-row" style="padding:3px 0"><span>${esc(t('delivery_fee'))}</span><span>${state.selectedCity ? money(dvy) : '—'}</span></div>
      <div class="sum-total" style="padding-top:8px;margin:2px 0 12px"><span class="lbl">${esc(t('order_total'))}</span><span class="val">${money(sub + dvy)}</span></div>`;
  }
  function renderCityMenu(q) {
    const menu = el('#city-menu'); if (!menu) return;
    const query = normCity((q || '').trim());
    let list = DELIVERY.flat;
    if (query) list = list.filter((c) => c.key.includes(query));
    const top = list.slice(0, 40);
    if (!top.length) { menu.innerHTML = `<div class="city-empty">${esc(t('city_none'))}</div>`; return; }
    menu.innerHTML = top.map((c) => `<div class="city-opt" data-city-pick="${esc(c.name)}"><span class="co-name">${esc(c.name)}</span><span class="co-eta">${esc(etaLabel(c.eta))}</span><span class="co-fee">${money(c.fee)}</span></div>`).join('');
  }
  function pickCity(name) {
    const c = DELIVERY.flat.find((x) => x.name === name); if (!c) return;
    state.selectedCity = c;
    const input = el('#city-input'); if (input) input.value = c.name;
    const combo = el('#city-combo'); if (combo) combo.classList.remove('open');
    const chosen = el('#city-chosen'); if (chosen) { chosen.hidden = false; chosen.innerHTML = cityChosenHTML(); }
    const fs = el('#foot-summary'); if (fs) fs.innerHTML = footSummaryHTML();
    const field = combo && combo.closest('.field'); if (field) field.classList.remove('invalid');
  }

  function sheetForm() {
    return `<div class="sheet-handle"></div>
      <div class="sheet-head"><button class="sheet-back" data-goto-order>‹ ${esc(t('form_back'))}</button><span class="header-spacer"></span><button class="sheet-close" data-close-sheet>×</button></div>
      <div class="sheet-body">
        <h3 style="font-size:22px;margin-bottom:14px">${esc(t('form_title'))}</h3>
        <form id="order-form" novalidate>
          <div class="field" data-required><label>${esc(t('form_name'))} <span class="req">*</span></label><input name="name" placeholder="${esc(t('form_name_ph'))}"><span class="err">${esc(t('form_required'))}</span></div>
          <div class="field" data-required><label>${esc(t('form_phone'))} <span class="req">*</span></label><input name="phone" inputmode="tel" placeholder="${esc(t('form_phone_ph'))}"><span class="err">${esc(t('form_required'))}</span></div>
          <div class="field" data-required data-email><label>${esc(t('form_email'))} <span class="req">*</span></label><input name="email" type="email" placeholder="${esc(t('form_email_ph'))}"><span class="err">${esc(t('form_email_invalid'))}</span></div>
          <div class="field" data-required data-city>
            <label>${esc(t('form_city'))} <span class="req">*</span></label>
            <p class="field-hint">${ICON.cash}${esc(t('city_hint'))}</p>
            <div class="city-combo" id="city-combo">
              <input type="text" id="city-input" autocomplete="off" placeholder="${esc(t('city_search_ph'))}" value="${state.selectedCity ? esc(state.selectedCity.name) : ''}">
              <div class="city-menu" id="city-menu"></div>
            </div>
            <div class="city-chosen" id="city-chosen" ${state.selectedCity ? '' : 'hidden'}>${cityChosenHTML()}</div>
            <span class="err">${esc(t('form_required'))}</span>
          </div>
          <div class="field" data-required><label>${esc(t('form_address'))} <span class="req">*</span></label><textarea name="address" placeholder="${esc(t('form_address_ph'))}"></textarea><span class="err">${esc(t('form_required'))}</span></div>
          <div class="field"><label>${esc(t('form_note'))}</label><textarea name="note" placeholder="${esc(t('form_note_ph'))}"></textarea></div>
        </form>
        <div class="cod-note">${ICON.cash}<span>${esc(t('cod_explainer'))}</span></div>
      </div>
      <div class="sheet-foot">
        <div class="foot-summary" id="foot-summary">${footSummaryHTML()}</div>
        <button class="btn btn-primary btn-block btn-lg" data-submit-order>${esc(t('form_submit'))}</button>
      </div>`;
  }

  function sheetConfirm() {
    const o = state.lastOrder;
    const recap = o.items.map((it) => `<div class="rc-line"><span>${esc(it.title)} × ${it.qty}</span><span>${money(it.price * it.qty)}</span></div>`).join('');
    const cityLine = o.city
      ? `<div class="rc-line" style="color:var(--ink-soft)"><span>${esc(t('confirm_city'))} ${esc(o.city)}</span><span>${esc(o.eta)}</span></div>` : '';
    return `<div class="sheet-handle"></div>
      <div class="sheet-head"><span class="header-spacer"></span><button class="sheet-close" data-close-sheet>×</button></div>
      <div class="sheet-body"><div class="confirm">
        <div class="confirm-badge">${ICON.check}</div>
        <h3>${esc(t('confirm_title'))}</h3>
        <p>${esc(fmt(t('confirm_sub'), { name: o.name, phone: o.phone }))}</p>
        <p>${esc(fmt(t('confirm_email'), { email: o.email }))}</p>
        <div class="prepare"><div class="lbl">${esc(t('confirm_prepare'))}</div><div class="amt">${money(o.total)}</div></div>
        <div class="ref">${esc(t('confirm_ref'))}: ${o.ref}</div>
        <div class="confirm-recap"><div class="rc-title">${esc(t('confirm_recap'))}</div>${recap}
          <div class="rc-line" style="border-top:1px solid var(--line);margin-top:6px;padding-top:8px"><span>${esc(t('order_subtotal'))}</span><span>${money(o.subtotal)}</span></div>
          <div class="rc-line"><span>${esc(t('delivery_fee'))} <span style="opacity:.6">${esc(t('delivery_via'))}</span></span><span>${money(o.delivery)}</span></div>
          ${cityLine}
          <div class="rc-line" style="border-top:1px solid var(--line);margin-top:6px;padding-top:8px;font-weight:800"><span>${esc(t('order_total'))}</span><span>${money(o.total)}</span></div>
        </div>
      </div></div>
      <div class="sheet-foot"><button class="btn btn-primary btn-block btn-lg" data-close-sheet>${esc(t('confirm_done'))}</button></div>`;
  }

  /* ---- validation + submit -------------------------------------------- */
  function validateForm(form) {
    let ok = true;
    form.querySelectorAll('.field[data-required], .field[data-email]').forEach((f) => {
      if (f.hasAttribute('data-city')) {
        const bad = !state.selectedCity;
        f.classList.toggle('invalid', bad);
        if (bad && ok) { const ci = el('#city-input'); if (ci) ci.focus(); }
        if (bad) ok = false;
        return;
      }
      const input = f.querySelector('input, textarea, select');
      const val = (input.value || '').trim();
      let bad = false;
      if (f.hasAttribute('data-required') && !val) bad = true;
      if (f.hasAttribute('data-email') && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) bad = true;
      f.classList.toggle('invalid', bad);
      if (bad && ok) input.focus();
      if (bad) ok = false;
    });
    return ok;
  }
  function submitOrder() {
    const form = el('#order-form');
    if (!validateForm(form)) { toast(t('form_required')); return; }
    const data = Object.fromEntries(new FormData(form).entries());
    const items = cartItems().map(({ book, qty }) => ({ title: bookTitle(book), price: book.price, qty }));
    const c = state.selectedCity;
    state.lastOrder = {
      name: data.name, phone: data.phone, email: data.email,
      subtotal: cartSubtotal(), delivery: deliveryFee(), total: orderTotal(),
      city: c ? c.name : '', eta: c ? etaLabel(c.eta) : '',
      items, ref: 'HS-' + Date.now().toString(36).toUpperCase().slice(-6),
    };
    state.cart = {}; state.selectedCity = null; persist();
    state.sheetStep = 'confirm'; renderSheet();
    el('#books').outerHTML = booksSection(); setupReveal(); revealAllNow(); syncOrderBar();
  }

  function addToCart(id) {
    const book = BOOKS.find((b) => b.id === id);
    if (book && !book.available) { showSoon(); return; }
    state.cart[id] = (state.cart[id] || 0) + 1; persist(); refreshBook(id); syncOrderBar(); toast(t('book_added'));
  }
  function inc(id) { state.cart[id] = (state.cart[id] || 0) + 1; afterCart(id); }
  function dec(id) { state.cart[id] = (state.cart[id] || 0) - 1; if (state.cart[id] <= 0) delete state.cart[id]; afterCart(id); }
  function afterCart(id) {
    persist(); refreshBook(id); syncOrderBar();
    if (state.sheetOpen && state.sheetStep === 'order') renderSheet();
    if (state.sheetOpen && state.sheetStep === 'detail') renderSheet();
  }
  function refreshBook(id) {
    const card = document.querySelector(`.product-card[data-book="${id}"]`);
    if (card) card.outerHTML = productCard(BOOKS.find((b) => b.id === id), BOOKS.findIndex((b) => b.id === id));
  }

  /* ---- reveal ---------------------------------------------------------- */
  let io;
  function setupReveal() {
    if (io) io.disconnect();
    io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal:not(.in)').forEach((n) => io.observe(n));
  }
  function revealAllNow() { document.querySelectorAll('.reveal').forEach((n) => n.classList.add('in')); }

  /* ---- booking submit + request --------------------------------------- */
  function submitBooking(form) {
    if (!validateForm(form)) { toast(t('form_required')); return; }
    const name = (new FormData(form).get('name') || '').trim();
    const done = form.querySelector('.booking-done');
    form.querySelectorAll('.field, button[type=submit]').forEach((n) => (n.style.display = 'none'));
    done.hidden = false;
    done.innerHTML = `<div class="confirm" style="padding:8px 0"><div class="confirm-badge">${ICON.check}</div><h3>${esc(t('booking_done_title'))}</h3><p>${esc(fmt(t('booking_done_sub'), { name }))}</p></div>`;
  }
  function requestProgram(id) {
    const sel = document.querySelector('#booking-form select[name="program"]');
    if (sel) { sel.value = id; sel.style.transition = 'box-shadow .3s'; sel.style.boxShadow = '0 0 0 3px color-mix(in srgb, var(--brand) 30%, transparent)'; setTimeout(() => (sel.style.boxShadow = ''), 1200); }
  }

  /* ---- events ---------------------------------------------------------- */
  document.addEventListener('click', (e) => {
    const target = (sel) => e.target.closest(sel);
    const lang = target('[data-lang]');
    if (lang) { state.lang = lang.dataset.lang; state.menuOpen = false; persist(); render(); return; }
    if (target('[data-menu-toggle]')) { state.menuOpen = !state.menuOpen; el('#menu-panel').classList.toggle('open', state.menuOpen); return; }
    if (target('[data-nav]')) { state.menuOpen = false; el('#menu-panel').classList.remove('open'); return; }

    if (target('[data-soon]')) { e.preventDefault(); e.stopPropagation(); showSoon(); return; }
    if (target('[data-soon-close]')) { closeSoon(); return; }

    if (target('[data-add]')) { e.preventDefault(); e.stopPropagation(); addToCart(target('[data-add]').dataset.add); return; }
    if (target('[data-inc]')) { inc(target('[data-inc]').dataset.inc); return; }
    if (target('[data-dec]')) { dec(target('[data-dec]').dataset.dec); return; }
    if (target('[data-book]')) { openSheet('detail', target('[data-book]').dataset.book); return; }

    if (target('[data-city-pick]')) { pickCity(target('[data-city-pick]').getAttribute('data-city-pick')); return; }

    if (target('[data-request]')) { requestProgram(target('[data-request]').dataset.request); return; }

    if (target('[data-open-sheet]')) { openSheet('order'); return; }
    if (target('[data-open-order]')) { state.sheetStep = 'order'; renderSheet(); return; }
    if (target('[data-close-sheet]') || e.target.id === 'scrim') { closeSheet(); return; }
    if (target('[data-goto-form]')) { state.sheetStep = 'form'; renderSheet(); return; }
    if (target('[data-goto-order]')) { state.sheetStep = 'order'; renderSheet(); return; }
    if (target('[data-submit-order]')) { submitOrder(); return; }
  });
  document.addEventListener('submit', (e) => {
    if (e.target.id === 'booking-form') { e.preventDefault(); submitBooking(e.target); }
    if (e.target.id === 'order-form') { e.preventDefault(); submitOrder(); }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'city-input') {
      state.selectedCity = null;
      const chosen = el('#city-chosen'); if (chosen) { chosen.hidden = true; chosen.innerHTML = ''; }
      const fs = el('#foot-summary'); if (fs) fs.innerHTML = footSummaryHTML();
      renderCityMenu(e.target.value);
      const combo = el('#city-combo'); if (combo) combo.classList.add('open');
      return;
    }
    const f = e.target.closest('.field.invalid'); if (f) f.classList.remove('invalid');
  });
  document.addEventListener('focusin', (e) => {
    if (e.target.id === 'city-input') { renderCityMenu(e.target.value); const combo = el('#city-combo'); if (combo) combo.classList.add('open'); }
  });
  document.addEventListener('click', (e) => {
    const combo = document.querySelector('#city-combo');
    if (combo && !e.target.closest('#city-combo')) combo.classList.remove('open');
  }, true);

  /* ---- tweaks ---------------------------------------------------------- */
  function applyAccent(hex) {
    document.documentElement.style.setProperty('--brand', hex);
    document.documentElement.style.setProperty('--brand-deep', shade(hex, -0.14));
  }
  function shade(hex, amt) {
    const n = parseInt(hex.replace('#', ''), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(Math.max(0, Math.min(255, r + amt * 255)));
    g = Math.round(Math.max(0, Math.min(255, g + amt * 255)));
    b = Math.round(Math.max(0, Math.min(255, b + amt * 255)));
    return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');
  }
  function buildTweaksPanel() {
    const panel = document.createElement('div');
    panel.id = 'tweaks'; panel.style.cssText = 'position:fixed;z-index:120;display:none;';
    panel.innerHTML = `
      <div style="position:fixed;inset:0;background:rgba(20,18,22,.28);backdrop-filter:blur(2px)" data-tw-scrim></div>
      <div style="position:fixed;right:16px;bottom:16px;left:16px;max-width:340px;margin-inline-start:auto;background:#fff;border-radius:22px;box-shadow:0 24px 60px -20px rgba(40,30,40,.55);padding:18px 18px 20px;font-family:var(--font-body)">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px"><strong style="font-family:var(--font-display);font-size:18px;flex:1">Tweaks</strong><button data-tw-close style="width:30px;height:30px;border-radius:50%;background:#f0f0ee;font-size:18px;color:#6b6975">×</button></div>
        <div style="font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:#a6a4af;margin-bottom:8px">Primary colour</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap" data-tw-accent>
          ${[['#ef5340', 'Red'], ['#2e8fd6', 'Blue'], ['#36b56b', 'Green'], ['#ff7a33', 'Orange'], ['#f07fa8', 'Pink']].map(([hex, n]) => `<button data-accent="${hex}" title="${n}" style="width:42px;height:42px;border-radius:50%;background:${hex};box-shadow:0 4px 10px -4px ${hex}"></button>`).join('')}
        </div>
      </div>`;
    document.body.appendChild(panel);
    function syncTw() {
      panel.querySelectorAll('[data-accent]').forEach((b) => { b.style.outline = b.dataset.accent === state.accent ? '3px solid #2a2930' : 'none'; b.style.outlineOffset = '2px'; });
    }
    panel.addEventListener('click', (e) => {
      if (e.target.closest('[data-tw-close]') || e.target.hasAttribute('data-tw-scrim')) { hideTweaks(); return; }
      const a = e.target.closest('[data-accent]');
      if (a) { state.accent = a.dataset.accent; applyAccent(state.accent); setKeys({ accent: state.accent }); syncTw(); return; }
    });
    window.__hsSyncTw = syncTw; syncTw(); return panel;
  }
  function showTweaks() { const p = el('#tweaks') || buildTweaksPanel(); p.style.display = 'block'; if (window.__hsSyncTw) window.__hsSyncTw(); }
  function hideTweaks() { const p = el('#tweaks'); if (p) p.style.display = 'none'; window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*'); }
  function setKeys(edits) { window.parent.postMessage({ type: '__edit_mode_set_keys', edits }, '*'); }
  window.addEventListener('message', (e) => {
    const d = e.data || {};
    if (d.type === '__activate_edit_mode') showTweaks();
    else if (d.type === '__deactivate_edit_mode') { const p = el('#tweaks'); if (p) p.style.display = 'none'; }
  });

  /* ---- boot ------------------------------------------------------------ */
  applyAccent(state.accent);
  render();
  window.parent.postMessage({ type: '__edit_mode_available' }, '*');
})();
