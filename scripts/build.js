// Builds one real HTML page for every address, so Google and AI search read full pages
// (titles, text, links, structured data) without running JavaScript.
//
//   node scripts/build.js                    preview: GitHub Pages /peri-peri-guys/new/ (noindex)
//   node scripts/build.js --live --out=dist  live site: periperiguys.com (indexable)
//
// Source: src/shell.html (page frame) + new/app.js, new/app.css, new/img, new/fonts.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'new');
const arg = k => (process.argv.find(a => a.startsWith(`--${k}=`)) || '').split('=')[1];
const LIVE = process.argv.includes('--live');
const BASE = LIVE ? '/' : '/peri-peri-guys/new/';
const OUT = path.join(ROOT, arg('out') || 'new');
const ORIGIN = 'https://periperiguys.com';

// Every address the site answers on (kept the same as the current periperiguys.com).
const PAGES = ['', 'menu', 'hicksville', 'selden', 'page/locations', 'catering', 'story', 'page/franchising', 'careers', 'gift-cards',
  'deals', 'rewards', 'contact', 'nutrition', 'terms', 'privacy', 'page/halal', 'page/press', 'gift-cards/check', 'accessibility', 'login', 'orders', '404'];
const PRIVATE = ['login', 'orders', '404'];
// Search pages (/food/wings ...): content in src/topics.json, written to new/topics.js by scripts/topics-build.py.
const TOPICS = Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, 'src/topics.json'), 'utf8')));
PAGES.push(...TOPICS);   // useful to people, not to search results

const type = f => ({'.css': 'text/css', '.js': 'application/javascript', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png'})[path.extname(f)] || 'text/html';
require('child_process').execFileSync('python3', [path.join(__dirname, 'topics-build.py')], {stdio: 'inherit'});
const hash = crypto.createHash('sha1').update(fs.readFileSync(path.join(SRC, 'app.js'))).update(fs.readFileSync(path.join(SRC, 'app.css'))).update(fs.readFileSync(path.join(SRC, 'topics.js'))).digest('hex').slice(0, 8);
const shell = fs.readFileSync(path.join(ROOT, 'src/shell.html'), 'utf8')
  .replace(/%BASE%/g, BASE).replace(/%V%/g, hash)
  .replace('%ROBOTS%', LIVE ? '' : '  <meta name="robots" content="noindex">\n');

(async () => {
  if (OUT !== SRC) for (const x of ['app.js', 'app.css', 'topics.js', 'img', 'fonts', 'favicon.svg', 'apple-touch-icon.png']) fs.cpSync(path.join(SRC, x), path.join(OUT, x), {recursive: true});
  const browser = await chromium.launch(), ctx = await browser.newContext({viewport: {width: 1280, height: 900}});
  await ctx.route('http://build.local/**', r => {
    const p = decodeURIComponent(new URL(r.request().url()).pathname);
    if (!p.startsWith(BASE)) return r.fulfill({status: 404, body: ''});
    const f = path.join(SRC, p.slice(BASE.length));
    if (fs.existsSync(f) && fs.statSync(f).isFile() && path.extname(f) !== '.html') return r.fulfill({body: fs.readFileSync(f), contentType: type(f)});
    const topic = TOPICS.includes(p.slice(BASE.length).replace(/\/$/, ''));
    return r.fulfill({body: topic ? shell.replace('<script src=', `<script src="${BASE}topics.js?v=${hash}" defer></script>\n  <script src=`) : shell, contentType: 'text/html'});
  });
  for (const pg of PAGES) {
    const page = await ctx.newPage(), errs = [];
    page.on('pageerror', e => errs.push(e.message));
    await page.goto(`http://build.local${BASE}${pg}`, {waitUntil: 'load'});
    await page.waitForSelector('#main > *');
    const html = await page.evaluate(() => {
      document.querySelectorAll('#bucket').forEach(e => e.remove());   // added by the script on phones; it adds it again
      document.getElementById('hdr').classList.remove('scrolled');
      return '<!doctype html>\n' + document.documentElement.outerHTML;
    });
    if (errs.length) throw new Error(`${pg || 'home'}: ${errs.join('; ')}`);
    // An address that also has pages under it (gift-cards and gift-cards/check) is saved as a folder index,
    // because static hosts pick the folder over gift-cards.html.
    const file = path.join(OUT, !pg ? 'index.html' : PAGES.some(p => p.startsWith(pg + '/')) ? `${pg}/index.html` : `${pg}.html`);
    fs.mkdirSync(path.dirname(file), {recursive: true});
    fs.writeFileSync(file, html);
    console.log('built', '/' + pg, `${(html.length / 1024).toFixed(0)} KB`);
    await page.close();
  }
  await browser.close();

  // sitemap, robots and llms.txt (these matter on the live domain)
  const today = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.filter(p => !PRIVATE.includes(p))
    .map(p => `  <url><loc>${ORIGIN}/${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, 'robots.txt'), LIVE
    ? `User-agent: *\nAllow: /\nDisallow: /orders\nDisallow: /login\n\nSitemap: ${ORIGIN}/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`);
  fs.copyFileSync(path.join(ROOT, 'src/llms.txt'), path.join(OUT, 'llms.txt'));
  console.log('done', LIVE ? 'live' : 'preview', 'build into', path.relative(ROOT, OUT) || '.');
})().catch(e => { console.error(e); process.exit(1); });
