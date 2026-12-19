// 每页 <head> 里最先加载，必须同步执行。
// 三种语言各有自己的网址（中文 /、英文 /en/、日文 /ja/），这一页是什么语言由 <html lang> 决定。
// 只有一种情况会换页：访客以前亲手点过语言按钮（存在 kissho-lang-choice），而这一页是另一种语言，
// 就在页面画出来之前直接换到那种语言的同一页，免得先闪一下别的语言。
// 没点过的访客不跳转（script.js 会在页面底部提示有对应语言版本）；搜索引擎的抓取程序不存这个选择，所以也不会被跳走。
(function () {
  var attr = (document.documentElement.getAttribute('lang') || '').toLowerCase();
  var page = attr.indexOf('ja') === 0 ? 'ja' : attr.indexOf('en') === 0 ? 'en' : 'zh';
  var choice = null;
  try { choice = localStorage.getItem('kissho-lang-choice'); } catch (e) {}
  var base = { zh: '/', en: '/en/', ja: '/ja/' }[choice];
  if (!base || choice === page) return;
  // 这一页没有访客选的那种语言版本（例如只有中文的单校申请指南），就留在这一页
  var langs = document.documentElement.getAttribute('data-page-langs');
  if (langs && langs.split(/[\s,]+/).indexOf(choice) === -1) return;
  var file = location.pathname.split('/').pop();
  location.replace(base + (file === 'index.html' ? '' : file) + location.search + location.hash);
})();
