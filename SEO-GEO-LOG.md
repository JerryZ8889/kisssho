# SEO / GEO 改动日志

记录官网 kissho.school 为搜索引擎和 AI 搜索（GEO）做的每一处改动，从基线版本开始。
新改动加在最下面：日期、改了什么、为什么、涉及文件、状态。
本文件和 docs/ 不会发布到网站上（build/build.mjs 跳过 .md 文件和 docs/ 目录）。
设计原则另见本地文档 design/SEO.md（只在 Jerry 本机，未进仓库）。

---

## 基线：2026-12-19 线上生产版本

- **提交**：`09e62d3`（Write all 115 school cards into the school list page HTML at build time）
- **依据**：GitHub 部署记录显示，这个提交是 2026-12-19 08:40（UTC）Vercel Production 部署的版本，即当天线上的网站。
- **怎么回到这个版本**：分支 `baseline/2026-12-19` 固定指向这个提交，不要往上推新提交。
  - 本想打标签 `baseline-2026-12-19`，但云端会话推送标签被 GitHub 代理拒绝（HTTP 403），所以改用分支。
    需要标签的话，可在本机运行：`git tag -a baseline-2026-12-19 09e62d3 -m "GEO 基线" && git push origin baseline-2026-12-19`
- **基线时已有的 SEO 基础**（来自之前的工作，非本日志范围）：三语独立网址（/、/en/、/ja/）、hreflang 互标、
  html lang、每页 JSON-LD（构建时生成）、站点地图 33 个网址、robots.txt 对 AI 爬虫全部开放、
  学校列表页静态写入全部 115 所学校、Search Console 已登记并提交站点地图。

---

## 2026-12-19 · 分支 `geo/school-pages-faq`（未上线，等 Jerry 确认）

### 1. 首页机构类型改为“教育机构 + 专业服务”
- **改了什么**：首页 JSON-LD 的机构 `@type` 由 `["EducationalOrganization", "LocalBusiness"]` 改为 `["EducationalOrganization", "ProfessionalService"]`。
- **为什么**：吉祥书院是升学咨询机构，不是学校。`ProfessionalService` 是 `LocalBusiness` 的子类，更准确，原有信息不丢。
  - 更正：评估报告说首页写的是 `CollegeOrUniversity`，核对仓库后发现不是。`CollegeOrUniversity` 只出现在创始人的 `alumniOf`（巴黎大学），那是正确用法，没改。
- **文件**：`build/site.mjs`

### 2. 构建支持“只有中文版”的页面
- **改了什么**：
  - `build/site.mjs`：`PAGES` 每项可写 `langs: ['zh']`；新增 `pageLangs()`；新增 `school`、`faq` 两种页面类型的结构化数据
    （单校页：`Article` + `about: School` + `FAQPage` + `BreadcrumbList`；常见问题页：`FAQPage` + `BreadcrumbList`）。
  - `build/build.mjs`：只生成页面真有的语言版本；hreflang 只互标真有的语言（单语言页不写 x-default）；站点地图同样只列真有的版本；
    从页面上的 `.faq-item`（`.faq-q` / `.faq-a`）读出问答，生成 FAQPage，保证结构化数据和页面显示的文字一致；`docs/` 不复制到网站。
  - `script.js`：读 `<html data-page-langs="zh" data-lang-fallback="schools.html">`；在这类页面上，英文/日文语言按钮指向该语言的 fallback 页，
    浏览器语言不同时不弹“本页有英文版”提示条；单校页在导航里高亮“学校探索”，常见问题页高亮“深度文章”。
  - `lang-boot.js`：访客以前选过英文或日文，打开只有中文的页面时不再自动跳到不存在的 /en/、/ja/ 页面。
  - `build/verify.mjs`：按每页真有的语言检查；只有中文的新页面不和线上对照；新增“选过日文后打开中文申请指南不被跳走”的检查。
- **为什么**：单校指南和 FAQ 先只做中文（目标是中文 AI 搜索），不能让英文/日文访客跳到 404。
- **文件**：`build/site.mjs`、`build/build.mjs`、`build/verify.mjs`、`script.js`、`lang-boot.js`

### 3. 新增 8 所热门学校的中文申请指南
- **页面**：`school-asij.html`（日本美国学校）、`school-bst.html`（东京英国学校）、`school-issh.html`（圣心国际）、
  `school-seisen.html`（清泉国际）、`school-nishimachi.html`（西町国际）、`school-kist.html`（K 国际学校东京）、
  `school-aoba.html`（青叶日本国际）、`school-tis.html`（东京国际学校 TIS）
- **每页结构**：要点速览 → 基本信息 → 学费与费用（标明学年）→ 申请流程与材料 → 时间线 → 测评与面试 → 英语要求 →
  顾问视角（适合什么样的中国家庭）→ 常见问题（FAQPage）→ 待核实事项 → 信息来源（官网链接）→ 独立顾问声明 → 其他学校链接
- **为什么**：评估发现“某校 学费 申请”这类中文问题只有目录站有对应页面，AI 只能引用它们。单校页让吉祥书院进入候选，顾问视角和 FAQ 让 AI 有理由把吉祥书院描述成可以找的中文顾问。
- **数据来源**：全部取自各校官网，2026-12-19 查阅，每页底部列出来源网址。官网没写或前后矛盾的，写进“待核实事项”，没有用推测补齐。
  仓库 `schools-data.js` 里和官网不一致的地方，整理在 `docs/geo/schools-data-discrepancies-2026-12-19.md`（这次没有改 schools-data.js）。
- **独立声明**：清泉、西町、ASIJ 官网都写明不与中介合作或要求家庭独立完成申请，所以每页都写明“吉祥书院与学校没有合作或代理关系，不承诺录取，申请由家庭本人提交”。
- **文件**：8 个 `school-*.html`、`build/site.mjs`（PAGES 登记）

### 4. 新增常见问题页 faq.html
- **改了什么**：25 个中国家庭常问的问题（学费、时间线、英语与家长、测评面试材料、课程与语言、关于吉祥书院），开头有 8 所学校速查表，每个答案都链到对应学校的指南；配 FAQPage 结构化数据。
- **为什么**：问答格式最容易被 AI 直接引用；速查表让“东京国际学校学费多少”这类泛问题也能落到吉祥书院。
- **文件**：`faq.html`、`build/site.mjs`

### 5. 学校列表中文页加入口链接
- **改了什么**：`schools.html` 的学校卡片，在中文页上为这 8 所学校加“查看申请指南：学费、流程、面试 →”链接（英文、日文页不变）；`redesign.css` 加链接样式；`style.css` 加问答块的间距样式。
- **为什么**：新页面要有站内链接，抓取程序才找得到；站点地图之外再多一条路径。
- **文件**：`schools.html`、`redesign.css`、`style.css`

### 6. 按官网改正 schools-data.js 里 8 所学校的数据（Jerry 12-19 要求）
- **改了什么**：按 `docs/geo/schools-data-discrepancies-2026-12-19.md` 改 8 所学校（id 93、1、25、49、7、69、77、6）共 70 个字段。原则：
  官网写明、和库里不一致的，按官网改，并标明学费所属学年；官网查不到的说法**不删**，原样保留，在 features / chinaFriendly 等字段后加“（官网未找到，待核实）”。
  学校列表页上显示的简介（desc）不加这个标注，只在 features 里标。
- **影响列表页和筛选的改动**：
  - 圣心 ISSH：课程标签 IB体系 → 美式课程（官网是校内课程 + AP，没有 IB）；简介去掉“IB 全课程认证”，注明幼儿园收男孩。
  - 东京英国学校 BST：课程标签 IB体系 → 英式课程（英国国家课程 + (I)GCSE，高年级 IB DP 或 BST Diploma）；简介加上“中学可选中文”，学生数 1,300+ → 1,400+。
  - 青叶 Aoba：学费档 200—250万 → 250—300万（2027-28 学费 G1–5 ¥2,700,000、G6–10 ¥3,050,000）。
  - 东京国际学校 TIS：年级 幼儿园—初中 → 幼儿园—高中，学段加“高中”；课程 PYP/MYP → PYP/MYP/DP；地址改为 2026 年 8 月迁入的三田新址。
  - KIST：简介和课程改为 PYP + LSP + IGCSE + IB DP（已无 MYP）。
  - 清泉、西町：简介按官网补充（清泉幼儿园收男孩、IB 各阶段；西町约 480 人、日语课时）。
- **没改、留给 Jerry 定的**：中国家庭友好度星级（chinaFriendlyStars）是吉祥书院自己的评价，这次一个都没动。
  有两处的依据变了，供参考：BST 原来写“无中文课程”评 ★★，官网其实有中文课；青叶原来因“IB DP 提供中文 A 课程”评 ★★★★，这一条官网没找到。
- **其他**：费用、一次性费用、校区、电话、英语支持等字段一并按官网更新；verificationStatus 在原有内容后追加“已核对官网（2026-12-19）”。
- **文件**：`schools-data.js`

### 构建结果
- （第 1–5 项完成时）本地 `node build/build.mjs`：生成 42 个页面（原 33 个 + 9 个中文新页面），站点地图 42 个网址。
- 和基线逐页对比（忽略 ?v= 指纹）：第 1–5 项让原有页面只有 3 处变化，即三语首页的机构类型、三语学校列表页的指南链接（英文、日文页只多了一段脚本代码，显示不变），以及站点地图新增 9 个网址。

- 第 6 项之后：三语学校列表页的学校卡片和筛选结果按新数据变化（上面列出的标签、学费档、年级和简介）。

### 上线前还要做
- [ ] Jerry 在预览网址上看一遍 9 个新页面和学校列表中文页，确认后合并到 main（合并即触发生产部署）
- [ ] 上线后在 Search Console 重新提交站点地图，并对 faq.html 和几个单校页请求编入索引
- [ ] 在本机跑 `node build/verify.mjs`（需要 Chrome）。中文学校列表页和线上对照时会因为新增的指南链接显示不同，属于预期
