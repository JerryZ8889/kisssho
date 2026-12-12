// 在页面画出来之前定下语言（每页 <head> 里最先加载，必须同步执行）。
// 访客选过语言就用选过的；没选过就看浏览器语言：日文→日文，中文→中文，英文和其他语言→英文。
// 规则和 MAP、学伴一样。页面 HTML 里写的是中文，语言不是中文时先把页面藏起来，
// 等 script.js 换好文字再显示，所以访客不会先看到一闪而过的中文。
(function () {
  var lang = null;
  try { lang = localStorage.getItem('kissho-lang'); } catch (e) {}
  if (lang !== 'zh' && lang !== 'en' && lang !== 'ja') {
    var tags = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    lang = 'en';
    for (var i = 0; i < tags.length; i++) {
      var base = String(tags[i]).toLowerCase().split('-')[0];
      if (base === 'ja' || base === 'zh' || base === 'en') { lang = base; break; }
    }
  }
  window.kisshoInitialLang = lang;
  var root = document.documentElement;
  root.lang = lang === 'zh' ? 'zh-CN' : lang;
  if (lang !== 'zh') root.setAttribute('data-lang-pending', '');
})();
