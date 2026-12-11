// Peri-Peri Guys — ordering site (layout phase). Built to scale from 2 to 20+ restaurants.
(() => {
  // ------------------------------------------------------------------ data
  const SITE = 'https://periperiguys.com';
  // BASE is the folder the site lives in: '/' on periperiguys.com, '/peri-peri-guys/new/' on the preview.
  const BASE = new URL('.', document.currentScript.src).pathname;
  const loc = k => `${BASE}img/${k}-800.webp`;   // the restaurant's own photos, hosted with the site (fast, and not blocked by periperiguys.com)
  const P = {
    logo: `${BASE}img/logo.webp`, logoHi: `${BASE}img/logo.webp`,
    whole: loc('whole'), wings: loc('wings'), sandwich: loc('sandwich'), skewers: loc('skewers'), bowl: loc('bowl'), tenders: loc('tenders'),
    bogo: loc('bogo'), sides: loc('sides'), shakes: loc('shakes'), store: loc('store'), story: loc('story'), rewards: loc('rewards'), catering: loc('bogo')
  };
  // Every restaurant is one entry here. Adding branch 3…22 means adding rows, not changing the design.
  const STORES = [
    {id: 'hicksville', name: 'Hicksville', address: '285 S Broadway', city: 'Hicksville, NY 11801', phone: '(516) 470-0303', tel: '+15164700303',
     hours: [['Mon', 'Thu', '11:00', '22:00'], ['Fri', 'Sun', '11:00', '23:00']], at: [40.761, -73.520]},
    {id: 'selden', name: 'Selden', address: '263 Middle Country Rd', city: 'Selden, NY 11784', phone: '(631) 320-0444', tel: '+16313200444',
     hours: [['Sun', 'Thu', '11:00', '21:30'], ['Fri', 'Sat', '11:00', '23:30']], at: [40.868, -73.024]}
  ];
  const CATS = [['chicken', 'Chicken', P.whole], ['sandwiches', 'Sandwiches', P.sandwich], ['wings', 'Wings', P.wings], ['platters', 'Platters', P.bogo],
    ['bowls', 'Bowls & Salads', P.bowl], ['sides', 'Sides', P.sides], ['desserts', 'Desserts', null], ['shakes', 'Milkshakes', P.shakes]];
  const MENU = [
    {id: 'bogo', name: '2 Whole Chickens BOGO', cat: 'chicken', price: 36.99, img: P.bogo, desc: 'Two whole flame-grilled peri chickens with your choice of sauce.', sauce: 1, deal: 1, best: 1},
    {id: 'king', name: 'The King Chicken Sandwich', cat: 'sandwiches', price: 12.00, img: P.sandwich, desc: 'Grilled chicken breast, American cheese, a hash brown, lettuce, onions and peri mayo.', sauce: 1, best: 1},
    {id: 'wings', name: '20 Peri-Wings', cat: 'wings', price: 28.00, img: P.wings, desc: 'Order one flavor or mix your peri-peri sauces.', sauce: 1, best: 1, deal: 1},
    {id: 'skewers', name: 'Chicken Thigh Skewers', cat: 'chicken', price: 15.00, img: P.skewers, desc: 'Two skewers of boneless, skin-on chicken thighs with a sauce.', sauce: 1, best: 1},
    {id: 'tenders', name: '6 Peri-Crispy Tenders', cat: 'chicken', price: 15.00, img: P.tenders, desc: 'Six fried boneless chicken tenders.', sauce: 1, best: 1},
    {id: 'bowl', name: 'Avocado Chicken Salad Bowl', cat: 'bowls', price: 16.00, img: P.bowl, desc: 'Grilled chicken, rice, avocado, sweet potatoes, tomatoes and red onion.', sauce: 1},
    {id: 'platter2', name: 'Platter for Two', cat: 'platters', price: 32.00, img: P.whole, desc: 'A whole flame-grilled chicken and two sides.', sauce: 1, deal: 1},
    {id: 'mac', name: 'Mac & Cheese', cat: 'sides', price: 7.00, img: P.sides, desc: 'A large side of mac and cheese.'},
    {id: 'tres', name: 'Tres Leches', cat: 'desserts', price: 5.00, img: null, desc: 'A slice of tres leches cake.'},
    {id: 'vanilla', name: 'Vanilla Deluxe', cat: 'shakes', price: 8.00, img: P.shakes, desc: 'An Italian vanilla milkshake.'}
  ];
  const SAUCES = [['Lemon & Herb', '#F2C230'], ['Mango & Lime', '#F5A524'], ['Mild', '#F26925'], ['Hot', '#D7261E'], ['Very Hot', '#8E1B14']];
  const APPS = {ios: 'https://apps.apple.com/app/id6829070851', android: 'https://play.google.com/store/apps/details?id=com.owner.periperiguys'};
  const TAX = 0.08625;

  // ------------------------------------------------------------------ helpers
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const money = n => `$${n.toFixed(2)}`;
  // Real addresses, the same ones periperiguys.com uses today (Google already ranks them).
  const ROUTES = {home: '', menu: 'menu', deals: 'deals', rewards: 'rewards', locations: 'page/locations', orders: 'orders', account: 'login', catering: 'catering',
    story: 'story', contact: 'contact', careers: 'careers', franchising: 'page/franchising', giftcards: 'gift-cards', nutrition: 'nutrition', terms: 'terms', privacy: 'privacy'};
  const route = decodeURIComponent(location.pathname.slice(BASE.length)).replace(/(index)?(\.html)?\/?$/, '');
  const pathStore = STORES.some(s => s.id === route) ? route : null;
  const page = pathStore ? 'store' : Object.keys(ROUTES).find(k => ROUTES[k] === route) || 'notfound';
  const old = new URLSearchParams(location.search).get('page');   // links from the old ?page= preview
  if (old) location.replace(BASE + (old === 'store' ? new URLSearchParams(location.search).get('id') || 'page/locations' : ROUTES[old] || ''));
  const link = p => BASE + (ROUTES[p] ?? p);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const I = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>', truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    store: '<path d="M4 10v10h16V10"/><path d="M3 10l2-6h14l2 6zM9 20v-6h6v6"/>', pin: '<path d="M12 22s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>', heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>', receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>', down: '<path d="m6 9 6 6 6-6"/>', call: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    fb: '<path d="M14 8h2V5h-2a4 4 0 0 0-4 4v2H8v3h2v7h3v-7h2.2l.8-3h-3V9a1 1 0 0 1 1-1z"/>', ig: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".6"/>', yt: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z"/>', tt: '<path d="M14 4v10.5a3.5 3.5 0 1 1-3-3.5M14 4c.5 2.5 2 4 5 4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', locate: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7"/>',
    repeat: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/>', gift: '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8S10 3 7.5 4 9 8 12 8zm0 0s2-5 4.5-4S15 8 12 8z"/>'
  };
  const ic = (n, c = 'i') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
  const chick = '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M40 10c6 0 12 6 12 14 0 6-3 10-7 12l-4 14c-1 3-4 4-6 2l-3-4-5 6c-2 2-6 1-6-2l1-8-6-1c-3-1-4-5-1-7l8-6c-2-8 5-20 17-20z"/></svg>';
  window.__ppgImg = el => el.replaceWith(Object.assign(document.createElement('span'), {className: 'ph', innerHTML: chick}));
  const sized = (src, w) => src.replace(/-\d+\.webp$/, `-${w}.webp`);
  const photo = (src, alt = '', eager, sizes = '(max-width:600px) 45vw, 300px') => {
    if (!src) return `<span class="ph">${chick}</span>`;
    const set = /-\d+\.webp$/.test(src) ? ` srcset="${[400, 800, 1200].map(w => `${sized(src, w)} ${w}w`).join(', ')}" sizes="${sizes}"` : '';
    return `<img src="${src}"${set} alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}"${eager ? ' fetchpriority="high"' : ''} decoding="async" onerror="__ppgImg(this)">`;
  };
  const store_ = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  // hours / open status in New York time
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const fmt = t => { let [h, m] = t.split(':').map(Number); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return `${h}${m ? ':' + String(m).padStart(2, '0') : ''} ${ap}`; };
  const nyNow = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'}).formatToParts(new Date()).map(x => [x.type, x.value])); return {d: DAYS.indexOf(p.weekday), m: (+p.hour % 24) * 60 + +p.minute}; };
  const today = s => { const {d} = nyNow(); for (const [a, b, o, c] of s.hours) { for (let x = DAYS.indexOf(a); ; x = (x + 1) % 7) { if (x === d) return [o, c]; if (x === DAYS.indexOf(b)) break; } } return null; };
  const status = s => { const t = today(s), {m} = nyNow(); if (t && m >= mins(t[0]) && m < mins(t[1])) return {open: true, text: `Open until ${fmt(t[1])}`}; return {open: false, text: t && m < mins(t[0]) ? `Opens at ${fmt(t[0])}` : 'Closed now'}; };

  // ------------------------------------------------------------------ state
  let mode = store_('ppg4-mode') || 'pickup';
  let storeId = store_('ppg4-store');
  let bag = store_('ppg4-bag') || [];
  let favs = new Set(store_('ppg4-favs') || []);
  const last = store_('ppg4-last');
  const cur = () => STORES.find(s => s.id === storeId);
  const item = id => MENU.find(m => m.id === id);
  const count = () => bag.reduce((n, l) => n + l.q, 0);
  const subtotal = () => bag.reduce((n, l) => n + item(l.id).price * l.q, 0);

  // ------------------------------------------------------------------ layout: header, footer, tab bar
  const hdr = $('#hdr');
  const modeBtn = (m, label, icon) => `<button type="button" class="mode${mode === m ? ' on' : ''}" data-mode="${m}" aria-pressed="${mode === m}">${ic(icon)}<span>${label}</span></button>`;
  function renderHeader() {
    const s = cur();
    const where = cls => `<button class="where ${cls}" type="button" data-act="store">${ic('pin')}<span><small>${mode === 'delivery' ? 'Delivering from' : 'Picking up from'}</small>${s ? esc(s.name) : 'Select store'}</span>${ic('down')}</button>`;
    $('#modebar').innerHTML = `<div class="wrap modebar-in"><div class="modes" role="group" aria-label="How do you want your order?">${modeBtn('delivery', 'Delivery', 'truck')}${modeBtn('pickup', 'Pickup', 'store')}</div>${s ? `<button class="where-line" type="button" data-act="store">${ic('pin')}<span>${mode === 'delivery' ? 'Delivery' : 'Pickup'} from <b>${esc(s.name)}</b></span><em>Change</em></button>` : ''}</div>`;
    if (!$('#bucket')) { document.body.insertAdjacentHTML('beforeend', `<button class="bagbtn bucket" id="bucket" type="button" data-act="bag" aria-label="Your bag, ${count()} items" style="--logo:url('${P.logo}')"><span class="bk">${bucketSVG}<i class="bk-logo"></i></span><b>${count()}</b></button>`); dragBucket($('#bucket')); }
    hdr.innerHTML = `<div class="wrap hdr-in">
      <button class="iconbtn burger" type="button" data-act="drawer" aria-label="Open menu">${ic('menu')}</button>
      ${logoHTML()}
      <div class="modes" role="group" aria-label="How do you want your order?">${modeBtn('delivery', 'Delivery', 'truck')}${modeBtn('pickup', 'Pickup', 'store')}</div>
      ${where('')}
      <nav class="hnav" aria-label="Main"><a href="${link('menu')}"${page === 'menu' ? ' aria-current="page"' : ''}>Menu</a>${[['deals', 'Deals'], ['rewards', 'Rewards'], ['locations', 'Locations']].map(([p, t]) => `<a href="${link(p)}"${page === p || (p === 'locations' && page === 'store') ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      <div class="hdr-end">
        ${page === 'menu' ? `<label class="hsearch"><span class="sr">Search the menu</span>${ic('search')}<input id="q" type="search" placeholder="Search the menu" autocomplete="off"></label>` : ''}
        ${page === 'menu' ? `<button class="iconbtn sbtn" type="button" data-act="search" aria-label="Search the menu">${ic('search')}</button>` : ''}
        <button class="bagbtn" type="button" data-act="bag" aria-label="Your bag, ${count()} items">${ic('bag')}<b>${count()}</b></button>
        <a class="btn btn-brand signin" href="${link('account')}">Login</a>
      </div></div>`;
  }
  $('#ftr').innerHTML = `<div class="wrap ftr-in">
    <div class="ftr-brand">${logoHTML()}
      <div class="social">${[['fb', 'Facebook', 'https://www.facebook.com/periperiguysny'], ['ig', 'Instagram', 'https://www.instagram.com/periperiguys/'], ['tt', 'TikTok', 'https://www.tiktok.com/@periperiguys']].map(([i, t, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${t}">${ic(i)}</a>`).join('')}</div></div>
    <nav class="ftr-links" aria-label="Footer">${[['Store locator', 'locations'], ['Track order', 'orders'], ['Catering', 'catering'], ['Franchising', 'franchising'], ['Our story', 'story'], ['Contact us', 'contact'], ['Terms & conditions', 'terms'], ['Privacy policy', 'privacy']].map(([t, p]) => `<a href="${link(p)}">${t}</a>`).join('')}</nav>
    <div class="apps apps-col">${appBadges()}</div></div>
    <div class="wrap ftr-end"><span>© ${new Date().getFullYear()} Peri-Peri Guys USA LLC. All rights reserved.</span><span>Zabiha Halal · Long Island, New York</span></div>`;
  function appBadges() {
    return `<a class="appb" href="${APPS.ios}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7a4.6 4.6 0 0 0-3.6-2c-1.5-.2-3 .9-3.7.9s-2-.9-3.3-.8a4.9 4.9 0 0 0-4.1 2.5c-1.8 3-.5 7.6 1.3 10 .8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8 2.2-1.2 3-2.4a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.6-4.2zM14 5.3A4.2 4.2 0 0 0 15 2a4.3 4.3 0 0 0-2.8 1.4 4 4 0 0 0-1 3.1A3.6 3.6 0 0 0 14 5.3z"/></svg><span><small>Download on the</small>App Store</span></a>
      <a class="appb" href="${APPS.android}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34A853" d="M4 2.5 14 12 4 21.5c-.5-.3-.8-.8-.8-1.5V4c0-.7.3-1.2.8-1.5z"/><path fill="#FBBC04" d="m17.5 8.6-3.5 3.4 3.5 3.4 3.2-1.8c1-.6 1-2.4 0-3z"/><path fill="#EA4335" d="M14 12 4 21.5c.4.3 1 .3 1.6 0l11.9-6.1z"/><path fill="#4285F4" d="M14 12 17.5 8.6 5.6 2.5C5 2.2 4.4 2.2 4 2.5z"/></svg><span><small>Get it on</small>Google Play</span></a>`;
  }
  $('#tabbar').innerHTML = [['home', 'Home', 'home'], ['menu', 'Menu', 'menu'], ['receipt', 'Orders', 'orders'], ['star', 'Rewards', 'rewards'], ['user', 'Account', 'account']]
    .map(([i, t, p]) => `<a href="${link(p)}"${page === p ? ' aria-current="page"' : ''}>${ic(i)}<span>${t}</span></a>`).join('');

  // ------------------------------------------------------------------ shared pieces
  const title = (t, more) => `<div class="sec-h"><h2>${t}</h2>${more ? `<a class="more" href="${more[1]}">${more[0]}</a>` : ''}</div>`;
  const addBtn = m => `<button class="add" type="button" data-add="${m.id}" aria-label="Add ${esc(m.name)}">${ic('plus')}<span>Add</span></button>`;
  const favBtn = m => `<button class="fav${favs.has(m.id) ? ' on' : ''}" type="button" data-fav="${m.id}" aria-pressed="${favs.has(m.id)}" aria-label="Save ${esc(m.name)} to favorites">${ic('star')}</button>`;
  function logoHTML() { return `<a class="logo lockup" href="${BASE}" aria-label="Peri-Peri Guys home" style="--logo:url('${P.logoHi}')"><i class="lg-r"></i><i class="lg-w"></i></a>`; }
  const bucketSVG = `<svg viewBox="0 0 56 56" aria-hidden="true"><ellipse cx="28" cy="53" rx="17" ry="2.5" fill="#000" opacity=".14"/><path d="M6 12h44l-5 37.5c-.3 2-7.6 3.5-17 3.5s-16.7-1.5-17-3.5z" fill="#F26A21"/><path d="M44.4 12h5.6l-5 37.5c-.2 1.3-3.4 2.4-8.2 3 4.1-.9 6.4-1.9 6.6-3z" fill="#D9551A"/><rect x="4" y="8" width="48" height="6" rx="3" fill="#fff"/></svg>`;
  // Floating bucket: drag it anywhere, it glides to the nearest side. Transform-only, so it stays smooth.
  function dragBucket(el) {
    if (!el) return;
    const M = 12, size = () => el.offsetWidth || 56;
    let pos = store_('ppg4-bucket') || {side: 'r', y: .58}, x = 0, y = 0, sx, sy, ox, oy, moved = false, id = null, raf = 0;
    const bounds = () => { const top = (document.getElementById('hdr')?.getBoundingClientRect().bottom || 60) + 8, tb = document.getElementById('tabbar'), bottom = (tb && tb.offsetHeight ? tb.getBoundingClientRect().top : innerHeight) - size() - 8; return [top, Math.max(top, bottom)]; };
    const put = () => { raf = 0; el.style.transform = `translate3d(${x}px,${y}px,0)`; };
    const place = (anim) => { const [t, b] = bounds(); x = pos.side === 'l' ? M : innerWidth - size() - M; y = Math.min(b, Math.max(t, pos.y * innerHeight)); el.classList.toggle('glide', !!anim); put(); };
    place(false); requestAnimationFrame(() => el.classList.add('ready'));
    addEventListener('resize', () => place(false), {passive: true});
    el.addEventListener('pointerdown', e => { if (e.button) return; id = e.pointerId; moved = false; sx = e.clientX; sy = e.clientY; ox = x; oy = y; el.classList.remove('glide'); });
    el.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (!moved && Math.hypot(dx, dy) < 6) return; if (!moved) { moved = true; el.setPointerCapture(id); el.classList.add('drag'); } x = ox + dx; y = oy + dy; if (!raf) raf = requestAnimationFrame(put); });
    const end = e => { if (e.pointerId !== id) return; id = null; el.classList.remove('drag'); if (!moved) return; const [t, b] = bounds(); pos = {side: x + size() / 2 < innerWidth / 2 ? 'l' : 'r', y: Math.min(b, Math.max(t, y)) / innerHeight}; save('ppg4-bucket', pos); place(true); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    el.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  }
  const card = m => `<article class="card">
      <button class="card-hit" type="button" data-open="${m.id}" aria-label="${esc(m.name)}, ${money(m.price)}"></button>
      <div class="card-top"><h3>${esc(m.name)}</h3>${favBtn(m)}</div>
      <span class="card-img">${photo(m.img, '')}</span>
      <button class="dealbar" type="button" data-add="${m.id}" aria-label="Add ${esc(m.name)}, ${money(m.price)}"><span>${money(m.price)}</span><span>Add</span></button></article>`;
  const best = m => `<article class="best">
      <span class="flag">${money(m.price)}</span><button class="card-hit" type="button" data-open="${m.id}" aria-label="${esc(m.name)}, ${money(m.price)}"></button>
      <h3>${esc(m.name)}</h3><span class="card-img">${photo(m.img, '')}</span>
      <button class="btn btn-brand btn-block" type="button" data-add="${m.id}">Add to bag</button></article>`;
  const catTile = ([id, name, im]) => `<a class="cat" href="${link('menu')}#${id}"><span class="cat-img">${photo(im, '', false, '110px')}</span><b>${name}</b></a>`;
  const rail = (id, html, cls = '') => `<div class="rail-wrap"><button class="rail-btn prev" type="button" data-rail="${id}" data-dir="-1" aria-label="Scroll back">${ic('left')}</button>
      <div class="rail ${cls}" id="${id}">${html}</div><button class="rail-btn next" type="button" data-rail="${id}" data-dir="1" aria-label="Scroll forward">${ic('right')}</button></div>`;
  const storeRow = (s, i) => { const st = status(s); return `<li><button type="button" class="srow${s.id === storeId ? ' on' : ''}" data-pick="${s.id}">
      <span class="srow-main"><b>${esc(s.name)}</b><span>${esc(s.address)}, ${esc(s.city)}</span><span class="st${st.open ? ' open' : ''}"><i></i>${st.text}</span></span>
      <span class="srow-end"><span class="dist" data-dist="${s.id}"></span><span class="pick">${s.id === storeId ? 'Selected' : 'Select'}</span></span></button></li>`; };

  // ------------------------------------------------------------------ pages
  const pages = {
    home() {
      const stories = [['New', 'The King', P.sandwich, link('menu') + '#sandwiches'], ['Deal', 'BOGO chicken', P.bogo, link('menu') + '#chicken'], ['Hot', 'Peri-Wings', P.wings, link('menu') + '#wings'],
        ['Groups', 'Catering', P.catering, link('catering')], ['App', 'Rewards', P.rewards, link('rewards')], ['Fresh', 'Bowls', P.bowl, link('menu') + '#bowls'], ['Sweet', 'Shakes', P.shakes, link('menu') + '#shakes'], ['Story', '500 years', P.story, link('story')]];
      const banners = [
        ['dark', 'Limited-time deal', '2 whole chickens. 1 price.', 'Buy one whole flame-grilled peri chicken, get one free.', '$36.99', P.bogo, 'bogo'],
        ['brand', 'Fan favorite', 'The King is here.', 'Grilled chicken, American cheese, a hash brown and peri mayo.', '$12.00', P.sandwich, 'king'],
        ['cream', 'Feeding a crowd?', 'Catering for 10 to 1,000.', 'Whole chickens, platters and sides for office lunches and parties.', '', P.catering, '']
      ];
      const s = cur();
      return `
      <h1 class="sr">Peri-Peri Guys: flame-grilled, Zabiha Halal peri-peri chicken in Hicksville and Selden, Long Island, NY</h1>
      <section class="stories" aria-label="What’s new"><div class="wrap">${rail('st', stories.map(([tag, t, im, h]) => `<a class="story" href="${h}"><span class="story-img">${photo(im, '', false, '150px')}</span><span class="story-txt">${t}</span></a>`).join(''), 'rail-stories')}</div></section>

      <section class="wrap hero" aria-roledescription="carousel" aria-label="Offers" id="hero">
        <div class="hero-track">${banners.map(([c, e, h, p, pr, im, id], k) => `<article class="banner ${c}" aria-roledescription="slide" aria-label="${k + 1} of ${banners.length}">
          <div class="banner-copy"><h2>${h}</h2>${k === 0 ? `<div class="cd" aria-label="Deal ends soon">${['Days', 'Hours', 'Mins', 'Secs'].map((u, j) => `${j ? '<i>:</i>' : ''}<span><b data-cd="${j}">00</b><small>${u}</small></span>`).join('')}</div>` : `<p>${p}</p>`}${pr ? `<span class="bprice">${pr}</span>` : ''}
            <div class="banner-cta">${id ? `<button class="btn ${c === 'brand' ? 'btn-ink' : 'btn-brand'}" type="button" data-add="${id}">${pr ? `Order for ${pr}` : 'Order now'}</button>` : `<a class="btn btn-brand" href="${link('catering')}">Request catering</a>`}<a class="btn btn-line see" href="${link('menu')}">See menu</a></div></div>
          <div class="banner-img">${photo(im, '', k === 0, '(max-width:920px) 100vw, 680px')}</div></article>`).join('')}</div>
        <div class="hero-dots">${banners.map((_, k) => `<button type="button" data-slide="${k}" aria-label="Offer ${k + 1}"${k ? '' : ' aria-current="true"'}></button>`).join('')}</div>
      </section>

      <section class="wrap hey" aria-label="Your order">${(() => {
        if (last) return `<span class="hey-ic">${ic('repeat')}</span><div class="hey-copy"><h2>Hey, there!</h2><p>Your go-to order is waiting.</p></div><button class="btn btn-brand" type="button" data-act="reorder">Reorder</button>`;
        if (s) { const st = status(s); return `<span class="hey-ic">${ic('store')}</span><div class="hey-copy"><small>${mode === 'delivery' ? 'Delivering from' : 'Ordering from'}</small><h2>${esc(s.name)}</h2><p><i class="dot${st.open ? ' on' : ''}"></i>${st.text}</p></div><button class="btn btn-brand" type="button" data-act="menu">Start order</button>`; }
        return `<span class="hey-ic">${ic('pin')}</span><div class="hey-copy"><h2>Hey, there!</h2><p>Pick a store to see times and prices.</p></div><button class="btn btn-brand" type="button" data-act="store">Select store</button>`;
      })()}</section>

      <section class="wrap sec" aria-labelledby="h-explore">${title('<span id="h-explore">Explore the menu</span>', ['View all', link('menu')])}${rail('cats', CATS.map(catTile).join(''), 'rail-cats')}</section>

      <section class="wrap sec" id="rewards"><div class="promo-band">
        <div class="pb-copy"><h2>Earn free food on every order.</h2><p>Join free, collect points every time you order and unlock app-only deals.</p><div class="banner-cta"><a class="btn btn-brand" href="${link('account')}">Join now</a><a class="btn btn-line-w" href="${link('rewards')}">How it works</a></div></div>
        <div class="pb-img">${photo(P.rewards, '', false, '(max-width:920px) 100vw, 600px')}<span class="coin c1">+50</span><span class="coin c2">${ic('star')}</span></div></div></section>

      <section class="wrap sec" aria-labelledby="h-best">${title('<span id="h-best">Best sellers</span>', ['View all', link('menu')])}${rail('best', MENU.filter(m => m.best).map(best).join(''), 'rail-best')}</section>
      <section class="wrap sec" id="deals" aria-labelledby="h-deals">${title('<span id="h-deals">Top deals</span>', ['All deals', link('deals')])}<div class="grid4">${MENU.filter(m => m.deal).concat(MENU.filter(m => m.id === 'tenders')).map(card).join('')}</div></section>

      <section class="wrap sec" id="find" aria-labelledby="h-find">${title('<span id="h-find">Find a store</span>', ['All locations', link('locations')])}
        <div class="finder"><div class="finder-l">
          <div class="fsearch"><label><span class="sr">City or ZIP code</span>${ic('search')}<input type="search" placeholder="City or ZIP code" id="fq" autocomplete="postal-code"></label><button class="btn btn-ink" type="button" data-act="near">${ic('locate')} Near me</button></div>
          <ul class="slist" id="flist">${STORES.map(storeRow).join('')}</ul>
          <p class="fnote">${STORES.length} restaurants on Long Island. More opening soon.</p></div>
          <div class="finder-map" aria-hidden="true"><div class="map-grid"></div>${STORES.map((s, k) => `<span class="mpin" style="left:${18 + k * 52}%;top:${42 - k * 14}%">${ic('pin')}<b>${esc(s.name)}</b></span>`).join('')}</div></div></section>

      <section class="wrap sec"><div class="app-band"><div class="ab-copy"><h2>Your shortcut to Peri-Peri Guys deals</h2><p>Order ahead, track your order and earn rewards in the app.</p><div class="apps">${appBadges()}</div></div>
        <div class="ab-phone" aria-hidden="true"><div class="ab-screen"><b>PERI-PERI <i>GUYS</i></b><span class="ab-seg"><i>Delivery</i><i>Pickup</i></span><span class="ab-hero">${photo(P.bogo, '')}</span><span class="ab-row"></span><span class="ab-row s"></span></div></div></div></section>`;
    },

    menu() {
      return `<div class="catbar" id="catbar"><div class="wrap">${rail('mcats', CATS.map(([id, n, im]) => `<a href="#${id}" data-cat="${id}"><span class="ci">${photo(im, '')}</span>${n}</a>`).join(''), 'rail-mcats')}</div></div>
      <h1 class="sr">Peri-Peri Guys menu: peri-peri chicken, wings, sandwiches and more</h1><div class="wrap order-layout">
        <div class="menu-col">
          <div class="msearch"><label><span class="sr">Search the menu</span>${ic('search')}<input id="q2" type="search" placeholder="Search the menu" autocomplete="off"></label></div>
          ${CATS.map(([id, n]) => { const items = MENU.filter(m => m.cat === id); return `<section class="msec" id="${id}" aria-labelledby="h-${id}">${title(`<span id="h-${id}">${n}</span>`)}<div class="grid3">${items.map(card).join('')}</div></section>`; }).join('')}
          <p class="empty" id="empty" hidden>No dishes match your search.</p>
          <p class="fine">Prices and availability can change by restaurant. Taxes calculated at checkout.</p>
        </div>
        <aside class="order-panel" aria-label="Your order"><div class="op" id="op"></div></aside>
      </div>`;
    }
  };


  // ------------------------------------------------------------------ more pages (same KFC system)
  const EMAIL = 'info@periperiguys.com';
  const hoursRows = s => s.hours.map(([a, b, o, c]) => `<div><dt>${a === b ? a : `${a}–${b}`}</dt><dd>${fmt(o)} – ${fmt(c)}</dd></div>`).join('');
  const maps = s => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${s.address}, ${s.city}`)}`;
  const pageHero = (h, p, im, cta = '', tone = 'dark') => `<section class="wrap phero"><div class="banner ${tone}">
      <div class="banner-copy"><h1>${h}</h1><p>${p}</p>${cta ? `<div class="banner-cta">${cta}</div>` : ''}</div>
      <div class="banner-img">${photo(im, '', true, '(max-width:920px) 100vw, 680px')}</div></div></section>`;
  const how = items => `<ol class="how">${items.map(([t, d], k) => `<li><b class="how-n">${k + 1}</b><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;
  const info = items => `<div class="info">${items.map(([i, t, d]) => `<article><span class="info-ic">${ic(i)}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>`;
  const faq = items => `<div class="faq">${items.map(([q, a]) => `<details><summary>${q}${ic('down')}</summary><p>${a}</p></details>`).join('')}</div>`;
  const field = (label, name, type = 'text', extra = '') => `<label class="field"><span>${label}</span>${type === 'textarea' ? `<textarea name="${name}" rows="4" ${extra}></textarea>` : type === 'select' ? `<select name="${name}" ${extra}>${STORES.map(s => `<option>${esc(s.name)}</option>`).join('')}</select>` : `<input type="${type}" name="${name}" ${extra}>`}</label>`;
  const form = (id, fields, button) => `<form class="pform" data-form="${id}" novalidate><div class="pform-grid">${fields}</div><button class="btn btn-brand btn-lg" type="submit">${button}</button><p class="fine">Layout preview: sending goes live with the ordering system.</p></form>`;
  const locCard = s => { const st = status(s); return `<article class="loc"><div class="loc-h"><h3>${esc(s.name)}</h3><span class="st${st.open ? ' open' : ''}"><i></i>${st.text}</span></div>
      <p>${esc(s.address)}<br>${esc(s.city)}</p><p><a class="tel" href="tel:${s.tel}">${ic('call')} ${s.phone}</a><span class="dist" data-dist="${s.id}"></span></p>
      <div class="loc-cta"><button class="btn btn-brand" type="button" data-order-at="${s.id}">Order here</button><a class="btn btn-line" href="${link(s.id)}">Store details</a></div></article>`; };
  const appStrip = () => `<section class="wrap sec"><div class="app-band"><div class="ab-copy"><h2>Your shortcut to Peri-Peri Guys deals</h2><p>Order ahead, track your order and earn rewards in the app.</p><div class="apps">${appBadges()}</div></div>
      <div class="ab-phone" aria-hidden="true"><div class="ab-screen"><b>PERI-PERI <i>GUYS</i></b><span class="ab-seg"><i>Delivery</i><i>Pickup</i></span><span class="ab-hero">${photo(P.bogo, '')}</span><span class="ab-row"></span><span class="ab-row s"></span></div></div></div></section>`;

  Object.assign(pages, {
    deals() {
      const deals = MENU.filter(m => m.deal);
      return pageHero('Deals', 'Limited-time offers and bundles from your Peri-Peri Guys. Prices can change by restaurant.', P.bogo, `<a class="btn btn-brand" href="${link('menu')}">Order now</a>`) + `
      <section class="wrap sec" aria-labelledby="h-d1">${title('<span id="h-d1">Top deals</span>')}<div class="grid4">${deals.map(card).join('')}</div></section>
      <section class="wrap sec"><div class="promo-band"><div class="pb-copy"><h2>App-only deals with Rewards.</h2><p>Members get offers you won’t see anywhere else. Joining is free.</p><div class="banner-cta"><a class="btn btn-brand" href="${link('account')}">Join now</a><a class="btn btn-line-w" href="${link('rewards')}">How it works</a></div></div><div class="pb-img">${photo(P.rewards, '', false, '(max-width:920px) 100vw, 600px')}</div></div></section>
      <section class="wrap sec" aria-labelledby="h-d2">${title('<span id="h-d2">Feeding a crowd?</span>', ['Catering', link('catering')])}${info([['gift', 'Whole chicken bundles', 'Flame-grilled whole chickens with sides for the table.'], ['store', 'Office lunches', 'Platters for the team, ready for pickup or delivery.'], ['star', 'Parties & game day', 'Wings and sharing platters for every size of group.']])}</section>`;
    },

    rewards() {
      return pageHero('Order. Earn. Eat.', 'Join Peri-Peri Guys Rewards, earn points when you order online and trade them for food.', P.rewards, `<a class="btn btn-brand" href="${link('account')}">Join now</a><a class="btn btn-line see" href="${link('account')}">Sign in</a>`) + `
      <section class="wrap sec" aria-labelledby="h-r1">${title('<span id="h-r1">How it works</span>')}${how([['Join', 'Create your free account in the app or on this site.'], ['Earn', 'Collect points every time you order online at any Peri-Peri Guys.'], ['Redeem', 'Trade your points for food you love.']])}</section>
      <section class="wrap sec" aria-labelledby="h-r2">${title('<span id="h-r2">Member perks</span>')}${info([['gift', 'App-only deals', 'Offers for members, straight to your phone.'], ['repeat', 'One-tap reorder', 'Your go-to order saved and ready.'], ['clock', 'Skip the line', 'Order ahead and pick up when it’s ready.']])}</section>
      ${appStrip()}
      <section class="wrap sec" aria-labelledby="h-r3">${title('<span id="h-r3">Questions</span>')}${faq([['Where can I see my points?', 'Sign in to your Peri-Peri Guys account in the app or on this site to see your points and rewards.'], ['Do points work at every restaurant?', 'Yes. Sign in when you order online at any Peri-Peri Guys to collect points on your account.'], ['Can I order in the app?', 'Yes. Download the Peri-Peri Guys app to order pickup or delivery.']])}</section>`;
    },

    locations() {
      return `<section class="wrap phero-s"><h1>Find a store</h1><p>${STORES.length} restaurants on Long Island. More opening soon.</p>
        <div class="fsearch fsearch-lg"><label><span class="sr">City or ZIP code</span>${ic('search')}<input type="search" placeholder="City or ZIP code" id="fq" autocomplete="postal-code"></label><button class="btn btn-ink" type="button" data-act="near">${ic('locate')} Near me</button></div></section>
      <section class="wrap loc-layout"><div class="loc-list" id="flist">${STORES.map(s => `<div class="loc-item">${locCard(s)}</div>`).join('')}</div>
        <div class="finder-map loc-map" aria-hidden="true"><div class="map-grid"></div>${STORES.map((s, k) => `<span class="mpin" style="left:${18 + k * 52}%;top:${42 - k * 14}%">${ic('pin')}<b>${esc(s.name)}</b></span>`).join('')}</div></section>
      <section class="wrap sec"><div class="hey"><div class="hey-img">${photo(P.store, '')}</div><div class="hey-copy"><h2>Want a Peri-Peri Guys near you?</h2><p>We’re growing. Find out about opening a restaurant.</p></div><a class="btn btn-brand" href="${link('franchising')}">Franchising</a></div></section>`;
    },

    store() {
      const s = STORES.find(x => x.id === pathStore) || STORES[0];
      const st = status(s), tdy = today(s);
      return `<nav class="wrap crumbs" aria-label="Breadcrumb"><a href="${link('locations')}">Locations</a>${ic('right')}<span aria-current="page">${esc(s.name)}</span></nav>
      <section class="wrap phero"><div class="banner dark"><div class="banner-copy"><h1>Peri-Peri Guys ${esc(s.name)}</h1>
        <p>${esc(s.address)}, ${esc(s.city)}</p><span class="st big${st.open ? ' open' : ''}"><i></i>${st.text}</span>
        <div class="banner-cta"><button class="btn btn-brand" type="button" data-order-at="${s.id}">Order pickup</button><a class="btn btn-line-w" href="tel:${s.tel}">${ic('call')} Call</a></div></div>
        <div class="banner-img">${photo(P.store, '', true, '(max-width:920px) 100vw, 680px')}</div></div></section>
      <section class="wrap sec store-grid">
        <div class="store-box"><h2>Hours</h2><dl class="hours">${hoursRows(s)}</dl>${tdy ? `<p class="fine">Today: ${fmt(tdy[0])} – ${fmt(tdy[1])} (New York time)</p>` : ''}</div>
        <div class="store-box"><h2>Contact</h2><p>${esc(s.address)}<br>${esc(s.city)}</p><p><a class="tel" href="tel:${s.tel}">${ic('call')} ${s.phone}</a></p>
          <div class="loc-cta"><a class="btn btn-ink" href="${maps(s)}" target="_blank" rel="noopener">${ic('pin')} Directions</a><button class="btn btn-line" type="button" data-order-at="${s.id}" data-mode-set="delivery">Delivery</button></div></div>
        <div class="store-box"><h2>Good to know</h2><ul class="ticks"><li>Zabiha Halal chicken</li><li>Dine in, pickup and delivery</li><li>Catering for groups</li><li>Order ahead in the app</li></ul></div>
      </section>
      <section class="wrap sec" aria-labelledby="h-pop">${title(`<span id="h-pop">Popular at ${esc(s.name)}</span>`, ['Full menu', link('menu')])}${rail('pop', MENU.filter(m => m.best).map(best).join(''), 'rail-best')}</section>
      <section class="wrap sec" aria-labelledby="h-oth">${title('<span id="h-oth">Other locations</span>', ['All locations', link('locations')])}<div class="loc-list">${STORES.filter(x => x !== s).map(x => `<div class="loc-item">${locCard(x)}</div>`).join('')}</div></section>`;
    },

    orders() {
      return `<section class="wrap phero-s"><h1>Your orders</h1><p>Track an order or order your favorites again.</p></section>
      <section class="wrap two-col">
        <div class="store-box"><h2>Track an order</h2><p class="fine">Use the order number from your confirmation text or email.</p>
          ${form('track', field('Order number', 'order', 'text', 'placeholder="e.g. PPG-10482" required') + field('Phone number', 'phone', 'tel', 'placeholder="(516) 555-0123" autocomplete="tel" required'), 'Track order')}</div>
        <div class="store-box"><h2>Recent orders</h2>${last ? `<ul class="op-list">${last.map(l => { const m = item(l.id); return `<li><span class="op-img">${photo(m.img, '', false, '60px')}</span><span class="op-main"><b>${esc(m.name)}</b>${l.s !== null && l.s !== undefined ? `<small>${SAUCES[l.s][0]} sauce</small>` : ''}</span><b>× ${l.q}</b></li>`; }).join('')}</ul><button class="btn btn-brand btn-block" type="button" data-act="reorder">${ic('repeat')} Reorder</button>`
          : `<div class="op-empty"><span class="op-bag">${ic('receipt')}</span><b>No orders yet</b><p>Your past orders will show here after you check out.</p><a class="btn btn-brand" href="${link('menu')}">Start an order</a></div>`}</div>
      </section>
      <section class="wrap sec" aria-labelledby="h-st">${title('<span id="h-st">What happens next</span>')}${how([['Order received', 'Your restaurant gets your order straight away.'], ['Being prepared', 'Your chicken is flame-grilled to order.'], ['Ready', 'Pick it up, or your driver is on the way.']])}</section>`;
    },

    account() {
      return `<section class="wrap acc">
        <div class="acc-card"><h1>Welcome</h1><p class="fine">Sign in to earn points, save favorites and reorder in one tap.</p>
          <div class="seg2" role="tablist" aria-label="Account"><button type="button" role="tab" data-tab="in" aria-pressed="true" aria-selected="true">Sign in</button><button type="button" role="tab" data-tab="up" aria-pressed="false" aria-selected="false">Create account</button></div>
          <div data-pane="in">${form('signin', field('Mobile number', 'phone', 'tel', 'placeholder="(516) 555-0123" autocomplete="tel" required'), 'Send code')}</div>
          <div data-pane="up" hidden>${form('signup', field('First name', 'first', 'text', 'autocomplete="given-name" required') + field('Last name', 'last', 'text', 'autocomplete="family-name"') + field('Mobile number', 'phone', 'tel', 'autocomplete="tel" required') + field('Email', 'email', 'email', 'autocomplete="email"'), 'Create account')}</div>
        </div>
        <div class="acc-side"><h2>Why join?</h2>${info([['star', 'Earn points', 'On every online order.'], ['gift', 'Member deals', 'App-only offers.'], ['repeat', 'Fast reorder', 'Your favorites, one tap away.']])}</div>
      </section>`;
    },

    catering() {
      return pageHero('Feed the whole crew.', 'Whole flame-grilled chickens, sharing platters and sides for office lunches, birthdays and game day. Tell us about your event and we’ll get back to you with a plan.', P.catering, `<a class="btn btn-brand" href="#cater-form">Request catering</a>`) + `
      <section class="wrap sec" aria-labelledby="h-c1">${title('<span id="h-c1">Perfect for</span>')}<div class="occ">${[[P.sandwich, 'Office lunches'], [P.whole, 'Family gatherings'], [P.wings, 'Game day'], [P.bogo, 'Parties']].map(([im, t]) => `<article class="occ-card"><span class="card-img">${photo(im, '', false, '(max-width:600px) 50vw, 300px')}</span><h3>${t}</h3></article>`).join('')}</div></section>
      <section class="wrap sec" aria-labelledby="h-c2">${title('<span id="h-c2">How it works</span>')}${how([['Tell us about it', 'Date, number of guests and your nearest restaurant.'], ['We plan it', 'We come back to you with a menu and a quote.'], ['Enjoy', 'Pick it up hot, or we bring it to you.']])}</section>
      <section class="wrap sec" id="cater-form" aria-labelledby="h-c3">${title('<span id="h-c3">Request catering</span>')}<div class="store-box">
        ${form('catering', field('Full name', 'name', 'text', 'autocomplete="name" required') + field('Phone', 'phone', 'tel', 'autocomplete="tel" required') + field('Email', 'email', 'email', 'autocomplete="email" required') + field('Event date', 'date', 'date', 'required') + field('Number of guests', 'guests', 'number', 'min="5" placeholder="e.g. 25"') + field('Restaurant', 'store', 'select') + `<div class="span2">${field('Tell us about your event', 'notes', 'textarea')}</div>`, 'Send request')}</div></section>`;
    },

    story() {
      const ch = [['15th century', 'The sauce has a 500-year history', 'The African Bird’s Eye chili traveled from Mozambique to Portuguese kitchens in the 15th century, spreading through South Africa and Europe. That journey lives in every bottle of Peri-Peri Guys sauce.', P.story],
        ['2020', 'How it started', 'Hafeez Raja moved from Glasgow to New York and couldn’t find peri-peri up to his standards, so he started shipping ingredients from the UK. A pick-up soccer game introduced him to Greg Raposo, a New York native of Portuguese descent, and their partnership launched in 2020.', P.store],
        ['Day one', 'The 24-hour commitment', 'Every bird is organic, steroid-free and Zabiha Halal, marinated over 24 hours before it ever sees the flame. That standard was set on day one and hasn’t moved since.', P.whole],
        ['2022', 'Long Island took notice', 'The Hicksville location earned a spot on Newsday’s Top 100 Restaurants list, and in 2022 State Senator Kevin Thomas presented the founder with the New York State Empire Award.', P.bogo]];
      return pageHero('A sauce 500 years in the making.', 'Peri-Peri Guys is the result of a centuries-old culinary journey, an unlikely friendship and a stubborn refusal to settle for anything less than the world’s best peri-peri sauce.', P.story) + `
      <section class="wrap sec"><dl class="facts"><div><dt>500</dt><dd>years of peri-peri history</dd></div><div><dt>24+</dt><dd>hours marinated</dd></div><div><dt>2020</dt><dd>founded on Long Island</dd></div><div><dt>Top 100</dt><dd>Newsday restaurants</dd></div></dl></section>
      <section class="wrap sec chapters">${ch.map(([w, t, p, im], k) => `<article class="chap${k % 2 ? ' flip' : ''}"><span class="chap-img">${photo(im, '', false, '(max-width:920px) 100vw, 560px')}</span><div class="chap-copy"><span class="chap-when">${w}</span><h2>${t}</h2><p>${p}</p></div></article>`).join('')}</section>
      <section class="wrap sec" aria-labelledby="h-f">${title('<span id="h-f">The founders</span>')}<div class="people">
        <article><span class="ini">HR</span><h3>Hafeez Raja</h3><b>From Glasgow to New York</b><p>Couldn’t find peri-peri up to his standards in New York, so he started shipping ingredients from the UK.</p></article>
        <article><span class="ini">GR</span><h3>Greg Raposo</h3><b>New York native, Portuguese descent</b><p>Met Hafeez at a pick-up soccer game, and their partnership launched Peri-Peri Guys in 2020.</p></article></div></section>
      <section class="wrap sec" aria-labelledby="h-a">${title('<span id="h-a">Recognition</span>')}${info([['star', 'Newsday Top 100', 'Hicksville earned a spot on Newsday’s Top 100 Restaurants list.'], ['gift', 'NY State Empire Award', 'Presented to the founder by State Senator Kevin Thomas in 2022.']])}</section>`;
    },

    contact() {
      return `<section class="wrap phero-s"><h1>Contact us</h1><p>Questions, feedback or a big order? Call your restaurant or send us a message.</p></section>
      <section class="wrap loc-list">${STORES.map(s => `<div class="loc-item">${locCard(s)}</div>`).join('')}
        <div class="loc-item"><article class="loc"><div class="loc-h"><h3>Email</h3></div><p>General questions and feedback.</p><p><a class="tel" href="mailto:${EMAIL}">${EMAIL}</a></p><div class="loc-cta"><a class="btn btn-line" href="${link('catering')}#cater-form">Catering request</a></div></article></div></section>
      <section class="wrap sec" aria-labelledby="h-m">${title('<span id="h-m">Send a message</span>')}<div class="store-box">
        ${form('contact', field('Full name', 'name', 'text', 'autocomplete="name" required') + field('Email', 'email', 'email', 'autocomplete="email" required') + field('Phone', 'phone', 'tel', 'autocomplete="tel"') + field('Restaurant', 'store', 'select') + `<div class="span2">${field('Message', 'msg', 'textarea', 'required')}</div>`, 'Send message')}</div></section>`;
    },

    careers() {
      return pageHero('Join the crew.', 'We’re growing across Long Island and looking for people who care about great food and great service.', P.store, `<a class="btn btn-brand" href="${SITE}/careers" target="_blank" rel="noopener">See open roles</a><a class="btn btn-line see" href="${link('contact')}">Ask a question</a>`) + `
      <section class="wrap sec" aria-labelledby="h-w">${title('<span id="h-w">Why Peri-Peri Guys</span>')}${info([['star', 'Food we’re proud of', 'Zabiha Halal chicken, marinated over 24 hours and flame-grilled to order.'], ['repeat', 'A growing brand', 'From Hicksville in 2020 to Selden, and more restaurants on the way.'], ['gift', 'Recognized quality', 'Newsday Top 100 Restaurants and a New York State Empire Award.']])}</section>
      <section class="wrap sec" aria-labelledby="h-r">${title('<span id="h-r">Roles we hire for</span>')}<div class="roles">${[['Crew member', 'Front counter and kitchen'], ['Grill cook', 'Flame-grilled chicken, done right'], ['Shift lead', 'Run the floor on your shift'], ['Restaurant manager', 'Lead a team and a restaurant']].map(([t, d]) => `<a class="role" href="${SITE}/careers" target="_blank" rel="noopener"><span><b>${t}</b><small>${d}</small></span>${ic('right')}</a>`).join('')}</div></section>
      <section class="wrap sec" aria-labelledby="h-l">${title('<span id="h-l">Where you could work</span>')}<div class="loc-list">${STORES.map(s => `<div class="loc-item">${locCard(s)}</div>`).join('')}</div></section>`;
    },

    franchising() {
      return pageHero('Bring the sauce to your town.', 'Interested in opening a Peri-Peri Guys? Here’s what you’d be building on.', P.store, `<a class="btn btn-brand" href="#fr-form">Start the conversation</a>`) + `
      <section class="wrap sec" aria-labelledby="h-b">${title('<span id="h-b">The brand</span>')}${info([['star', 'A 500-year sauce', 'Peri-peri rooted in a journey from Mozambique to Portugal and beyond.'], ['store', 'A clear standard', 'Organic, steroid-free, Zabiha Halal chicken, marinated 24+ hours.'], ['gift', 'Proven on Long Island', 'Newsday Top 100 and a 2022 New York State Empire Award.']])}</section>
      <section class="wrap sec" aria-labelledby="h-p">${title('<span id="h-p">The process</span>')}${how([['Enquire', 'Tell us where you’d like to open and a little about yourself.'], ['Meet', 'We talk through the brand, the numbers and the area.'], ['Open', 'Training, setup and launch with our team beside you.']])}</section>
      <section class="wrap sec" id="fr-form" aria-labelledby="h-e">${title('<span id="h-e">Franchise enquiry</span>')}<div class="store-box">
        ${form('franchise', field('Full name', 'name', 'text', 'autocomplete="name" required') + field('Email', 'email', 'email', 'autocomplete="email" required') + field('Phone', 'phone', 'tel', 'autocomplete="tel" required') + field('Where would you like to open?', 'area', 'text', 'placeholder="City, state"') + `<div class="span2">${field('About you', 'notes', 'textarea')}</div>`, 'Send enquiry')}
        <p class="fine">Or email <a href="mailto:${EMAIL}?subject=Franchise%20enquiry">${EMAIL}</a></p></div></section>`;
    },

    giftcards() {
      return pageHero('Give the gift of peri-peri.', 'The easy present for birthdays, holidays, thank-yous and the friend who always says “I don’t mind, you pick.”', P.bogo, `<a class="btn btn-brand" href="${SITE}/gift-cards" target="_blank" rel="noopener">Buy a gift card</a>`) + `
      <section class="wrap sec gc"><div class="gc-card" aria-hidden="true"><span class="gc-stripes"></span><b>PERI-PERI <i>GUYS</i></b><span class="gc-word">GIFT CARD</span><small>It’s all about the sauce.</small></div>
        <div><h2 class="gc-h">How it works</h2>${how([['Choose an amount', 'Pick the value and add a personal message.'], ['Send it', 'Delivered by email, or print it to give in person.'], ['They enjoy', 'Flame-grilled chicken in the sauce they love.']])}</div></section>
      <section class="wrap sec" aria-labelledby="h-o">${title('<span id="h-o">Perfect for</span>')}<div class="chips">${['Birthdays', 'Holidays', 'Thank-yous', 'Teachers', 'Coworkers', 'Game day', 'Just because'].map(x => `<span>${x}</span>`).join('')}</div></section>`;
    },

    nutrition() {
      return `<section class="wrap phero-s"><h1>Nutrition & allergens</h1><p>All our chicken is Zabiha Halal. Full nutrition and allergen details for every item will be listed here.</p></section>
      <section class="wrap sec"><div class="note">${ic('clock')}<p><b>Have an allergy?</b> Please call your restaurant before you order and let the team know.</p></div>
        <div class="table-wrap"><table class="ntable"><caption class="sr">Nutrition by menu item</caption><thead><tr><th scope="col">Item</th><th scope="col">Calories</th><th scope="col">Protein</th><th scope="col">Contains</th></tr></thead>
        <tbody>${MENU.map(m => `<tr><th scope="row">${esc(m.name)}</th><td>—</td><td>—</td><td>—</td></tr>`).join('')}</tbody></table></div><p class="fine">Values coming soon.</p></section>`;
    },

    terms() { return legal('Terms & conditions', ['Using this website', 'Online orders and payment', 'Rewards program', 'Gift cards', 'Changes to these terms', 'Contact']); },
    notfound() { return pageHero('This page isn’t on the menu.', 'The address may have changed. Try the menu or find your nearest restaurant.', P.whole, `<a class="btn btn-brand" href="${link('menu')}">See the menu</a><a class="btn btn-line see" href="${link('locations')}">Find a restaurant</a>`); },
    privacy() { return legal('Privacy policy', ['Information we collect', 'How we use it', 'Sharing', 'Cookies', 'Your choices', 'Contact']); }
  });
  function legal(h, parts) {
    return `<section class="wrap phero-s"><h1>${h}</h1><p>Last updated: to be confirmed.</p></section>
      <section class="wrap legal"><nav class="toc" aria-label="On this page">${parts.map((t, k) => `<a href="#l${k}">${t}</a>`).join('')}</nav>
        <div class="prose"><div class="note">${ic('clock')}<p>The final legal text for this page will be supplied by Peri-Peri Guys.</p></div>${parts.map((t, k) => `<h2 id="l${k}">${t}</h2><p class="fine">Section text to come.</p>`).join('')}
        <p>Questions? Email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p></div></section>`;
  }

  // ------------------------------------------------------------------ bag rendering
  function bagHTML(inPanel) {
    const s = cur();
    const head = `<div class="op-h"><h2>Your order</h2>${inPanel ? '' : `<button class="iconbtn" type="button" data-act="close" aria-label="Close">${ic('x')}</button>`}</div>
      <button class="op-store" type="button" data-act="store">${ic(mode === 'delivery' ? 'truck' : 'store')}<span><small>${mode === 'delivery' ? 'Delivery from' : 'Pickup from'}</small>${s ? esc(s.name) : 'Choose a restaurant'}</span><em>Change</em></button>`;
    if (!bag.length) return head + `<div class="op-empty"><span class="op-bag">${ic('bag')}</span><b>Nothing in your bag yet</b><p>Add a dish to start your order.</p>${inPanel ? '' : `<a class="btn btn-brand" href="${link('menu')}">See the menu</a>`}</div>`;
    const sub = subtotal(), tax = sub * TAX;
    return head + `<ul class="op-list">${bag.map((l, k) => { const m = item(l.id); return `<li><span class="op-img">${photo(m.img, '')}</span><span class="op-main"><b>${esc(m.name)}</b>${l.s !== null && l.s !== undefined ? `<small>${SAUCES[l.s][0]} sauce</small>` : ''}<span class="price">${money(m.price * l.q)}</span></span>
        <span class="qty"><button type="button" data-q="${k}" data-d="-1" aria-label="${l.q === 1 ? 'Remove' : 'One less'} ${esc(m.name)}">${ic(l.q === 1 ? 'x' : 'minus')}</button><b>${l.q}</b><button type="button" data-q="${k}" data-d="1" aria-label="One more ${esc(m.name)}">${ic('plus')}</button></span></li>`; }).join('')}</ul>
      <dl class="op-tot"><div><dt>Subtotal</dt><dd>${money(sub)}</dd></div><div><dt>Estimated tax</dt><dd>${money(tax)}</dd></div><div class="grand"><dt>Total</dt><dd>${money(sub + tax)}</dd></div></dl>
      <button class="btn btn-brand btn-block btn-lg" type="button" data-act="checkout">Checkout · ${money(sub + tax)}</button>`;
  }
  function renderBag(bump) {
    save('ppg4-bag', bag);
    const n = count();
    $$('.bagbtn b').forEach(b => { b.textContent = n; if (bump && !calm) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } });
    $$('.bagbtn').forEach(b => b.setAttribute('aria-label', `Your bag, ${n} items`));
    const op = $('#op'); if (op) op.innerHTML = bagHTML(true);
    const bb = $('#bagbar'); bb.hidden = !n || page === 'home' && false;
    bb.innerHTML = n ? `<button type="button" data-act="bag"><span><b>${n} item${n > 1 ? 's' : ''}</b> · ${money(subtotal())}</span><span>View bag ${ic('right')}</span></button>` : '';
    if (layerKind === 'Your bag') $('.sheet', layer).innerHTML = bagHTML(false);
  }

  // ------------------------------------------------------------------ layers: drawer, sheets
  const layer = $('#layer'); let layerKind = null, lastFocus = null;
  function open(kind, html, cls = 'sheet') {
    lastFocus = document.activeElement; layerKind = kind;
    layer.className = `layer ${cls === 'drawer' ? 'is-drawer' : cls === 'side' ? 'is-side' : ''}`;
    layer.innerHTML = `<div class="${cls === 'drawer' ? 'drawer' : 'sheet'}" role="dialog" aria-modal="true" aria-label="${kind}">${html}</div>`;
    layer.hidden = false; document.body.classList.add('locked');
    requestAnimationFrame(() => { layer.classList.add('in'); ($('[data-first]', layer) || $('button, a, input', layer))?.focus(); });
  }
  function close() { layer.classList.remove('in'); layerKind = null; document.body.classList.remove('locked'); setTimeout(() => { if (!layerKind) { layer.hidden = true; layer.innerHTML = ''; } }, 220); lastFocus?.focus?.(); }
  layer.addEventListener('click', e => { if (e.target === layer) close(); });
  addEventListener('keydown', e => {
    if (layer.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { const f = $$('button, a[href], input, select', layer).filter(x => !x.disabled); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } }
  });

  const drawer = () => open('Menu', `<div class="dr-h">${logoHTML()}<button class="iconbtn" type="button" data-act="close" aria-label="Close">${ic('x')}</button></div>
    <a class="btn btn-ink btn-block" href="${link('account')}">Sign in or join</a>
    <nav class="dr-nav" aria-label="All pages">${[['Menu', 'menu'], ['Deals', 'deals'], ['Rewards', 'rewards'], ['Locations', 'locations'], ['Track order', 'orders'], ['Catering', 'catering'], ['Gift cards', 'giftcards'], ['Our story', 'story'], ['Careers', 'careers'], ['Franchising', 'franchising'], ['Contact us', 'contact']].map(([t, p]) => `<a href="${link(p)}">${t}${ic('right')}</a>`).join('')}</nav>`, 'drawer');

  function storeSheet(next) {
    const body = () => `<div class="sh-h"><h2>${mode === 'delivery' ? 'Where should we deliver?' : 'Where are you picking up?'}</h2><button class="iconbtn" type="button" data-act="close" aria-label="Close">${ic('x')}</button></div>
      <div class="seg2" role="group" aria-label="Order type">${['delivery', 'pickup'].map(m => `<button type="button" data-mode="${m}" aria-pressed="${mode === m}">${ic(m === 'delivery' ? 'truck' : 'store')}${m === 'delivery' ? 'Delivery' : 'Pickup'}</button>`).join('')}</div>
      ${mode === 'delivery' ? `<label class="field"><span>Delivery address</span><input type="text" placeholder="Street address, apartment" autocomplete="street-address" data-first></label><p class="hint">We’ll send your order from the closest restaurant. Choose one below for now.</p>`
        : `<div class="fsearch"><label><span class="sr">City or ZIP code</span>${ic('search')}<input type="search" placeholder="City or ZIP code" class="sq" data-first></label><button class="btn btn-ink" type="button" data-act="near">${ic('locate')}<span class="sr">Use my location</span></button></div>`}
      <ul class="slist">${STORES.map(storeRow).join('')}</ul>`;
    open('Choose a restaurant', body());
    layer.onclick2 = () => { $('.sheet', layer).innerHTML = body(); };
    storeNext = next;
  }
  let storeNext = null;

  function itemSheet(id) {
    const m = item(id); let s = m.sauce ? 2 : null, q = 1;
    const body = () => `<button class="iconbtn sh-x" type="button" data-act="close" aria-label="Close">${ic('x')}</button>
      <div class="is-img">${photo(m.img, m.name, true)}</div>
      <div class="is-body"><h2>${esc(m.name)}</h2><p>${esc(m.desc)}</p>
        ${m.sauce ? `<fieldset class="sauces"><legend>Choose your sauce <em>Required</em></legend>${SAUCES.map(([n, c], k) => `<button type="button" data-s="${k}" aria-pressed="${s === k}"><i style="background:${c}"></i>${n}<span class="heat">${'<b></b>'.repeat(k + 1)}</span></button>`).join('')}</fieldset>` : ''}
        <div class="is-foot"><span class="qty big"><button type="button" data-iq="-1" aria-label="One less"${q < 2 ? ' disabled' : ''}>${ic('minus')}</button><b>${q}</b><button type="button" data-iq="1" aria-label="One more">${ic('plus')}</button></span>
          <button class="btn btn-brand btn-lg" type="button" data-put data-first>Add to bag · ${money(m.price * q)}</button></div></div>`;
    open(m.name, body());
    $('.sheet', layer).classList.add('item');
    itemCtl = {re: () => { $('.sheet', layer).innerHTML = body(); }, set: (k, v) => { if (k === 's') s = v; else q = Math.max(1, Math.min(20, q + v)); }, put: () => addLine(m.id, s, q)};
  }
  let itemCtl = null;
  function addLine(id, s, q) {
    const l = bag.find(x => x.id === id && x.s === s);
    if (l) l.q = Math.min(20, l.q + q); else bag.push({id, s, q});
    renderBag(true); renderHeaderCount();
    toast(`Added ${item(id).name}${q > 1 ? ` × ${q}` : ''}`);
  }
  const renderHeaderCount = () => {};
  function add(id) {
    const m = item(id);
    if (!cur()) { storeSheet(() => add(id)); return; }
    if (m.sauce) itemSheet(id); else addLine(id, null, 1);
  }
  const toast = msg => { const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span><button type="button" data-act="bag">View bag</button>`; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 3200); };

  // ------------------------------------------------------------------ events
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-act],[data-mode],[data-pick],[data-add],[data-open],[data-fav],[data-q],[data-s],[data-iq],[data-put],[data-rail],[data-slide],[data-order-at],[data-tab]');
    if (!t) return;
    const d = t.dataset;
    if (d.act === 'close') return close();
    if (d.act === 'drawer') return drawer();
    if (d.act === 'store') return storeSheet();
    if (d.act === 'search') { const m = $('.msearch'); m.classList.toggle('open'); if (m.classList.contains('open')) { $('#q2').focus(); scrollTo({top: 0, behavior: calm ? 'auto' : 'smooth'}); } return; }
    if (d.act === 'bag') { $('#toast').classList.remove('on'); return open('Your bag', bagHTML(false), 'side'); }
    if (d.act === 'menu') { location.href = link('menu'); return; }
    if (d.act === 'near') return near(t);
    if (d.act === 'reorder' && last) { if (!cur()) return storeSheet(); last.forEach(l => addLine(l.id, l.s, l.q)); return; }
    if (d.act === 'checkout') { save('ppg4-last', bag); return open('Checkout', `<div class="sh-h"><h2>Checkout</h2><button class="iconbtn" type="button" data-act="close" aria-label="Close">${ic('x')}</button></div>
      <ol class="steps"><li class="on"><b>Your details</b><span>Name, phone and email</span></li><li><b>${mode === 'delivery' ? 'Delivery address' : 'Pickup time'}</b><span>${mode === 'delivery' ? 'Where and when' : 'ASAP or schedule'}</span></li><li><b>Payment</b><span>Card, Apple Pay or Google Pay</span></li></ol>
      <p class="hint">This is the layout preview. Real checkout and payments are built in the ordering-system phase.</p><button class="btn btn-ink btn-block" type="button" data-act="close" data-first>Back to menu</button>`); }
    if (d.mode) { mode = d.mode; save('ppg4-mode', mode); renderHeader(); renderBag(); if (layerKind === 'Choose a restaurant') layer.onclick2(); else if (!cur()) storeSheet(); return; }
    if (d.pick) { storeId = d.pick; save('ppg4-store', storeId); renderHeader(); renderBag(); if (page === 'home') { main.innerHTML = pages.home(); wire(); } close(); toast(`${mode === 'delivery' ? 'Delivering from' : 'Picking up from'} ${cur().name}`); const n = storeNext; storeNext = null; if (n) setTimeout(n, 260); return; }
    if (d.add) return add(d.add);
    if (d.open) return add(d.open);
    if (d.fav) { favs.has(d.fav) ? favs.delete(d.fav) : favs.add(d.fav); save('ppg4-favs', [...favs]); $$(`[data-fav="${d.fav}"]`).forEach(b => { b.classList.toggle('on', favs.has(d.fav)); b.setAttribute('aria-pressed', favs.has(d.fav)); }); return; }
    if (d.q !== undefined) { const l = bag[+d.q]; l.q += +d.d; if (l.q < 1) bag.splice(+d.q, 1); renderBag(); if (layerKind === 'Your bag') $('.sheet', layer).innerHTML = bagHTML(false); return; }
    if (d.s !== undefined && itemCtl) { itemCtl.set('s', +d.s); itemCtl.re(); return; }
    if (d.iq && itemCtl) { itemCtl.set('q', +d.iq); itemCtl.re(); return; }
    if (d.put !== undefined && itemCtl) { itemCtl.put(); close(); return; }
    if (d.rail) { const r = $('#' + d.rail); r.scrollBy({left: +d.dir * r.clientWidth * .8, behavior: calm ? 'auto' : 'smooth'}); return; }
    if (d.slide) { heroGo(+d.slide); return; }
    if (d.orderAt) { storeId = d.orderAt; save('ppg4-store', storeId); if (d.modeSet) { mode = d.modeSet; save('ppg4-mode', mode); } location.href = link('menu'); return; }
    if (d.tab) { $$('[data-tab]').forEach(b => { const on = b === t; b.setAttribute('aria-pressed', on); b.setAttribute('aria-selected', on); }); $$('[data-pane]').forEach(p => { p.hidden = p.dataset.pane !== d.tab; }); return; }
  });

  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-form]'); if (!f) return;
    e.preventDefault();
    const bad = [...f.querySelectorAll('[required]')].filter(i => !i.value.trim());
    f.querySelectorAll('.field').forEach(l => l.classList.remove('err'));
    if (bad.length) { bad.forEach(i => i.closest('.field').classList.add('err')); bad[0].focus(); toast('Please fill in the highlighted fields'); return; }
    toast('Thanks! This is the layout preview, so nothing was sent yet.'); f.reset();
  });
  function near(btn) {
    if (!navigator.geolocation) return toast('Location isn’t available on this device');
    btn.disabled = true;
    navigator.geolocation.getCurrentPosition(({coords: c}) => {
      btn.disabled = false;
      const km = s => { const r = Math.PI / 180, a = Math.sin((s.at[0] - c.latitude) * r / 2) ** 2 + Math.cos(c.latitude * r) * Math.cos(s.at[0] * r) * Math.sin((s.at[1] - c.longitude) * r / 2) ** 2; return 7918 * Math.asin(Math.sqrt(a)); };
      STORES.sort((a, b) => km(a) - km(b));
      $$('.slist').forEach(ul => { ul.innerHTML = STORES.map(storeRow).join(''); });
      const ll = $('.loc-list#flist'); if (ll) ll.innerHTML = STORES.map(s => `<div class="loc-item">${locCard(s)}</div>`).join('');
      STORES.forEach(s => $$(`[data-dist="${s.id}"]`).forEach(x => { x.textContent = `${km(s).toFixed(1)} mi`; }));
    }, () => { btn.disabled = false; toast('Allow location access to find your nearest restaurant'); }, {timeout: 8000});
  }

  // ------------------------------------------------------------------ boot
  const main = $('#main');
  // ------------------------------------------------------------------ search engines: title, description, canonical, social cards, structured data
  const ORIGIN = 'https://periperiguys.com';
  const SOCIAL = ['https://www.facebook.com/periperiguysny', 'https://www.instagram.com/periperiguys/', 'https://www.tiktok.com/@periperiguys'];
  const META = {
    home: ['Peri-Peri Guys | Peri-Peri Chicken on Long Island, NY', 'Flame-grilled, Zabiha Halal peri-peri chicken, marinated over 24 hours. Order pickup or delivery from Peri-Peri Guys in Hicksville and Selden, Long Island.'],
    menu: ['Menu | Peri-Peri Chicken, Wings & Sandwiches | Peri-Peri Guys', 'The Peri-Peri Guys menu with prices: flame-grilled whole chicken, peri-wings, chicken sandwiches, bowls, sides and milkshakes. Order online in Hicksville or Selden, NY.'],
    deals: ['Deals | Peri-Peri Guys Long Island', 'Current deals and bundles at Peri-Peri Guys in Hicksville and Selden, NY, including two whole chickens BOGO. Order pickup or delivery online.'],
    rewards: ['Rewards | Peri-Peri Guys', 'Join Peri-Peri Guys Rewards for free. Earn points on every online order and trade them for flame-grilled peri-peri chicken.'],
    locations: ['Locations | Peri-Peri Guys Hicksville & Selden, NY', 'Find Peri-Peri Guys on Long Island: 285 S Broadway, Hicksville and 263 Middle Country Rd, Selden. Hours, phone numbers, directions and online ordering.'],
    orders: ['Your orders | Peri-Peri Guys', 'Track and reorder your Peri-Peri Guys orders.', 1],
    account: ['Sign in | Peri-Peri Guys', 'Sign in or join Peri-Peri Guys Rewards.', 1],
    catering: ['Catering on Long Island | Halal Peri-Peri Chicken | Peri-Peri Guys', 'Zabiha Halal peri-peri chicken catering for offices, parties and events on Long Island. Whole chickens, platters and sides from Hicksville and Selden. Request a quote.'],
    story: ['Our Story | Peri-Peri Guys', 'How Hafeez Raja and Greg Raposo brought peri-peri chicken to Long Island in 2020: a sauce with 500 years of history, chicken marinated over 24 hours.'],
    contact: ['Contact Us | Peri-Peri Guys', 'Call or email Peri-Peri Guys in Hicksville or Selden, NY for questions, feedback and catering requests.'],
    careers: ['Careers | Jobs at Peri-Peri Guys on Long Island', 'Work at Peri-Peri Guys in Hicksville or Selden, NY. We hire crew members, grill cooks, shift leads and restaurant managers.'],
    franchising: ['Franchising | Open a Peri-Peri Guys', 'Bring Peri-Peri Guys to your community. Franchise opportunities with the Long Island peri-peri chicken brand.'],
    giftcards: ['Gift Cards | Peri-Peri Guys', 'Buy Peri-Peri Guys gift cards online for birthdays, holidays and thank-yous.'],
    nutrition: ['Nutrition & Allergens | Peri-Peri Guys', 'Nutrition and allergen information for the Peri-Peri Guys menu.'],
    terms: ['Terms & Conditions | Peri-Peri Guys', 'Terms and conditions for ordering from Peri-Peri Guys.'],
    privacy: ['Privacy Policy | Peri-Peri Guys', 'How Peri-Peri Guys collects and uses your information.'],
    notfound: ['Page not found | Peri-Peri Guys', 'This page isn’t on the menu.', 1]
  };
  const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const span = (a, b) => { const i = WEEK.findIndex(d => d.startsWith(a)), j = WEEK.findIndex(d => d.startsWith(b)), out = []; for (let k = i; ; k = (k + 1) % 7) { out.push(WEEK[k]); if (k === j) break; } return out; };
  const restaurantLD = s => { const [, town, zip] = s.city.match(/^(.*), NY (\d{5})$/) || [];
    return {'@type': 'Restaurant', '@id': `${ORIGIN}/${s.id}#restaurant`, name: `Peri-Peri Guys ${s.name}`, url: `${ORIGIN}/${s.id}`, telephone: s.tel, email: EMAIL,
      image: `${ORIGIN}/img/store-1200.webp`, priceRange: '$$', servesCuisine: ['Peri-Peri Chicken', 'Portuguese', 'Halal'], acceptsReservations: false,
      hasMenu: `${ORIGIN}/menu`, brand: {'@id': `${ORIGIN}/#org`},
      address: {'@type': 'PostalAddress', streetAddress: s.address, addressLocality: town, addressRegion: 'NY', postalCode: zip, addressCountry: 'US'},
      openingHoursSpecification: s.hours.map(([a, b, o, c]) => ({'@type': 'OpeningHoursSpecification', dayOfWeek: span(a, b), opens: o, closes: c}))}; };
  function seo() {
    const st = page === 'store' && STORES.find(x => x.id === pathStore);
    const [t, d, hide] = st ? [`Peri-Peri Chicken in ${st.name}, NY | Peri-Peri Guys ${st.name}`, `Peri-Peri Guys ${st.name}: Zabiha Halal flame-grilled peri-peri chicken at ${st.address}, ${st.city}. Hours, directions and online ordering. Call ${st.phone}.`] : META[page] || META.home;
    const path = st ? st.id : ROUTES[page] || '', url = `${ORIGIN}/${path}`, img = `${ORIGIN}/img/${page === 'catering' || page === 'deals' ? 'bogo' : page === 'story' ? 'story' : 'whole'}-1200.webp`;
    const org = {'@type': 'Organization', '@id': `${ORIGIN}/#org`, name: 'Peri-Peri Guys', url: `${ORIGIN}/`, logo: `${ORIGIN}/img/logo.webp`, email: EMAIL, sameAs: SOCIAL};
    const graph = [org, {'@type': 'WebSite', '@id': `${ORIGIN}/#site`, name: 'Peri-Peri Guys', url: `${ORIGIN}/`, publisher: {'@id': `${ORIGIN}/#org`}}];
    if (page === 'home' || page === 'locations') graph.push(...STORES.map(restaurantLD));
    if (st) graph.push(restaurantLD(st));
    if (page === 'menu') graph.push({'@type': 'Menu', '@id': `${ORIGIN}/menu#menu`, name: 'Peri-Peri Guys menu', url, inLanguage: 'en-US',
      hasMenuSection: CATS.map(([id, n]) => ({'@type': 'MenuSection', name: n, hasMenuItem: MENU.filter(i => i.cat === id).map(i => ({'@type': 'MenuItem', name: i.name, description: i.desc,
        offers: {'@type': 'Offer', price: i.price.toFixed(2), priceCurrency: 'USD'}}))})).filter(x => x.hasMenuItem.length)});
    if (page !== 'home' && page !== 'notfound') { const items = [['Home', `${ORIGIN}/`]]; if (st) items.push(['Locations', `${ORIGIN}/page/locations`]); items.push([st ? st.name : t.split(' | ')[0], url]);
      graph.push({'@type': 'BreadcrumbList', itemListElement: items.map(([n, u], k) => ({'@type': 'ListItem', position: k + 1, name: n, item: u}))}); }
    document.title = t;
    $$('[data-seo]', document.head).forEach(e => e.remove());
    const m = (k, v, a = 'name') => `<meta ${a}="${k}" content="${esc(v)}" data-seo>`;
    document.head.insertAdjacentHTML('beforeend', m('description', d) + (hide ? m('robots', 'noindex') : '') + (page === 'notfound' ? '' : `<link rel="canonical" href="${url}" data-seo>`)
      + m('og:type', 'website', 'property') + m('og:site_name', 'Peri-Peri Guys', 'property') + m('og:title', t, 'property') + m('og:description', d, 'property') + m('og:url', url, 'property') + m('og:image', img, 'property')
      + m('twitter:card', 'summary_large_image') + `<script type="application/ld+json" data-seo>${JSON.stringify({'@context': 'https://schema.org', '@graph': graph}).replace(/</g, '\\u003c')}</script>`);
  }
  seo();
  document.body.dataset.page = page;
  renderHeader();
  main.innerHTML = (pages[page] || pages.home)();
  renderBag();
  let heroGo = () => {};
  function wire() {
    // hero: scroll-snap slider with dots and gentle autoplay
    const h = $('#hero');
    if (h) {
      const tr = $('.hero-track', h), dots = $$('[data-slide]', h); let k = 0, t;
      heroGo = n => { k = (n + dots.length) % dots.length; tr.scrollTo({left: tr.children[k].offsetLeft - tr.offsetLeft, behavior: calm ? 'auto' : 'smooth'}); };
      tr.addEventListener('scroll', () => { const n = Math.round(tr.scrollLeft / tr.clientWidth); if (n !== k) k = n; dots.forEach((d, j) => d.toggleAttribute('aria-current', j === n)); }, {passive: true});
      const play = () => { clearInterval(t); if (!calm) t = setInterval(() => heroGo(k + 1), 6000); };
      h.addEventListener('pointerenter', () => clearInterval(t)); h.addEventListener('pointerleave', play); h.addEventListener('focusin', () => clearInterval(t));
      play();
    }
    // campaign countdown (to the end of the month, New York time is close enough for a layout)
    const cds = $$('[data-cd]');
    if (cds.length) {
      const now = new Date(), end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      const tick = () => { let t = Math.max(0, (end - Date.now()) / 1000) | 0; const v = [t / 86400 | 0, t / 3600 % 24 | 0, t / 60 % 60 | 0, t % 60]; cds.forEach(b => { b.textContent = String(v[+b.dataset.cd]).padStart(2, '0'); }); };
      tick(); clearInterval(wire.cd); wire.cd = setInterval(tick, 1000);
    }
    // store finder filter
    const fq = $('#fq');
    if (fq) fq.addEventListener('input', () => { const v = fq.value.trim().toLowerCase(); $$('#flist li, #flist .loc-item').forEach(li => { li.hidden = v && !li.textContent.toLowerCase().includes(v); }); });
  }
  wire();
  document.addEventListener('input', e => {
    if (e.target.classList.contains('sq')) { const v = e.target.value.trim().toLowerCase(); $$('.slist li', layer).forEach(li => { li.hidden = v && !li.textContent.toLowerCase().includes(v); }); }
    if (e.target.id === 'q' || e.target.id === 'q2') {
      const v = e.target.value.trim().toLowerCase(); let any = false;
      $$('.msec').forEach(sec => { let n = 0; $$('.card', sec).forEach(c => { const ok = !v || c.textContent.toLowerCase().includes(v); c.hidden = !ok; n += ok; }); sec.hidden = !n; any ||= !!n; });
      const em = $('#empty'); if (em) em.hidden = any;
    }
  });
  // menu: category bar follows the section on screen
  if (page === 'menu') {
    const links = $$('[data-cat]'), bar = $('#mcats');
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; links.forEach(a => { const on = a.dataset.cat === e.target.id; a.classList.toggle('on', on); if (on) bar.scrollTo({left: a.offsetLeft - bar.clientWidth / 2 + a.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth'}); }); }), {rootMargin: '-40% 0px -55% 0px'});
    $$('.msec').forEach(s => io.observe(s));
  }
  addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 4), {passive: true});
})();
