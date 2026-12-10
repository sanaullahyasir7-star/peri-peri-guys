// Peri-Peri Guys — ordering site (layout phase). Built to scale from 2 to 20+ restaurants.
(() => {
  // ------------------------------------------------------------------ data
  const SITE = 'https://periperiguys.com';
  const img = (id, w = 800) => `${SITE}/pluto-images/${id}?w=${w}&fit=cover`;
  const prod = id => `${SITE}/pluto-images/external-images/${id}.jpg?w=600&h=600&fit=cover`;
  const P = {
    logo: `${SITE}/pluto-images/46f118a2-d122-458c-823a-67cee38dd9e6.png?h=104&dpr=2&fit=cover`,
    whole: img('d80d3a48-97d4-4731-a21f-314abaa578dd'), wings: prod('UB0AHzrjjUvY-ZmnliwFZvvkb'), sandwich: prod('oHYmCWJAX42x-cvTUTIhRAPMa'),
    skewers: prod('CZb40aVuM5jC-rvM4YRrdyOyK'), bowl: prod('EHlO40PxryQ7-joFpm5Dfemjx'), tenders: prod('WtYdnrsGm3Bo-hYFhGTHdKf7I'),
    bogo: prod('HstHkxn8yNmi-2aM2x1CGJ5R3'), sides: img('9f423590-be94-4ef4-90de-e4c56623666b'), shakes: img('71bfaa28-fb90-41ff-a5a7-d05ece092ebe.jpg'),
    store: img('5ece26bd-39ec-4483-b997-2960209409c7', 1200), story: img('71d1c239-d06e-4c2b-8f7a-7b99f62c65e2'),
    rewards: img('9ae04eee-3dbf-4e33-896c-999aa9422ccd'), catering: img('d6adb646-cd38-45ef-8f8e-b54b-42eca19a12c7', 1200)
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
  const page = new URLSearchParams(location.search).get('page') || 'home';
  const link = p => p ? `?page=${p}` : './';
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
  const sized = (src, w) => src.replace(/([?&])w=\d+/, `$1w=${w}`).replace(/([?&])h=\d+/, `$1h=${w}`);
  const photo = (src, alt = '', eager, sizes = '(max-width:600px) 45vw, 300px') => {
    if (!src) return `<span class="ph">${chick}</span>`;
    const set = /[?&]w=\d+/.test(src) ? ` srcset="${[200, 400, 800, 1200].map(w => `${sized(src, w)} ${w}w`).join(', ')}" sizes="${sizes}"` : '';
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
    $('#modebar').innerHTML = `<div class="wrap modebar-in"><div class="modes" role="group" aria-label="How do you want your order?">${modeBtn('delivery', 'Delivery', 'truck')}${modeBtn('pickup', 'Pickup', 'store')}</div>${where('where-m')}</div>`;
    hdr.innerHTML = `<div class="wrap hdr-in">
      <button class="iconbtn burger" type="button" data-act="drawer" aria-label="Open menu">${ic('menu')}</button>
      <a class="logo" href="./" aria-label="Peri-Peri Guys home"><img src="${P.logo}" alt="" width="52" height="52" onerror="this.remove()"><span>PERI-PERI <b>GUYS</b></span></a>
      <div class="modes" role="group" aria-label="How do you want your order?">${modeBtn('delivery', 'Delivery', 'truck')}${modeBtn('pickup', 'Pickup', 'store')}</div>
      ${where('')}
      <nav class="hnav" aria-label="Main"><a href="${link('menu')}"${page === 'menu' ? ' aria-current="page"' : ''}>Menu</a><a href="#deals">Deals</a><a href="#rewards">Rewards</a><a href="#find">Locations</a></nav>
      <div class="hdr-end">
        ${page === 'menu' ? `<label class="hsearch"><span class="sr">Search the menu</span>${ic('search')}<input id="q" type="search" placeholder="Search the menu" autocomplete="off"></label>` : ''}
        ${page === 'menu' ? `<button class="iconbtn sbtn" type="button" data-act="search" aria-label="Search the menu">${ic('search')}</button>` : ''}
        <button class="bagbtn" type="button" data-act="bag" aria-label="Your bag, ${count()} items">${ic('bag')}<b>${count()}</b></button>
        <a class="btn btn-brand signin" href="#account">Login</a>
      </div></div>`;
  }
  $('#ftr').innerHTML = `<div class="wrap ftr-in">
    <div class="ftr-brand"><a class="logo" href="./"><img src="${P.logo}" alt="" width="52" height="52" onerror="this.remove()"><span>PERI-PERI <b>GUYS</b></span></a>
      <div class="social">${[['fb', 'Facebook'], ['ig', 'Instagram'], ['tt', 'TikTok'], ['yt', 'YouTube']].map(([i, t]) => `<a href="#" aria-label="${t}">${ic(i)}</a>`).join('')}</div></div>
    <nav class="ftr-links" aria-label="Footer">${['Store locator', 'Track order', 'Catering', 'Rewards', 'Careers', 'Franchising', 'About us', 'Contact us', 'Nutrition & allergens', 'Terms & conditions', 'Privacy policy', 'Gift cards'].map(t => `<a href="#">${t}</a>`).join('')}</nav>
    <div class="apps apps-col">${appBadges()}</div></div>
    <div class="wrap ftr-end"><span>© ${new Date().getFullYear()} Peri-Peri Guys USA LLC. All rights reserved.</span><span>Zabiha Halal · Long Island, New York</span></div>`;
  function appBadges() {
    return `<a class="appb" href="${APPS.ios}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7a4.6 4.6 0 0 0-3.6-2c-1.5-.2-3 .9-3.7.9s-2-.9-3.3-.8a4.9 4.9 0 0 0-4.1 2.5c-1.8 3-.5 7.6 1.3 10 .8 1.2 1.8 2.6 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8 2.2-1.2 3-2.4a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.6-4.2zM14 5.3A4.2 4.2 0 0 0 15 2a4.3 4.3 0 0 0-2.8 1.4 4 4 0 0 0-1 3.1A3.6 3.6 0 0 0 14 5.3z"/></svg><span><small>Download on the</small>App Store</span></a>
      <a class="appb" href="${APPS.android}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#34A853" d="M4 2.5 14 12 4 21.5c-.5-.3-.8-.8-.8-1.5V4c0-.7.3-1.2.8-1.5z"/><path fill="#FBBC04" d="m17.5 8.6-3.5 3.4 3.5 3.4 3.2-1.8c1-.6 1-2.4 0-3z"/><path fill="#EA4335" d="M14 12 4 21.5c.4.3 1 .3 1.6 0l11.9-6.1z"/><path fill="#4285F4" d="M14 12 17.5 8.6 5.6 2.5C5 2.2 4.4 2.2 4 2.5z"/></svg><span><small>Get it on</small>Google Play</span></a>`;
  }
  $('#tabbar').innerHTML = [['home', 'Home', './'], ['menu', 'Menu', link('menu')], ['receipt', 'Orders', '#orders'], ['star', 'Rewards', './#rewards'], ['user', 'Account', '#account']]
    .map(([i, t, h]) => `<a href="${h}"${(t === 'Home' && page === 'home') || (t === 'Menu' && page === 'menu') ? ' aria-current="page"' : ''}>${ic(i)}<span>${t}</span></a>`).join('');

  // ------------------------------------------------------------------ shared pieces
  const title = (t, more) => `<div class="sec-h"><h2>${t}</h2>${more ? `<a class="more" href="${more[1]}">${more[0]}</a>` : ''}</div>`;
  const addBtn = m => `<button class="add" type="button" data-add="${m.id}" aria-label="Add ${esc(m.name)}">${ic('plus')}<span>Add</span></button>`;
  const favBtn = m => `<button class="fav${favs.has(m.id) ? ' on' : ''}" type="button" data-fav="${m.id}" aria-pressed="${favs.has(m.id)}" aria-label="Save ${esc(m.name)} to favorites">${ic('star')}</button>`;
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
        ['Groups', 'Catering', P.catering, '#'], ['App', 'Rewards', P.rewards, '#rewards'], ['Fresh', 'Bowls', P.bowl, link('menu') + '#bowls'], ['Sweet', 'Shakes', P.shakes, link('menu') + '#shakes'], ['Story', '500 years', P.story, '#']];
      const banners = [
        ['dark', 'Limited-time deal', '2 whole chickens. 1 price.', 'Buy one whole flame-grilled peri chicken, get one free.', '$36.99', P.bogo, 'bogo'],
        ['brand', 'Fan favorite', 'The King is here.', 'Grilled chicken, American cheese, a hash brown and peri mayo.', '$12.00', P.sandwich, 'king'],
        ['cream', 'Feeding a crowd?', 'Catering for 10 to 1,000.', 'Whole chickens, platters and sides for office lunches and parties.', '', P.catering, '']
      ];
      const s = cur();
      return `
      <section class="stories" aria-label="What’s new"><div class="wrap">${rail('st', stories.map(([tag, t, im, h]) => `<a class="story" href="${h}"><span class="story-img">${photo(im, '', false, '150px')}</span><span class="story-txt"><small>${tag}</small>${t}</span></a>`).join(''), 'rail-stories')}</div></section>

      <section class="wrap hero" aria-roledescription="carousel" aria-label="Offers" id="hero">
        <div class="hero-track">${banners.map(([c, e, h, p, pr, im, id], k) => `<article class="banner ${c}" aria-roledescription="slide" aria-label="${k + 1} of ${banners.length}">
          <div class="banner-copy">${k === 0 ? `<h1>${h}</h1>` : `<h2>${h}</h2>`}${k === 0 ? `<div class="cd" aria-label="Deal ends soon">${['Days', 'Hours', 'Mins', 'Secs'].map((u, j) => `${j ? '<i>:</i>' : ''}<span><b data-cd="${j}">00</b><small>${u}</small></span>`).join('')}</div>` : `<p>${p}</p>`}${pr ? `<span class="bprice">${pr}</span>` : ''}
            <div class="banner-cta">${id ? `<button class="btn ${c === 'brand' ? 'btn-ink' : 'btn-brand'}" type="button" data-add="${id}">Order now${pr ? `<span class="bp"> · ${pr}</span>` : ''}</button>` : '<a class="btn btn-brand" href="#">Request catering</a>'}<a class="btn btn-line see" href="${link('menu')}">See menu</a></div></div>
          <div class="banner-img">${photo(im, '', k === 0, '(max-width:920px) 100vw, 680px')}</div></article>`).join('')}</div>
        <div class="hero-dots">${banners.map((_, k) => `<button type="button" data-slide="${k}" aria-label="Offer ${k + 1}"${k ? '' : ' aria-current="true"'}></button>`).join('')}</div>
      </section>

      <section class="wrap hey" aria-label="Your order">
        ${last ? `<div class="hey-img">${photo(item(last[0].id).img, '')}</div><div class="hey-copy"><h2>Hey, there!</h2><p>Your go-to order is waiting.</p></div><button class="btn btn-brand" type="button" data-act="reorder">${ic('repeat')} Reorder</button>`
          : `<div class="hey-img">${photo(P.bogo, '')}</div><div class="hey-copy"><h2>${s ? `Ordering from ${esc(s.name)}` : 'Hey, there! Pick your store.'}</h2><p>${s ? `${esc(s.address)} · ${status(s).text}` : 'See pickup times and prices near you.'}</p></div>
             <button class="btn btn-brand" type="button" data-act="${s ? 'menu' : 'store'}">${s ? 'Start order' : 'Select store'}</button>`}
      </section>

      <section class="wrap sec" aria-labelledby="h-explore">${title('<span id="h-explore">Explore the menu</span>', ['View all', link('menu')])}${rail('cats', CATS.map(catTile).join(''), 'rail-cats')}</section>

      <section class="wrap sec" id="rewards"><div class="promo-band">
        <div class="pb-copy"><h2>Earn free food on every order.</h2><p>Join free, collect points every time you order and unlock app-only deals.</p><div class="banner-cta"><a class="btn btn-brand" href="#account">Join now</a><a class="btn btn-line-w" href="#">How it works</a></div></div>
        <div class="pb-img">${photo(P.rewards, '', false, '(max-width:920px) 100vw, 600px')}<span class="coin c1">+50</span><span class="coin c2">${ic('star')}</span></div></div></section>

      <section class="wrap sec" aria-labelledby="h-best">${title('<span id="h-best">Best sellers</span>', ['View all', link('menu')])}${rail('best', MENU.filter(m => m.best).map(best).join(''), 'rail-best')}</section>
      <section class="wrap sec" id="deals" aria-labelledby="h-deals">${title('<span id="h-deals">Top deals</span>', ['All deals', link('menu')])}<div class="grid4">${MENU.filter(m => m.deal).concat(MENU.filter(m => m.id === 'tenders')).map(card).join('')}</div></section>

      <section class="wrap sec" id="find" aria-labelledby="h-find">${title('<span id="h-find">Find a store</span>', ['All locations', '#'])}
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
      <div class="wrap order-layout">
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

  const drawer = () => open('Menu', `<div class="dr-h"><a class="logo" href="./"><span>PERI-PERI <b>GUYS</b></span></a><button class="iconbtn" type="button" data-act="close" aria-label="Close">${ic('x')}</button></div>
    <a class="btn btn-ink btn-block" href="#account">Sign in or join</a>
    <nav class="dr-nav" aria-label="All pages">${[['Menu', link('menu')], ['Deals', './#deals'], ['Rewards', './#rewards'], ['Locations', './#find'], ['Track order', '#'], ['Catering', '#'], ['Gift cards', '#'], ['Our story', '#'], ['Careers', '#'], ['Franchising', '#'], ['Contact us', '#']].map(([t, h]) => `<a href="${h}">${t}${ic('right')}</a>`).join('')}</nav>`, 'drawer');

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
    const t = e.target.closest('[data-act],[data-mode],[data-pick],[data-add],[data-open],[data-fav],[data-q],[data-s],[data-iq],[data-put],[data-rail],[data-slide]');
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
    if (d.mode) { mode = d.mode; save('ppg4-mode', mode); renderHeader(); renderBag(); if (layerKind === 'Choose a restaurant') layer.onclick2(); return; }
    if (d.pick) { storeId = d.pick; save('ppg4-store', storeId); renderHeader(); renderBag(); if (page === 'home') { main.innerHTML = pages.home(); wire(); } close(); toast(`${mode === 'delivery' ? 'Delivering from' : 'Picking up from'} ${cur().name}`); const n = storeNext; storeNext = null; if (n) setTimeout(n, 260); return; }
    if (d.add) return add(d.add);
    if (d.open) return add(d.open);
    if (d.fav) { favs.has(d.fav) ? favs.delete(d.fav) : favs.add(d.fav); save('ppg4-favs', [...favs]); $$(`[data-fav="${d.fav}"]`).forEach(b => { b.classList.toggle('on', favs.has(d.fav)); b.setAttribute('aria-pressed', favs.has(d.fav)); }); return; }
    if (d.q !== undefined) { const l = bag[+d.q]; l.q += +d.d; if (l.q < 1) bag.splice(+d.q, 1); renderBag(); if (layerKind === 'Your bag') $('.sheet', layer).innerHTML = bagHTML(false); return; }
    if (d.s !== undefined && itemCtl) { itemCtl.set('s', +d.s); itemCtl.re(); return; }
    if (d.iq && itemCtl) { itemCtl.set('q', +d.iq); itemCtl.re(); return; }
    if (d.put !== undefined && itemCtl) { itemCtl.put(); close(); return; }
    if (d.rail) { const r = $('#' + d.rail); r.scrollBy({left: +d.dir * r.clientWidth * .8, behavior: calm ? 'auto' : 'smooth'}); return; }
    if (d.slide) { heroGo(+d.slide); }
  });

  function near(btn) {
    if (!navigator.geolocation) return toast('Location isn’t available on this device');
    btn.disabled = true;
    navigator.geolocation.getCurrentPosition(({coords: c}) => {
      btn.disabled = false;
      const km = s => { const r = Math.PI / 180, a = Math.sin((s.at[0] - c.latitude) * r / 2) ** 2 + Math.cos(c.latitude * r) * Math.cos(s.at[0] * r) * Math.sin((s.at[1] - c.longitude) * r / 2) ** 2; return 7918 * Math.asin(Math.sqrt(a)); };
      STORES.sort((a, b) => km(a) - km(b));
      $$('.slist').forEach(ul => { ul.innerHTML = STORES.map(storeRow).join(''); });
      STORES.forEach(s => $$(`[data-dist="${s.id}"]`).forEach(x => { x.textContent = `${km(s).toFixed(1)} mi`; }));
    }, () => { btn.disabled = false; toast('Allow location access to find your nearest restaurant'); }, {timeout: 8000});
  }

  // ------------------------------------------------------------------ boot
  const main = $('#main');
  document.title = page === 'menu' ? 'Menu | Peri-Peri Guys' : document.title;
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
    if (fq) fq.addEventListener('input', () => { const v = fq.value.trim().toLowerCase(); $$('#flist li').forEach(li => { li.hidden = v && !li.textContent.toLowerCase().includes(v); }); });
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
