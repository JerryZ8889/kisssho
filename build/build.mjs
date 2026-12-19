// 生成三语静态网站，输出到 dist/（Vercel 上线时自动运行，本地也可运行：node build/build.mjs）。
//
// 做法：根目录的 11 个页面是"源文件"（中文 HTML + 三语文案）。对每一页、每种语言，
// 在 jsdom（Node 里的模拟浏览器）里把页面原样跑一遍：script.js 注入页头页脚、换成该语言的文字、
// page-content.js 填文章正文……跑完把结果存成静态 HTML。这样不跑脚本的抓取程序（多数 AI 爬虫）
// 也能读到完整的页头导航和该语言的正文。
// 上线后浏览器里 script.js 会再跑一遍，结果和生成时一样，所以页面交互都照旧。
// 为什么这样设计见本地文档 design/SEO.md 第 6 条。

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { JSDOM, VirtualConsole } from 'jsdom';
import { ORIGIN, LANGS, LANG_ATTR, X_DEFAULT_LANG, PAGES, pageUrl, pageLangs, absoluteUrl, structuredData } from './site.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'dist');

// 不复制到网站上的东西：工具、文档、原始数据、参考文件，以及要单独生成的页面和站点地图
const SKIP = new Set([
  '.git', '.github', '.claude', '.vercel', '.DS_Store', '.gitignore', 'node_modules', 'dist', 'build', 'design', 'docs',
  'vercel.json', 'footer.html', 'placeholder-reference.html', 'sitemap.xml', '品川',
  ...PAGES.map((p) => p.file)
]);
const SKIP_EXT = new Set(['.md', '.xlsx', '.docx', '.py', '.saving']);

function copyAssets(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    if (SKIP.has(entry.name) || entry.name.startsWith('.')) continue;
    if (SKIP_EXT.has(path.extname(entry.name).toLowerCase())) continue;
    const src = path.join(from, entry.name);
    const dest = path.join(to, entry.name);
    if (entry.isDirectory()) copyAssets(src, dest);
    else fs.copyFileSync(src, dest);
  }
}

// 本站的脚本和样式文件，地址后面自动加上内容指纹 ?v=xxxx：文件一改，指纹就变，
// 访客浏览器就会重新下载，不会拿旧文件配新网页（以前靠手工改 ?v=，容易忘）。
const fingerprints = new Map();
function fingerprint(clean) {
  if (!fingerprints.has(clean)) {
    const content = fs.readFileSync(path.join(ROOT, clean));
    fingerprints.set(clean, crypto.createHash('sha1').update(content).digest('hex').slice(0, 10));
  }
  return fingerprints.get(clean);
}
function stampAssets(doc) {
  for (const el of doc.querySelectorAll('script[src], link[rel="stylesheet"][href]')) {
    const attr = el.hasAttribute('src') ? 'src' : 'href';
    const clean = decodeURIComponent(el.getAttribute(attr).split('?')[0]);
    if (!clean.startsWith('/') || clean.startsWith('/_vercel/') || clean.startsWith('//')) continue;
    el.setAttribute(attr, `${encodeURI(clean)}?v=${fingerprint(clean)}`);
  }
}

function headLink(doc, attrs) {
  const el = doc.createElement('link');
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function render(page, lang) {
  const source = fs.readFileSync(path.join(ROOT, page.file), 'utf8');
  const url = absoluteUrl(pageUrl(lang, page.file));
  const problems = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', (e) => problems.push(e.message));
  virtualConsole.on('error', (...args) => problems.push(args.join(' ')));

  const dom = new JSDOM(source, { url, runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole });
  const { window } = dom;
  const doc = window.document;

  // 1. 这一页的语言、规范网址、三种语言版本互标（要在跑脚本之前设好，脚本会据此生成分享信息）
  doc.documentElement.setAttribute('lang', LANG_ATTR[lang]);
  doc.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang], script[type="application/ld+json"]').forEach((el) => el.remove());
  const viewport = doc.querySelector('meta[name="viewport"]');
  const headLinks = [headLink(doc, { rel: 'canonical', href: url })];
  // 只互标真有的语言版本；只有一种语言的页面不写 x-default
  const langs = pageLangs(page);
  for (const other of langs) {
    headLinks.push(headLink(doc, { rel: 'alternate', hreflang: LANG_ATTR[other], href: absoluteUrl(pageUrl(other, page.file)) }));
  }
  if (langs.length > 1) {
    const xDefault = langs.includes(X_DEFAULT_LANG) ? X_DEFAULT_LANG : langs[0];
    headLinks.push(headLink(doc, { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(pageUrl(xDefault, page.file)) }));
  }
  let anchor = viewport;
  for (const el of headLinks) {
    anchor.after(el);
    anchor = el;
  }

  // 2. 按页面里的顺序跑脚本（lang-boot.js 只管访客跳转、统计脚本只在线上有，都跳过）
  window.__KISSHO_BUILD__ = true;
  window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
  window.scrollTo = () => {};
  const context = dom.getInternalVMContext();
  for (const script of [...doc.querySelectorAll('script')]) {
    const type = script.getAttribute('type');
    if (type && type !== 'text/javascript') continue;
    const src = script.getAttribute('src');
    let code;
    let name;
    if (src) {
      const clean = decodeURIComponent(src.split('?')[0]);
      if (clean === '/lang-boot.js' || clean.startsWith('/_vercel/')) continue;
      if (!clean.startsWith('/')) throw new Error(`${page.file}: 脚本路径必须以 / 开头：${src}`);
      code = fs.readFileSync(path.join(ROOT, clean), 'utf8');
      name = clean;
    } else {
      code = script.textContent;
      name = `${page.file} 内嵌脚本`;
    }
    try {
      new vm.Script(code, { filename: name }).runInContext(context);
    } catch (e) {
      throw new Error(`${page.file} (${lang}) 运行 ${name} 出错：${e.message}`);
    }
  }
  if (problems.length) throw new Error(`${page.file} (${lang}) 运行时报错：\n${problems.join('\n')}`);

  // 3. 清掉只在浏览器运行时才有意义的标记；脚本和样式加内容指纹
  doc.querySelectorAll('[data-reveal-bound]').forEach((el) => el.removeAttribute('data-reveal-bound'));
  stampAssets(doc);

  // 4. 结构化数据（用跑完脚本后的该语言标题和简介）
  const info = {
    title: doc.title.trim(),
    description: (doc.querySelector('meta[name="description"]')?.getAttribute('content') || '').trim(),
    serviceNames: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => window.kisshoT(`services.s${n}.title`)),
    // 页面上的问答（.faq-item 里的 .faq-q / .faq-a），生成 FAQPage 结构化数据；和页面上显示的文字完全一致
    faq: [...doc.querySelectorAll('.faq-item')].map((item) => ({
      q: (item.querySelector('.faq-q')?.textContent || '').replace(/\s+/g, ' ').trim(),
      a: (item.querySelector('.faq-a')?.textContent || '').replace(/\s+/g, ' ').trim()
    })).filter((qa) => qa.q && qa.a)
  };
  const ld = doc.createElement('script');
  ld.setAttribute('type', 'application/ld+json');
  ld.textContent = '\n' + JSON.stringify(structuredData(lang, page, info), null, 2) + '\n';
  doc.head.appendChild(ld);

  const html = dom.serialize();
  window.close();
  return { html, info };
}

function sitemap() {
  const urls = [];
  for (const page of PAGES) {
    for (const lang of pageLangs(page)) {
      urls.push(`  <url>\n    <loc>${absoluteUrl(pageUrl(lang, page.file))}</loc>\n    <lastmod>${page.lastmod}</lastmod>\n  </url>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

// ── 生成 ──
fs.rmSync(OUT, { recursive: true, force: true });
copyAssets(ROOT, OUT);

const report = [];
for (const page of PAGES) {
  for (const lang of pageLangs(page)) {
    const { html, info } = render(page, lang);
    const outFile = path.join(OUT, decodeURI(pageUrl(lang, page.file)), page.file === 'index.html' ? 'index.html' : '');
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html);
    report.push(`${lang}  ${pageUrl(lang, page.file).padEnd(36)} ${info.title}`);
  }
}
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sitemap());

console.log(report.join('\n'));
console.log(`\n已生成 ${report.length} 个页面到 dist/（${ORIGIN}）`);
