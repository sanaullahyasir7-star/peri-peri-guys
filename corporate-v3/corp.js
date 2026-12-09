// Peri-Peri Guys — Corporate site. One small script: data, layout, pages, interactions.
(() => {
  // ------------------------------------------------------------------ data
  const SITE = 'https://periperiguys.com';
  const img = (id, w = 900) => `${SITE}/pluto-images/${id}?w=${w}&fit=cover`;
  const prod = id => `${SITE}/pluto-images/external-images/${id}.jpg?w=600&h=600&fit=cover`;
  const P = {
    logo: `${SITE}/pluto-images/46f118a2-d122-458c-823a-67cee38dd9e6.png?h=104&dpr=2&fit=cover`,
    whole: img('d80d3a48-97d4-4731-a21f-314abaa578dd'), wings: prod('UB0AHzrjjUvY-ZmnliwFZvvkb'), sandwich: prod('oHYmCWJAX42x-cvTUTIhRAPMa'),
    skewers: prod('CZb40aVuM5jC-rvM4YRrdyOyK'), bowl: prod('EHlO40PxryQ7-joFpm5Dfemjx'), tenders: prod('WtYdnrsGm3Bo-hYFhGTHdKf7I'),
    bogo: prod('HstHkxn8yNmi-2aM2x1CGJ5R3'), sides: img('9f423590-be94-4ef4-90de-e4c56623666b'), shakes: img('71bfaa28-fb90-41ff-a5a7-d05ece092ebe.jpg'),
    hicksville: img('5ece26bd-39ec-4483-b997-2960209409c7', 1400), story: img('71d1c239-d06e-4c2b-8f7a-7b99f62c65e2'),
    rewards: img('9ae04eee-3dbf-4e33-896c-999aa9422ccd'), catering: img('d6adb646-cd38-45ef-8f8e-b54b-42eca19a12c7', 1400)
  };
  const STORES = [
    {name: 'Hicksville', slug: 'hicksville', address: '285 S Broadway, Hicksville, NY 11801', phone: '(516) 470-0303', tel: '+15164700303',
     hours: [['Mon', 'Thu', '11:00', '22:00'], ['Fri', 'Sun', '11:00', '23:00']], coords: [40.761, -73.520]},
    {name: 'Selden', slug: 'selden', address: '263 Middle Country Rd, Selden, NY 11784', phone: '(631) 320-0444', tel: '+16313200444',
     hours: [['Sun', 'Thu', '11:00', '21:30'], ['Fri', 'Sat', '11:00', '23:30']], coords: [40.868, -73.024]}
  ];
  const CATS = ['Chicken', 'Sandwiches', 'Wings', 'Platters', 'Bowls & Salads', 'Sides', 'Desserts', 'Milkshakes'];
  const CAT_IMG = {Chicken: P.whole, Sandwiches: P.sandwich, Wings: P.wings, Platters: P.bogo, 'Bowls & Salads': P.bowl, Sides: P.sides, Desserts: null, Milkshakes: P.shakes};
  const MENU = [
    {id: 'bogo', name: '2 Whole Chickens BOGO', cat: 'Chicken', price: 36.99, img: P.bogo, desc: 'Two whole flame-grilled peri chickens with your choice of sauce.', badge: 'Deal', sauce: true},
    {id: 'king', name: 'The King Chicken Sandwich', cat: 'Sandwiches', price: 12.00, img: P.sandwich, desc: 'Grilled chicken breast, American cheese, a hash brown, lettuce, onions and peri mayo.', badge: 'Fan fave', sauce: true},
    {id: 'wings', name: '20 Peri-Wings', cat: 'Wings', price: 28.00, img: P.wings, desc: 'Order one flavor or mix your peri-peri sauces.', badge: 'Popular', sauce: true},
    {id: 'skewers', name: 'Chicken Thigh Skewers', cat: 'Chicken', price: 15.00, img: P.skewers, desc: 'Two skewers of boneless, skin-on chicken thighs with a sauce.', sauce: true},
    {id: 'bowl', name: 'Avocado Chicken Salad Bowl', cat: 'Bowls & Salads', price: 16.00, img: P.bowl, desc: 'Grilled chicken, rice, avocado, sweet potatoes, tomatoes and red onion.', sauce: true},
    {id: 'tenders', name: '6 Peri-Crispy Tenders', cat: 'Chicken', price: 15.00, img: P.tenders, desc: 'Six fried boneless chicken tenders.', sauce: true},
    {id: 'platter2', name: 'Platter for Two', cat: 'Platters', price: 32.00, img: P.whole, desc: 'A whole flame-grilled chicken and two sides.', sauce: true},
    {id: 'mac', name: 'Mac & Cheese', cat: 'Sides', price: 7.00, img: P.sides, desc: 'A large side of mac and cheese.'},
    {id: 'tres', name: 'Tres Leches', cat: 'Desserts', price: 5.00, img: null, desc: 'A slice of tres leches cake.'},
    {id: 'vanilla', name: 'Vanilla Deluxe', cat: 'Milkshakes', price: 8.00, img: P.shakes, desc: 'An Italian vanilla milkshake.'}
  ];
  const SAUCES = [['Lemon & Herb', 0], ['Mango & Lime', 1], ['Mild', 2], ['Hot', 3], ['Very Hot', 4]];
  const HEAT = ['#F2C230', '#F5A524', '#F26925', '#D7261E', '#8E1B14'];
  const sauceDots = `<span class="sdots" aria-hidden="true">${HEAT.map(c => `<i style="background:${c}"></i>`).join('')}</span>`;
  const APPS = {ios: 'https://apps.apple.com/app/id6829070851', android: 'https://play.google.com/store/apps/details?id=com.owner.periperiguys'};
  const EMAIL = 'info@periperiguys.com';

  // ------------------------------------------------------------------ helpers
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const money = n => `$${n.toFixed(2)}`;
  const link = p => p ? `?page=${p}` : './';
  const I = {
    pin: '<path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    bag: '<path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2a5 5 0 0 1 5.5 5.8"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
    call: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flame: '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-5 3-6.5 0 2.5 1 4 2.2 4.5C11 9 11 5 12 2z"/>', shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    check: '<path d="m5 12 5 5 9-10"/>', gift: '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
  };
  const ic = (n, cls = 'icon') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const chickenArt = '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M40 10c6 0 12 6 12 14 0 6-3 10-7 12l-4 14c-1 3-4 4-6 2l-3-4-5 6c-2 2-6 1-6-2l1-8-6-1c-3-1-4-5-1-7l8-6c-2-8 5-20 17-20z"/></svg>';
  const photo = (src, alt = '', eager = false) => src
    ? `<img src="${src}" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'ph',innerHTML:'${chickenArt.replace(/"/g, '&quot;')}'}))">`
    : `<span class="ph">${chickenArt}</span>`;

  // store hours / status (New York time)
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], FULL = {Sun: 'Sunday', Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday'};
  const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const fmt = t => { let [h, m] = t.split(':').map(Number); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return `${h}${m ? ':' + String(m).padStart(2, '0') : ''} ${ap}`; };
  const week = s => { const w = Array(7).fill(null); for (const [a, b, o, c] of s.hours) { for (let d = DAYS.indexOf(a); ; d = (d + 1) % 7) { w[d] = [o, c]; if (d === DAYS.indexOf(b)) break; } } return w; };
  const now = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'}).formatToParts(new Date()).map(x => [x.type, x.value])); return {d: DAYS.indexOf(p.weekday), m: (+p.hour % 24) * 60 + +p.minute}; };
  const status = s => {
    const w = week(s), {d, m} = now(), t = w[d];
    if (t && m >= toMin(t[0]) && m < toMin(t[1])) return {open: true, text: `Open until ${fmt(t[1])}`};
    if (t && m < toMin(t[0])) return {open: false, text: `Opens ${fmt(t[0])}`};
    const n = w[(d + 1) % 7]; return {open: false, text: n ? `Opens tomorrow ${fmt(n[0])}` : 'Closed'};
  };
  const statusPill = s => { const st = status(s); return `<span class="status${st.open ? ' open' : ''}"><i></i>${st.text}</span>`; };

  let store = (() => { try { return localStorage.getItem('ppg-store') || 'hicksville'; } catch { return 'hicksville'; } })();
  const cur = () => STORES.find(s => s.slug === store) || STORES[0];
  const setStore = s => { store = s; try { localStorage.setItem('ppg-store', s); } catch {} renderChip(); };
  const orderUrl = (s = cur()) => `${SITE}/menu/${s.slug}`;

  // ------------------------------------------------------------------ layout
  const page = new URLSearchParams(location.search).get('page') || 'home';
  const NAV = [['menu', 'Menu'], ['catering', 'Catering'], ['rewards', 'Rewards'], ['locations', 'Locations'], ['story', 'Our Story']];
  $('#hdr').innerHTML = `<div class="wrap hdr-in">
    <a class="logo" href="./" aria-label="Peri-Peri Guys home"><img src="${P.logo}" alt="" width="104" height="104" onerror="this.remove()"><span class="logo-text">Peri-Peri <b>Guys</b></span></a>
    <nav class="nav" aria-label="Main">${NAV.map(([p, t]) => `<a href="${link(p)}"${page === p ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <div class="hdr-actions">
      <button class="store-chip" type="button" data-act="store" aria-label="Choose a restaurant"></button>
      <a class="icon-btn signin" href="${SITE}/login" aria-label="Sign in">${ic('user')}</a>
      <a class="btn btn-primary btn-sm" href="${orderUrl()}" data-order>Order now</a>
      <button class="icon-btn burger" type="button" data-act="nav" aria-label="Open menu">${ic('menu')}</button>
    </div></div>`;
  function renderChip() {
    const s = cur(), st = status(s);
    $('.store-chip').innerHTML = `<span class="dot${st.open ? ' open' : ''}"></span><span>${esc(s.name)}<small>${st.text}</small></span>`;
    $$('[data-order]').forEach(a => { a.href = orderUrl(); });
  }
  renderChip();
  addEventListener('scroll', () => $('#hdr').classList.toggle('scrolled', scrollY > 8), {passive: true});

  $('#ftr').innerHTML = `<div class="wrap">
    <div class="ftr-top">
      <div class="ftr-brand"><span class="logo-text">Peri-Peri <b>Guys</b></span><p>Zabiha Halal peri-peri chicken, marinated for 24+ hours and flame-grilled to order. Hicksville &amp; Selden, Long Island.</p>
        <div class="stores-badges">${appBadges()}</div></div>
      <div><h4>Menu</h4><ul>${CATS.slice(0, 5).map(c => `<li><a href="${link('menu')}#${slug(c)}">${c}</a></li>`).join('')}</ul></div>
      <div><h4>Order</h4><ul><li><a href="${orderUrl(STORES[0])}">Order Hicksville</a></li><li><a href="${orderUrl(STORES[1])}">Order Selden</a></li><li><a href="${link('catering')}">Catering</a></li><li><a href="${link('giftcards')}">Gift cards</a></li></ul></div>
      <div><h4>Company</h4><ul><li><a href="${link('story')}">Our story</a></li><li><a href="${link('careers')}">Careers</a></li><li><a href="${link('franchising')}">Franchising</a></li><li><a href="${link('rewards')}">Rewards</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="${link('locations')}">Locations &amp; hours</a></li><li><a href="${link('contact')}">Contact us</a></li><li><a href="${SITE}/login">Sign in</a></li></ul></div>
    </div>
    <div class="ftr-bottom"><span>© ${new Date().getFullYear()} Peri-Peri Guys USA LLC. All rights reserved.</span><nav aria-label="Legal"><a href="${SITE}/privacy">Privacy</a><a href="${SITE}/terms">Terms</a><a href="${link('contact')}">Accessibility</a></nav></div></div>`;
  document.body.insertAdjacentHTML('beforeend', `<nav class="tabbar" aria-label="Quick links">
    <a href="./"${page === 'home' ? ' aria-current="page"' : ''}>${ic('home')}<span>Home</span></a>
    <a href="${link('menu')}"${page === 'menu' ? ' aria-current="page"' : ''}>${ic('menu')}<span>Menu</span></a>
    <a class="tab-order" href="${orderUrl()}" data-order><b>${ic('bag')}</b><span>Order</span></a>
    <a href="${link('rewards')}"${page === 'rewards' ? ' aria-current="page"' : ''}>${ic('star')}<span>Rewards</span></a>
    <a href="${link('locations')}"${page === 'locations' ? ' aria-current="page"' : ''}>${ic('pin')}<span>Stores</span></a></nav>`);
  function appBadges() {
    return `<a class="store-badge" href="${APPS.ios}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7a4.6 4.6 0 0 0-3.6-2c-1.5-.2-3 .9-3.7.9s-2-.9-3.3-.8a4.9 4.9 0 0 0-4.1 2.5c-1.8 3-.5 7.6 1.3 10 .8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8 2.2-1.2 3-2.4a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.6-4.2zM14 5.3A4.2 4.2 0 0 0 15 2a4.3 4.3 0 0 0-2.8 1.4 4 4 0 0 0-1 3.1A3.6 3.6 0 0 0 14 5.3z"/></svg><span><small>Download on the</small>App Store</span></a>
      <a class="store-badge" href="${APPS.android}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#34A853" d="M4 2.5 14 12 4 21.5c-.5-.3-.8-.8-.8-1.5V4c0-.7.3-1.2.8-1.5z"/><path fill="#FBBC04" d="m17.5 8.6-3.5 3.4 3.5 3.4 3.2-1.8c1-.6 1-2.4 0-3z"/><path fill="#EA4335" d="M14 12 4 21.5c.4.3 1 .3 1.6 0l11.9-6.1z"/><path fill="#4285F4" d="M14 12 17.5 8.6 5.6 2.5C5 2.2 4.4 2.2 4 2.5z"/></svg><span><small>Get it on</small>Google Play</span></a>`;
  }
  function slug(s) { return s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-'); }

  // ------------------------------------------------------------------ shared blocks
  const card = m => `<article class="card rv">
      <button class="card-media" type="button" data-item="${m.id}" aria-label="${esc(m.name)} details">${photo(m.img, m.name)}${m.badge ? `<span class="badge${m.badge === 'Deal' ? '' : ' new'}">${m.badge}</span>` : ''}</button>
      <div class="card-body"><h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p>
        <div class="card-foot"><span class="price">${money(m.price)}</span><button class="add" type="button" data-item="${m.id}" aria-label="Add ${esc(m.name)}">${ic('plus')}</button></div></div></article>`;
  const dish = m => `<article class="dish rv">
      <button class="dish-hit" type="button" data-item="${m.id}" aria-label="${esc(m.name)}, ${money(m.price)}. Choose sauce and order"></button>
      <span class="disk">${photo(m.img, '')}</span>${m.badge ? `<span class="badge${m.badge === 'Deal' ? '' : ' new'}">${m.badge}</span>` : ''}
      <h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p>
      <div class="dish-foot"><span class="price">${money(m.price)}</span><span class="add" aria-hidden="true">${ic('plus')}</span></div></article>`;
  const locCard = (s, extra = '') => `<article class="loc rv" id="loc-${s.slug}" data-slug="${s.slug}">
      <div class="loc-top"><h3>${esc(s.name)}</h3>${statusPill(s)}</div>
      <address>${esc(s.address)}</address>
      <div class="loc-meta"><a href="tel:${s.tel}">${ic('call')} ${s.phone}</a><a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.address)}" target="_blank" rel="noopener">${ic('pin')} Directions</a></div>
      ${extra}
      <div class="loc-actions"><a class="btn btn-primary" href="${orderUrl(s)}">Order ${esc(s.name)}</a><button class="btn btn-outline" type="button" data-pick="${s.slug}">Make my store</button></div></article>`;
  const hoursTable = s => { const {d} = now(); return `<table class="hours"><tbody>${s.hours.map(([a, b, o, c]) => { let on = false; for (let x = DAYS.indexOf(a); ; x = (x + 1) % 7) { if (x === d) on = true; if (x === DAYS.indexOf(b)) break; } return `<tr class="${on ? 'today' : ''}"><th scope="row">${FULL[a]}–${FULL[b]}</th><td>${fmt(o)} – ${fmt(c)}</td></tr>`; }).join('')}</tbody></table>`; };
  const pageHead = (eyebrow, title, text, dark = false) => `<section class="phead${dark ? ' dark' : ''}"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="./">Home</a> / ${esc(eyebrow)}</nav><h1>${title}</h1>${text ? `<p>${text}</p>` : ''}</div></section>`;
  const pillars = `<section class="promise section"><div class="wrap"><div class="head-row"><h2 class="h-md">Real chicken. Real fire.</h2></div>
      <div class="pillars">${[['shield', 'Zabiha Halal', 'Every bird is Zabiha Halal, organic and steroid-free.'], ['clock', '24-hour marinade', 'Marinated for over 24 hours before it ever sees the flame.'], ['flame', 'Flame-grilled', 'Grilled to order over an open flame and basted in your sauce.'], ['leaf', '500-year sauce', 'Peri-peri made with African bird’s eye chili.']].map(([i, h, p]) => `<div class="pillar rv"><div class="pillar-ic">${ic(i)}</div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>`;
  const appBand = `<section class="section"><div class="wrap"><div class="band band-brand rv">
      <div class="band-copy"><span class="eyebrow" style="color:#fff">Peri-Peri Guys Rewards</span><h2>Order more. Earn more. Eat more.</h2><p>Download the app, earn points on every online order and redeem them for free food.</p><div class="stores-badges">${appBadges()}</div></div>
      <div><div class="phone" aria-hidden="true"><div class="phone-screen"><div class="phone-top"><span>Welcome back</span><b>Your rewards</b></div><div class="phone-pts"><span>Points balance</span><b>680</b><div class="phone-bar"><i></i></div><span>320 points to your next reward</span></div><div class="phone-items"><div></div><div></div><div></div></div></div></div></div></div></div></section>`;

  // KFC-style app showcase: tilted phone breaking out of an outlined box, live mini-app on the screen
  const appShow = () => {
    const promos = [[P.bogo, '2 whole chickens', '$36.99'], [P.wings, '20 peri-wings', '$28.00'], [P.sandwich, 'The King', '$12.00']];
    const tabs = [['home', 'Home'], ['menu', 'Menu'], ['star', 'Rewards'], ['bag', 'Orders'], ['user', 'Account']];
    return `<section class="app-sec" id="app" aria-labelledby="app-h"><div class="wrap"><div class="app-box">
      <div class="app-stage" aria-hidden="true">
        <div class="app-float f1">${ic('flame')}</div>
        <div class="app-float f2">+50 pts</div>
        <div class="app-float f3">${ic('star')}</div>
        <div class="phone3d"><div class="phone3d-in"><div class="scr">
          <div class="scr-status"><b>9:41</b><span><i></i><i></i><i></i></span></div>
          <div class="scr-hdr"><span class="scr-logo">PERI-PERI <b>GUYS</b></span>${ic('search')}</div>
          <div class="scr-seg"><span class="on">${ic('truck')} Delivery</span><span>${ic('bag')} Pickup</span></div>
          <div class="scr-promo">${promos.map(([im, t, pr], k) => `<div class="scr-slide${k ? '' : ' on'}">${photo(im, '')}<span><small>App deal</small>${t}<b>${pr}</b></span></div>`).join('')}<div class="scr-dots">${promos.map((_, k) => `<i${k ? '' : ' class="on"'}></i>`).join('')}</div></div>
          <div class="scr-hey"><span><b>Hey there!</b>Your go-to order is waiting.</span><em>Reorder</em></div>
          <div class="scr-pts"><span>Rewards</span><b class="scr-num">0</b><small>pts</small><div class="scr-bar"><i></i></div></div>
          <div class="scr-cats"><div class="scr-cats-in">${[...CATS, ...CATS].map(c => `<span>${c}</span>`).join('')}</div></div>
          <div class="scr-tabs">${tabs.map(([i, t], k) => `<span${k ? '' : ' class="on"'}>${ic(i)}${t}</span>`).join('')}</div>
        </div></div></div>
      </div>
      <div class="app-copy">
        <h2 id="app-h">Your shortcut to Peri-Peri Guys deals</h2>
        <p>Order ahead, earn points on every order and unlock deals you only get in the app.</p>
        <a class="btn btn-primary btn-xl app-get" href="${APPS.ios}" target="_blank" rel="noopener">Get the app</a>
        <div class="stores-badges">${appBadges()}</div>
      </div>
    </div></div></section>`;
  };

  // Real guest reviews (wording kept exactly as written by the guests)
  const REVIEWS = [
    {n: 'Robert G.', q: 'I think they have the best wings on the island and you can hold me to that.', t: "Went to go see what all the hype was about and they DID NOT disappoint. Burger was good, but the wings... I think they have the best wings on the island and you can hold me to that. They're flavorful, fall off the bone, yet crispy off the grill. Their sauces are not too much, not too spicy (unless you want it to be).", d: ['Peri-Wings', 'Burger']},
    {n: 'Nadia K.', q: 'The chicken is always juicy and cooked perfectly.', t: 'Food is consistently delicious every time I come here. I’ve had the peri platter, peri chicken sandwich, King sandwich, and peri fries, and everything has been flavorful and fresh. The chicken is always juicy and cooked perfectly. I also like that you can choose your own spice level, which makes it even better. Highly recommend', d: ['Peri platter', 'King sandwich']},
    {n: 'Brian B.', q: 'The PERI WINGS WERE AMAZING!!! DID I MENTION GREAT PRICES!!', t: 'Yo I came in thinking it will be a chicken tender place but the PERI WINGS WERE AMAZING!!! The right amount of crisp on the grilled wings. The mozzarella sticks were also above generic restaurant levels with a great cheese pull and seasoning. Soon as I got in the front desk was helpful and kind. Im coming here again whenever I’m near Roosevelt field mall instead of the food court. DID I MENTION GREAT PRICES!! Especially for Long Island', d: ['Peri-Wings', 'Mozzarella sticks']},
    {n: 'Ricardo D.', q: 'The sides are good and the sauces are out of this world.', t: 'Gotta love this place. Their chicken, whatever you choose, is super flavorful and juicy (and trust me, I have already tried the whole menu). The sides are good and the sauces are out of this world. Kudos also to the staff, always nice and fun. Lately my favorite has been the chicken thigh skewers with corn on the cob. You can’t go wrong with this combo. I’d you don’t trust me, get one of the bowls, you won’t be disappointed.', d: ['Thigh skewers', 'Bowls']},
    {n: 'Crissy', q: 'The food & service were both amazing. All 10/10.', t: 'I work at a health care clinic and would get this catered to my job by a pharmaceutical rep. My partner and I decided to go to the restaurant ourselves and we were not disappointed! We’ve gone twice and both times we had a great experience. The food & service were both amazing. So far we’ve had the Smash Burger, 4pc Chicken in mild sauce, Peri Fries, Mashed Potatoes and Mac & Cheese. All 10/10. Highly recommend the mild sauce so flavor rather than spice, its soooo good!', d: ['Catering', 'Mild sauce']}
  ];
  const initials = n => n.split(' ').map(x => x[0]).join('').replace('.', '');
  const starRow = `<span class="rv-stars" aria-label="5 out of 5 stars">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6L2.5 9.3l6.6-.8z"/></svg>'.repeat(5)}</span>`;
  const reviewBody = r => `<blockquote class="rv-q">${esc(r.q)}</blockquote><p class="rv-t">${esc(r.t)}</p><button class="rv-more" type="button">Read full review</button>
      <div class="rv-by"><span class="rv-av">${initials(r.n)}</span><span><b>${esc(r.n)}</b>${starRow}<span class="rv-tags">${r.d.map(x => `<span>${esc(x)}</span>`).join('')}</span></span></div>`;
  const reviews = () => `<section class="rv-sec" aria-labelledby="rv-h"><div class="wrap rvw">
      <div class="rv-sum"><h2 id="rv-h">Long Island loves it</h2><p>Real reviews from guests at Hicksville and Selden.</p>
        <div class="rv-score"><b>5.0</b><span>${starRow}<small>Every review below is 5 stars</small></span></div></div>
      <div class="rv-main" id="rv"><div class="rv-stage" aria-live="polite">${reviewBody(REVIEWS[0])}</div>
        <div class="rv-pick" role="group" aria-label="Choose a review">${REVIEWS.map((r, k) => `<button type="button" data-rv="${k}" aria-pressed="${!k}"><span class="rv-av">${initials(r.n)}</span>${esc(r.n)}<i aria-hidden="true"></i></button>`).join('')}</div></div>
    </div></section>`;

  // ------------------------------------------------------------------ pages
  const pages = {
    home() {
      const slides = [
        {cls: 'soft', eyebrow: 'Limited-time deal', title: '2 Whole Chickens. 1 Price.', text: 'Buy one whole flame-grilled peri chicken, get one free. Feeds the whole crew.', price: 36.99, img: P.bogo, cta: ['Order now', null], alt: 'Two whole peri-peri chickens'},
        {cls: 'soft', eyebrow: 'Fan favorite', title: 'The King Chicken Sandwich', text: 'Grilled chicken, American cheese, a hash brown and peri mayo.', price: 12.00, img: P.sandwich, cta: ['Order now', null], alt: 'The King Chicken Sandwich'},
        {cls: 'soft', eyebrow: 'Mix your heat', title: '20 Peri-Wings', text: 'One sauce or all five. From Lemon & Herb to Very Hot.', price: 28.00, img: P.wings, cta: ['Order now', null], alt: 'Peri-peri wings'},
        {cls: 'soft', eyebrow: 'Catering', title: 'Feed the whole office.', text: 'Whole chickens, platters and sides for groups of 10 to 1,000.', img: P.catering, cta: ['Request catering', link('catering')], alt: 'Catering platters'}
      ];
      const favs = ['bogo', 'king', 'wings', 'skewers', 'bowl', 'tenders', 'platter2'];
      return `<section class="cf-sec" aria-label="Featured offers">
        <div class="cf" id="cf" role="region" aria-roledescription="carousel" aria-label="Featured offers">
          <div class="cf-track">${slides.map((s, i) => `<div class="slide cf-slide ${s.cls}" data-i="${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}: ${esc(s.title)}">
            <div class="slide-copy"><span class="eyebrow">${s.eyebrow}</span>${i ? `<h2>${s.title}</h2>` : `<h1>${s.title}</h1>`}<p>${s.text}</p>
              ${s.price ? `<div class="slide-price">${money(s.price)}<small>+ tax</small></div>` : ''}
              <div class="slide-cta"><a class="btn btn-primary" href="${s.cta[1] || orderUrl()}"${s.cta[1] ? '' : ' data-order'}>${s.cta[0]}</a></div></div>
            <div class="slide-media">${photo(s.img, s.alt, i === 0)}</div></div>`).join('')}</div>
          <button class="cf-arrow prev" type="button" data-cf="-1" aria-label="Previous offer">${ic('left')}</button>
          <button class="cf-arrow next" type="button" data-cf="1" aria-label="Next offer">${ic('right')}</button>
        </div>
        <div class="cf-ctrl"><button class="cf-pause" type="button" aria-label="Pause slideshow" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-pause" d="M8 5h3v14H8zM13 5h3v14h-3z"/><path class="i-play" d="M8 5l11 7-11 7z"/></svg></button>
          ${slides.map((_, i) => `<button class="cf-dot" type="button" data-cf-go="${i}" aria-label="Show offer ${i + 1}"><i></i></button>`).join('')}</div>
        <div class="wrap order-pills"><a class="btn btn-primary btn-xl" href="${orderUrl()}" data-order>${ic('bag')} Order pickup</a><a class="btn btn-primary btn-xl" href="${orderUrl()}" data-order>${ic('truck')} Order delivery</a></div>
      </section>

      <section class="spin-sec" aria-labelledby="spin-h"><div class="wrap">
        <div class="spin-head"><h2 id="spin-h" class="h-md">Spin the menu</h2><p>Drag or swipe to turn it. Tap the dish in front to order.</p></div>
        <div class="spin" id="spin" tabindex="0" aria-roledescription="carousel" aria-label="Menu, use the left and right arrow keys to turn">
          <div class="spin-word" aria-hidden="true"></div>
          <div class="spin-fls" aria-hidden="true"><svg class="fl fl-chili1" style="" viewBox="0 0 120 60"><path d="M10 34c20-26 70-30 98-14-6 22-48 34-82 26-8-2-14-6-16-12z" fill="#D7261E"/><path d="M104 20c4-8 10-10 14-8" stroke="#2E7D32" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 30c20-10 46-12 66-6" stroke="#ffffff55" stroke-width="4" fill="none" stroke-linecap="round"/></svg><svg class="fl fl-lemon" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#F2C230"/><circle cx="50" cy="50" r="38" fill="#FFE27A"/><g stroke="#F2C230" stroke-width="3"><path d="M14.0 50.0L86.0 50.0"/><path d="M24.5 24.5L75.5 75.5"/><path d="M50.0 14.0L50.0 86.0"/><path d="M75.5 24.5L24.5 75.5"/></g><circle cx="50" cy="50" r="5" fill="#fff"/></svg><svg class="fl fl-leaf" viewBox="0 0 100 100"><path d="M50 5C80 25 85 70 50 95 15 70 20 25 50 5z" fill="#3FA34D"/><path d="M50 12v80" stroke="#2C7A37" stroke-width="3"/></svg><svg class="fl fl-chili2" style="" viewBox="0 0 120 60"><path d="M10 34c20-26 70-30 98-14-6 22-48 34-82 26-8-2-14-6-16-12z" fill="#F26925"/><path d="M104 20c4-8 10-10 14-8" stroke="#2E7D32" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 30c20-10 46-12 66-6" stroke="#ffffff55" stroke-width="4" fill="none" stroke-linecap="round"/></svg></div>
          <div class="spin-side spin-heat"><h3>Pick your heat</h3><div role="group" aria-label="Sauce">${SAUCES.map(([n, h], i) => `<button type="button" data-heat="${i}" aria-pressed="${i === 2}"><i style="background:${HEAT[i]}"></i>${n}<em aria-label="Heat ${h + 1} of 5">${'<b></b>'.repeat(h + 1)}</em></button>`).join('')}</div></div>
          <div class="spin-side spin-next"><h3>Up next</h3><div class="spin-next-list"></div></div>
          <div class="spin-stage"><div class="spin-ring">${MENU.map((m, k) => `<button class="spin-card" type="button" data-k="${k}" tabindex="-1" aria-label="${esc(m.name)}, ${money(m.price)}"><span class="disk">${photo(m.img, '')}</span><b>${esc(m.name)}</b><span class="sp">${money(m.price)}</span>${m.sauce ? sauceDots : '<span class="sdots"></span>'}<span class="sadd">${ic('plus')} Add</span></button>`).join('')}</div></div>
          <div class="spin-floor" aria-hidden="true"></div>
          <button class="spin-arrow prev" type="button" data-spin="-1" aria-label="Previous dish">${ic('left')}</button>
          <button class="spin-arrow next" type="button" data-spin="1" aria-label="Next dish">${ic('right')}</button>
        </div>
        <div class="spin-meta"><span class="spin-count" aria-hidden="true"><b>01</b>/ ${String(MENU.length).padStart(2, '0')}</span><span class="spin-prog" aria-hidden="true"><i></i></span><span class="spin-tags"><span>Zabiha Halal</span><span>Flame-grilled</span><span>24h marinade</span></span></div>
        <div class="spin-info" id="spin-info" aria-live="polite"></div>
      </div></section>

      <section class="section"><div class="wrap"><div class="head-row"><h2 class="h-md">Fan favorites</h2>
        <div class="rail-nav"><button type="button" data-rail="-1" aria-label="Scroll back">${ic('left')}</button><button type="button" data-rail="1" aria-label="Scroll forward">${ic('right')}</button></div></div>
        <div class="rail" id="rail">${MENU.filter(m => favs.includes(m.id)).map(dish).join('')}</div></div></section>

      ${reviews()}
      <section class="section" style="padding-top:0"><div class="wrap promos">
        ${[[P.catering, 'Feeding 10 or 1,000?', 'Whole flame-grilled chickens, sharing platters and sides for office lunches, birthdays and game day.', 'Request catering', link('catering')],
          [P.rewards, 'Earn free food', 'Get the Peri-Peri Guys app, collect points on every order and trade them for free food.', 'Get the app', link('rewards')],
          [P.story, 'A sauce with 500 years behind it', 'How African bird’s eye chili and a Long Island kitchen came together.', 'Read our story', link('story')]]
          .map(([im, h, p, b, u]) => `<article class="promo rv"><div class="promo-img">${photo(im, '')}</div><div class="promo-body"><h3>${h}</h3><p>${p}</p><a class="tlink" href="${u}">${b}</a></div></article>`).join('')}
      </div></section>
      ${appShow()}
      ${pillars}
      <section class="section" style="padding-top:0"><div class="wrap"><div class="head-row"><h2 class="h-md">Our restaurants</h2><a class="link-arrow" href="${link('locations')}">All locations</a></div>
        <div class="locs">${STORES.map(s => locCard(s)).join('')}</div></div></section>`;
    },

    menu() {
      return pageHead('Menu', 'Our menu', 'Zabiha Halal chicken, marinated 24+ hours and flame-grilled to order in the peri-peri sauce you choose.') + `
      <section class="section-sm"><div class="wrap">
        <div class="menu-tools"><label class="search"><span class="sr">Search the menu</span>${ic('search')}<input id="q" type="search" placeholder="Search chicken, wings, bowls…" autocomplete="off"></label>
          <div class="seg" role="group" aria-label="Order from">${STORES.map(s => `<button type="button" data-pick="${s.slug}" aria-pressed="${s.slug === store}">${s.name}</button>`).join('')}</div></div>
        <div class="catbar" id="catbar"><nav class="catbar-in" aria-label="Menu categories"><span class="catbar-pill" aria-hidden="true"></span>${CATS.map(c => `<a href="#${slug(c)}" data-cat="${slug(c)}">${c}</a>`).join('')}</nav></div>
        <div class="menu-layout">
          <div>${CATS.map(c => `<section class="menu-sec" id="${slug(c)}" aria-labelledby="h-${slug(c)}"><div class="menu-sec-h"><h2 id="h-${slug(c)}">${c}</h2><span>${MENU.filter(m => m.cat === c).length} ${MENU.filter(m => m.cat === c).length === 1 ? 'item' : 'items'}</span></div><div class="dishes">${MENU.filter(m => m.cat === c).map(dish).join('')}</div></section>`).join('')}
            <p class="empty" id="empty" hidden>No items match your search.</p>
            <p class="lede" style="margin-top:8px">This is our featured menu. <a href="${orderUrl()}" data-order style="font-weight:800">See the full menu and today’s prices</a> when you order.</p></div>
        </div></div></section>`;
    },

    locations() {
      return pageHead('Locations', 'Find a Peri-Peri Guys', 'Two locations on Long Island. Dine in, pick up, or get it delivered.') + `
      <section class="section-sm"><div class="wrap">
        <div class="menu-tools"><button class="btn btn-dark" type="button" data-act="near">${ic('pin')} Find my nearest</button><p id="near-msg" class="lede" style="margin:0" role="status" aria-live="polite"></p></div>
        <div class="locs" id="loc-list">${STORES.map(s => locCard(s, `${hoursTable(s)}<div class="map"><button class="map-btn" type="button" data-map="${esc(s.address)}" aria-label="Show ${esc(s.name)} on Google Maps"><span class="pin"></span><span>Show map</span></button></div>`)).join('')}</div>
      </div></section>`;
    },

    catering() {
      return pageHead('Catering', 'Catering made easy', 'Whole flame-grilled chickens, sharing platters and sides for office lunches, birthdays, weddings and game day.') + `
      <section class="section"><div class="wrap split"><div class="split-img rv">${photo(P.catering, 'Peri-Peri Guys catering spread')}</div>
        <div><span class="eyebrow">Why Peri-Peri Guys</span><h2 class="h-lg">Crowd-pleasing, every time</h2>
          <div class="faq" style="margin-top:18px">${[['Something for everyone', 'Five sauces from Lemon & Herb to Very Hot, so mild fans and heat seekers are both covered.'], ['Zabiha Halal, every bird', 'Organic, steroid-free chicken marinated for 24+ hours.'], ['Pickup or delivery', 'From Hicksville or Selden — we’ll confirm timing with you.']].map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
          <div class="slide-cta" style="margin-top:24px"><a class="btn btn-primary" href="#request">Request a quote</a><a class="btn btn-outline" href="${SITE}/catering">Order catering online</a></div></div></div></section>
      <section class="section promise" id="request"><div class="wrap split" style="align-items:start">
        <div><span class="eyebrow">Request catering</span><h2 class="h-lg">Tell us about your event</h2><p class="lede">Send the details and the ${'team'} will get back to you to confirm the menu, pricing and timing. Prefer to talk?</p>
          <div class="loc-meta" style="margin-top:18px;flex-direction:column">${STORES.map(s => `<a href="tel:${s.tel}">${ic('call')} ${s.name} ${s.phone}</a>`).join('')}</div></div>
        <form class="form" id="cater" novalidate>
          <div class="form-grid">
            <label class="field"><span>Name</span><input name="name" autocomplete="name" required><p class="err"></p></label>
            <label class="field"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" required><p class="err"></p></label>
            <label class="field full"><span>Email</span><input name="email" type="email" autocomplete="email" required><p class="err"></p></label>
            <label class="field"><span>Event date</span><input name="date" type="date" required><p class="err"></p></label>
            <label class="field"><span>Guests</span><input name="guests" type="number" min="5" max="1000" value="20" required><p class="err"></p></label>
            <label class="field"><span>Restaurant</span><select name="store">${STORES.map(s => `<option${s.slug === store ? ' selected' : ''}>${s.name}</option>`).join('')}</select></label>
            <label class="field"><span>Pickup or delivery</span><select name="mode"><option>Pickup</option><option>Delivery</option></select></label>
            <label class="field full"><span>Event type</span><select name="type">${['Office lunch', 'Birthday', 'Wedding', 'Game day', 'Family gathering', 'Other'].map(t => `<option>${t}</option>`).join('')}</select></label>
            <label class="field full"><span>Details (optional)</span><textarea name="notes" placeholder="Menu ideas, sauces, dietary needs, delivery address…"></textarea></label>
          </div>
          <button class="btn btn-primary btn-block" type="submit" style="margin-top:20px">Send request</button>
          <p class="fine" style="margin-top:12px">We only use your details to reply about this event.</p>
        </form></div></section>`;
    },

    rewards() {
      return pageHead('Rewards', 'Peri-Peri Guys Rewards', 'Earn points every time you order online and turn them into free food.') + `
      <section class="section"><div class="wrap"><div class="steps">${[['Join', 'Download the app or sign in online to create your rewards account.'], ['Earn', 'Collect points every time you order online at Hicksville or Selden.'], ['Redeem', 'Use your points for free food.']].map(([h, p], i) => `<div class="step rv"><b>${i + 1}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
        <div class="slide-cta" style="margin-top:28px"><a class="btn btn-primary" href="${SITE}/login">Join or sign in</a></div></div></section>
      ${appBand}
      <section class="section" style="padding-top:0"><div class="wrap" style="max-width:820px"><h2 class="h-md" style="margin-bottom:10px">Questions</h2><div class="faq">
        ${[['Where can I see my rewards?', 'Sign in to your Peri-Peri Guys account to see your points and available rewards.'], ['Can I order in the app?', 'Yes — order pickup or delivery from either location in the Peri-Peri Guys app.'], ['Do points work at both locations?', 'Sign in when you order online at Hicksville or Selden to collect points on your account.']].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
    },

    story() {
      return pageHead('Our Story', 'A sauce born from centuries of tradition', 'Peri-Peri Guys isn’t just a chicken spot — it’s the result of a centuries-old culinary journey, an unlikely friendship, and a stubborn refusal to settle for anything less than the world’s best peri-peri sauce.', true) + `
      <section class="section"><div class="wrap"><div class="stat-row">${[['500', 'years of peri-peri history'], ['24+', 'hours marinated'], ['2020', 'founded on Long Island'], ['Top 100', 'Newsday restaurants']].map(([b, s]) => `<div class="stat rv"><b>${b}</b><span>${s}</span></div>`).join('')}</div></div></section>
      <section class="section" style="padding-top:0"><div class="wrap split" style="align-items:start"><div class="split-img rv" style="position:sticky;top:calc(var(--hdr) + 24px)">${photo(P.story, 'Peri-peri sauce and chilies')}</div>
        <div class="timeline">${[['15th century', 'The sauce has a 500-year history', 'The African Bird’s Eye chili traveled from Mozambique to Portuguese kitchens in the 15th century, spreading through South Africa and Europe. That journey lives in every bottle of Peri-Peri Guys sauce.'],
          ['2020', 'How it started', 'Hafeez Raja moved from Glasgow to New York and couldn’t find peri-peri up to his standards, so he started shipping ingredients from the UK. A pick-up soccer game introduced him to Greg Raposo — a New York native of Portuguese descent — and their partnership launched in 2020.'],
          ['Day one', 'The 24-hour commitment', 'Every bird is organic, steroid-free and Zabiha Halal — marinated over 24 hours before it ever sees the flame. That standard was set on day one and hasn’t moved since.'],
          ['2022', 'Long Island took notice', 'The Hicksville location earned a spot on Newsday’s Top 100 Restaurants list, and in 2022, State Senator Kevin Thomas presented the founder with the New York State Empire Award. From Hicksville to Selden, the peri-peri fanbase on Long Island keeps growing.']].map(([w, h, p]) => `<div class="tl rv"><small>${w}</small><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>
      ${pillars}`;
    },

    giftcards() {
      return pageHead('Gift Cards', 'Give the gift of peri-peri', 'The easy present for birthdays, holidays and thank-yous.') + `
      <section class="section"><div class="wrap split"><div class="giftcard rv" aria-hidden="true"><b>Peri-Peri Guys</b><span>Gift Card</span></div>
        <div><h2 class="h-lg">How it works</h2><div class="steps" style="grid-template-columns:1fr;margin-top:20px">${[['Choose an amount', 'Pick the value and add a personal message.'], ['Send it', 'Deliver it by email or print it to give in person.'], ['They enjoy', 'Flame-grilled chicken in the sauce they love.']].map(([h, p], i) => `<div class="step rv"><b>${i + 1}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
          <a class="btn btn-primary" style="margin-top:24px" href="${SITE}/gift-cards">Buy a gift card</a></div></div></section>`;
    },

    careers() {
      return pageHead('Careers', 'Join the crew', 'We’re growing across Long Island and looking for people who care about great food and great service.') + `
      <section class="section"><div class="wrap"><div class="pillars">${[['flame', 'Food we’re proud of', 'Zabiha Halal chicken, marinated 24+ hours and flame-grilled to order.'], ['users', 'A team that grows', 'From Hicksville in 2020 to Selden — and still growing.'], ['star', 'Recognised quality', 'Newsday Top 100 and a New York State Empire Award.'], ['clock', 'Flexible shifts', 'Talk to your local team about schedules that work for you.']].map(([i, h, p]) => `<div class="pillar rv"><div class="pillar-ic">${ic(i)}</div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
        <div class="slide-cta" style="margin-top:36px;justify-content:center"><a class="btn btn-primary" href="${SITE}/careers">See open roles &amp; apply</a></div></div></section>`;
    },

    franchising() {
      return pageHead('Franchising', 'Bring Peri-Peri Guys to your town', 'Interested in opening a Peri-Peri Guys? Here’s what you’d be building on.', true) + `
      <section class="section"><div class="wrap"><div class="stat-row">${[['500', 'year-old sauce heritage'], ['24+', 'hour marinade standard'], ['2', 'Long Island restaurants'], ['Top 100', 'Newsday recognition']].map(([b, s]) => `<div class="stat rv"><b>${b}</b><span>${s}</span></div>`).join('')}</div>
        <div class="band band-brand rv" style="margin-top:36px"><div class="band-copy"><h2>Start the conversation</h2><p>Tell us where you’d like to open and a little about yourself.</p><div class="slide-cta"><a class="btn btn-light" href="${SITE}/page/franchising">Franchise information</a><a class="btn btn-outline-light" href="mailto:${EMAIL}?subject=Franchise%20enquiry">Email us</a></div></div><div class="band-media">${photo(P.whole, 'Flame-grilled peri-peri chicken')}</div></div></div></section>`;
    },

    contact() {
      return pageHead('Contact', 'We’re here to help', 'Questions, feedback or a big order? Call your nearest restaurant or send us an email.') + `
      <section class="section"><div class="wrap"><div class="locs">${STORES.map(s => locCard(s, hoursTable(s))).join('')}</div>
        <div class="band band-dark rv" style="margin-top:24px"><div class="band-copy"><h2>Email us</h2><p>General questions and feedback.</p><a class="btn btn-primary" href="mailto:${EMAIL}">${ic('mail')} ${EMAIL}</a></div><div class="band-copy"><h2>Catering</h2><p>Planning an event?</p><a class="btn btn-outline-light" href="${link('catering')}#request">Request catering</a></div></div></div></section>`;
    }
  };

  const main = $('#main');
  main.innerHTML = (pages[page] || pages.home)();
  const titles = {menu: 'Menu', locations: 'Locations & Hours', catering: 'Catering', rewards: 'Rewards', story: 'Our Story', giftcards: 'Gift Cards', careers: 'Careers', franchising: 'Franchising', contact: 'Contact'};
  if (titles[page]) document.title = `${titles[page]} | Peri-Peri Guys`;
  renderChip();

  // ------------------------------------------------------------------ sheet (modal)
  const sheet = $('#sheet');
  let lastFocus = null;
  const openSheet = html => {
    lastFocus = document.activeElement;
    sheet.innerHTML = `<div class="sheet-box" role="dialog" aria-modal="true" aria-labelledby="sheet-title"><button class="sheet-x" type="button" data-act="close" aria-label="Close">${ic('x')}</button>${html}</div>`;
    sheet.hidden = false; document.body.style.overflow = 'hidden';
    (sheet.querySelector('[data-first]') || sheet.querySelector('.sheet-x')).focus();
  };
  const closeSheet = () => { sheet.hidden = true; sheet.innerHTML = ''; document.body.style.overflow = ''; lastFocus?.focus?.(); };
  sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });
  addEventListener('keydown', e => {
    if (sheet.hidden) return;
    if (e.key === 'Escape') closeSheet();
    if (e.key === 'Tab') { const f = $$('button,a,[tabindex]:not([tabindex="-1"])', sheet); const a = f[0], b = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); } }
  });

  const itemSheet = (id, pick = null) => {
    const m = MENU.find(x => x.id === id); if (!m) return;
    const draw = () => `<div class="sheet-media">${photo(m.img, m.name, true)}</div><div class="sheet-body">
      <h2 id="sheet-title">${esc(m.name)}</h2><span class="price">${money(m.price)}</span><p>${esc(m.desc)}</p>
      ${m.sauce ? `<span class="opt-label">Choose your sauce</span><div class="opts">${SAUCES.map(([n, h], i) => `<button type="button" class="opt" data-sauce="${i}" aria-pressed="${pick === i}">${n}<span class="heat" aria-label="Heat ${h} of 4">${[1, 2, 3, 4].map(k => `<i class="${k <= h ? 'on' : ''}"></i>`).join('')}</span></button>`).join('')}</div>` : ''}
      <span class="opt-label">Order from</span><div class="seg" role="group" aria-label="Restaurant">${STORES.map(s => `<button type="button" data-pick="${s.slug}" aria-pressed="${s.slug === store}">${s.name}</button>`).join('')}</div>
      <div class="sheet-foot"><a class="btn btn-primary btn-block" href="${orderUrl()}" data-order data-first>Order from ${esc(cur().name)}</a><p class="fine">${pick !== null ? `Select ${esc(SAUCES[pick][0])} when you check out. ` : ''}Prices may vary by location.</p></div></div>`;
    openSheet(draw());
    sheet.onclick = e => {
      const sb = e.target.closest('[data-sauce]'), st = e.target.closest('[data-pick]');
      if (sb) { pick = +sb.dataset.sauce; $('.sheet-box', sheet).innerHTML = `<button class="sheet-x" type="button" data-act="close" aria-label="Close">${ic('x')}</button>` + draw(); }
      if (st) { setStore(st.dataset.pick); $('.sheet-box', sheet).innerHTML = `<button class="sheet-x" type="button" data-act="close" aria-label="Close">${ic('x')}</button>` + draw(); }
    };
  };
  const storeSheet = () => openSheet(`<div class="sheet-body"><h2 id="sheet-title">Choose your restaurant</h2><p>We’ll use it for ordering and hours.</p><div style="display:grid;gap:12px">${STORES.map(s => `<button type="button" class="opt" style="min-height:76px" data-pick="${s.slug}" aria-pressed="${s.slug === store}"><span><b style="font-size:1.1rem">${s.name}</b><br><span style="font-weight:500;color:var(--muted)">${s.address}</span></span>${statusPill(s)}</button>`).join('')}</div></div>`);
  const navSheet = () => openSheet(`<div class="sheet-body"><h2 id="sheet-title">Menu</h2><nav style="display:grid;margin-top:14px" aria-label="Mobile">${[...NAV, ['giftcards', 'Gift Cards'], ['careers', 'Careers'], ['franchising', 'Franchising'], ['contact', 'Contact']].map(([p, t]) => `<a href="${link(p)}" style="display:flex;justify-content:space-between;align-items:center;min-height:56px;border-bottom:1px solid var(--line);text-decoration:none;font:900 1.4rem/1 var(--f);font-stretch:75%;text-transform:uppercase">${t}<span aria-hidden="true" style="color:var(--brand)">→</span></a>`).join('')}</nav>
    <div class="sheet-foot"><a class="btn btn-primary btn-block" href="${orderUrl()}" data-order>Order now</a><a class="btn btn-outline btn-block" href="${SITE}/login">Sign in</a><button type="button" class="btn btn-light btn-block" data-act="store">${ic('pin')} ${esc(cur().name)} · change</button></div></div>`);

  // ------------------------------------------------------------------ global clicks
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-item],[data-act],[data-pick],[data-map],[data-slide],[data-slide-step]'); if (!t) return;
    if (t.dataset.item) { itemSheet(t.dataset.item); return; }
    if (t.dataset.pick && !sheet.contains(t)) {
      setStore(t.dataset.pick);
      $$('[data-pick]').forEach(b => b.hasAttribute('aria-pressed') && b.setAttribute('aria-pressed', String(b.dataset.pick === store)));
      $$('.loc').forEach(l => l.classList.toggle('near', l.dataset.slug === store));
      return;
    }
    if (t.dataset.pick && sheet.contains(t) && !sheet.onclick) { setStore(t.dataset.pick); closeSheet(); return; }
    const a = t.dataset.act;
    if (a === 'close') closeSheet();
    if (a === 'store') { sheet.onclick = null; storeSheet(); }
    if (a === 'nav') { sheet.onclick = null; navSheet(); }
    if (a === 'near') near();
    if (t.dataset.map) { t.parentElement.innerHTML = `<iframe title="Map: ${esc(t.dataset.map)}" src="https://maps.google.com/maps?q=${encodeURIComponent('Peri-Peri Guys, ' + t.dataset.map)}&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`; }
  });
  // store choice inside the store sheet closes it
  sheet.addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (b && !$('.sheet-media', sheet)) { setStore(b.dataset.pick); closeSheet(); } });

  // ------------------------------------------------------------------ motion helpers
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // drag on a surface: calls move(dx) while dragging, end(dx, velocity) on release; swallows the click after a real drag
  function draggable(el, {move, end, start}) {
    let x0 = null, y0 = 0, last = 0, lastT = 0, v = 0, dragging = false, id = null;
    el.addEventListener('pointerdown', e => { if (e.button) return; x0 = e.clientX; y0 = e.clientY; last = x0; lastT = performance.now(); v = 0; dragging = false; id = e.pointerId; });
    el.addEventListener('pointermove', e => {
      if (x0 === null || e.pointerId !== id) return;
      const dx = e.clientX - x0;
      if (!dragging) { if (Math.abs(dx) < 8) return; if (Math.abs(e.clientY - y0) > Math.abs(dx)) { x0 = null; return; } dragging = true; el.setPointerCapture(id); el.classList.add('dragging'); start?.(); }
      const t = performance.now(); v = (e.clientX - last) / Math.max(1, t - lastT); last = e.clientX; lastT = t;
      move(dx);
    });
    const up = e => { if (x0 === null) return; if (dragging) { end(e.clientX - x0, v); el.classList.remove('dragging'); } x0 = null; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('click', e => { if (dragging) { e.preventDefault(); e.stopPropagation(); dragging = false; } }, true);
    el.addEventListener('dragstart', e => e.preventDefault());
  }
  const visible = (el, cb) => { if (!('IntersectionObserver' in window)) return cb(true); new IntersectionObserver(es => cb(es[0].isIntersecting), {threshold: .25}).observe(el); };

  // ------------------------------------------------------------------ hero: 3D cover-flow carousel
  const cf = $('#cf');
  if (cf) {
    const sec = cf.parentElement, slides = $$('.cf-slide', cf), dots = $$('.cf-dot', sec), pauseBtn = $('.cf-pause', sec), n = slides.length;
    let i = 0, timer = null, paused = calm, onScreen = true, hover = false;
    const wrapOff = k => { let d = k - i; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d; };
    const place = (drag = 0) => {
      const w = slides[0].offsetWidth, gap = innerWidth < 600 ? 12 : 28;
      slides.forEach((s, k) => {
        const d = wrapOff(k) + drag, a = Math.abs(d);
        s.style.transform = `translate3d(${d * (w + gap)}px,0,${-a * 160}px) rotateY(${-Math.max(-1, Math.min(1, d)) * 24}deg) scale(${1 - Math.min(a, 1.5) * .06})`;
        s.style.zIndex = 10 - Math.round(a * 2);
        s.style.setProperty('--dim', Math.min(a, 1) * .45);
        s.style.visibility = a > 1.6 ? 'hidden' : 'visible';
        const on = Math.round(d) === 0 && !drag; s.classList.toggle('on', on); s.toggleAttribute('aria-hidden', !on);
        $$('a', s).forEach(x => on ? x.removeAttribute('tabindex') : x.setAttribute('tabindex', '-1'));
      });
    };
    const tick = () => { dots.forEach((d, k) => { d.toggleAttribute('aria-current', k === i); d.classList.remove('run'); }); if (!paused && dots[i]) { void dots[i].offsetWidth; dots[i].classList.add('run'); } };
    const go = k => { i = (k + n) % n; place(); tick(); play(); };
    const play = () => { clearTimeout(timer); if (!paused && onScreen && !hover) timer = setTimeout(() => go(i + 1), 6000); };
    const setPaused = p => { paused = p; pauseBtn.setAttribute('aria-pressed', String(p)); pauseBtn.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow'); sec.classList.toggle('paused', p); tick(); play(); };
    sec.addEventListener('click', e => {
      const a = e.target.closest('[data-cf]'), d = e.target.closest('[data-cf-go]'), s = e.target.closest('.cf-slide');
      if (a) go(i + +a.dataset.cf); else if (d) go(+d.dataset.cfGo); else if (e.target.closest('.cf-pause')) setPaused(!paused);
      else if (s && !s.classList.contains('on')) { e.preventDefault(); go(+s.dataset.i); }
    });
    cf.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); });
    cf.addEventListener('mouseenter', () => { hover = true; clearTimeout(timer); sec.classList.add('hold'); });
    cf.addEventListener('mouseleave', () => { hover = false; sec.classList.remove('hold'); go(i); });
    draggable($('.cf-track', cf), {
      start: () => { clearTimeout(timer); cf.classList.add('live'); },
      move: dx => place(dx / slides[0].offsetWidth),
      end: (dx, v) => { cf.classList.remove('live'); const f = dx / slides[0].offsetWidth + v * .25; go(i - (Math.abs(f) > .18 ? Math.sign(f) * Math.max(1, Math.round(Math.abs(f))) : 0)); }
    });
    addEventListener('resize', () => place(), {passive: true});
    visible(cf, v => { onScreen = v; v ? play() : clearTimeout(timer); });
    if (calm) sec.classList.add('paused');
    place(); tick(); play();
    requestAnimationFrame(() => cf.classList.add('ready'));
  }

  // ------------------------------------------------------------------ "Spin the menu": 3D ring
  const spin = $('#spin');
  if (spin) {
    const ring = $('.spin-ring', spin), cards = $$('.spin-card', spin), info = $('#spin-info'), n = cards.length, step = 360 / n;
    let angle = 0, base = 0, r = 0, timer = null, onScreen = false, hold = false, front = -1, heat = 2;
    const sec = spin.closest('.spin-sec'), word = $('.spin-word', spin), next = $('.spin-next-list', spin), cnt = $('.spin-count b', sec), prog = $('.spin-prog i', sec);
    const order = k => itemSheet(MENU[k].id, MENU[k].sauce ? heat : null);
    const layout = () => {
      const w = cards[0].offsetWidth; r = Math.round(w / 2 / Math.tan(Math.PI / n)) + (innerWidth < 600 ? 14 : 34);
      cards.forEach((c, k) => { c.style.transform = `rotateY(${k * step}deg) translateZ(${r}px)`; });
      draw();
    };
    const draw = () => {
      ring.style.transform = `translateZ(${-r}px) rotateY(${-angle}deg)`;
      spin.style.setProperty('--turn', (angle / 360).toFixed(4));
      cards.forEach((c, k) => { const rel = Math.abs(((k * step - angle) % 360 + 540) % 360 - 180) / 180; c.style.setProperty('--d', rel.toFixed(3)); c.style.pointerEvents = rel < .3 ? '' : 'none'; c.style.zIndex = Math.round((1 - rel) * 20); });
      const f = ((Math.round(angle / step) % n) + n) % n;
      if (f !== front) {
        front = f; cards.forEach((c, k) => c.classList.toggle('front', k === f));
        const m = MENU[f];
        if (word.textContent !== m.cat) { word.classList.remove('swap'); void word.offsetWidth; word.textContent = m.cat; word.classList.add('swap'); }
        cnt.textContent = String(f + 1).padStart(2, '0'); prog.style.transform = `scaleX(${(f + 1) / n})`;
        next.innerHTML = [1, 2, 3].map(d => { const j = (f + d) % n, x = MENU[j]; return `<button type="button" data-go="${d}"><span class="disk">${photo(x.img, '')}</span><span><b>${esc(x.name)}</b><small>${money(x.price)}</small></span></button>`; }).join('');
        info.innerHTML = `<span class="spin-cat">${esc(m.cat)}</span><h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p><div class="spin-cta"><span class="price">${money(m.price)}</span><button class="btn btn-primary" type="button" data-order-front>${m.sauce ? 'Choose sauce' : 'Order'}</button><a class="tlink" href="${link('menu')}#${slug(m.cat)}">See all ${esc(m.cat.toLowerCase())}</a></div>`;
      }
    };
    const to = a => { spin.classList.remove('live'); angle = a; draw(); auto(); };
    const by = k => to(Math.round(angle / step + k) * step);
    const auto = () => { clearTimeout(timer); if (!calm && onScreen && !hold) timer = setTimeout(() => by(1), 3200); };
    spin.addEventListener('click', e => {
      const b = e.target.closest('[data-spin]'); if (b) return by(+b.dataset.spin);
      const g = e.target.closest('[data-go]'); if (g) return by(+g.dataset.go);
      const h = e.target.closest('[data-heat]'); if (h) { heat = +h.dataset.heat; $$('[data-heat]', spin).forEach(x => x.setAttribute('aria-pressed', String(x === h))); return; }
      const c = e.target.closest('.spin-card'); if (!c) return;
      const k = +c.dataset.k;
      if (k === front) return order(k);
      let d = k - front; if (d > n / 2) d -= n; if (d < -n / 2) d += n; by(d);
    });
    spin.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); by(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); by(-1); } if (e.key === 'Enter' && e.target === spin) order(front); });
    info.addEventListener('click', e => { if (e.target.closest('[data-order-front]')) order(front); });
    ['mouseenter', 'focusin'].forEach(t => spin.addEventListener(t, () => { hold = true; clearTimeout(timer); }));
    ['mouseleave', 'focusout'].forEach(t => spin.addEventListener(t, () => { hold = false; auto(); }));
    draggable($('.spin-stage', spin), {
      start: () => { clearTimeout(timer); spin.classList.add('live'); base = angle; },
      move: dx => { angle = base - dx * (innerWidth < 600 ? .45 : .3); draw(); },
      end: (dx, v) => to(Math.round((angle - Math.max(-1.5, Math.min(1.5, v)) * step * .8) / step) * step)
    });
    addEventListener('resize', layout, {passive: true});
    visible(spin, v => { onScreen = v; sec.classList.toggle('off', !v); v ? auto() : clearTimeout(timer); });
    layout();
  }


  // ------------------------------------------------------------------ app showcase: start once, run only on screen
  const app = $('#app');
  if (app) {
    const slides = $$('.scr-slide', app), dots = $$('.scr-dots i', app), num = $('.scr-num', app); let k = 0, t = null, counted = false;
    const get = $('.app-get', app); if (/android/i.test(navigator.userAgent)) get.href = APPS.android;
    const cycle = () => { slides[k].classList.remove('on'); dots[k].classList.remove('on'); k = (k + 1) % slides.length; slides[k].classList.add('on'); dots[k].classList.add('on'); };
    const count = () => { if (counted) return; counted = true; if (calm) { num.textContent = '680'; return; } const t0 = performance.now(); const f = now => { const p = Math.min(1, (now - t0) / 1400); num.textContent = Math.round(680 * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    visible(app, v => {
      if (v) { app.classList.add('in'); app.classList.remove('off'); setTimeout(count, 700); if (!calm && !t) t = setInterval(cycle, 2600); }
      else { app.classList.add('off'); clearInterval(t); t = null; }
    });
  }


  // ------------------------------------------------------------------ reviews spotlight: auto-advance, tap a name to switch
  const rvEl = $('#rv');
  if (rvEl) {
    const stage = $('.rv-stage', rvEl), btns = $$('[data-rv]', rvEl), sec = rvEl.closest('.rv-sec'); let k = 0, t = null, on = false, hold = false;
    const show = (n, user) => {
      k = (n + REVIEWS.length) % REVIEWS.length;
      btns.forEach((b, j) => { b.setAttribute('aria-pressed', String(j === k)); b.classList.remove('run'); });
      stage.setAttribute('aria-live', user ? 'polite' : 'off');
      if (calm) stage.innerHTML = reviewBody(REVIEWS[k]);
      else { stage.classList.add('out'); setTimeout(() => { stage.innerHTML = reviewBody(REVIEWS[k]); stage.classList.remove('out'); }, 220); }
      play();
    };
    const play = () => { clearTimeout(t); btns.forEach(b => b.classList.remove('run')); if (calm || !on || hold) return; void btns[k].offsetWidth; btns[k].classList.add('run'); t = setTimeout(() => show(k + 1), 8000); };
    rvEl.addEventListener('click', e => { const m = e.target.closest('.rv-more'); if (m) { $('.rv-t', stage).classList.add('full'); m.remove(); hold = true; clearTimeout(t); return; } const b = e.target.closest('[data-rv]'); if (b) show(+b.dataset.rv, true); });
    ['mouseenter', 'focusin'].forEach(x => rvEl.addEventListener(x, () => { hold = true; sec.classList.add('hold'); clearTimeout(t); }));
    ['mouseleave', 'focusout'].forEach(x => rvEl.addEventListener(x, () => { hold = false; sec.classList.remove('hold'); play(); }));
    visible(rvEl, v => { on = v; v ? play() : clearTimeout(t); });
  }

  // ------------------------------------------------------------------ rails: arrow buttons
  document.addEventListener('click', e => { const b = e.target.closest('[data-rail]'); if (!b) return; const r = $('#rail'); r.scrollBy({left: +b.dataset.rail * r.clientWidth * .8, behavior: calm ? 'auto' : 'smooth'}); });

  // ------------------------------------------------------------------ menu page
  const q = $('#q');
  if (q) {
    q.addEventListener('input', () => {
      const v = q.value.trim().toLowerCase(); let any = false;
      $$('.menu-sec').forEach(sec => { let n = 0; $$('.dish', sec).forEach(c => { const ok = !v || c.textContent.toLowerCase().includes(v); c.hidden = !ok; if (ok) n++; }); sec.hidden = !n; any ||= !!n; });
      $('#empty').hidden = any;
    });
    const links = $$('[data-cat]');
    const bar = $('.catbar-in'), pill = $('.catbar-pill');
    const mark = id => {
      const a = links.find(l => l.dataset.cat === id); if (!a) return;
      links.forEach(l => { l.classList.toggle('on', l === a); l.toggleAttribute('aria-current', l === a); });
      pill.style.width = a.offsetWidth + 'px'; pill.style.transform = `translateX(${a.offsetLeft}px)`; pill.classList.add('show');
      bar.scrollTo({left: a.offsetLeft - (bar.clientWidth - a.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth'});
    };
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) mark(e.target.id); }), {rootMargin: '-35% 0px -60% 0px'});
    addEventListener('resize', () => { const a = links.find(l => l.classList.contains('on')); if (a) mark(a.dataset.cat); }, {passive: true});
    $('#catbar').addEventListener('click', e => { const a = e.target.closest('[data-cat]'); if (a) mark(a.dataset.cat); });
    $$('.menu-sec').forEach(s => io.observe(s));
  }

  // ------------------------------------------------------------------ nearest store
  function near() {
    const msg = $('#near-msg');
    if (!navigator.geolocation) { msg.textContent = 'Location isn’t available on this device.'; return; }
    msg.textContent = 'Finding your nearest restaurant…';
    navigator.geolocation.getCurrentPosition(({coords: c}) => {
      const k = Math.cos(c.latitude * Math.PI / 180), km = s => Math.hypot(s.coords[0] - c.latitude, (s.coords[1] - c.longitude) * k) * 111;
      const sorted = [...STORES].sort((a, b) => km(a) - km(b)), n = sorted[0], mi = km(n) * .621;
      msg.textContent = `${n.name} is closest — about ${mi < 10 ? mi.toFixed(1) : Math.round(mi)} miles away.`;
      const list = $('#loc-list'); sorted.forEach(s => list.append($(`[data-slug="${s.slug}"]`, list)));
      setStore(n.slug); $$('.loc').forEach(l => l.classList.toggle('near', l.dataset.slug === n.slug));
    }, () => { msg.textContent = 'We couldn’t get your location — choose a restaurant below.'; }, {timeout: 8000});
  }

  // ------------------------------------------------------------------ catering form
  const form = $('#cater');
  if (form) {
    const d = new Date(Date.now() + 86400000); form.date.min = d.toISOString().slice(0, 10);
    const msgs = {name: 'Please add your name.', phone: 'Please add a phone number (10 digits).', email: 'Please add a valid email.', date: 'Choose a date from tomorrow.', guests: 'Enter 5 to 1,000 guests.'};
    const check = el => { let ok = el.checkValidity(); if (el.name === 'phone') ok = ok && el.value.replace(/\D/g, '').length >= 10; el.setAttribute('aria-invalid', String(!ok)); const er = el.parentElement.querySelector('.err'); if (er) er.textContent = ok ? '' : msgs[el.name]; return ok; };
    form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target); });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = $$('[required]', form).filter(el => !check(el)); if (bad.length) { bad[0].focus(); return; }
      const f = Object.fromEntries(new FormData(form));
      const body = `CATERING REQUEST\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nDate: ${f.date}\nGuests: ${f.guests}\nRestaurant: ${f.store}\n${f.mode}\nEvent: ${f.type}\nDetails: ${f.notes || '—'}`;
      const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(`Catering request — ${f.type}, ${f.guests} guests, ${f.date}`)}&body=${encodeURIComponent(body)}`;
      form.innerHTML = `<div class="done"><span class="tick">${ic('check')}</span><h3>Almost done!</h3><p class="lede" style="margin:0 auto 20px">Your email app is opening with your request — just press send. <a href="${mail}">Didn’t open? Tap here.</a></p><a class="btn btn-outline" href="${link('catering')}">Start over</a></div>`;
      location.href = mail;
    });
  }

  // ------------------------------------------------------------------ reveal on scroll (one-time, cheap)
  const rv = $$('.rv');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'});
    rv.forEach((el, k) => { el.style.transitionDelay = `${(k % 4) * 60}ms`; io.observe(el); });
  } else rv.forEach(el => el.classList.add('in'));
})();
