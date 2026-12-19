// ── Translations ──────────────────────────────────────────────────────────
var LANGS = ['ja', 'en', 'zh'];
// 三种语言各有自己的网址：中文在根目录，英文在 /en/，日文在 /ja/（为什么见本地 design/SEO.md 第 6 条）
var LANG_BASE = { zh: '/', en: '/en/', ja: '/ja/' };
var LANG_ATTR = { zh: 'zh-CN', en: 'en', ja: 'ja' };
// 这一页是哪种语言：由生成好的网页 <html lang> 决定，不再看浏览器语言
var PAGE_LANG = (function () {
  var attr = (document.documentElement.getAttribute('lang') || '').toLowerCase();
  if (attr.indexOf('ja') === 0) return 'ja';
  if (attr.indexOf('en') === 0) return 'en';
  return 'zh';
})();
// 这一页有哪些语言版本：<html data-page-langs="zh"> 表示只有中文版（单校申请指南、常见问题）。
// 没写就是三种都有。另一种语言没有这一页时，语言按钮和提示条改指向那种语言的 data-lang-fallback 页。
var PAGE_LANGS = (function () {
  var attr = document.documentElement.getAttribute('data-page-langs');
  return attr ? attr.split(/[\s,]+/).filter(Boolean) : ['zh', 'en', 'ja'];
})();
var PAGE_LANG_FALLBACK = document.documentElement.getAttribute('data-lang-fallback') || 'index.html';
// 生成静态网页时（build/build.mjs）为 true：只出页面内容，不加留言窗口、语言提示这些只给真人访客用的东西
var IS_BUILD = !!window.__KISSHO_BUILD__;
// 访客亲手选过的语言（点了语言按钮或提示条）。lang-boot.js 据此把访客带到对应语言的同一页
var LANG_CHOICE_KEY = 'kissho-lang-choice';
var SITE_ORIGIN = 'https://www.kissho.school';
var SHARE_CARD = { zh: '/brand/share-card-zh.png', en: '/brand/share-card-en.png', ja: '/brand/share-card-ja.png' };
var NAV_TOGGLE_LABELS = {
  zh: { open: '打开菜单', close: '关闭菜单' },
  en: { open: 'Open menu', close: 'Close menu' },
  ja: { open: 'メニューを開く', close: 'メニューを閉じる' }
};
var PAGE_META_FALLBACKS = {
  'contact.html': {
    zh: {
      title: '联系我们 | 吉祥书院 KISSHO SCHOOL',
      description: '通过微信、小红书、电话或邮件联系吉祥书院，开始您的东京国际学校咨询。'
    },
    en: {
      title: 'Contact | KISSHO SCHOOL',
      description: 'Reach KISSHO SCHOOL via WeChat, Xiaohongshu, phone, or email to start your Tokyo international school consultation.'
    },
    ja: {
      title: 'お問い合わせ | KISSHO SCHOOL',
      description: 'WeChat、電話、メールなどから KISSHO SCHOOL に連絡し、東京のインターナショナルスクール相談を始められます。'
    }
  }
};
var T = {
  zh: {
    'nav.home':'首页','nav.schools':'学校探索','nav.articles':'深度文章',
    'nav.tools':'教育软件','nav.services':'咨询服务','nav.about':'关于我们','nav.contact':'联系我们',
    'footer.brand_desc':'吉祥书院立足东京，为家庭提供国际学校升学咨询、个性化学习辅导和自主研发的教育软件。',
    'footer.nav_schools':'学校探索','footer.nav_articles':'深度文章',
    'footer.nav_tools':'教育软件','footer.nav_services':'咨询服务','footer.nav_about':'关于我们',
    'footer.contact_wechat':'微信号：13732203788',
    'footer.contact_xhs':'小红书 · 吉祥书院：422507043',
    'footer.contact_phone':'080-7280-1958',
    'footer.contact_email':'service@kissho.school',
    'index.hero.kicker':'Tokyo International School Consulting',
    'index.hero.title':'陪伴您和孩子走进<em>最适合的国际学校</em>',
    'index.hero.desc':'从选校咨询到入学落地，从 MAP 备考到以 AI 为基础的教育系统 —— 我们自己的孩子也在东京的国际学校，深知这条路上的每一个选择有多重要。',
    'index.hero.btn_services':'了解我们的服务','index.hero.btn_schools':'探索学校',
    'index.offer.kicker':'What We Offer','index.offer.title':'围绕国际学校，我们做这些事',
    'index.offer.desc':'从信息到决策，从入学到学习，一步步陪你走通。',
    'index.mod.schools.title':'学校探索','index.mod.schools.desc':'覆盖东京所有国际学校，按区域、课程体系、年级、学费筛选浏览。找到最适合孩子的学校。',
    'index.mod.articles.title':'深度文章','index.mod.articles.desc':'访校手记、选校方法论、课程体系解读、备考经验。来自真实探访和一线经验的深度内容。',
    'index.mod.tools.title':'教育软件','index.mod.tools.desc':'MAP 测试+练习、中文读写训练 —— 我们为自己的孩子开发的教育软件，现在也开放给更多家庭。',
    'index.mod.consulting.title':'咨询服务','index.mod.consulting.desc':'一对一选校评估、访校陪同、材料指导、面试辅导与口译。从信息到执行落地，全程支持。',
    'index.featured.kicker':'Featured Insights','index.featured.title':'深度文章',
    'index.featured.desc':'超过十年的经验总结，帮您在做决定前看清全貌。',
    'index.article1.title':'东京国际学校择校实战指南',
    'index.article1.excerpt':'从课程体系到申请流程，帮你建立清晰的选校框架，找到最适合自己家庭的方向。',
    'index.article2.title':'IB、A-Level、AP — 三大课程体系全解读',
    'index.article2.excerpt':'IB、A-Level、AP 有什么区别？哪个更适合您的孩子？一次讲清楚。',
    'index.article3.title':'MAP 测试备考指南 — 读懂自适应考试，孩子从容应对',
    'index.article3.excerpt':'MAP 是什么？RIT 分数怎么看？中国孩子容易踩哪些坑？从考试机制讲到备考策略。',
    'index.about.kicker':'About Us','index.about.title':'关于吉祥书院',
    'index.about.quote':'"陪伴您和孩子，走进更适合的国际学校"',
    'index.about.desc1':'吉祥书院的故事，始于我们为四个孩子选学校的经历。孩子们从上海德威国际学校（Dulwich College Shanghai）转入东京清泉国际学校（Seisen International School） —— 从选校、备考到面试、入学，每一步我们都亲身走过。',
    'index.about.desc2':'我们深耕教育行业超过十年，用产品思维和数据能力搭建选校工具与知识库。我们热爱这个行业，用心对待每一个家庭，为您找到最适合孩子的学校。',
    'index.about.btn':'了解更多',
    'about.kicker':'About Us','about.title':'吉祥书院',
    'about.tagline':'陪伴每一个家庭，走进最适合的国际学校。',
    'about.quote':'我们是和您走在同一条路上的家长',
    'about.brand':'吉祥书院（KISSHO SCHOOL）是吉祥株式会社旗下的教育品牌，立足日本东京，专注于国际学校升学咨询、个性化学习辅导与教育软件研发。',
    'about.story1':'多年前，我们带着四个孩子从上海来到东京。孩子们从上海德威国际学校（Dulwich College Shanghai）转入清泉国际学校（Seisen International School）。从选校、备考、面试到正式入学，每一步我们都亲身走过，也切身体会过其中的迷茫与焦虑。',
    'about.story2':'东京的国际学校各具特色，课程体系、教育理念与招生要求也不尽相同。然而，相关信息分散，中文资料有限，许多家庭往往只能依靠零散的信息和口口相传的经验做出重要的教育决策。',
    'about.map':'我们希望把自己走过的路，变成一张清晰的地图，让后来的家庭少走一些弯路。',
    'about.story3':'我们深耕教育行业，将国际教育实践经验与互联网产品研发能力相结合，建立了东京国际学校知识库与选校工具，为每一个家庭提供从择校规划、访校咨询到入学备考与学习辅导的个性化服务。',
    'about.software':'在陪伴孩子成长的过程中，我们也深刻地感受到，每个孩子都有自己的学习节奏、兴趣与潜能。为此，我们自主研发了 <a href="tools.html#catherine">AI 私人老师</a>、<a href="tools.html#map">MAP 模拟测试与专项练习</a>等教育软件，希望借助技术的力量，让因材施教真正融入孩子的日常学习。',
    'about.story4':'我们始终相信，最好的学校，是最适合孩子的那一所。',
    'about.closing':'这条路，我们陪您一起走。',
    'about.founder.kicker':'Founder','about.founder.title':'创始人介绍',
    'about.founder.background':'毕业于巴黎大学数学与计算机应用专业，拥有十余年移动互联网创业及企业经营管理经验，曾经营年营业额超过30亿元人民币的企业。',
    'about.founder.family':'作为四个孩子的父亲，亲身经历了孩子们从上海德威国际学校（Dulwich College Shanghai）转入东京清泉国际学校（Seisen International School）的全过程。从学校选择、课程体系比较，到入学评估、面试准备及入学后的学习与成长，对国际教育有着长期的关注与切身的体会。',
    'about.founder.motivation':'创办吉祥书院的初衷，源于对自己孩子教育的思考，以及对每一个家庭在教育选择中所面临的困惑与焦虑的理解。',
    'about.founder.work':'在吉祥书院，我们持续研究东京国际学校的教育理念、课程体系、招生要求及入学评估标准，涵盖 IB、A-Level、AP 等主流国际课程体系。结合多年的产品设计与数据分析经验，系统搭建国际学校知识库与选校工具，为不同背景、不同成长阶段的孩子提供个性化的教育解决方案。',
    'about.founder.technology':'随着人工智能的发展，我们也在积极探索教育与科技的深度融合，自主研发 Catherine AI 私人老师、MAP 模拟测试与专项练习等教育产品，希望让更多孩子享受到真正适合自己的个性化教育。',
    'about.founder.belief':'我们相信，每一个孩子都有自己独特的成长节奏。教育的意义，在于发现他们的潜能，帮助他们找到适合自己的方向，并拥有实现梦想的能力。',
    'about.company.kicker':'Company Information','about.company.title':'公司信息',
    'services.kicker':'Consulting Services','services.title':'东京国际学校<wbr>升学咨询',
    'services.desc':'从信息到执行，您负责孩子和家庭节奏，我们负责学校信息、语言沟通、专业一对一辅导和流程推进。',
    'services.our.kicker':'Services','services.our.title':'我们提供的服务',
    'services.s1.title':'选校方向咨询','services.s2.title':'实地访校陪同',
    'services.s3.title':'入学申请材料制作','services.s4.title':'模拟测试与学力报告',
    'services.s5.title':'笔试面试辅导与现场陪同','services.s6.title':'入学后家校沟通支持',
    'services.s7.title':'全案托管','services.s8.title':'家长英语辅导',
    'services.process.kicker':'Process','services.process.title':'服务流程',
    'services.process.desc':'从第一次沟通到孩子入学的典型路径。',
    'services.step1.title':'初步沟通','services.step2.title':'选校方案',
    'services.step3.title':'实地探校','services.step4.title':'申请与备考',
    'services.step5.title':'面试陪同与翻译','services.step6.title':'入学与持续支持',
    'services.step7.title':'家长英语辅导',
    'services.cta.title':'开始咨询','services.cta.desc':'每个家庭的情况不同，欢迎先和我们聊聊。',
    'services.cta.btn':'联系我们',
    'contact.kicker':'Contact','contact.title':'联系我们',
    'contact.desc':'选择你方便的方式，和我们聊聊孩子的国际学校想法。',
    'contact.wechat.name':'微信','contact.wechat.number':'微信号：13732203788',
    'contact.wechat.hint':'请告诉我们孩子目前的年级和计划入学的时间',
    'contact.xhs.name':'小红书','contact.xhs.number':'吉祥书院：422507043',
    'contact.xhs.hint':'关注我们获取东京国际学校的最新资讯和深度内容',
    'contact.phone.name':'电话','contact.phone.hint':'欢迎来电，我们一起找到最合适的东京国际学校',
    'contact.email.name':'邮件','contact.email.hint':'除深夜，都会很快回复',
    'contact.office.kicker':'Office','contact.access.label':'Access',
    'contact.address.value':'東京都豊島区目白５丁目８番１９号 吉祥ビル',
    'contact.access.value':'山手线（JR） 目白站（Mejiro），西武池袋线（SI） 椎名町站（Shiinamachi），大江户线（E） 落合南长崎站（Ochiai-Minaminagasaki） 皆可到达',
    'tools.kicker':'Software','tools.title':'教育软件<span style="letter-spacing:normal;">（限时免费中）</span>',
    'tools.desc':'我们为自己在东京国际学校就读的孩子开发的教育软件，现在也开放给更多家庭使用。',
    'tools.map.title':"MAP 模拟测试 + 专项练习",
    'tools.map.desc':"为帮助学生准备国际学校入学时的 MAP 测试，我们开发了这套面向 1–12 年级的模拟测试与专项练习软件，涵盖数学（Math）、语言运用（Language Usage）、阅读（Reading）和科学（Science）。系统结合自适应测评和知识点诊断，帮助学习者准确了解当前的学习水平，并通过有针对性的练习巩固薄弱知识点。",
    'tools.map.f1':"四科题库收录 7 万多道题，覆盖不同知识点和难度。",
    'tools.map.f2':"自适应测评。系统在测试过程中根据学生的作答动态调整题目难度。1–2 年级提供英文读题支持。",
    'tools.map.f3':"专项练习。针对测评中发现的薄弱知识点推荐练习，配有英文讲解，支持错题复习。",
    'tools.map.f4':"诊断报告。支持英语、日语和中文，包含测评结果、逐题分析和专项练习建议。",
    'tools.map.btn':"开始练习",
    'tools.chinese.title':'中文练习',
    'tools.chinese.desc':'国际学校的孩子容易在英语环境中逐渐弱化中文能力。这套工具帮助孩子在日常学习之余，保持和提升中文读写水平。',
    'tools.chinese.btn':'开始练习','tools.japanese.title':'日文假名练习',
    'tools.japanese.desc':'帮助孩子和家长快速掌握日语平假名与片假名的认读与书写，为在日本的日常生活和学校沟通打下基础。',
    'tools.japanese.btn':'开始练习','tools.why.title':'为什么我们做教育软件？',
    'articles.kicker':'Insights','articles.title':'深度文章',
    'articles.desc':'访校手记、选校方法、课程体系解读、MAP 备考指南。来自真实探访和多年经验积累。',
    'articles.filter.all':'全部','articles.filter.visit':'访校记录',
    'articles.filter.method':'选校方法论','articles.filter.curriculum':'课程体系 解读',
    'articles.filter.map':'MAP 备考',
    'articles.card1.title':'品川国际学校深度访校记 — 麻雀虽小，五脏俱全',
    'articles.card1.excerpt':'访遍东京 15 所国际学校，品川国际是让我最意外的惊喜之一。IB 双课程、双校区、马路对面的综合体育馆，加上狼性十足的招生节奏。',
    'articles.card1.date':'吉祥书院 · 2023年1月访校',
    'articles.card2.title':'东京国际学校怎么选 — 一份来自过来人的择校指南',
    'articles.card2.excerpt':'从课程体系到申请流程，从孩子的英语基础到家长的面试准备。帮你建立清晰的选校框架，找到最适合自己家庭的方向。',
    'articles.card2.date':'吉祥书院 · 2026 年 3 月',
    'articles.card3.title':'IB、A-Level、AP — 东京国际学校三大课程体系全解读',
    'articles.card3.excerpt':'IB、A-Level、AP 有什么区别？哪个更适合您的孩子？从日常学习到大学申请，一次讲清楚。',
    'articles.card3.date':'吉祥书院 · 2025 年 10 月',
    'articles.card4.title':'MAP 测试备考指南 — 读懂自适应考试，让孩子从容应对',
    'articles.card4.excerpt':'MAP 是什么？RIT 分数怎么看？中国孩子容易踩哪些坑？从考试机制详细讲到备考策略。',
    'articles.card4.date':'吉祥书院 · 2026 年 5 月',
    'schools.kicker':'School Explorer','schools.title':'东京国际学校探索',
    'schools.desc':'涵盖东京及周边 115 所国际学校。23 个区域 · 14 种课程体系 · 学费从 50 万到 300 万日元以上。使用筛选工具缩小范围，找到值得进一步了解的学校。（持续完善中）',
    'schools.filter.region.label':'Region / 区域','schools.filter.region.all':'全部区域',
    'schools.filter.curr.label':'Curriculum / 课程体系','schools.filter.curr.all':'全部课程体系',
    'schools.filter.grade.label':'Grade / 年级段','schools.filter.grade.all':'全部年级',
    'schools.filter.tuition.label':'Tuition / 学费区间','schools.filter.tuition.all':'全部学费',
    'schools.btn.search':'搜索','schools.btn.reset':'重置筛选 · 显示全部',
    'schools.data.note':'数据库收录 <strong>115 所</strong>学校 · 覆盖东京 23 区及神奈川、千叶、埼玉、多摩地区<br>如需获取某所学校的详细信息或选校建议，欢迎<a href="contact.html" style="color:var(--red);">联系我们</a>',
    'schools.cta.title':'不确定哪所学校适合你的孩子？',
    'schools.cta.desc':'115 所学校看起来选择很多，但每个家庭的情况不同。我们帮您找到最适合孩子的学校。',
    'schools.cta.btn':'了解咨询服务',
    'schools.results.all':'共收录 <strong>{n} 所</strong>学校',
    'schools.results.filtered':'符合条件的学校共 <strong>{n} 所</strong>',
    'schools.results.none':'未找到符合条件的学校',
    'schools.no_results.text':'没有符合当前筛选条件的学校。',
    'schools.no_results.hint':'请尝试放宽筛选范围，或<a href="contact.html" style="color:var(--red);">联系我们</a>获取个性化建议。',
    'schools.pagination.prev':'上一页',
    'schools.pagination.next':'下一页',
    'schools.pagination.summary':'第 <strong>{page}</strong> / {pages} 页 · 当前显示 {start}-{end} / {total} 所',
    'schools.tuition.contact':'请联系学校',
  },
  en: {
    'nav.home':'Home','nav.schools':'Schools','nav.articles':'Insights',
    'nav.tools':'Software','nav.services':'Consulting','nav.about':'About','nav.contact':'Contact',
    'footer.brand_desc':'Based in Tokyo, KISSHO SCHOOL helps families apply to international schools, offers one-on-one tutoring, and develops educational software.',
    'footer.nav_schools':'Schools','footer.nav_articles':'Insights',
    'footer.nav_tools':'Software','footer.nav_services':'Consulting','footer.nav_about':'About',
    'footer.contact_wechat':'WeChat: 13732203788',
    'footer.contact_xhs':'Xiaohongshu · KISSHO SCHOOL: 422507043',
    'footer.contact_phone':'+81 80-7280-1958',
    'footer.contact_email':'service@kissho.school',
    'index.hero.kicker':'Tokyo International School Consulting',
    'index.hero.title':'Finding the <em>right international school</em> for your child',
    'index.hero.desc':'From school selection to enrollment, from MAP prep to AI-powered learning tools — our own children attend international schools in Tokyo, and we know firsthand how much every decision matters.',
    'index.hero.btn_services':'Our Services','index.hero.btn_schools':'Explore Schools',
    'index.offer.kicker':'What We Offer','index.offer.title':'What We Do',
    'index.offer.desc':'From information to decision, from enrollment to learning — we guide you every step of the way.',
    'index.mod.schools.title':'Schools','index.mod.schools.desc':'115+ international schools in and around Tokyo, searchable by area, curriculum, grade level, and tuition. Find the right school for your child.',
    'index.mod.articles.title':'Insights','index.mod.articles.desc':'School visit notes, selection methodology, curriculum guides, and exam prep — in-depth content from real visits and firsthand experience.',
    'index.mod.tools.title':'Software','index.mod.tools.desc':'MAP testing + practice, Chinese reading & writing — software we built for our own children, now open to all families.',
    'index.mod.consulting.title':'Consulting','index.mod.consulting.desc':'One-on-one school matching, accompanied school visits, application guidance, interview coaching, and interpretation. Full support from research to enrollment.',
    'index.featured.kicker':'Featured Insights','index.featured.title':'Insights',
    'index.featured.desc':'Over a decade of experience — helping you see the full picture before you decide.',
    'index.article1.title':'Tokyo International School Selection Guide',
    'index.article1.excerpt':'From curriculum systems to application processes — a clear framework to help you find the right fit for your family.',
    'index.article2.title':'IB, A-Level, AP — A Complete Guide to the Three Major Curricula',
    'index.article2.excerpt':'What are the differences between IB, A-Level, and AP? Which is right for your child? All explained in one place.',
    'index.article3.title':'MAP Test Prep Guide — Understanding Adaptive Testing',
    'index.article3.excerpt':'What is MAP? How do you read RIT scores? What pitfalls do Chinese students often run into? From test mechanics to prep strategy.',
    'index.about.kicker':'About Us','index.about.title':'About KISSHO SCHOOL',
    'index.about.quote':'"Walking alongside you and your child, towards an international school that\'s a better fit."',
    'index.about.desc1':'KISSHO SCHOOL began with our search for a school for our four children. When they transferred from Dulwich College Shanghai to Seisen International School in Tokyo, we went through every step as a family, from choosing a school and preparing for entrance exams to interviewing and enrolling.',
    'index.about.desc2':'We’ve worked in education for more than a decade. We’ve drawn on our experience in product design and data analysis to build a school database and tools that make it easier to compare schools. We love what we do, and we take the time to get to know your family so we can help you find the right school for your child.',
    'index.about.btn':'Learn More',
    'about.kicker':'About Us','about.title':'KISSHO SCHOOL',
    'about.tagline':'Helping you find the right international school for your child.',
    'about.quote':'We’ve been where you are.',
    'about.brand':'Based in Tokyo, KISSHO SCHOOL helps families choose and apply to international schools. We also offer one-on-one tutoring and develop educational software. KISSHO SCHOOL is the education brand of 吉祥株式会社 (KISSHO K.K.).',
    'about.story1':'Years ago, we moved from Shanghai to Tokyo with our four children. They transferred from Dulwich College Shanghai to Seisen International School. From choosing a school and preparing for tests to interviews and enrollment, we remember how uncertain each step could feel.',
    'about.story2':'Each international school in Tokyo has its own curriculum, approach to teaching, and admissions requirements. When we were looking, the information we needed was scattered across different websites, and very little was available in Chinese. Like many families, we often relied on tips from other parents.',
    'about.map':'We wanted to turn the path we took into a clear map, so other families could find their way more easily.',
    'about.story3':'Our work in education shapes the tools we build. We’ve put Tokyo’s international schools in one searchable database so families can compare their options. We also help parents plan school visits and work with students on entrance exams and day-to-day learning.',
    'about.software':'Watching our children grow, we saw how differently they learn and what sparks each child’s curiosity. We developed <a href="tools.html#catherine">AI Personal Tutor</a> and <a href="tools.html#map">MAP Practice &amp; Growth</a> to make personalized learning part of everyday life.',
    'about.story4':'We believe the best school is the one that fits your child.',
    'about.closing':'We’re here for you every step of the way.',
    'about.founder.kicker':'KISSHO SCHOOL','about.founder.title':'Meet the Founder',
    'about.founder.background':'I graduated from the University of Paris with a degree in mathematics and computer applications. I spent more than a decade starting and running businesses in mobile technology, including a company with annual revenue of over RMB 3 billion.',
    'about.founder.family':'As a father of four, I helped my children transfer from Dulwich College Shanghai to Seisen International School in Tokyo. We compared schools and curricula, prepared for assessments and interviews, and watched our children settle in and grow. I’ve been closely involved in international education ever since.',
    'about.founder.motivation':'I started KISSHO SCHOOL because I knew how much was riding on those decisions for my own children. I understand how hard it can be for parents to sort through their options and feel confident about their choice.',
    'about.founder.work':'At KISSHO SCHOOL, we study how Tokyo’s international schools teach, what they look for in applicants, and how they assess students. We cover programs including IB, A-Level, and AP. Drawing on years of experience in product design and data analysis, we’ve built a school database and comparison tools to help us tailor our advice to each child’s background and stage of development.',
    'about.founder.technology':'We’re also exploring how AI can make learning more personal. We’ve developed Catherine AI Personal Tutor, MAP practice tests, and targeted exercises so more children can get the kind of support that works for them.',
    'about.founder.belief':'We believe every child grows at their own pace. Education should help children discover what they’re capable of, find their own direction, and develop the skills to pursue their dreams.',
    'about.company.kicker':'Company Information','about.company.title':'Company Info',
    'services.kicker':'Consulting Services','services.title':'Tokyo International School Admissions Consulting',
    'services.desc':'From information to action — you focus on your child and family; we handle school information, language, and the process.',
    'services.our.kicker':'Services','services.our.title':'What We Offer',
    'services.s1.title':'School Selection Consulting','services.s2.title':'Accompanied School Visits',
    'services.s3.title':'Application Materials','services.s4.title':'Mock Tests & Academic Assessment',
    'services.s5.title':'Written Test & Interview Coaching, with Interview-Day Support',
    'services.s6.title':'Post-Enrollment Communication Support',
    'services.s7.title':'Full-Service Package','services.s8.title':'Parent English Coaching',
    'services.process.kicker':'Process','services.process.title':'How It Works',
    'services.process.desc':'The typical journey from first conversation to enrollment.',
    'services.step1.title':'Initial Consultation','services.step2.title':'School Recommendations',
    'services.step3.title':'School Visits','services.step4.title':'Application & Preparation',
    'services.step5.title':'Interview Accompaniment','services.step6.title':'Enrollment & Ongoing Support',
    'services.step7.title':'Parent English Coaching',
    'services.cta.title':'Get Started','services.cta.desc':'Every family\'s situation is different. Let\'s start with a conversation.',
    'services.cta.btn':'Contact Us',
    'contact.kicker':'Contact','contact.title':'Contact Us',
    'contact.desc':'Choose whichever channel works best for you, and let\'s talk about your child\'s international school journey.',
    'contact.wechat.name':'WeChat','contact.wechat.number':'WeChat ID: 13732203788',
    'contact.wechat.hint':'Please let us know what grade your child is in now and when you’d like them to start.',
    'contact.xhs.name':'Xiaohongshu','contact.xhs.number':'KISSHO SCHOOL: 422507043',
    'contact.xhs.hint':'Follow us for the latest news and in-depth content on Tokyo international schools',
    'contact.phone.name':'Phone','contact.phone.hint':'Call us — let\'s find the right Tokyo international school together',
    'contact.email.name':'Email','contact.email.hint':'We reply quickly, except late at night',
    'contact.office.kicker':'Office','contact.access.label':'Access',
    'contact.address.value':'Kissho Bldg., 5-8-19 Mejiro, Toshima-ku, Tokyo, Japan',
    'contact.access.value':'JR Yamanote Line (Mejiro), Seibu Ikebukuro Line (Shiinamachi), Oedo Line (Ochiai-Minaminagasaki)',
    'tools.kicker':'Software','tools.title':'Software<span style="letter-spacing:normal;"> (Free for a Limited Time)</span>',
    'tools.desc':'Software we built for our own children at Tokyo international schools — now open to all families.',
    'tools.map.title':"MAP Practice & Growth",
    'tools.map.desc':"We developed MAP Practice & Growth to help students prepare for the MAP assessment used in international school admissions. It offers mock tests and targeted practice for Grades 1–12 in Mathematics, Language Usage, Reading, and Science. Adaptive assessment and skill diagnostics help learners get an accurate picture of their current level and use targeted practice to strengthen skills that need more work.",
    'tools.map.f1':"The four subjects include over 70,000 questions covering a range of skills and difficulty levels.",
    'tools.map.f2':"Adaptive assessment. The test adjusts question difficulty as students answer. English read-aloud support is available for Grades 1–2.",
    'tools.map.f3':"Targeted practice. The assessment identifies skills to work on and recommends practice for them, with explanations in English and opportunities to review mistakes.",
    'tools.map.f4':"Diagnostic reports. Available in English, Japanese, and Chinese, with assessment results, question-by-question analysis, and recommendations for targeted practice.",
    'tools.map.btn':"Start Practicing",
    'tools.chinese.title':'Chinese Practice',
    'tools.chinese.desc':'Children at international schools can gradually lose Chinese proficiency in an English-dominant environment. These tools help children maintain and strengthen their Chinese reading and writing skills.',
    'tools.chinese.btn':'Start Practicing','tools.japanese.title':'Japanese Kana Practice',
    'tools.japanese.desc':'Helps children and parents quickly master hiragana and katakana reading and writing — building a foundation for daily life and school communication in Japan.',
    'tools.japanese.btn':'Start Practicing','tools.why.title':'Why We Build Software',
    'articles.kicker':'Insights','articles.title':'Insights',
    'articles.desc':'School visit notes, selection methodology, curriculum guides, and MAP prep — from real visits and years of accumulated experience.',
    'articles.filter.all':'All','articles.filter.visit':'School Visits',
    'articles.filter.method':'Methodology','articles.filter.curriculum':'Curriculum',
    'articles.filter.map':'MAP Prep',
    'articles.card1.title':'Shinagawa International School — Small but Complete',
    'articles.card1.excerpt':'Having visited 15 international schools in Tokyo, Shinagawa International was one of my most surprising finds. Dual IB programs, two campuses, a gym across the street.',
    'articles.card1.date':'KISSHO SCHOOL · Visited January 2023',
    'articles.card2.title':'How to Choose a Tokyo International School — A Guide from Those Who\'ve Been There',
    'articles.card2.excerpt':'From curriculum systems to application processes, from your child\'s English level to parent interview preparation. A clear framework to find the right direction for your family.',
    'articles.card2.date':'KISSHO SCHOOL · March 2026',
    'articles.card3.title':'IB, A-Level, AP — A Complete Guide to the Three Major Curricula',
    'articles.card3.excerpt':'What are the differences between IB, A-Level, and AP? Which suits your child? From daily study to university applications — all explained.',
    'articles.card3.date':'KISSHO SCHOOL · October 2025',
    'articles.card4.title':'MAP Test Prep Guide — Understanding Adaptive Testing',
    'articles.card4.excerpt':'What is MAP? How do you read RIT scores? What pitfalls do Chinese students often run into? From test mechanics to detailed prep strategy.',
    'articles.card4.date':'KISSHO SCHOOL · May 2026',
    'schools.kicker':'School Explorer','schools.title':'Tokyo International Schools',
    'schools.desc':'115 international schools in and around Tokyo. 23 areas · 14 curriculum types · tuition from ¥500K to ¥3M+. Use the filters to narrow down your search. (Continuously updated)',
    'schools.filter.region.label':'Region','schools.filter.region.all':'All Areas',
    'schools.filter.curr.label':'Curriculum','schools.filter.curr.all':'All Curricula',
    'schools.filter.grade.label':'Grade Level','schools.filter.grade.all':'All Grades',
    'schools.filter.tuition.label':'Tuition Range','schools.filter.tuition.all':'All Tuition',
    'schools.btn.search':'Search','schools.btn.reset':'Reset Filters · Show All',
    'schools.data.note':'Database covers <strong>115 schools</strong> across Tokyo\'s 23 wards and surrounding areas.<br>For detailed information or personalized recommendations, <a href="contact.html" style="color:var(--red);">contact us</a>.',
    'schools.cta.title':'Not sure which school fits your child?',
    'schools.cta.desc':'115 schools may seem like a lot, but every family\'s situation is different. We\'ll help you find the right school for your child.',
    'schools.cta.btn':'Consulting Services',
    'schools.results.all':'<strong>{n}</strong> schools in database',
    'schools.results.filtered':'<strong>{n}</strong> schools match your filters',
    'schools.results.none':'No schools found matching your criteria',
    'schools.no_results.text':'No schools match the current filters.',
    'schools.no_results.hint':'Try broadening your search, or <a href="contact.html" style="color:var(--red);">contact us</a> for personalized recommendations.',
    'schools.pagination.prev':'Previous',
    'schools.pagination.next':'Next',
    'schools.pagination.summary':'Page <strong>{page}</strong> of {pages} · Showing {start}-{end} of {total}',
    'schools.tuition.contact':'Contact school',
  },
  ja: {
    'nav.home':'ホーム','nav.schools':'学校を探す','nav.articles':'記事',
    'nav.tools':'教育ソフトウェア','nav.services':'相談サービス','nav.about':'私たちについて','nav.contact':'お問い合わせ',
    'footer.brand_desc':'吉祥書院は東京を拠点に、インターナショナルスクールへの進学相談や個別指導を行い、学習ソフトも自社で開発しています。',
    'footer.nav_schools':'学校を探す','footer.nav_articles':'記事',
    'footer.nav_tools':'教育ソフトウェア','footer.nav_services':'相談サービス','footer.nav_about':'私たちについて',
    'footer.contact_wechat':'WeChat：13732203788',
    'footer.contact_xhs':'小紅書 · 吉祥書院：422507043',
    'footer.contact_phone':'080-7280-1958',
    'footer.contact_email':'service@kissho.school',
    'index.hero.kicker':'Tokyo International School Consulting',
    'index.hero.title':'お子さまに<em>最適な<wbr>インターナショナル<wbr>スクール</em>を<wbr>見つけます',
    'index.hero.desc':'学校選びから入学まで、MAP対策からAIを活用した教育システムまで — 私たち自身の子どもも東京のインターナショナルスクールに通っており、一つひとつの選択がいかに大切かを身をもって知っています。',
    'index.hero.btn_services':'サービスを見る','index.hero.btn_schools':'学校を探す',
    'index.offer.kicker':'What We Offer','index.offer.title':'私たちができること',
    'index.offer.desc':'情報から決断まで、入学から学習まで、一歩ずつご一緒します。',
    'index.mod.schools.title':'学校を探す','index.mod.schools.desc':'東京と周辺のインターナショナルスクール115校を収録。地域・カリキュラム・学年・学費で絞り込み、お子さまに合う学校を見つけましょう。',
    'index.mod.articles.title':'記事','index.mod.articles.desc':'学校見学記、学校選びの方法、カリキュラム解説、受験対策 — 実際の見学と現場での経験をもとに詳しくお伝えします。',
    'index.mod.tools.title':'教育ソフトウェア','index.mod.tools.desc':'MAP テスト+練習、中国語読み書き — 私たちの子どものために作った教育ソフトウェアを、より多くのご家族へ。',
    'index.mod.consulting.title':'相談サービス','index.mod.consulting.desc':'マンツーマンでの学校選び、見学同行、書類作成、面接指導、通訳。情報収集から入学まで全面的にサポートします。',
    'index.featured.kicker':'Featured Insights','index.featured.title':'注目記事',
    'index.featured.desc':'10年以上の経験をまとめた内容で、決断前に全体像を把握していただけます。',
    'index.article1.title':'東京のインターナショナルスクール 学校選び実践ガイド',
    'index.article1.excerpt':'カリキュラムから申請プロセスまで、ご家族に合った学校を見つけるための明確なフレームワーク。',
    'index.article2.title':'IB・A-Level・AP — 三大カリキュラム完全ガイド',
    'index.article2.excerpt':'IB・A-Level・APの違いは？お子さまに合うのはどれ？一度で全部わかる解説。',
    'index.article3.title':'MAPテスト対策ガイド — 適応型テストを理解する',
    'index.article3.excerpt':'MAPとは？RITスコアの読み方は？中国人生徒がつまずきやすいポイントは？試験の仕組みから対策まで。',
    'index.about.kicker':'About Us','index.about.title':'KISSHO SCHOOLについて',
    'index.about.quote':'「保護者の皆さまとお子さまに寄り添い、より合うインターナショナルスクールへ。」',
    'index.about.desc1':'吉祥書院の原点は、わが家の4人の子どもたちの学校選びです。上海のダリッジ・カレッジ（Dulwich College Shanghai）から東京の清泉インターナショナルスクール（Seisen International School）への転校にあたり、学校探しから受験準備、面接、入学まで、私たちも親として一つひとつ経験してきました。',
    'index.about.desc2':'私たちは10年以上にわたり教育に携わり、プロダクト開発とデータ分析の経験を生かして、学校情報のデータベースや比較ツールを作ってきました。教育の仕事が好きだからこそ、ご家庭ごとにじっくりお話を伺い、お子さまにいちばん合う学校を一緒に探します。',
    'index.about.btn':'詳しく見る',
    'about.kicker':'About Us','about.title':'吉祥書院',
    'about.tagline':'お子さまに合うインターナショナルスクールを、ご家族と一緒に探します。',
    'about.quote':'私たちも、子どもの学校選びに悩んだ親です。',
    'about.brand':'吉祥書院（KISSHO SCHOOL）は、吉祥株式会社が運営する教育ブランドです。東京を拠点に、インターナショナルスクールへの進学相談やお子さま一人ひとりに合わせた学習指導、教育ソフトウェアの開発・運営を行っています。',
    'about.story1':'数年前、私たちは4人の子どもと上海から東京に移り、子どもたちは上海のダリッジ・カレッジ（Dulwich College Shanghai）から清泉インターナショナルスクール（Seisen International School）に転校しました。学校選びから受験準備、面接、入学まで、一つひとつの段階で私たち自身も迷いや不安を感じてきました。',
    'about.story2':'東京のインターナショナルスクールは、カリキュラムも教育方針も入学要件もさまざまです。情報は各所に散らばり、中国語で読める資料も限られています。多くのご家庭が、断片的な情報や口コミを頼りに大切な進路を決めています。',
    'about.map':'これから学校を探すご家庭には、私たちが迷ったところで少しでも道筋が見えるように。そんな思いから、自分たちの経験を一枚の地図のようにまとめることにしました。',
    'about.story3':'私たちはこれまで教育に携わってきました。国際教育の現場で得た経験とソフトウェア開発の技術を生かし、東京のインターナショナルスクールのデータベースと学校選びのツールを作りました。志望校選びや学校見学のご相談から入試対策、日々の学習指導まで、ご家庭に合わせてお手伝いします。',
    'about.software':'子どもたちの成長を見守る中で、学ぶペースも興味も、一人ひとり違うことを実感しました。そこで、日々の学習をそれぞれの子どもに合わせられるよう、<a href="tools.html#catherine">AI 家庭教師</a>や<a href="tools.html#map">MAP Practice &amp; Growth</a>などの教育ソフトウェアを自社で開発しました。',
    'about.story4':'いちばん良い学校は、その子にいちばん合う学校だと私たちは信じています。',
    'about.closing':'お子さまの未来を、一緒に考えていきましょう。',
    'about.founder.kicker':'Profile','about.founder.title':'代表者紹介',
    'about.founder.background':'パリ大学で数学とコンピューター応用を専攻し、卒業後はモバイルインターネットの分野で、十数年にわたり起業と企業経営に携わってきました。年商30億人民元を超える企業を経営した経験もあります。',
    'about.founder.family':'4人の子どもたちが上海のダリッジ・カレッジ（Dulwich College Shanghai）から東京の清泉インターナショナルスクール（Seisen International School）に転校した際には、父親として学校選びからカリキュラムの比較、入学試験や面接の準備まで、一つひとつ取り組みました。入学後も子どもたちの学びと成長を見守りながら、国際教育について考え続けています。',
    'about.founder.motivation':'吉祥書院を立ち上げたきっかけは、わが子にどんな教育を受けさせたいか、何度も悩んだことでした。お子さまの進路を決めるときに、ご家族が感じる迷いや不安は、私自身もよくわかります。',
    'about.founder.work':'吉祥書院では、東京のインターナショナルスクール各校の教育方針や、IB、A-Level、APなどのカリキュラム、出願要件、入学選考の評価基準を継続的に調べています。長年のプロダクト設計とデータ分析の経験を生かし、学校情報のデータベースや比較ツールを整え、お子さま一人ひとりのこれまでの歩みや成長段階に合わせて、学び方や進路をご提案しています。',
    'about.founder.technology':'AIを日々の学びにどう生かせるかも、私たちの大切なテーマです。「Catherine AI 家庭教師」やMAPの模擬テスト・分野別練習などを自社で開発し、一人でも多くのお子さまに、自分に合った学び方を見つけてほしいと願っています。',
    'about.founder.belief':'子どもには、一人ひとりの成長のペースがあります。その子の可能性を見いだし、自分に合った道を見つけ、夢をかなえる力を育むこと。それが教育の役割だと、私たちは信じています。',
    'about.company.kicker':'Company Information','about.company.title':'会社情報',
    'services.kicker':'Consulting Services','services.title':'インターナショナル<wbr>スクール<br>受験・<wbr>入学相談',
    'services.desc':'情報集めから実行まで — ご家庭はお子さまとの時間に集中していただき、学校情報・言語・手続きは私たちにお任せください。',
    'services.our.kicker':'Services','services.our.title':'提供サービス',
    'services.s1.title':'学校選択コンサルティング','services.s2.title':'学校見学同行',
    'services.s3.title':'入学申請書類作成','services.s4.title':'模擬試験・学力診断',
    'services.s5.title':'筆記・面接指導＆当日同行',
    'services.s6.title':'入学後の家庭・学校間コミュニケーション支援',
    'services.s7.title':'フルサポートパッケージ','services.s8.title':'保護者英語指導',
    'services.process.kicker':'Process','services.process.title':'サービスの流れ',
    'services.process.desc':'最初のご相談から入学までの主な流れです。',
    'services.step1.title':'初回ご相談','services.step2.title':'学校提案',
    'services.step3.title':'学校見学','services.step4.title':'申請・受験準備',
    'services.step5.title':'面接同行・通訳','services.step6.title':'入学・継続サポート',
    'services.step7.title':'保護者英語指導',
    'services.cta.title':'相談を始める','services.cta.desc':'ご家庭によって状況はさまざまです。まずお話しください。',
    'services.cta.btn':'お問い合わせ',
    'contact.kicker':'Contact','contact.title':'お問い合わせ',
    'contact.desc':'ご都合のよい方法で、お子さまのインターナショナルスクール選びについてお気軽にご相談ください。',
    'contact.wechat.name':'WeChat','contact.wechat.number':'WeChat ID：13732203788',
    'contact.wechat.hint':'お子さまの現在の学年と入学希望時期をお知らせください。',
    'contact.xhs.name':'小紅書','contact.xhs.number':'吉祥書院：422507043',
    'contact.xhs.hint':'フォローして、東京のインターナショナルスクールの最新情報や詳しい解説をチェック',
    'contact.phone.name':'電話','contact.phone.hint':'お気軽にお電話ください。お子さまに合う東京のインターナショナルスクールを一緒に見つけましょう',
    'contact.email.name':'メール','contact.email.hint':'深夜以外はすぐにご返信します',
    'contact.office.kicker':'Office','contact.access.label':'アクセス',
    'contact.address.value':'東京都豊島区目白５丁目８番１９号 吉祥ビル',
    'contact.access.value':'JR山手線（目白駅）、西武池袋線（椎名町駅）、大江戸線（落合南長崎駅）いずれも利用可',
    'tools.kicker':'Software','tools.title':'教育ソフトウェア<span style="letter-spacing:normal;">（期間限定無料）</span>',
    'tools.desc':'東京のインターナショナルスクールに通う私たちの子どものために作った教育ソフトウェアを、より多くのご家族へ。',
    'tools.map.title':"MAP Practice & Growth",
    'tools.map.desc':"インターナショナルスクールの入学時に使われる MAP テストに向けて、1〜12年生向けの模擬テストと分野別練習を備えた MAP Practice & Growth を開発しました。算数・数学、言語運用（Language Usage）、読解、理科の4教科に対応しています。解答に応じて難易度が変わるテストと分野別の診断で、学習者が現在の学習到達度を正確に把握し、重点的な練習で苦手分野を補強できるようにします。",
    'tools.map.f1':"4教科で合計7万問以上を収録し、幅広い分野と難易度に対応しています。",
    'tools.map.f2':"適応型テスト。テスト中の解答に応じて、問題の難易度を調整します。1〜2年生には英語での読み上げ機能があります。",
    'tools.map.f3':"分野別練習。テストで見つかった苦手分野に合わせて練習問題を提案します。英語の解説を読み、間違えた問題を復習できます。",
    'tools.map.f4':"診断レポート。テスト結果、問題ごとの分析、分野別練習の提案を、英語・日本語・中国語で確認できます。",
    'tools.map.btn':"練習を始める",
    'tools.chinese.title':'中国語練習',
    'tools.chinese.desc':'インターナショナルスクールに通う子どもたちは英語環境で中国語能力が低下しがちです。このツールで日常学習の傍ら、中国語の読み書き力を維持・向上させましょう。',
    'tools.chinese.btn':'練習を始める','tools.japanese.title':'日本語仮名練習',
    'tools.japanese.desc':'子どもと保護者がひらがな・カタカナの読み書きを素早く習得し、日本での生活や学校コミュニケーションの基盤を作ります。',
    'tools.japanese.btn':'練習を始める','tools.why.title':'なぜ私たちは教育ソフトウェアを作るのか',
    'articles.kicker':'Insights','articles.title':'記事',
    'articles.desc':'見学記、学校選びの方法、カリキュラム解説、MAPガイド — 実際の見学と長年の経験から。',
    'articles.filter.all':'すべて','articles.filter.visit':'学校見学',
    'articles.filter.method':'学校選び','articles.filter.curriculum':'カリキュラム',
    'articles.filter.map':'MAP対策',
    'articles.card1.title':'品川インターナショナルスクール徹底訪問記',
    'articles.card1.excerpt':'東京の15校を訪問した中で、品川インターナショナルは最も驚かされた学校の一つです。IBダブルプログラム、二つのキャンパス。',
    'articles.card1.date':'吉祥書院 · 2023年1月訪問',
    'articles.card2.title':'東京のインターナショナルスクールの選び方 — 経験者からのガイド',
    'articles.card2.excerpt':'カリキュラムから申請プロセスまで、お子さまの英語力から保護者の面接準備まで。ご家族に合った学校を見つけるための明確なフレームワーク。',
    'articles.card2.date':'吉祥書院 · 2026年3月',
    'articles.card3.title':'IB・A-Level・AP — 三大カリキュラム完全ガイド',
    'articles.card3.excerpt':'IB・A-Level・APの違いは？お子さまに合うのはどれ？日常学習から大学受験まで、一度で全部わかる解説。',
    'articles.card3.date':'吉祥書院 · 2025年10月',
    'articles.card4.title':'MAPテスト対策ガイド',
    'articles.card4.excerpt':'MAPとは？RITスコアの読み方は？中国人生徒がつまずきやすいポイントは？試験の仕組みから対策まで。',
    'articles.card4.date':'吉祥書院 · 2026年5月',
    'schools.kicker':'School Explorer','schools.title':'東京の<wbr>インターナショナル<wbr>スクール検索',
    'schools.desc':'東京及び周辺115校。23エリア・14カリキュラム・学費50万円〜300万円以上。フィルターで絞り込み、気になる学校を見つけましょう。（随時更新中）',
    'schools.filter.region.label':'地域','schools.filter.region.all':'すべての地域',
    'schools.filter.curr.label':'カリキュラム','schools.filter.curr.all':'すべて',
    'schools.filter.grade.label':'学年','schools.filter.grade.all':'すべての学年',
    'schools.filter.tuition.label':'学費（年間）','schools.filter.tuition.all':'すべての学費',
    'schools.btn.search':'検索','schools.btn.reset':'リセット · 全件表示',
    'schools.data.note':'データベースに<strong>115校</strong>を収録 · 東京23区および神奈川・千葉・埼玉・多摩地区をカバー<br>特定の学校の詳細情報や学校選びのアドバイスは<a href="contact.html" style="color:var(--red);">お問い合わせ</a>ください',
    'schools.cta.title':'どの学校がお子さまに合うか迷っていますか？',
    'schools.cta.desc':'115校あっても、ご家庭の状況はそれぞれ違います。お子さまに最適な学校を一緒に見つけましょう。',
    'schools.cta.btn':'相談サービスを見る',
    'schools.results.all':'データベース収録 <strong>{n}校</strong>',
    'schools.results.filtered':'条件に一致する学校 <strong>{n}校</strong>',
    'schools.results.none':'条件に一致する学校が見つかりませんでした',
    'schools.no_results.text':'現在のフィルター条件に合う学校はありません。',
    'schools.no_results.hint':'条件を緩めてお試しいただくか、<a href="contact.html" style="color:var(--red);">お問い合わせ</a>ください。',
    'schools.pagination.prev':'前のページ',
    'schools.pagination.next':'次のページ',
    'schools.pagination.summary':'<strong>{page}</strong> / {pages} ページ · {start}-{end} / {total} 校を表示',
    'schools.tuition.contact':'学校にお問い合わせください',
  }
};

// Expose translation lookup globally (used by schools.html inline script)
window.kisshoT = function(key, params) {
  var lang = currentLang();
  var t = T[lang] || T.zh;
  var val = t[key] !== undefined ? t[key] : (T.zh[key] !== undefined ? T.zh[key] : key);
  if (params) Object.keys(params).forEach(function(k) { val = val.replace('{' + k + '}', params[k]); });
  return val;
};

function currentPageFile() {
  var file = location.pathname.split('/').pop();
  return file || 'index.html';
}

function currentPagePath() {
  return pageUrlFor(PAGE_LANG);
}

// 同一页在某种语言下的网址，例如 pageUrlFor('ja') 在 /services.html 上得到 /ja/services.html
function pageUrlFor(lang, file) {
  if (!file) file = PAGE_LANGS.indexOf(lang) === -1 ? PAGE_LANG_FALLBACK : currentPageFile();
  return (LANG_BASE[lang] || '/') + (file === 'index.html' ? '' : file);
}

function rememberLangChoice(lang) {
  try { localStorage.setItem(LANG_CHOICE_KEY, lang); } catch (e) {}
}

function absoluteSiteUrl(pathname) {
  return new URL(pathname, SITE_ORIGIN + '/').href;
}

function ensureHeadElement(selector, tagName, attrs) {
  var el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tagName);
    document.head.appendChild(el);
  }
  Object.keys(attrs).forEach(function(key) {
    el.setAttribute(key, attrs[key]);
  });
  return el;
}

// 链接分享时的预览图：文章页用文章自己的封面图；其他页面用对应语言的分享卡片（1200×630，见 brand/make-share-card.py）
function detectShareImageUrl(lang) {
  var explicit = document.querySelector('meta[name="kissho:share-image"]');
  if (explicit && explicit.getAttribute('content')) {
    return absoluteSiteUrl(explicit.getAttribute('content'));
  }

  if (currentPageFile().indexOf('article-') === 0) {
    var cover = document.querySelector('.article-cover img') || document.querySelector('.article-image img');
    if (cover && cover.getAttribute('src')) return absoluteSiteUrl(cover.getAttribute('src'));
  }

  return absoluteSiteUrl(SHARE_CARD[lang] || SHARE_CARD.zh);
}

function syncHeadMetadata(lang) {
  var pageFile = currentPageFile();
  var localized = PAGE_META_FALLBACKS[pageFile] && PAGE_META_FALLBACKS[pageFile][lang];
  var titleEl = document.querySelector('title');
  var descEl = document.querySelector('meta[name="description"]');

  if (localized) {
    if (titleEl) titleEl.textContent = localized.title;
    else document.title = localized.title;

    if (!descEl) {
      descEl = document.createElement('meta');
      descEl.setAttribute('name', 'description');
      document.head.appendChild(descEl);
    }
    descEl.setAttribute('content', localized.description);
  }

  var title = titleEl ? titleEl.textContent.trim() : document.title;
  var description = descEl ? (descEl.getAttribute('content') || '') : '';
  // 每页 HTML 里已写死正式网址，优先用它；没有时才按当前地址推算
  var staticCanonical = document.head.querySelector('link[rel="canonical"]');
  var canonicalUrl = (staticCanonical && staticCanonical.getAttribute('href')) || absoluteSiteUrl(currentPagePath());
  var locale = lang === 'zh' ? 'zh_CN' : lang === 'ja' ? 'ja_JP' : 'en_US';
  var ogType = pageFile.indexOf('article-') === 0 ? 'article' : 'website';
  var shareImage = detectShareImageUrl(lang);

  ensureHeadElement('link[rel="canonical"]', 'link', { rel: 'canonical', href: canonicalUrl });
  ensureHeadElement('link[rel="icon"]', 'link', {
    rel: 'icon',
    type: 'image/svg+xml',
    href: '/brand/icon.svg'
  });
  ensureHeadElement('link[rel="apple-touch-icon"]', 'link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' });
  ensureHeadElement('meta[property="og:title"]', 'meta', { property: 'og:title', content: title });
  ensureHeadElement('meta[property="og:description"]', 'meta', { property: 'og:description', content: description });
  ensureHeadElement('meta[property="og:type"]', 'meta', { property: 'og:type', content: ogType });
  ensureHeadElement('meta[property="og:url"]', 'meta', { property: 'og:url', content: canonicalUrl });
  ensureHeadElement('meta[property="og:site_name"]', 'meta', { property: 'og:site_name', content: ({ zh: '吉祥书院 KISSHO SCHOOL', en: 'KISSHO SCHOOL', ja: '吉祥書院 KISSHO SCHOOL' })[lang] || '吉祥书院 KISSHO SCHOOL' });
  ensureHeadElement('meta[property="og:locale"]', 'meta', { property: 'og:locale', content: locale });
  ensureHeadElement('meta[property="og:image"]', 'meta', { property: 'og:image', content: shareImage });
  ensureHeadElement('meta[name="twitter:card"]', 'meta', { name: 'twitter:card', content: 'summary_large_image' });
  ensureHeadElement('meta[name="twitter:title"]', 'meta', { name: 'twitter:title', content: title });
  ensureHeadElement('meta[name="twitter:description"]', 'meta', { name: 'twitter:description', content: description });
  ensureHeadElement('meta[name="twitter:image"]', 'meta', { name: 'twitter:image', content: shareImage });
}

function syncNavToggleAccessibility(lang) {
  var toggle = document.getElementById('navToggle');
  if (!toggle) return;

  var labels = NAV_TOGGLE_LABELS[lang] || NAV_TOGGLE_LABELS.zh;
  var expanded = toggle.getAttribute('aria-expanded') === 'true';

  toggle.setAttribute('aria-controls', 'mainNav');
  toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  toggle.setAttribute('aria-label', expanded ? labels.close : labels.open);
}

// 当前语言就是这一页的语言
function currentLang() {
  return PAGE_LANG;
}

function applyI18n(lang) {
  var t = T[lang] || T.zh;
  document.documentElement.lang = LANG_ATTR[lang] || 'zh-CN';
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(function(el) {
    var key = el.dataset.i18nHtml;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  document.querySelectorAll('[data-i18n-zh], [data-i18n-en], [data-i18n-ja]').forEach(function(el) {
    var value = el.getAttribute('data-i18n-' + lang);
    if (value === null) value = el.getAttribute('data-i18n-zh');
    if (value === null) return;
    var attrName = el.getAttribute('data-i18n-attr');
    if (attrName) el.setAttribute(attrName, value);
    else if (el.getAttribute('data-i18n-mode') === 'html') el.innerHTML = value;
    else el.textContent = value;
  });
  document.querySelectorAll('.lang-switch').forEach(function(group) {
    group.querySelectorAll('.lang-btn').forEach(function(btn, i) {
      btn.classList.toggle('active', LANGS[i] === lang);
    });
  });
  if (window.kisshoApplyPageContent) window.kisshoApplyPageContent(lang);
  syncNavToggleAccessibility(lang);
  syncHeadMetadata(lang);
  if (window.kisshoObserveReveals) window.kisshoObserveReveals(document);
  if (typeof CustomEvent === 'function') {
    document.dispatchEvent(new CustomEvent('kissho:langchange', { detail: { lang: lang } }));
  }
}

// ── Shared header injection ──
(function () {
  var header = document.querySelector('header.site-header');
  if (!header) return;

  var page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var navItems = [
    { href: pageUrlFor(PAGE_LANG, 'index.html'), key: 'nav.home', label: '首页', match: function(p) { return p === '' || p === 'index.html'; } },
    { href: pageUrlFor(PAGE_LANG, 'schools.html'), key: 'nav.schools', label: '学校探索', match: function(p) { return p === 'schools.html' || p.indexOf('school-') === 0; } },
    { href: pageUrlFor(PAGE_LANG, 'articles.html'), key: 'nav.articles', label: '深度文章', match: function(p) { return p === 'articles.html' || p.indexOf('article-') === 0 || p === 'faq.html'; } },
    { href: pageUrlFor(PAGE_LANG, 'tools.html'), key: 'nav.tools', label: '学习工具', match: function(p) { return p === 'tools.html'; } },
    { href: pageUrlFor(PAGE_LANG, 'services.html'), key: 'nav.services', label: '咨询服务', match: function(p) { return p === 'services.html'; } },
    { href: pageUrlFor(PAGE_LANG, 'about.html'), key: 'nav.about', label: '关于我们', match: function(p) { return p === 'about.html'; } },
    { href: pageUrlFor(PAGE_LANG, 'contact.html'), key: 'nav.contact', label: '联系我们', match: function(p) { return p === 'contact.html'; } }
  ];

  // 语言按钮是指向另一种语言同一页的真链接（顺序：日本語、EN、中文，和 LANGS 一致）
  var langLabels = { ja: '日本語', en: 'EN', zh: '中文' };
  var langLinks = LANGS.map(function(lang) {
    var active = lang === PAGE_LANG ? ' active' : '';
    return '<a class="lang-btn' + active + '" href="' + pageUrlFor(lang) + '" hreflang="' + LANG_ATTR[lang] + '" lang="' + LANG_ATTR[lang] + '" data-lang="' + lang + '">' + langLabels[lang] + '</a>';
  }).join('');

  var navLinks = navItems.map(function(item) {
    var active = item.match(page) ? ' active' : '';
    return '<a class="nav-link' + active + '" href="' + item.href + '" data-i18n="' + item.key + '">' + item.label + '</a>';
  }).join('');

  header.innerHTML =
    '<div class="header-inner">' +
      '<a class="site-logo" href="' + pageUrlFor(PAGE_LANG, 'index.html') + '">' +
        '<img class="site-logo-mark" src="/kissho-logo-mark.svg" alt="" aria-hidden="true" />' +
        '<span class="site-logo-text"><span class="site-logo-zh">吉祥書院</span><span class="site-logo-en en">KISSHO SCHOOL</span></span>' +
      '</a>' +
      '<nav class="nav" id="mainNav">' +
        navLinks +
        '<div class="lang-switch">' + langLinks + '</div>' +
      '</nav>' +
      '<button class="nav-toggle" id="navToggle" aria-label="打开菜单" aria-expanded="false"><span></span><span></span><span></span></button>' +
    '</div>';
})();

// ── Shared footer injection ──
(function () {
  var footer = document.querySelector('footer.site-footer');
  if (!footer) return;
  footer.outerHTML = `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="footer-logo-text"><span style="letter-spacing:0.2em;" data-i18n-zh="吉祥书院" data-i18n-en="吉祥書院" data-i18n-ja="吉祥書院">吉祥书院</span> <span class="en" style="font-weight:400;font-size:0.85rem;opacity:0.6;margin-left:1.1em;">KISSHO SCHOOL</span></div>
        <p class="footer-brand-desc" data-i18n="footer.brand_desc">吉祥书院立足东京，为家庭提供国际学校升学咨询、个性化学习辅导和自主研发的教育软件。</p>
        <p class="footer-brand-desc" style="font-size:0.78rem;opacity:0.5;" data-i18n="contact.address.value">東京都豊島区目白５丁目８番１９号 吉祥ビル</p>
      </div>
      <div>
        <div class="footer-heading en">Navigation</div>
        <ul class="footer-links">
          <li><a href="schools.html" data-i18n="footer.nav_schools">学校探索</a></li>
          <li><a href="articles.html" data-i18n="footer.nav_articles">深度文章</a></li>
          <li><a href="tools.html" data-i18n="footer.nav_tools">教育软件</a></li>
          <li><a href="services.html" data-i18n="footer.nav_services">咨询服务</a></li>
          <li><a href="about.html" data-i18n="footer.nav_about">关于我们</a></li>
        </ul>
      </div>
      <div>
        <div class="footer-heading en">Contact</div>
        <ul class="footer-contact-list">
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9Z"/><path d="M9 10h.01M15 10h.01M9.5 15a5 5 0 0 0 5 0"/></svg><span data-i18n="footer.contact_wechat">微信号：13732203788</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20a8 8 0 0 1-8-8V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6a8 8 0 0 1-8 8Z"/><path d="M8 10h8M8 14h5"/></svg><span data-i18n="footer.contact_xhs">小红书：吉祥书院：422507043</span></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.6.68 2.34a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.74-1.25a2 2 0 0 1 2.11-.45c.74.32 1.53.55 2.34.68a2 2 0 0 1 1.72 2.03Z"/></svg><a class="footer-contact-link" href="tel:+818072801958" data-i18n="footer.contact_phone">080-7280-1958</a></li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg><a class="footer-contact-link" href="mailto:service@kissho.school" data-i18n="footer.contact_email">service@kissho.school</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span class="footer-bottom-left"><span>&copy; 2026 吉祥株式会社（KISSHO K.K.） &middot; All Rights Reserved</span>
      <span class="footer-disclosures">
        <span data-i18n-zh="特定商取引法披露" data-i18n-en="Commercial disclosures" data-i18n-ja="特定商取引法に基づく表記">特定商取引法披露</span>
        <a class="footer-legal-link" href="https://tutor.kissho.school/legal/tokushoho" data-i18n-zh="AI 私人老师" data-i18n-en="AI Personal Tutor" data-i18n-ja="AI 家庭教師">AI 私人老师</a>
        <a class="footer-legal-link" href="https://map.kissho.school/legal/tokushoho">MAP</a>
      </span></span>
    </div>
  </div>
</footer>`;
})();

// Site-wide floating message widget
var CONTACT_MESSAGE_ENDPOINT = 'https://formspree.io/f/xvzldzel';
var CONTACT_MESSAGE_EMAIL = 'service@kissho.school';
var CONTACT_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var CONTACT_MESSAGE_LABELS = {
  zh: {
    buttonDesktop: '给我们留言',
    buttonMobile: '给我们留言',
    title: '您想问的事',
    contactLabel: '联系方式',
    contactPlaceholder: '微信 / 电话 / 邮箱都可以',
    messagePlaceholder: '和我们说说您的困惑，我们一定很快联系您',
    sourceLabel: '您是怎么找到我们的？（选填）',
    submit: '发送',
    close: '关闭留言窗口',
    contactRequired: '请留下一个方便回复的联系方式。',
    messageRequired: '请写一点想问的内容。',
    sending: '正在发送...',
    success: '已收到，我们会通过你留下的联系方式回复。',
    mailFallback: '已为你打开邮件草稿，请在邮件窗口中发送。',
    sendError: '暂时没有发送成功，请稍后再试或直接发邮件给我们。'
  },
  en: {
    buttonDesktop: 'Leave a message',
    buttonMobile: 'Leave a message',
    title: 'What would you like to ask?',
    contactLabel: 'Contact',
    contactPlaceholder: 'WhatsApp / phone / email all work',
    messagePlaceholder: 'Tell us a bit about your situation, and we’ll get back to you soon.',
    sourceLabel: 'How did you find us? (optional)',
    submit: 'Send',
    close: 'Close message panel',
    contactRequired: 'Please enter a way for us to reach you.',
    messageRequired: 'Please write a short message.',
    sending: 'Sending...',
    success: 'Thanks! We’ve received your message and will reply shortly.',
    mailFallback: 'An email draft has been opened. Please send it from your mail app.',
    sendError: 'The message was not sent. Please try again later or email us directly.'
  },
  ja: {
    buttonDesktop: 'メッセージを送る',
    buttonMobile: 'メッセージを送る',
    title: 'ご相談内容',
    contactLabel: '連絡先',
    contactPlaceholder: 'LINE / 電話 / メール いずれでも大丈夫です',
    messagePlaceholder: 'お悩みをお聞かせください。折り返しご連絡いたします',
    sourceLabel: 'どちらで当社をお知りになりましたか？（任意）',
    submit: '送信',
    close: 'メッセージウィンドウを閉じる',
    contactRequired: '返信できる連絡先をご記入ください。',
    messageRequired: 'ご相談内容を少しご記入ください。',
    sending: '送信中...',
    success: '受け付けました。ご記入の連絡先へ返信します。',
    mailFallback: 'メール下書きを開きました。メールアプリから送信してください。',
    sendError: '送信できませんでした。時間をおいて再度お試しいただくか、直接メールでご連絡ください。'
  }
};

// "您是怎么找到我们的"选项。发给我们的邮件里一律写中文，方便看。
var CONTACT_SOURCE_OPTIONS = [
  { value: '', zh: '请选择', en: 'Please choose', ja: '選択してください' },
  { value: 'search', zh: 'Google 等搜索引擎', en: 'Google or another search engine', ja: 'Google などの検索' },
  { value: 'chatgpt', zh: 'ChatGPT', en: 'ChatGPT', ja: 'ChatGPT' },
  { value: 'other-ai', zh: '其他 AI（Claude、Gemini、豆包等）', en: 'Another AI (Claude, Gemini, etc.)', ja: 'その他の AI（Claude、Gemini など）' },
  { value: 'xiaohongshu', zh: '小红书', en: 'Xiaohongshu (RED)', ja: '小紅書（RED）' },
  { value: 'referral', zh: '朋友或其他家长介绍', en: 'A friend or another parent', ja: '知人・保護者からの紹介' },
  { value: 'other', zh: '其他', en: 'Other', ja: 'その他' }
];

// 记下访客第一次进站时从哪来（来源网站、utm_source、落地页），只存在访客自己的浏览器里，
// 留言时一起发给我们，用来判断客户是不是从 ChatGPT 等渠道来的。只记第一次，以后再来不覆盖。
var FIRST_VISIT_KEY = 'kissho-first-visit';
function rememberFirstVisit() {
  try {
    if (localStorage.getItem(FIRST_VISIT_KEY)) return;
    var ref = document.referrer || '';
    try {
      if (ref && new URL(ref).hostname === location.hostname) ref = '';
    } catch (e) { ref = ''; }
    var params = new URLSearchParams(location.search);
    localStorage.setItem(FIRST_VISIT_KEY, JSON.stringify({
      referrer: ref,
      utm_source: params.get('utm_source') || '',
      landing: location.pathname,
      date: new Date().toLocaleDateString('sv-SE') // 访客本地日期，格式 2026-12-19
    }));
  } catch (e) {}
}
if (!IS_BUILD) rememberFirstVisit();

function firstVisitInfo() {
  try { return JSON.parse(localStorage.getItem(FIRST_VISIT_KEY)) || {}; } catch (e) { return {}; }
}

function initContactMessageWidget() {
  if (document.querySelector('.contact-message-widget')) return;

  var widget = document.createElement('div');
  widget.className = 'contact-message-widget';
  widget.innerHTML =
    '<button class="contact-message-toggle" type="button" aria-expanded="false">' +
      '<span class="contact-message-toggle-text contact-message-toggle-text--desktop"></span>' +
      '<span class="contact-message-toggle-text contact-message-toggle-text--mobile"></span>' +
    '</button>' +
    '<section class="contact-message-panel" aria-hidden="true">' +
      '<div class="contact-message-panel-head">' +
        '<h2 class="contact-message-title"></h2>' +
        '<button class="contact-message-close" type="button" aria-label=""></button>' +
      '</div>' +
      '<form class="contact-message-form" novalidate>' +
        '<label class="contact-message-label" for="contactMessageContact"></label>' +
        '<input class="contact-message-input" id="contactMessageContact" name="contact" type="text" autocomplete="email" required />' +
        '<label class="contact-message-sr-only" for="contactMessageBody">Message</label>' +
        '<textarea class="contact-message-textarea" id="contactMessageBody" name="message" rows="5" required></textarea>' +
        '<label class="contact-message-label contact-message-label--source" for="contactMessageSource"></label>' +
        '<select class="contact-message-input contact-message-select" id="contactMessageSource" name="source"></select>' +
        '<button class="contact-message-submit" type="submit"></button>' +
        '<p class="contact-message-status" role="status" aria-live="polite"></p>' +
      '</form>' +
    '</section>';

  document.body.appendChild(widget);

  var toggle = widget.querySelector('.contact-message-toggle');
  var panel = widget.querySelector('.contact-message-panel');
  var closeBtn = widget.querySelector('.contact-message-close');
  var form = widget.querySelector('.contact-message-form');
  var contactInput = widget.querySelector('#contactMessageContact');
  var messageInput = widget.querySelector('#contactMessageBody');
  var sourceSelect = widget.querySelector('#contactMessageSource');
  var status = widget.querySelector('.contact-message-status');
  var submit = widget.querySelector('.contact-message-submit');

  function activeLang() {
    var lang = currentLang();
    return CONTACT_MESSAGE_LABELS[lang] ? lang : 'zh';
  }

  function labels() {
    return CONTACT_MESSAGE_LABELS[activeLang()];
  }

  function updateLabels() {
    var l = labels();
    widget.querySelector('.contact-message-toggle-text--desktop').textContent = l.buttonDesktop;
    widget.querySelector('.contact-message-toggle-text--mobile').textContent = l.buttonMobile;
    widget.querySelector('.contact-message-title').textContent = l.title;
    widget.querySelector('.contact-message-label').textContent = l.contactLabel;
    contactInput.placeholder = l.contactPlaceholder;
    messageInput.placeholder = l.messagePlaceholder;
    widget.querySelector('.contact-message-label--source').textContent = l.sourceLabel;
    var lang = activeLang();
    var picked = sourceSelect.value;
    sourceSelect.innerHTML = CONTACT_SOURCE_OPTIONS.map(function(o) {
      return '<option value="' + o.value + '">' + o[lang] + '</option>';
    }).join('');
    sourceSelect.value = picked;
    submit.textContent = l.submit;
    closeBtn.setAttribute('aria-label', l.close);
  }

  function setOpen(open) {
    widget.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) contactInput.focus();
  }

  function setStatus(text, isError) {
    status.textContent = text || '';
    status.classList.toggle('is-error', !!isError);
  }

  toggle.addEventListener('click', function() {
    setOpen(!widget.classList.contains('is-open'));
  });

  closeBtn.addEventListener('click', function() {
    setOpen(false);
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && widget.classList.contains('is-open')) setOpen(false);
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var l = labels();
    var contact = contactInput.value.trim();
    var message = messageInput.value.trim();

    if (!contact) {
      setStatus(l.contactRequired, true);
      contactInput.focus();
      return;
    }
    if (!message) {
      setStatus(l.messageRequired, true);
      messageInput.focus();
      return;
    }

    setStatus(l.sending, false);
    submit.disabled = true;

    var payload = {
      name: contact,
      message: message,
      subject: 'KISSHO website message',
      page: window.location.href,
      language: activeLang()
    };
    var pickedSource = CONTACT_SOURCE_OPTIONS.filter(function(o) { return o.value && o.value === sourceSelect.value; })[0];
    payload.how_found = pickedSource ? pickedSource.zh : '未选';
    var visit = firstVisitInfo();
    payload.first_visit_referrer = visit.referrer || '（直接打开或无记录）';
    if (visit.utm_source) payload.first_visit_utm_source = visit.utm_source;
    if (visit.landing) payload.first_visit_landing = visit.landing;
    if (visit.date) payload.first_visit_date = visit.date;
    if (CONTACT_EMAIL_PATTERN.test(contact)) {
      payload.email = contact;
    } else {
      payload.phone = contact;
      payload.contact = contact;
    }

    if (!CONTACT_MESSAGE_ENDPOINT) {
      var subject = encodeURIComponent('[KISSHO] Website message');
      var body = encodeURIComponent('Contact:\n' + contact + '\n\nMessage:\n' + message + '\n\nPage:\n' + window.location.href);
      window.location.href = 'mailto:' + CONTACT_MESSAGE_EMAIL + '?subject=' + subject + '&body=' + body;
      setStatus(l.mailFallback, false);
      submit.disabled = false;
      return;
    }

    fetch(CONTACT_MESSAGE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    }).then(function(response) {
      if (!response.ok) throw new Error('Message request failed');
      form.reset();
      setStatus(l.success, false);
    }).catch(function() {
      setStatus(l.sendError, true);
    }).finally(function() {
      submit.disabled = false;
    });
  });

  document.addEventListener('kissho:langchange', updateLabels);
  updateLabels();
}

if (!IS_BUILD) initContactMessageWidget();

// ── 套用这一页的语言（生成网页时已经套过一次，这里再套一次结果相同） ──
applyI18n(currentLang());

// ── 语言按钮：记下访客的选择，然后照常跳到链接指向的那一页 ──
document.addEventListener('click', function(e) {
  var link = e.target.closest('[data-lang]');
  if (!link) return;
  rememberLangChoice(link.getAttribute('data-lang'));
});

// ── 语言提示条 ──
// 访客没亲手选过语言、浏览器语言又和这一页不同时，在页面底部提示有对应语言版本，点了才去。
// 不自动跳转：搜索引擎的抓取程序用英文浏览器，自动跳转会让它收录不到中文和日文页。
var LANG_SUGGEST_TEXT = {
  ja: { text: 'このページは日本語でもご覧いただけます。', link: '日本語で見る', close: '閉じる' },
  en: { text: 'This page is also available in English.', link: 'View in English', close: 'Close' },
  zh: { text: '本页面也有中文版。', link: '查看中文版', close: '关闭' }
};
var LANG_BAR_DISMISSED_KEY = 'kissho-lang-bar-dismissed';

function browserLang() {
  var tags = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  for (var i = 0; i < tags.length; i++) {
    var base = String(tags[i]).toLowerCase().split('-')[0];
    if (base === 'ja' || base === 'zh' || base === 'en') return base;
  }
  return 'en';
}

function initLangSuggestion() {
  var choice = null;
  var dismissed = false;
  try {
    choice = localStorage.getItem(LANG_CHOICE_KEY);
    dismissed = sessionStorage.getItem(LANG_BAR_DISMISSED_KEY) === '1';
  } catch (e) {}
  if (choice || dismissed) return;
  var target = browserLang();
  if (target === PAGE_LANG || !LANG_SUGGEST_TEXT[target] || PAGE_LANGS.indexOf(target) === -1) return;

  var t = LANG_SUGGEST_TEXT[target];
  var bar = document.createElement('div');
  bar.className = 'lang-suggest';
  bar.setAttribute('role', 'region');
  bar.setAttribute('lang', LANG_ATTR[target]);
  bar.innerHTML =
    '<span class="lang-suggest-text">' + t.text + '</span>' +
    '<a class="lang-suggest-link" href="' + pageUrlFor(target) + '" hreflang="' + LANG_ATTR[target] + '" data-lang="' + target + '">' + t.link + '</a>' +
    '<button class="lang-suggest-close" type="button" aria-label="' + t.close + '">&times;</button>';
  bar.querySelector('.lang-suggest-close').addEventListener('click', function() {
    try { sessionStorage.setItem(LANG_BAR_DISMISSED_KEY, '1'); } catch (e) {}
    bar.remove();
  });
  document.body.appendChild(bar);
}
if (!IS_BUILD) initLangSuggestion();

// ── Mobile nav toggle ──
var navToggle = document.getElementById('navToggle');
var mainNav = document.getElementById('mainNav');
if (navToggle && mainNav) {
  syncNavToggleAccessibility(currentLang());
  navToggle.addEventListener('click', function() {
    mainNav.classList.toggle('open');
    var expanded = mainNav.classList.contains('open');
    navToggle.setAttribute('aria-expanded', expanded);
    syncNavToggleAccessibility(currentLang());
  });
  document.addEventListener('click', function(e) {
    if (mainNav.classList.contains('open') &&
        !mainNav.contains(e.target) &&
        !navToggle.contains(e.target)) {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      syncNavToggleAccessibility(currentLang());
    }
  });
}

// ── Scroll reveal ──
var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
function observeRevealElements(root) {
  (root || document).querySelectorAll('.reveal').forEach(function(el) {
    if (el.dataset.revealBound) return;
    el.dataset.revealBound = 'true';
    observer.observe(el);
  });
}
window.kisshoObserveReveals = observeRevealElements;
observeRevealElements(document);

// ── Redesign enhancements (header overlay + four-things accordion) ──
(function () {
  if (!document.body.classList.contains('redesign')) return;

  // Transparent-over-hero header that solidifies on scroll (overlay pages only)
  var header = document.querySelector('.site-header');
  if (header && document.body.classList.contains('nav-overlay')) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Buttons that open the floating "leave a message" widget
  document.querySelectorAll('[data-open-message]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var widget = document.querySelector('.contact-message-widget');
      var toggle = widget && widget.querySelector('.contact-message-toggle');
      if (toggle && !widget.classList.contains('is-open')) toggle.click();
    });
  });

  // Four-things accordion: hover/click to expand a pane (desktop only)
  var panes = [].slice.call(document.querySelectorAll('.acc .pane'));
  if (panes.length) {
    var activate = function (pane) {
      panes.forEach(function (p) { p.classList.toggle('on', p === pane); });
    };
    panes.forEach(function (pane) {
      pane.addEventListener('mouseenter', function () { if (window.innerWidth > 980) activate(pane); });
      pane.addEventListener('click', function () { if (window.innerWidth > 980) activate(pane); });
    });
  }
})();
