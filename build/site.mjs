// 网站的基本资料：有哪些页面、三种语言的网址规则、机构信息。
// build.mjs 用它生成三语静态网页、规范网址、语言互标、结构化数据和站点地图。
// 改公司地址、电话、页面清单，只改这里一处。设计原因见本地文档 design/SEO.md。

export const ORIGIN = 'https://www.kissho.school';

export const LANGS = ['zh', 'en', 'ja'];
export const LANG_ATTR = { zh: 'zh-CN', en: 'en', ja: 'ja' };
export const LANG_BASE = { zh: '/', en: '/en/', ja: '/ja/' };
// 访客语言不在三种之内时，搜索引擎推荐哪一版
export const X_DEFAULT_LANG = 'en';

// 正式页面。lastmod = 页面内容最后一次实质修改的日期（站点地图和文章结构化数据都用它）。
// 改了某页内容，就把那一页的日期改成当天。
export const PAGES = [
  { file: 'index.html', kind: 'home', lastmod: '2026-12-14' },
  { file: 'schools.html', kind: 'collection', lastmod: '2026-12-14' },
  { file: 'services.html', kind: 'services', lastmod: '2026-12-15' },
  { file: 'tools.html', kind: 'page', lastmod: '2026-12-14' },
  { file: 'articles.html', kind: 'collection', lastmod: '2026-12-14' },
  { file: 'about.html', kind: 'about', lastmod: '2026-12-16' },
  { file: 'contact.html', kind: 'contact', lastmod: '2026-12-14' },
  { file: 'article-curriculum-guide.html', kind: 'article', lastmod: '2026-12-14', image: '/images/articles/kissho-curriculum-guide-cover.jpg' },
  { file: 'article-map-guide.html', kind: 'article', lastmod: '2026-12-14', image: '/images/articles/kissho-map-guide-growth-logo.png' },
  { file: 'article-school-selection.html', kind: 'article', lastmod: '2026-12-16', image: '/images/articles/kissho-school-selection-family-festival.jpg' },
  { file: 'article-shinagawa.html', kind: 'article', lastmod: '2026-12-15', image: '/images/articles/kissho-shinagawa-entrance.jpg' }
];

export function pageUrl(lang, file) {
  return LANG_BASE[lang] + (file === 'index.html' ? '' : file);
}

export function absoluteUrl(pathname) {
  return new URL(encodeURI(decodeURI(pathname)), ORIGIN + '/').href;
}

// 机构信息：只写网站上已经公开的事实。sameAs 是官方账号主页（去掉分享链接里的跟踪参数）；有新账号再加。
const ORG_ID = ORIGIN + '/#organization';
const FOUNDER_ID = ORIGIN + '/#founder';
const WEBSITE_ID = ORIGIN + '/#website';

const ORG_TEXT = {
  zh: {
    jobTitle: '创始人',
    alumniOf: '巴黎大学',
    knowsAbout: ['东京国际学校选校', '国际学校入学申请', '国际学校访校', 'IB', 'A-Level', 'AP', 'MAP 测试备考'],
    catalog: '东京国际学校升学咨询服务'
  },
  en: {
    jobTitle: 'Founder',
    alumniOf: 'University of Paris',
    knowsAbout: ['Choosing an international school in Tokyo', 'International school admissions', 'School visits', 'IB', 'A-Level', 'AP', 'MAP test preparation'],
    catalog: 'Tokyo international school admissions consulting'
  },
  ja: {
    jobTitle: '代表取締役',
    alumniOf: 'パリ大学',
    knowsAbout: ['東京のインターナショナルスクール選び', 'インターナショナルスクール入学申請', '学校見学', 'IB', 'A-Level', 'AP', 'MAP 対策'],
    catalog: '東京のインターナショナルスクール受験・入学相談'
  }
};

const ORG_REF = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: '吉祥書院 KISSHO SCHOOL',
  url: ORIGIN + '/'
};

// page = PAGES 里的一项；info = 生成好的网页里读出的 { title, description, serviceNames }
export function structuredData(lang, page, info) {
  const url = absoluteUrl(pageUrl(lang, page.file));
  const text = ORG_TEXT[lang];
  const base = {
    '@id': url,
    url,
    name: info.title,
    description: info.description,
    inLanguage: LANG_ATTR[lang],
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID }
  };

  if (page.kind === 'home') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': ['EducationalOrganization', 'LocalBusiness'],
          '@id': ORG_ID,
          name: '吉祥書院 KISSHO SCHOOL',
          legalName: '吉祥株式会社',
          alternateName: ['吉祥书院 KISSHO SCHOOL', 'KISSHO SCHOOL', 'KISSHO', '吉祥书院', '吉祥書院', '吉祥株式会社'],
          description: info.description,
          url: ORIGIN + '/',
          logo: absoluteUrl('/brand/kissho-school-logo-square-512.png'),
          image: absoluteUrl('/图片/mejiro.jpg'),
          email: 'service@kissho.school',
          telephone: '+81-80-7280-1958',
          address: {
            '@type': 'PostalAddress',
            postalCode: '171-0031',
            streetAddress: '目白5-8-19 吉祥ビル',
            addressLocality: '豊島区',
            addressRegion: '東京都',
            addressCountry: 'JP'
          },
          areaServed: { '@type': 'City', name: 'Tokyo' },
          availableLanguage: ['zh', 'en', 'ja'],
          knowsAbout: text.knowsAbout,
          founder: { '@id': FOUNDER_ID },
          sameAs: ['https://www.xiaohongshu.com/user/profile/5a17845d4eacab5bffbb4bb6']
        },
        {
          '@type': 'Person',
          '@id': FOUNDER_ID,
          name: 'ZHOU FEI',
          alternateName: 'Jerry',
          jobTitle: text.jobTitle,
          worksFor: { '@id': ORG_ID },
          alumniOf: { '@type': 'CollegeOrUniversity', name: text.alumniOf },
          url: absoluteUrl(pageUrl(lang, 'about.html'))
        },
        {
          '@type': 'WebSite',
          '@id': WEBSITE_ID,
          url: ORIGIN + '/',
          name: '吉祥書院 KISSHO SCHOOL',
          inLanguage: ['zh-CN', 'en', 'ja'],
          publisher: { '@id': ORG_ID }
        },
        { '@type': 'WebPage', ...base }
      ]
    };
  }

  if (page.kind === 'article') {
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': url + '#article',
      mainEntityOfPage: url,
      headline: info.title.split(' | ')[0].trim(),
      description: info.description,
      image: absoluteUrl(page.image),
      inLanguage: LANG_ATTR[lang],
      dateModified: page.lastmod + 'T00:00:00+09:00',
      author: ORG_REF,
      publisher: ORG_REF
    };
  }

  const typeByKind = { about: 'AboutPage', contact: 'ContactPage', collection: 'CollectionPage', services: 'WebPage', page: 'WebPage' };
  const data = { '@context': 'https://schema.org', '@type': typeByKind[page.kind] || 'WebPage', ...base };
  if (page.kind === 'about') data.mainEntity = { '@id': FOUNDER_ID };
  if (page.kind === 'services') {
    data.mainEntity = {
      '@type': 'OfferCatalog',
      name: text.catalog,
      itemListElement: info.serviceNames.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name, provider: { '@id': ORG_ID }, areaServed: { '@type': 'City', name: 'Tokyo' } }
      }))
    };
  }
  return data;
}
