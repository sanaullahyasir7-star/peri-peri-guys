// Peri-Peri Guys — corporate QSR site (v2). Data, layout, pages, bag, interactions.
(() => {
  // ================================================================ data
  const SITE = 'https://periperiguys.com';
  const img = (id, w = 900) => `${SITE}/pluto-images/${id}?w=${w}&fit=cover`;
  const prod = id => `${SITE}/pluto-images/external-images/${id}.jpg?w=640&h=640&fit=cover`;
  const P = {
    logo: `${SITE}/pluto-images/46f118a2-d122-458c-823a-67cee38dd9e6.png?h=104&dpr=2&fit=cover`,
    whole: img('d80d3a48-97d4-4731-a21f-314abaa578dd'), wings: prod('UB0AHzrjjUvY-ZmnliwFZvvkb'), sandwich: prod('oHYmCWJAX42x-cvTUTIhRAPMa'),
    skewers: prod('CZb40aVuM5jC-rvM4YRrdyOyK'), bowl: prod('EHlO40PxryQ7-joFpm5Dfemjx'), tenders: prod('WtYdnrsGm3Bo-hYFhGTHdKf7I'),
    bogo: prod('HstHkxn8yNmi-2aM2x1CGJ5R3'), sides: img('9f423590-be94-4ef4-90de-e4c56623666b'), shakes: img('71bfaa28-fb90-41ff-a5a7-d05ece092ebe.jpg'),
    hicksville: img('5ece26bd-39ec-4483-b997-2960209409c7', 1400), story: img('71d1c239-d06e-4c2b-8f7a-7b99f62c65e2'),
    catering: img('d6adb646-cd38-45ef-8f8e-b54b-42eca19a12c7', 1400)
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
    {id: 'bogo', name: '2 Whole Chickens BOGO', cat: 'Chicken', price: 36.99, img: P.bogo, desc: 'Two whole flame-grilled peri chickens, each in the sauce you choose.', tag: 'Deal', sauce: true},
    {id: 'king', name: 'The King Chicken Sandwich', cat: 'Sandwiches', price: 12.00, img: P.sandwich, desc: 'Grilled chicken breast, American cheese, a hash brown, lettuce, onions and peri mayo.', tag: 'Fan favorite', sauce: true},
    {id: 'wings', name: '20 Peri-Wings', cat: 'Wings', price: 28.00, img: P.wings, desc: 'Twenty wings in one sauce, or mix and match.', tag: 'Popular', sauce: true},
    {id: 'skewers', name: 'Chicken Thigh Skewers', cat: 'Chicken', price: 15.00, img: P.skewers, desc: 'Two skewers of boneless, skin-on chicken thighs.', sauce: true},
    {id: 'bowl', name: 'Avocado Chicken Salad Bowl', cat: 'Bowls & Salads', price: 16.00, img: P.bowl, desc: 'Grilled chicken, rice, avocado, sweet potatoes, tomatoes and red onion.', sauce: true},
    {id: 'tenders', name: '6 Peri-Crispy Tenders', cat: 'Chicken', price: 15.00, img: P.tenders, desc: 'Six fried boneless chicken tenders with a dipping sauce.', sauce: true},
    {id: 'platter2', name: 'Platter for Two', cat: 'Platters', price: 32.00, img: P.whole, desc: 'A whole flame-grilled chicken and two sides.', sauce: true},
    {id: 'mac', name: 'Mac & Cheese', cat: 'Sides', price: 7.00, img: P.sides, desc: 'A large side of creamy mac and cheese.'},
    {id: 'tres', name: 'Tres Leches', cat: 'Desserts', price: 5.00, img: null, desc: 'A slice of milk-soaked tres leches cake.'},
    {id: 'vanilla', name: 'Vanilla Deluxe', cat: 'Milkshakes', price: 8.00, img: P.shakes, desc: 'An Italian vanilla milkshake.'}
  ];
  const SAUCES = [
    {n: 'Lemon & Herb', h: 0, c: '#F2C230', note: 'Bright and zesty, no heat.'},
    {n: 'Mango & Lime', h: 1, c: '#F7A541', note: 'Sweet and fruity with a gentle kick.'},
    {n: 'Mild', h: 2, c: '#F26925', note: 'Classic peri-peri warmth.', fg: '#fff'},
    {n: 'Hot', h: 3, c: '#D9381E', note: 'Proper chili heat.', fg: '#fff'},
    {n: 'Very Hot', h: 4, c: '#8E1B14', note: 'Our fiercest. Keep a drink close.', fg: '#fff'}
  ];
  const APPS = {ios: 'https://apps.apple.com/app/id6829070851', android: 'https://play.google.com/store/apps/details?id=com.owner.periperiguys'};
  const EMAIL = 'info@periperiguys.com';
  const TAX = 0.08625; // Nassau / Suffolk County sales tax

  // ================================================================ helpers
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const money = n => `$${n.toFixed(2)}`;
  const link = p => (p ? `?page=${p}` : './');
  const slug = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-');
  const store_ = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const save_ = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const I = {
    pin: '<path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    bag: '<path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/>',
    truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    store: '<path d="M4 9h16l-1-4H5zM5 9v11h14V9M9 20v-5h6v5"/>',
    call: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>', tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>', chev: '<path d="m9 6 6 6-6 6"/>',
    check: '<path d="m5 12 5 5 9-10"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    flame: '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.5-5 3-6.5 0 2.5 1 4 2.2 4.5C11 9 11 5 12 2z"/>', leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>'
  };
  const ic = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const BIRD = '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M40 10c6 0 12 6 12 14 0 6-3 10-7 12l-4 14c-1 3-4 4-6 2l-3-4-5 6c-2 2-6 1-6-2l1-8-6-1c-3-1-4-5-1-7l8-6c-2-8 5-20 17-20z"/></svg>';
  window.__ppgImgFail = el => { const s = document.createElement('span'); s.className = 'ph'; s.innerHTML = BIRD; el.replaceWith(s); };
  const photo = (src, alt = '', eager = false, w = 640) => src
    ? `<img src="${src}" alt="${esc(alt)}" width="${w}" height="${w}" loading="${eager ? 'eager' : 'lazy'}" ${eager ? 'fetchpriority="high"' : ''} decoding="async" onerror="__ppgImgFail(this)">`
    : `<span class="ph">${BIRD}</span>`;
  const pips = h => `<span class="pips" aria-label="Heat ${h} of 4">${[1, 2, 3, 4].map(k => `<i class="${k <= h ? 'on' : ''}"></i>`).join('')}</span>`;

  // hours / status in New York time
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], FULL = {Sun: 'Sunday', Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday'};
  const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const fmt = t => { let [h, m] = t.split(':').map(Number); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return `${h}${m ? ':' + String(m).padStart(2, '0') : ''} ${ap}`; };
  const week = s => { const w = Array(7).fill(null); for (const [a, b, o, c] of s.hours) for (let d = DAYS.indexOf(a); ; d = (d + 1) % 7) { w[d] = [o, c]; if (d === DAYS.indexOf(b)) break; } return w; };
  const now = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'}).formatToParts(new Date()).map(x => [x.type, x.value])); return {d: DAYS.indexOf(p.weekday), m: (+p.hour % 24) * 60 + +p.minute}; };
  const status = s => {
    const w = week(s), {d, m} = now(), t = w[d];
    if (t && m >= toMin(t[0]) && m < toMin(t[1])) return {open: true, text: `Open until ${fmt(t[1])}`};
    if (t && m < toMin(t[0])) return {open: false, text: `Opens at ${fmt(t[0])}`};
    const n = w[(d + 1) % 7]; return {open: false, text: n ? `Opens tomorrow at ${fmt(n[0])}` : 'Closed today'};
  };
  const statusPill = s => { const st = status(s); return `<span class="status${st.open ? ' open' : ''}"><span class="dot${st.open ? ' open' : ''}"></span>${st.text}</span>`; };

  // ================================================================ state
  let store = store_('ppg-store') || 'hicksville';
  let mode = store_('ppg-mode') || 'Pickup';
  let bag = (() => { try { return JSON.parse(store_('ppg-bag') || '[]'); } catch { return []; } })();
  const cur = () => STORES.find(s => s.slug === store) || STORES[0];
  const orderUrl = (s = cur()) => `${SITE}/menu/${s.slug}`;
  const saveBag = () => { save_('ppg-bag', JSON.stringify(bag)); renderCounts(); };
  const bagCount = () => bag.reduce((n, l) => n + l.q, 0);
  const setStore = s => { store = s; save_('ppg-store', s); renderStore(); };
  const setMode = m => { mode = m; save_('ppg-mode', m); $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode))); };

  // ================================================================ layout
  const page = new URLSearchParams(location.search).get('page') || 'home';
  const NAV = [['menu', 'Menu'], ['deals', 'Deals'], ['catering', 'Catering'], ['rewards', 'Rewards'], ['locations', 'Locations']];
  $('#hdr').innerHTML = `<div class="wrap hdr-in">
    <a class="logo" href="./" aria-label="Peri-Peri Guys home"><img src="${P.logo}" alt="" width="104" height="104" onerror="this.remove()"><span class="wordmark">Peri-Peri Guys</span></a>
    <nav class="nav" aria-label="Main">${NAV.map(([p, t]) => `<a href="${link(p)}"${page === p ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <div class="hdr-act">
      <button class="store-btn" type="button" data-act="store"><span class="dot"></span><span><b></b><small></small></span></button>
      <a class="icon-btn signin" href="${SITE}/login" aria-label="Sign in">${ic('user')}</a>
      <button class="icon-btn" type="button" data-act="bag" aria-label="Open bag">${ic('bag')}<span class="count" hidden></span></button>
      <a class="btn btn-flame btn-sm" href="${link('menu')}">Order now</a>
      <button class="icon-btn burger" type="button" data-act="nav" aria-label="Open menu">${ic('menu')}</button>
    </div></div>`;
  $('#tabbar').innerHTML = [['', 'Home', 'home'], ['menu', 'Menu', 'list'], ['deals', 'Deals', 'tag'], ['rewards', 'Rewards', 'star']]
    .map(([p, t, i]) => `<a href="${link(p)}"${(page === (p || 'home')) ? ' aria-current="page"' : ''}>${ic(i)}${t}</a>`).join('')
    + `<button type="button" data-act="bag">${ic('bag')}Bag<span class="count" hidden></span></button>`;
  $('#ftr').innerHTML = `<div class="wrap">
    <div class="ftr-top">
      <div class="ftr-brand"><span class="wordmark">Peri-Peri Guys</span><p>Zabiha Halal peri-peri chicken, marinated 24 hours and flame-grilled to order on Long Island.</p><div class="badges">${appBadges()}</div></div>
      <div><h2>Menu</h2><ul>${CATS.slice(0, 5).map(c => `<li><a href="${link('menu')}#${slug(c)}">${c}</a></li>`).join('')}</ul></div>
      <div><h2>Order</h2><ul><li><a href="${link('deals')}">Deals</a></li><li><a href="${link('catering')}">Catering</a></li><li><a href="${link('giftcards')}">Gift cards</a></li><li><a href="${link('rewards')}">Rewards</a></li></ul></div>
      <div><h2>Company</h2><ul><li><a href="${link('story')}">Our story</a></li><li><a href="${link('careers')}">Careers</a></li><li><a href="${link('franchising')}">Franchising</a></li></ul></div>
      <div><h2>Help</h2><ul><li><a href="${link('locations')}">Locations and hours</a></li><li><a href="${link('contact')}">Contact us</a></li><li><a href="${SITE}/login">Sign in</a></li></ul></div>
    </div>
    <div class="ftr-bot"><span>© ${new Date().getFullYear()} Peri-Peri Guys USA LLC</span><nav aria-label="Legal"><a href="${SITE}/privacy">Privacy</a><a href="${SITE}/terms">Terms</a><a href="${link('contact')}">Accessibility</a></nav></div></div>`;
  function appBadges() {
    return `<a class="app-b" href="${APPS.ios}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7a4.6 4.6 0 0 0-3.6-2c-1.5-.2-3 .9-3.7.9s-2-.9-3.3-.8a4.9 4.9 0 0 0-4.1 2.5c-1.8 3-.5 7.6 1.3 10 .8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8 2.2-1.2 3-2.4a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.6-4.2zM14 5.3A4.2 4.2 0 0 0 15 2a4.3 4.3 0 0 0-2.8 1.4 4 4 0 0 0-1 3.1A3.6 3.6 0 0 0 14 5.3z"/></svg><span><small>Download on the</small>App Store</span></a>
      <a class="app-b" href="${APPS.android}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#34A853" d="M4 2.5 14 12 4 21.5c-.5-.3-.8-.8-.8-1.5V4c0-.7.3-1.2.8-1.5z"/><path fill="#FBBC04" d="m17.5 8.6-3.5 3.4 3.5 3.4 3.2-1.8c1-.6 1-2.4 0-3z"/><path fill="#EA4335" d="M14 12 4 21.5c.4.3 1 .3 1.6 0l11.9-6.1z"/><path fill="#4285F4" d="M14 12 17.5 8.6 5.6 2.5C5 2.2 4.4 2.2 4 2.5z"/></svg><span><small>Get it on</small>Google Play</span></a>`;
  }
  function renderStore() {
    const s = cur(), st = status(s);
    $$('.store-btn').forEach(b => { $('.dot', b).className = `dot${st.open ? ' open' : ''}`; $('b', b).textContent = s.name; $('small', b).textContent = st.text; });
    $$('[data-store-name]').forEach(e => { e.textContent = s.name; });
    $$('[data-store-line]').forEach(e => { e.textContent = `${s.address} · ${st.text}`; });
    $$('.loc').forEach(l => l.classList.toggle('mine', l.dataset.slug === store));
    $$('[data-pick]').forEach(b => b.hasAttribute('aria-pressed') && b.setAttribute('aria-pressed', String(b.dataset.pick === store)));
  }
  function renderCounts(bump = false) {
    const n = bagCount();
    $$('.count').forEach(c => { c.hidden = !n; c.textContent = n; if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); } });
  }

  // ================================================================ shared blocks
  const card = m => `<article class="pc">
      <button class="pc-media" type="button" data-item="${m.id}" aria-label="${esc(m.name)}, ${money(m.price)}">${photo(m.img, '')}${m.tag ? `<span class="tag${m.tag === 'Deal' ? ' deal' : ''}">${m.tag}</span>` : ''}</button>
      <div class="pc-body"><h3 class="pc-name">${esc(m.name)}</h3><p class="pc-desc">${esc(m.desc)}</p>
        <div class="pc-foot"><span class="price">${money(m.price)}</span><button class="add" type="button" data-item="${m.id}" aria-label="Add ${esc(m.name)} to bag">${ic('plus')}Add</button></div></div></article>`;
  const locCard = (s, extra = '') => `<article class="loc${s.slug === store ? ' mine' : ''}" id="loc-${s.slug}" data-slug="${s.slug}">
      <div class="loc-top"><h3 class="d3">${esc(s.name)}</h3>${statusPill(s)}</div>
      <address>${esc(s.address)}</address>
      <div class="loc-links"><a href="tel:${s.tel}">${ic('call')} ${s.phone}</a><a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(s.address)}" target="_blank" rel="noopener">${ic('pin')} Directions</a></div>
      ${extra}
      <div class="loc-cta"><a class="btn btn-flame" href="${orderUrl(s)}">Order from ${esc(s.name)}</a><button class="btn btn-line" type="button" data-pick="${s.slug}" aria-pressed="${s.slug === store}">Set as my restaurant</button></div></article>`;
  const hoursTable = s => { const {d} = now(); return `<table class="hours"><caption class="sr">Opening hours</caption><tbody>${s.hours.map(([a, b, o, c]) => { let on = false; for (let x = DAYS.indexOf(a); ; x = (x + 1) % 7) { if (x === d) on = true; if (x === DAYS.indexOf(b)) break; } return `<tr class="${on ? 'today' : ''}"><th scope="row">${FULL[a]} to ${FULL[b]}${on ? ' (today)' : ''}</th><td>${fmt(o)} – ${fmt(c)}</td></tr>`; }).join('')}</tbody></table>`; };
  const phead = (crumb, title, text, char = false) => `<section class="phead${char ? ' char' : ''}"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="./">Home</a><span aria-hidden="true">/</span><span>${esc(crumb)}</span></nav><h1 class="d1">${title}</h1>${text ? `<p>${text}</p>` : ''}</div></section>`;
  const sauceBand = `<section class="sauce sec" aria-labelledby="sauce-h"><div class="wrap">
      <h2 class="d2" id="sauce-h">Pick your heat</h2><p class="lead" style="margin-top:12px">Every bird is basted to order in one of five peri-peri sauces, from bright Lemon &amp; Herb to Very Hot.</p>
      <div class="scale" role="group" aria-label="Sauces">${SAUCES.map((s, i) => `<button type="button" class="sw" data-sw="${i}" style="--c:${s.c};--fg:${s.fg || '#1C1917'}" aria-pressed="${i === 2}"><span><b>${s.n}</b><small>${s.note}</small></span>${pips(s.h)}</button>`).join('')}</div>
      <p class="sauce-note" aria-live="polite">Mild: ${SAUCES[2].note} Choose it on any chicken, wings or sandwich.</p></div></section>`;
  const pillars = `<section class="sec"><div class="wrap"><h2 class="d2" style="margin-bottom:28px">Why it tastes like this</h2>
      <div class="facts">${[['Zabiha Halal', 'Every bird is Zabiha Halal, organic and steroid-free.'], ['24 hours', 'Marinated a full day before it ever sees the flame.'], ['Flame-grilled', 'Cooked to order and basted in the sauce you choose.'], ['500 years', 'Peri-peri made with African bird’s eye chili.']].map(([b, s]) => `<div class="fact"><b>${b}</b><span>${s}</span></div>`).join('')}</div></div></section>`;
  const appBand = `<section class="sec" style="padding-top:0"><div class="wrap"><div class="band band-flame">
      <div class="band-copy"><h2 class="d2">Earn free food on every order</h2><p>Join Peri-Peri Guys Rewards in the app. Collect points each time you order online, then trade them for free chicken.</p><div class="badges">${appBadges()}</div></div>
      <div aria-hidden="true"><div class="phone"><div class="phone-s"><div class="phone-top"><small>Hi Sam</small><b>Your rewards</b></div><div class="phone-card"><small>Points</small><b>680</b><div class="bar"><i></i></div><small>320 more for a free half chicken</small></div><div class="phone-rows"><i></i><i></i><i></i></div></div></div></div></div></div></section>`;

  // ================================================================ pages
  const pages = {
    home() {
      const slides = [
        {tab: 'BOGO deal', h: ['Two whole', 'chickens.', 'One price.'], p: 'Buy one whole flame-grilled peri chicken and get the second free.', img: P.bogo, price: 36.99, cta: ['Add to bag', 'bogo']},
        {tab: 'King sandwich', h: ['The King', 'is here.'], p: 'Grilled chicken, American cheese, a crispy hash brown and peri mayo.', img: P.sandwich, price: 12.00, cta: ['Add to bag', 'king']},
        {tab: 'Catering', h: ['Feed the', 'whole office.'], p: 'Whole chickens, platters and sides for groups of 10 to 1,000.', img: P.catering, cta: ['Plan your order', link('catering')]}
      ];
      return `<section class="hero" aria-roledescription="carousel" aria-label="Featured"><div class="wrap">
        <div class="hero-stage">
          ${slides.map((s, i) => `<div class="slide${i ? '' : ' on'}" id="slide-${i}" role="tabpanel" aria-labelledby="tab-${i}"${i ? ' aria-hidden="true"' : ''}>
            <div class="slide-copy">${i ? `<h2 class="d1">` : `<h1 class="d1">`}${s.h.map(l => `<span>${l}</span>`).join('')}${i ? '</h2>' : '</h1>'}<p>${s.p}</p>
              <div class="slide-cta">${s.cta[1].startsWith('?') ? `<a class="btn btn-white" href="${s.cta[1]}"${i ? ' tabindex="-1"' : ''}>${s.cta[0]}</a>` : `<button class="btn btn-white" type="button" data-item="${s.cta[1]}"${i ? ' tabindex="-1"' : ''}>${s.cta[0]}</button>`}<a class="btn btn-line-w" href="${link('menu')}"${i ? ' tabindex="-1"' : ''}>See the menu</a></div></div>
            <div class="slide-art"><div class="plate"><div class="plate-in">${photo(s.img, '', i === 0, 900)}</div></div>${s.price ? `<div class="sticker" aria-label="${money(s.price)}"><span><b>${money(s.price)}</b><small>plus tax</small></span></div>` : ''}</div></div>`).join('')}
        </div>
        <div class="hero-tabs" role="tablist" aria-label="Featured offers">${slides.map((s, i) => `<button class="hero-tab" type="button" role="tab" id="tab-${i}" aria-controls="slide-${i}" aria-selected="${!i}" data-tab="${i}">${s.tab}<i></i></button>`).join('')}</div>
      </div></section>
      <div class="orderbar"><div class="wrap"><div class="orderbar-in">
        <div class="seg" role="group" aria-label="Order type"><button type="button" data-mode="Pickup" aria-pressed="${mode === 'Pickup'}">${ic('store')}Pickup</button><button type="button" data-mode="Delivery" aria-pressed="${mode === 'Delivery'}">${ic('truck')}Delivery</button></div>
        <button class="ob-store" type="button" data-act="store">${ic('pin')}<span><b>Peri-Peri Guys <span data-store-name>${esc(cur().name)}</span></b><small data-store-line></small></span></button>
        <a class="btn btn-flame" href="${link('menu')}">Start your order</a>
      </div></div></div>
      <section class="sec"><div class="wrap"><div class="sec-head"><h2 class="d2">What are you craving?</h2><a class="more" href="${link('menu')}">See the full menu</a></div>
        <div class="cats">${CATS.map(c => `<a class="cat" href="${link('menu')}#${slug(c)}"><span class="cat-img">${photo(CAT_IMG[c], '', false, 240)}</span><b>${c}</b></a>`).join('')}</div></div></section>
      <section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><h2 class="d2">Fan favorites</h2><a class="more" href="${link('menu')}">See all</a></div>
        <div class="rail">${MENU.filter(m => ['bogo', 'king', 'wings', 'bowl'].includes(m.id)).map(card).join('')}</div></div></section>
      ${sauceBand}${pillars}${appBand}
      <section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><h2 class="d2">Find us on Long Island</h2><a class="more" href="${link('locations')}">Hours and directions</a></div>
        <div class="locs">${STORES.map(s => locCard(s)).join('')}</div></div></section>
      <section class="sec" style="padding-top:0"><div class="wrap"><div class="band band-char"><div class="band-media">${photo(P.catering, 'A Peri-Peri Guys catering spread', false, 1200)}</div>
        <div class="band-copy"><h2 class="d2">Catering for 10 or 1,000</h2><p>Whole flame-grilled chickens, sharing platters and sides, with every sauce from Lemon &amp; Herb to Very Hot.</p><div class="slide-cta"><a class="btn btn-flame" href="${link('catering')}#request">Request catering</a><a class="btn btn-line-w" href="${SITE}/catering">Order catering online</a></div></div></div></div></section>`;
    },

    menu() {
      return phead('Menu', 'Our menu', 'Zabiha Halal chicken, marinated 24 hours and flame-grilled to order in the sauce you choose.') + `
      <section class="sec" style="padding-top:36px"><div class="wrap">
        <div class="mtools"><label class="search"><span class="sr">Search the menu</span>${ic('search')}<input id="q" type="search" placeholder="Search chicken, wings, bowls" autocomplete="off"></label>
          <button class="ob-store" type="button" data-act="store" style="background:var(--mist)">${ic('pin')}<span><b>Ordering from <span data-store-name>${esc(cur().name)}</span></b><small>Change restaurant</small></span></button></div>
        <nav class="chips" aria-label="Categories">${CATS.map(c => `<a href="#${slug(c)}" data-cat="${slug(c)}">${c}</a>`).join('')}</nav>
        <div class="mlayout">
          <nav class="mside" aria-label="Categories">${CATS.map(c => `<a href="#${slug(c)}" data-cat="${slug(c)}">${c}<span>${MENU.filter(m => m.cat === c).length}</span></a>`).join('')}</nav>
          <div>${CATS.map(c => `<section class="msec" id="${slug(c)}" aria-labelledby="h-${slug(c)}"><h2 class="d3" id="h-${slug(c)}">${c}</h2><div class="rail mgrid">${MENU.filter(m => m.cat === c).map(card).join('')}</div></section>`).join('')}
            <p class="empty" id="empty" hidden>Nothing matches that search. Try “chicken” or “wings”.</p>
            <p class="small">Showing our featured menu. The full menu and today’s prices for each restaurant appear at checkout.</p></div>
        </div></div></section>`;
    },

    deals() {
      const deals = [
        {h: '2 Whole Chickens BOGO', p: 'Buy one whole flame-grilled peri chicken and get the second free. Each in the sauce you choose.', price: 36.99, img: P.bogo, cta: `<button class="btn btn-white" type="button" data-item="bogo">Add to bag</button>`, hot: true},
        {h: 'Free food with Rewards', p: 'Earn points every time you order online and trade them for free chicken.', img: P.whole, cta: `<a class="btn btn-char" href="${link('rewards')}">How Rewards works</a>`},
        {h: 'Catering for groups', p: 'Whole chickens, platters and sides for office lunches, birthdays and game day.', img: P.catering, cta: `<a class="btn btn-char" href="${link('catering')}#request">Request catering</a>`}
      ];
      return phead('Deals', 'Deals', 'Current offers at Hicksville and Selden. Availability can vary by restaurant.') + `
      <section class="sec"><div class="wrap deals">${deals.map(d => `<article class="deal-card${d.hot ? ' hot' : ''}"><div class="dc-copy"><h2 class="d2">${d.h}</h2>${d.price ? `<span class="price" style="font-size:2.4rem">${money(d.price)} <span class="small">plus tax</span></span>` : ''}<p>${d.p}</p>${d.cta}</div><div class="dc-media">${photo(d.img, '', false, 1000)}</div></article>`).join('')}</div></section>${appBand}`;
    },

    locations() {
      return phead('Locations', 'Find a Peri-Peri Guys', 'Two restaurants on Long Island. Dine in, pick up or get it delivered.') + `
      <section class="sec" style="padding-top:36px"><div class="wrap">
        <div class="mtools"><button class="btn btn-char" type="button" data-act="near">${ic('pin')} Find my nearest</button><p id="near-msg" class="lead" role="status" aria-live="polite"></p></div>
        <div class="locs" id="loc-list">${STORES.map(s => locCard(s, `${hoursTable(s)}<div class="mapbox"><button class="map-btn" type="button" data-map="${esc(s.address)}" aria-label="Show ${esc(s.name)} on Google Maps"><span class="pin"></span><span>Show map</span></button></div>`)).join('')}</div>
      </div></section>`;
    },

    catering() {
      return phead('Catering', 'Catering', 'Whole flame-grilled chickens, sharing platters and sides for office lunches, birthdays, weddings and game day.') + `
      <section class="sec"><div class="wrap split"><div class="ph-frame">${photo(P.catering, 'A Peri-Peri Guys catering spread', false, 1200)}</div>
        <div><h2 class="d2">Easy for you, loved by everyone</h2>
          <div class="qa" style="margin-top:18px">${[['Something for every guest', 'Five sauces, from Lemon & Herb for the cautious to Very Hot for the brave.'], ['Zabiha Halal, every bird', 'Organic, steroid-free chicken marinated for 24 hours.'], ['Pickup or delivery', 'From Hicksville or Selden. We confirm timing with you before your event.']].map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
          <div class="slide-cta" style="margin-top:24px"><a class="btn btn-flame" href="#request">Request a quote</a><a class="btn btn-line" href="${SITE}/catering">Order catering online</a></div></div></div></section>
      <section class="sec band-mist" id="request"><div class="wrap split" style="align-items:start">
        <div><h2 class="d2">Tell us about your event</h2><p class="lead" style="margin-top:14px">Send your details and the team will reply to confirm the menu, price and timing. Prefer to talk?</p>
          <div class="loc-links" style="margin-top:18px;flex-direction:column">${STORES.map(s => `<a href="tel:${s.tel}">${ic('call')} ${s.name}: ${s.phone}</a>`).join('')}</div></div>
        <form class="form" id="cater" novalidate>
          <div class="fgrid">
            <label class="field"><span>Name</span><input name="name" autocomplete="name" required><span class="err"></span></label>
            <label class="field"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" required><span class="err"></span></label>
            <label class="field full"><span>Email</span><input name="email" type="email" autocomplete="email" required><span class="err"></span></label>
            <label class="field"><span>Event date</span><input name="date" type="date" required><span class="err"></span></label>
            <label class="field"><span>Guests</span><input name="guests" type="number" min="5" max="1000" value="20" inputmode="numeric" required><span class="err"></span></label>
            <label class="field"><span>Restaurant</span><select name="store">${STORES.map(s => `<option${s.slug === store ? ' selected' : ''}>${s.name}</option>`).join('')}</select></label>
            <label class="field"><span>Pickup or delivery</span><select name="mode"><option>Pickup</option><option${mode === 'Delivery' ? ' selected' : ''}>Delivery</option></select></label>
            <label class="field full"><span>Occasion</span><select name="type">${['Office lunch', 'Birthday', 'Wedding', 'Game day', 'Family gathering', 'Other'].map(t => `<option>${t}</option>`).join('')}</select></label>
            <label class="field full"><span>Anything else? (optional)</span><textarea name="notes" placeholder="Menu ideas, sauces, dietary needs, delivery address"></textarea></label>
          </div>
          <button class="btn btn-flame btn-block" type="submit" style="margin-top:20px">Send request</button>
          <p class="fine">We only use your details to reply about this event.</p>
        </form></div></section>`;
    },

    rewards() {
      return phead('Rewards', 'Rewards', 'Earn points every time you order online and turn them into free food.') + `
      <section class="sec"><div class="wrap"><ol class="steps">${[['Join', 'Download the app or sign in online to create your account.'], ['Earn', 'Collect points every time you order online at Hicksville or Selden.'], ['Redeem', 'Trade your points for free food.']].map(([h, p]) => `<li><h3 class="d4">${h}</h3><p>${p}</p></li>`).join('')}</ol>
        <div class="slide-cta" style="margin-top:28px"><a class="btn btn-flame" href="${SITE}/login">Join or sign in</a></div></div></section>
      ${appBand}
      <section class="sec" style="padding-top:0"><div class="wrap" style="max-width:820px"><h2 class="d3" style="margin-bottom:8px">Questions</h2><div class="qa">
        ${[['Where can I see my points?', 'Sign in to your Peri-Peri Guys account to see your points and available rewards.'], ['Can I order in the app?', 'Yes. Order pickup or delivery from either restaurant in the Peri-Peri Guys app.'], ['Do points work at both restaurants?', 'Yes. Sign in when you order online at Hicksville or Selden to collect points.']].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
    },

    story() {
      return phead('Our story', 'A sauce with 500 years behind it', 'Peri-Peri Guys is the result of a centuries-old culinary journey, an unlikely friendship and a stubborn refusal to settle for anything less than the world’s best peri-peri sauce.', true) + `
      <section class="sec"><div class="wrap split" style="align-items:start"><div class="ph-frame" style="position:sticky;top:calc(var(--hdr) + 24px)">${photo(P.story, 'Peri-peri sauce and chilies', false, 1000)}</div>
        <ol class="tl">${[['15th century', 'The sauce has a 500-year history', 'The African Bird’s Eye chili traveled from Mozambique to Portuguese kitchens in the 15th century, spreading through South Africa and Europe. That journey lives in every bottle of Peri-Peri Guys sauce.'],
          ['2020', 'How it started', 'Hafeez Raja moved from Glasgow to New York and couldn’t find peri-peri up to his standards, so he started shipping ingredients from the UK. A pick-up soccer game introduced him to Greg Raposo, a New York native of Portuguese descent, and their partnership launched in 2020.'],
          ['Day one', 'The 24-hour commitment', 'Every bird is organic, steroid-free and Zabiha Halal, marinated over 24 hours before it ever sees the flame. That standard was set on day one and hasn’t moved since.'],
          ['2022', 'Long Island took notice', 'The Hicksville restaurant earned a spot on Newsday’s Top 100 Restaurants list, and in 2022 State Senator Kevin Thomas presented the founder with the New York State Empire Award. From Hicksville to Selden, the fanbase keeps growing.']].map(([w, h, p]) => `<li><time>${w}</time><h3 class="d3">${h}</h3><p>${p}</p></li>`).join('')}</ol></div></section>${pillars}`;
    },

    giftcards() {
      return phead('Gift cards', 'Gift cards', 'The easy present for birthdays, holidays and thank-yous.') + `
      <section class="sec"><div class="wrap split"><div class="gift" aria-hidden="true"><b>Peri-Peri Guys</b><span>Gift card</span></div>
        <div><h2 class="d2">Send a gift in minutes</h2><ol class="steps" style="grid-template-columns:1fr;margin-top:20px">${[['Choose an amount', 'Pick a value and add a personal message.'], ['Send it', 'Deliver it by email or print it to give in person.'], ['They enjoy', 'Flame-grilled chicken in the sauce they love.']].map(([h, p]) => `<li><h3 class="d4">${h}</h3><p>${p}</p></li>`).join('')}</ol>
          <a class="btn btn-flame" style="margin-top:24px" href="${SITE}/gift-cards">Buy a gift card</a></div></div></section>`;
    },

    careers() {
      return phead('Careers', 'Join the crew', 'We are growing across Long Island and looking for people who care about great food and great service.') + `
      <section class="sec"><div class="wrap"><div class="facts">${[['Real food', 'Zabiha Halal chicken, marinated 24 hours and flame-grilled to order.'], ['Growing', 'From Hicksville in 2020 to Selden, and still growing.'], ['Recognized', 'Newsday Top 100 and a New York State Empire Award.'], ['Flexible', 'Talk to your local team about shifts that work for you.']].map(([b, s]) => `<div class="fact"><b>${b}</b><span>${s}</span></div>`).join('')}</div>
        <div class="slide-cta" style="margin-top:32px"><a class="btn btn-flame" href="${SITE}/careers">See open roles and apply</a></div></div></section>`;
    },

    franchising() {
      return phead('Franchising', 'Bring Peri-Peri Guys to your town', 'Interested in opening a Peri-Peri Guys? Here is what you would be building on.', true) + `
      <section class="sec"><div class="wrap"><div class="facts">${[['500 years', 'of peri-peri heritage in every sauce'], ['24 hours', 'marinade standard, set on day one'], ['2 kitchens', 'serving Long Island today'], ['Top 100', 'Newsday restaurant recognition']].map(([b, s]) => `<div class="fact"><b>${b}</b><span>${s}</span></div>`).join('')}</div>
        <div class="band band-flame" style="margin-top:32px"><div class="band-copy"><h2 class="d2">Start the conversation</h2><p>Tell us where you would like to open and a little about yourself.</p><div class="slide-cta"><a class="btn btn-white" href="${SITE}/page/franchising">Franchise information</a><a class="btn btn-line-w" href="mailto:${EMAIL}?subject=Franchise%20enquiry">Email us</a></div></div><div class="band-media">${photo(P.whole, '', false, 1000)}</div></div></div></section>`;
    },

    contact() {
      return phead('Contact', 'Contact us', 'Questions, feedback or a big order? Call your nearest restaurant or send us an email.') + `
      <section class="sec"><div class="wrap"><div class="locs">${STORES.map(s => locCard(s, hoursTable(s))).join('')}</div>
        <div class="band band-char" style="margin-top:24px;grid-template-columns:1fr 1fr"><div class="band-copy"><h2 class="d3">Email</h2><p>General questions and feedback.</p><a class="btn btn-flame" href="mailto:${EMAIL}">${ic('mail')} ${EMAIL}</a></div><div class="band-copy"><h2 class="d3">Catering</h2><p>Planning an event?</p><a class="btn btn-line-w" href="${link('catering')}#request">Request catering</a></div></div></div></section>`;
    }
  };

  $('#main').innerHTML = (pages[page] || pages.home)();
  const titles = {menu: 'Menu', deals: 'Deals', locations: 'Locations and hours', catering: 'Catering', rewards: 'Rewards', story: 'Our story', giftcards: 'Gift cards', careers: 'Careers', franchising: 'Franchising', contact: 'Contact'};
  if (titles[page]) document.title = `${titles[page]} | Peri-Peri Guys`;
  renderStore(); renderCounts();

  // ================================================================ overlay (sheet / drawer)
  const scrim = $('#scrim');
  let lastFocus = null, onPanel = null;
  const open = (html, {drawer = false, label = 'Dialog'} = {}) => {
    lastFocus = document.activeElement;
    scrim.className = `scrim${drawer ? ' drawer' : ''}`;
    scrim.innerHTML = `<div class="panel" role="dialog" aria-modal="true" aria-label="${esc(label)}"><button class="x" type="button" data-act="close" aria-label="Close">${ic('x')}</button><div class="panel-in" style="display:contents">${html}</div></div>`;
    scrim.hidden = false; document.body.style.overflow = 'hidden';
    ($('[data-first]', scrim) || $('.x', scrim)).focus();
  };
  const redraw = html => { $('.panel-in', scrim).innerHTML = html; };
  const close = () => { scrim.hidden = true; scrim.innerHTML = ''; onPanel = null; document.body.style.overflow = ''; lastFocus?.focus?.(); };
  scrim.addEventListener('click', e => { if (e.target === scrim) close(); });
  addEventListener('keydown', e => {
    if (scrim.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { const f = $$('button:not([disabled]),a[href],input,select,textarea', scrim).filter(x => x.offsetParent); const a = f[0], b = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); } }
  });

  // item sheet
  const itemSheet = id => {
    const m = MENU.find(x => x.id === id); if (!m) return;
    let sauce = m.sauce ? 2 : null, q = 1;
    const draw = () => `<div class="pm">${photo(m.img, '', true, 900)}</div><div class="pb">
      <h2 class="d3">${esc(m.name)}</h2><span class="price">${money(m.price)}</span><p>${esc(m.desc)}</p>
      ${m.sauce ? `<span class="olabel" id="sl">Choose your sauce</span><div class="opts" role="group" aria-labelledby="sl">${SAUCES.map((s, i) => `<button type="button" class="opt" data-sauce="${i}" style="--c:${s.c}" aria-pressed="${sauce === i}"><i></i>${s.n}</button>`).join('')}</div>` : ''}
      <div class="pfoot"><div class="qty" role="group" aria-label="Quantity"><button type="button" data-q="-1" aria-label="One less">−</button><output aria-live="polite">${q}</output><button type="button" data-q="1" aria-label="One more">+</button></div>
        <button class="btn btn-flame" type="button" data-addbag data-first>Add to bag · ${money(m.price * q)}</button></div>
      <p class="fine">Ordering from ${esc(cur().name)}. Prices can vary by restaurant.</p></div>`;
    open(draw(), {label: m.name});
    onPanel = e => {
      const s = e.target.closest('[data-sauce]'), d = e.target.closest('[data-q]');
      if (s) { sauce = +s.dataset.sauce; redraw(draw()); $(`[data-sauce="${sauce}"]`, scrim).focus(); }
      if (d) { q = Math.max(1, Math.min(20, q + +d.dataset.q)); redraw(draw()); $(`[data-q="${d.dataset.q}"]`, scrim).focus(); }
      if (e.target.closest('[data-addbag]')) {
        const key = `${m.id}|${sauce ?? ''}`, line = bag.find(l => l.k === key);
        if (line) line.q += q; else bag.push({k: key, id: m.id, s: sauce, q});
        saveBag(); renderCounts(true); close(); toast(`Added ${m.name}${q > 1 ? ` (${q})` : ''}`);
      }
    };
  };
  // bag drawer
  const subtotal = () => bag.reduce((t, l) => t + MENU.find(m => m.id === l.id).price * l.q, 0);
  const bagHTML = () => {
    if (!bag.length) return `<div class="bag-h"><h2 class="d3">Your bag</h2></div><div class="bag-empty"><p class="d3">Your bag is empty</p><p>Add something hot from the menu.</p><a class="btn btn-flame" style="margin-top:18px" href="${link('menu')}" data-first>Browse the menu</a></div>`;
    const sub = subtotal(), tax = sub * TAX;
    return `<div class="bag-h"><h2 class="d3">Your bag</h2><small>${mode} from Peri-Peri Guys ${esc(cur().name)} · <button type="button" class="linkish" data-act="store" style="background:none;border:0;padding:0;font-weight:800;text-decoration:underline;cursor:pointer">Change</button></small></div>
      <div class="bag-list">${bag.map((l, i) => { const m = MENU.find(x => x.id === l.id); return `<div class="bi"><span class="bi-img">${photo(m.img, '', false, 160)}</span><div><b>${esc(m.name)}</b><small>${l.s !== null && l.s !== '' && l.s !== undefined ? SAUCES[l.s].n + ' · ' : ''}${money(m.price)}</small></div>
        <div class="qty" role="group" aria-label="Quantity of ${esc(m.name)}"><button type="button" data-bq="${i}" data-d="-1" aria-label="One less">${l.q === 1 ? '×' : '−'}</button><output>${l.q}</output><button type="button" data-bq="${i}" data-d="1" aria-label="One more">+</button></div></div>`; }).join('')}</div>
      <div class="bag-f"><div class="tot"><span>Subtotal</span><span>${money(sub)}</span></div><div class="tot"><span>Estimated tax</span><span>${money(tax)}</span></div><div class="tot big"><span>Total</span><span>${money(sub + tax)}</span></div>
        <a class="btn btn-flame btn-block" style="margin-top:14px" href="${orderUrl()}" data-first>Check out at ${esc(cur().name)}</a>
        <p class="fine">You’ll confirm your items and pay on the Peri-Peri Guys ordering page.</p></div>`;
  };
  const bagDrawer = () => {
    open(bagHTML(), {drawer: true, label: 'Your bag'});
    onPanel = e => {
      const b = e.target.closest('[data-bq]');
      if (b) { const l = bag[+b.dataset.bq]; l.q += +b.dataset.d; if (l.q < 1) bag.splice(+b.dataset.bq, 1); saveBag(); redraw(bagHTML()); }
    };
  };
  const storeSheet = () => {
    open(`<div class="pb"><h2 class="d3">Choose a restaurant</h2><p>We’ll use it for ordering, hours and your bag.</p>
      <div class="seg" role="group" aria-label="Order type" style="margin:16px 0"><button type="button" data-mode="Pickup" aria-pressed="${mode === 'Pickup'}">${ic('store')}Pickup</button><button type="button" data-mode="Delivery" aria-pressed="${mode === 'Delivery'}">${ic('truck')}Delivery</button></div>
      <div style="display:grid;gap:10px">${STORES.map((s, i) => `<button type="button" class="opt" style="min-height:84px;justify-content:space-between" data-choose="${s.slug}" aria-pressed="${s.slug === store}"${i ? '' : ' data-first'}><span><b style="display:block;font-size:1.1rem">${s.name}</b><span class="small">${s.address}</span></span>${statusPill(s)}</button>`).join('')}</div>
      <a class="more" style="display:inline-block;margin-top:16px" href="${link('locations')}">Hours and directions</a></div>`, {label: 'Choose a restaurant'});
    onPanel = e => { const c = e.target.closest('[data-choose]'); if (c) { setStore(c.dataset.choose); close(); toast(`Ordering from ${cur().name}`); } };
  };
  const navSheet = () => {
    open(`<div class="pb"><h2 class="d3">Menu</h2><nav aria-label="Mobile" style="display:grid;margin-top:12px">${[...NAV, ['story', 'Our story'], ['giftcards', 'Gift cards'], ['careers', 'Careers'], ['franchising', 'Franchising'], ['contact', 'Contact']].map(([p, t], i) => `<a href="${link(p)}"${i ? '' : ' data-first'} style="display:flex;justify-content:space-between;align-items:center;min-height:56px;border-bottom:1px solid var(--line);text-decoration:none;font:900 1.6rem/1 var(--f);font-stretch:68%;text-transform:uppercase">${t}${ic('chev')}</a>`).join('')}</nav>
      <div style="display:grid;gap:10px;margin-top:20px"><button type="button" class="btn btn-line btn-block" data-act="store">${ic('pin')} ${esc(cur().name)}: change restaurant</button><a class="btn btn-char btn-block" href="${SITE}/login">Sign in</a></div></div>`, {label: 'Site menu'});
  };
  let tt;
  const toast = msg => {
    const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span><button type="button" data-act="bag">View bag</button>`;
    t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200);
  };

  // ================================================================ global events
  document.addEventListener('click', e => {
    if (onPanel && scrim.contains(e.target)) { onPanel(e); }
    const t = e.target.closest('[data-item],[data-act],[data-pick],[data-mode],[data-map],[data-tab],[data-sw]'); if (!t) return;
    if (t.dataset.item) { itemSheet(t.dataset.item); return; }
    if (t.dataset.pick) { setStore(t.dataset.pick); toast(`Ordering from ${cur().name}`); return; }
    if (t.dataset.mode) { setMode(t.dataset.mode); return; }
    if (t.dataset.map) { t.parentElement.innerHTML = `<iframe title="Map of ${esc(t.dataset.map)}" src="https://maps.google.com/maps?q=${encodeURIComponent('Peri-Peri Guys, ' + t.dataset.map)}&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`; return; }
    if (t.dataset.sw) { const i = +t.dataset.sw; $$('[data-sw]').forEach(b => b.setAttribute('aria-pressed', String(b === t))); $('.sauce-note').textContent = `${SAUCES[i].n}: ${SAUCES[i].note} Choose it on any chicken, wings or sandwich.`; return; }
    if (t.dataset.tab) return;
    const a = t.dataset.act;
    if (a === 'close') close();
    else if (a === 'bag') { $('#toast').classList.remove('on'); bagDrawer(); }
    else if (a === 'store') storeSheet();
    else if (a === 'nav') navSheet();
    else if (a === 'near') near();
  });

  // ================================================================ hero carousel (tabs)
  const hero = $('.hero');
  if (hero) {
    const slides = $$('.slide', hero), tabs = $$('.hero-tab', hero); let i = 0, timer;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = n => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle('on', k === i); s.toggleAttribute('aria-hidden', k !== i); $$('a,button', s).forEach(x => k === i ? x.removeAttribute('tabindex') : x.setAttribute('tabindex', '-1')); });
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    };
    const play = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => show(i + 1), 6000); };
    hero.addEventListener('click', e => { const t = e.target.closest('[data-tab]'); if (t) { show(+t.dataset.tab); play(); } });
    $('.hero-tabs', hero).addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { show(i + (e.key === 'ArrowRight' ? 1 : -1)); tabs[i].focus(); play(); } });
    hero.addEventListener('mouseenter', () => { clearInterval(timer); hero.classList.add('paused'); });
    hero.addEventListener('mouseleave', () => { hero.classList.remove('paused'); play(); });
    hero.addEventListener('focusin', () => { clearInterval(timer); hero.classList.add('paused'); });
    let x0 = null; hero.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, {passive: true});
    hero.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { show(i + (dx < 0 ? 1 : -1)); play(); } x0 = null; });
    play();
  }

  // ================================================================ menu page
  const q = $('#q');
  if (q) {
    q.addEventListener('input', () => {
      const v = q.value.trim().toLowerCase(); let any = false;
      $$('.msec').forEach(sec => { let n = 0; $$('.pc', sec).forEach(c => { const ok = !v || c.textContent.toLowerCase().includes(v); c.hidden = !ok; if (ok) n++; }); sec.hidden = !n; any ||= !!n; });
      $('#empty').hidden = any;
    });
    const links = $$('[data-cat]');
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; links.forEach(l => l.classList.toggle('on', l.dataset.cat === e.target.id)); const chip = $(`.chips [data-cat="${e.target.id}"]`); chip?.parentElement.scrollTo({left: chip.offsetLeft - 16, behavior: 'smooth'}); }), {rootMargin: '-35% 0px -60% 0px'});
    $$('.msec').forEach(s => io.observe(s));
  }

  // ================================================================ nearest
  function near() {
    const msg = $('#near-msg');
    if (!navigator.geolocation) { msg.textContent = 'Location isn’t available on this device. Choose a restaurant below.'; return; }
    msg.textContent = 'Finding the nearest restaurant…';
    navigator.geolocation.getCurrentPosition(({coords: c}) => {
      const k = Math.cos(c.latitude * Math.PI / 180), km = s => Math.hypot(s.coords[0] - c.latitude, (s.coords[1] - c.longitude) * k) * 111;
      const sorted = [...STORES].sort((a, b) => km(a) - km(b)), n = sorted[0], mi = km(n) * .621;
      msg.textContent = `${n.name} is closest, about ${mi < 10 ? mi.toFixed(1) : Math.round(mi)} miles away.`;
      const list = $('#loc-list'); sorted.forEach(s => list.append($(`[data-slug="${s.slug}"]`, list)));
      setStore(n.slug);
    }, () => { msg.textContent = 'Location access was blocked. Choose a restaurant below.'; }, {timeout: 8000});
  }

  // ================================================================ catering form
  const form = $('#cater');
  if (form) {
    const d = new Date(Date.now() + 86400000); form.date.min = d.toISOString().slice(0, 10);
    const msgs = {name: 'Enter your name.', phone: 'Enter a 10-digit phone number.', email: 'Enter an email like name@example.com.', date: 'Choose a date from tomorrow onward.', guests: 'Enter between 5 and 1,000 guests.'};
    const check = el => { let ok = el.checkValidity(); if (el.name === 'phone') ok = ok && el.value.replace(/\D/g, '').length >= 10; el.setAttribute('aria-invalid', String(!ok)); const er = el.parentElement.querySelector('.err'); if (er) er.textContent = ok ? '' : msgs[el.name]; return ok; };
    form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target); });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const bad = $$('[required]', form).filter(el => !check(el)); if (bad.length) { bad[0].focus(); return; }
      const f = Object.fromEntries(new FormData(form));
      const body = `CATERING REQUEST\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nDate: ${f.date}\nGuests: ${f.guests}\nRestaurant: ${f.store}\n${f.mode}\nOccasion: ${f.type}\nDetails: ${f.notes || 'None'}`;
      const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(`Catering request: ${f.type}, ${f.guests} guests, ${f.date}`)}&body=${encodeURIComponent(body)}`;
      form.innerHTML = `<div class="done"><span class="tick">${ic('check')}</span><h3 class="d3">Request ready to send</h3><p class="lead" style="margin:10px auto 20px">Your email app has opened with your request filled in. Press send to finish. <a href="${mail}">Open it again</a></p><a class="btn btn-line" href="${link('catering')}#request">Start a new request</a></div>`;
      location.href = mail;
    });
  }
})();
