// 检查生成好的 dist/ 网站（本地运行：node build/verify.mjs，需要本机装有 Google Chrome）。
//
// 检查三类事：
// 1. 对照：每页每种语言，新网页显示的标题、简介、页头、正文、页脚，和参照网站（默认是线上正式站，
//    用旧的"同页切换语言"方式打开）完全一致。用来确认改成三语独立网址后没有丢字、错语言。
//    参照网站可用环境变量 COMPARE_ORIGIN 指定；设为 none 则跳过对照。
// 2. 不跑脚本时：页头导航、该语言的正文标题、规范网址、语言互标、结构化数据都在。
// 3. 交互：语言按钮、语言提示条、选过语言后的自动换页、学校筛选、留言窗口、文章分类。

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { LANGS, LANG_ATTR, PAGES, pageUrl, pageLangs } from './site.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const COMPARE_ORIGIN = process.env.COMPARE_ORIGIN || 'https://www.kissho.school';
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 8790;
const LOCAL = `http://localhost:${PORT}`;

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, LOCAL).pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(DIST, p);
  if (!file.startsWith(DIST) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(PORT, r));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-first-run', '--lang=zh-CN'] });
const failures = [];
const notes = [];
function fail(msg) { failures.push(msg); }

const norm = (s) => String(s || '').replace(/\s+/g, ' ').trim();

async function snapshot(url, { oldLang, browserLangs, js = true, choice } = {}) {
  // 每次检查用一个全新的浏览器会话（相当于无痕窗口），互不影响
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  const origClose = page.close.bind(page);
  page.close = async () => { await origClose(); await context.close(); };
  await page.setViewport({ width: 1280, height: 900 });
  page.setJavaScriptEnabled(js);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/insights|favicon|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('requestfailed', (r) => {
    if (/_vercel\/insights|formspree/.test(r.url()) || (r.failure() && r.failure().errorText === 'net::ERR_ABORTED')) return;
    errors.push('请求失败 ' + r.url() + ' ' + (r.failure() ? r.failure().errorText : ''));
  });
  page.on('response', (r) => { if (r.status() >= 400 && !/_vercel\/insights|favicon/.test(r.url())) errors.push(`${r.status()} ${r.url()}`); });
  await page.evaluateOnNewDocument((oldLang, browserLangs, choice) => {
    try {
      if (oldLang) localStorage.setItem('kissho-lang', oldLang);
      if (choice) localStorage.setItem('kissho-lang-choice', choice);
    } catch (e) {}
    if (browserLangs) {
      Object.defineProperty(navigator, 'languages', { get: () => browserLangs });
      Object.defineProperty(navigator, 'language', { get: () => browserLangs[0] });
    }
  }, oldLang || null, browserLangs || null, choice || null);
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 45000 });
  await new Promise((r) => setTimeout(r, 400));
  const data = await page.evaluate(() => {
    const text = (sel) => { const el = document.querySelector(sel); return el ? el.innerText : ''; };
    const main = document.querySelector('main');
    return {
      url: location.href,
      lang: document.documentElement.getAttribute('lang'),
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
      nav: [...document.querySelectorAll('.site-header .nav-link')].map((a) => a.textContent),
      main: main ? main.innerText : '',
      footer: text('footer.site-footer'),
      langLinks: [...document.querySelectorAll('.site-header .lang-btn')].map((a) => a.getAttribute('href')),
      bar: document.querySelector('.lang-suggest') ? document.querySelector('.lang-suggest').innerText : null,
      barHref: document.querySelector('.lang-suggest-link')?.getAttribute('href') || null
    };
  });
  return { page, data, errors };
}

// ── 1. 对照参照网站 ──
// 只有中文版的页面（单校申请指南、常见问题）是新加的，参照网站上可能还没有，所以不对照；
// 它们的语言按钮指向别的语言的 fallback 页（见 HTML 的 data-lang-fallback）。
const FALLBACK = { 'faq.html': 'index.html' };
const fallbackFor = (p) => FALLBACK[p.file] || (p.kind === 'school' ? 'schools.html' : 'index.html');
for (const p of PAGES) {
  for (const lang of pageLangs(p)) {
    const label = `${pageUrl(lang, p.file)}`;
    const now = await snapshot(LOCAL + pageUrl(lang, p.file), { browserLangs: [LANG_ATTR[lang]] });
    if (now.errors.length) fail(`${label} 有报错：${now.errors.join(' | ')}`);
    if (now.data.lang !== LANG_ATTR[lang]) fail(`${label} 语言标记是 ${now.data.lang}`);
    if (now.data.bar) fail(`${label} 浏览器语言相同却出现了语言提示条`);
    const expectLinks = ['ja', 'en', 'zh'].map((l) => pageUrl(l, pageLangs(p).includes(l) ? p.file : fallbackFor(p)));
    if (JSON.stringify(now.data.langLinks) !== JSON.stringify(expectLinks)) fail(`${label} 语言按钮链接不对：${now.data.langLinks}`);

    if (COMPARE_ORIGIN !== 'none' && !p.langs) {
      const ref = await snapshot(COMPARE_ORIGIN + '/' + (p.file === 'index.html' ? '' : p.file), { oldLang: lang, browserLangs: [LANG_ATTR[lang]] });
      for (const key of ['title', 'description', 'nav', 'main', 'footer']) {
        const a = norm(JSON.stringify(ref.data[key]));
        const b = norm(JSON.stringify(now.data[key]));
        if (a !== b) {
          let i = 0;
          while (i < a.length && a[i] === b[i]) i++;
          fail(`${label} 的 ${key} 和参照网站不同，第 ${i} 个字起：\n    参照：…${a.slice(Math.max(0, i - 40), i + 80)}\n    新版：…${b.slice(Math.max(0, i - 40), i + 80)}`);
        }
      }
      await ref.page.close();
    }
    await now.page.close();
  }
}
notes.push(COMPARE_ORIGIN === 'none' ? '跳过了对照' : `三语页面已和 ${COMPARE_ORIGIN} 逐页对照（只有中文版的新页面不对照）`);

// ── 2. 不跑脚本时 ──
for (const p of PAGES) {
  for (const lang of pageLangs(p)) {
    const label = pageUrl(lang, p.file);
    const html = fs.readFileSync(path.join(DIST, pageUrl(lang, p.file), p.file === 'index.html' ? 'index.html' : ''), 'utf8');
    const canon = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
    if (canon.length !== 1 || !canon[0].endsWith(pageUrl(lang, p.file))) fail(`${label} 规范网址不对：${canon}`);
    const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)"/g)].map((m) => m[1]);
    const expectAlt = pageLangs(p).length > 1 ? pageLangs(p).map((l) => LANG_ATTR[l]).concat('x-default') : pageLangs(p).map((l) => LANG_ATTR[l]);
    if (alternates.join(',') !== expectAlt.join(',')) fail(`${label} 语言互标不对：${alternates}`);
    const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    if (ld.length !== 1) fail(`${label} 结构化数据有 ${ld.length} 段`);
    else { try { JSON.parse(ld[0][1]); } catch (e) { fail(`${label} 结构化数据不是合法 JSON`); } }
    if (/data-lang-pending|contact-message-widget|lang-suggest"/.test(html)) fail(`${label} 静态网页里混进了只该在浏览器里出现的东西`);
  }
  const offLang = pageLangs(p).includes('ja') ? 'ja' : pageLangs(p)[0];
  const off = await snapshot(LOCAL + pageUrl(offLang, p.file), { js: false });
  if (off.data.nav.length !== 7) fail(`${pageUrl(offLang, p.file)} 不跑脚本时页头导航只有 ${off.data.nav.length} 项`);
  if (off.data.lang !== LANG_ATTR[offLang]) fail(`${pageUrl(offLang, p.file)} 不跑脚本时语言是 ${off.data.lang}`);
  await off.page.close();
}

// ── 3. 交互 ──
{
  // 日文浏览器打开中文首页：出现日文提示条，指向 /ja/
  const s = await snapshot(LOCAL + '/', { browserLangs: ['ja-JP', 'ja'] });
  if (!s.data.bar || s.data.barHref !== '/ja/') fail(`日文浏览器开中文首页，提示条不对：${s.data.bar} ${s.data.barHref}`);
  // 点提示条 → 去 /ja/，并记住选择
  await Promise.all([s.page.waitForNavigation({ waitUntil: 'networkidle0' }), s.page.click('.lang-suggest-link')]);
  if (!s.page.url().endsWith('/ja/')) fail(`点提示条后到了 ${s.page.url()}`);
  const stored = await s.page.evaluate(() => localStorage.getItem('kissho-lang-choice'));
  if (stored !== 'ja') fail(`点提示条后没记住语言：${stored}`);
  // 记住了日文后，再打开中文的咨询服务页 → 自动换到 /ja/services.html
  await s.page.goto(LOCAL + '/services.html', { waitUntil: 'networkidle0' });
  if (!s.page.url().endsWith('/ja/services.html')) fail(`选过日文后打开中文页没有换到日文：${s.page.url()}`);
  // 记住了日文后，打开只有中文的申请指南 → 留在中文页（不跳到不存在的 /ja/ 页）
  await s.page.goto(LOCAL + '/school-asij.html', { waitUntil: 'networkidle0' });
  if (!s.page.url().endsWith('/school-asij.html') || s.page.url().includes('/ja/')) fail(`选过日文后打开中文申请指南被跳走了：${s.page.url()}`);
  await s.page.goto(LOCAL + '/ja/services.html', { waitUntil: 'networkidle0' });
  // 在日文页点"中文"按钮 → 去中文页，并改记中文
  await Promise.all([s.page.waitForNavigation({ waitUntil: 'networkidle0' }), s.page.click('.site-header .lang-btn[data-lang="zh"]')]);
  if (!s.page.url().endsWith('/services.html') || s.page.url().includes('/ja/')) fail(`点中文按钮后到了 ${s.page.url()}`);
  // 关掉提示条
  await s.page.close();

  const c = await snapshot(LOCAL + '/en/', { browserLangs: ['zh-CN', 'zh'] });
  if (!c.data.bar || c.data.barHref !== '/') fail(`中文浏览器开英文首页，提示条不对：${c.data.bar} ${c.data.barHref}`);
  await c.page.click('.lang-suggest-close');
  const gone = await c.page.evaluate(() => !document.querySelector('.lang-suggest'));
  if (!gone) fail('提示条关不掉');
  await c.page.reload({ waitUntil: 'networkidle0' });
  if (await c.page.$('.lang-suggest')) fail('关掉提示条后刷新又出现了');
  await c.page.close();
}
{
  // 学校筛选（日文页）
  const s = await snapshot(LOCAL + '/ja/schools.html', { browserLangs: ['ja'] });
  const before = await s.page.$$eval('#schoolsGrid .school-card-v2', (els) => els.length);
  await s.page.select('#filterRegion', 'minato');
  await s.page.click('#searchBtn');
  await new Promise((r) => setTimeout(r, 300));
  const after = await s.page.$$eval('#schoolsGrid .school-card-v2', (els) => els.length);
  const countText = await s.page.$eval('#resultsCount', (el) => el.innerText);
  if (!(before === 24 && after > 0 && after < 24)) fail(`学校筛选不对：筛选前 ${before}，筛选后 ${after}`);
  notes.push(`学校筛选（日文）：筛选前 ${before} 所，选港区后 ${after} 所，"${norm(countText)}"`);
  await s.page.close();
}
{
  // 留言窗口（英文页）：打开、"怎么找到我们"是英文
  const s = await snapshot(LOCAL + '/en/contact.html', { browserLangs: ['en'] });
  await s.page.click('.contact-message-toggle');
  const opts = await s.page.$$eval('#contactMessageSource option', (os) => os.map((o) => o.textContent));
  if (opts[2] !== 'ChatGPT' || opts[1] !== 'Google or another search engine') fail(`英文留言窗口选项不对：${opts}`);
  await s.page.close();
}
{
  // 文章分类按钮（英文页）
  const s = await snapshot(LOCAL + '/en/articles.html', { browserLangs: ['en'] });
  const chips = await s.page.$$('.cats .chip');
  notes.push(`文章分类按钮：${chips.length} 个（少于 8 篇时整栏隐藏）`);
  await s.page.close();
}

await browser.close();
server.close();

console.log(notes.map((n) => '· ' + n).join('\n'));
if (failures.length) {
  console.log(`\n✗ ${failures.length} 项不通过：\n` + failures.map((f) => '  - ' + f).join('\n'));
  process.exit(1);
}
console.log('\n✓ 全部通过');
