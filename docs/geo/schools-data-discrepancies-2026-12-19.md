# schools-data.js 与学校官网不一致之处（2026-12-19 核对）

写单校申请指南时，逐项对照了 8 所学校的官网。下面是 `schools-data.js` 里和官网不一致或已过时的地方。
2026-12-19 已按本文件改正 schools-data.js（见 SEO-GEO-LOG.md 第 6 项）。官网查不到的说法保留并标注“（官网未找到，待核实）”。每条后面是读到官网说法的页面。

## 日本美国学校 ASIJ（id 93）
- 学费过时：库里 ¥3,237,000～¥3,783,000（含 Capital）；官网 2026-27 学费 ¥3,143,000～¥3,826,000，另加 Capital Assessment ¥250,000。https://www.asij.ac.jp/admissions/tuition-fees
- 校车：库里约 ¥367,500，官网 ¥390,000／年。
- “提供中文选修课”“20+ 门 AP”“1902 年创建”：官网均未找到，待核实。
- campuses 只写了 ELC，缺调布主校区（調布市野水 1-1-1）。https://www.asij.ac.jp/our-spaces/our-campuses
- 缺两条重要规则：新生没有奖学金；已住东京的家庭不能年中转入。https://www.asij.ac.jp/admissions/admissions-guidelines

## 东京英国学校 BST（id 1）
- 学费过时：库里 ¥2,920,000～¥3,030,000；官网 2026-27 为 ¥2,960,000～¥3,070,000，另加每年 Capital development ¥100,000。https://www.bst.ac.jp/admissions/fees
- “无中文课程”是错的：官网 FAQ 写明中学可选 Mandarin Chinese。chinaFriendly 评级需要重估。https://www.bst.ac.jp/admissions/faq
- 缺申请条件：至少一位家长持非日本护照。https://www.bst.ac.jp/admissions/applications
- 课程：库里 “IGCSE/A-Level/IB DP (2025起)”；官网现为 (I)GCSE + Year 12–13 IBDP 或 BST Diploma，未提 A-Level。
- 学生数：库里 1,300+，官网 1,400+。电话：官网写 Azabudai 03-5544-9160、Showa 03-3411-4211，没有库里的 03-5467-4321。https://www.bst.ac.jp/uniquely-bst/central-tokyo-campuses

## 圣心国际 ISSH（id 25）
- **课程错误**：库里 “IB (PYP/MYP/DP)”；官网是校内自编大学预备课程 + 20 多门 AP，没有 IB。https://www.issh.ac.jp/academics/learning
- 性别：库里“仅招收女生”；官网幼儿园（3–5 岁）收男孩。https://www.issh.ac.jp/admissions/admission-process
- 学费：官网只公布 2027-28：¥2,760,000～¥3,110,000；一次性费用 ¥40,000 + ¥400,000 + ¥750,000（库里 ¥30k + ¥300k + ¥600k）。https://www.issh.ac.jp/admissions/tuition-fees
- “高中有中文初级选修”“K–G10 可接受零英语”：官网未找到。

## 清泉国际 Seisen（id 49）
- 性别：库里“仅招收女生”；官网幼儿园收男孩。https://www.seisen.com/join-us/faq
- 学费：官网 2026-27 中小学 ¥2,650,000～¥2,700,000，幼儿园全日 ¥2,500,000、半日 ¥1,500,000；库里上限 ¥2,850,000 不对。另有每年维护费 ¥150,000 库里没写。https://www.seisen.com/join-us/tuition-fees
- “每周提供中文课”：官网未找到，只有往届课后活动 “Chinese Culture”。

## 西町国际 Nishimachi（id 7）
- 费用与官网 2026-27 一致，但没有标注学年。
- 学生数：库里约 467，官网约 480。https://www.nishimachi.ac.jp/admissions/faq-admissions
- “课后提供中文课”：官网未找到。
- 目前不接受 G9 申请，库里未注明。https://www.nishimachi.ac.jp/admissions/admissions-criteria
- “毕业生多升入 ASIJ”：官网未找到。

## K 国际学校东京 KIST（id 69）
- 学费过时：库里 ¥2,700,000、Building ¥150,000；官网 2027-28 学费分三档 K1–K3 ¥3,100,000 / G1–9 ¥2,930,000 / G10–12 ¥3,050,000，Building ¥250,000，考试费已含。https://www.kist.ed.jp/admissions/school-fees/
- 申请费 ¥30,000 → ¥40,000；Capital ¥700,000 → ¥800,000。
- **课程错误**：库里 “IB (PYP/MYP/DP)”；官网现为 PYP + LSP + IGCSE + DP，已没有 MYP。https://www.kist.ed.jp/about-kist/school-profile/
- 学生构成：库里“亚洲学生约 27%”；官网 日本 29%、其他东亚 36%、南亚 16%。
- “学费相对较低”：新生首年 ¥428 万～445 万，建议慎用。

## 青叶日本国际 Aoba-Japan（id 77）
- 学费过时：库里 K2 ¥1,908,000 … G6-12 ¥2,650,000；官网 2027-28 为 K2 ¥2,250,000 … G11–12 ¥3,080,000。https://japaninternationalschool.com/tuition-and-fee
- 一次性费用：库里“注册费 ¥25,000 + 入学金另计”；官网 ¥30,000 + ¥350,000 + ¥350,000，另每年 ¥220,000。
- 校区：缺各校区年级（目黑 K2–K5、光丘 K3–G9、文京 G10–12）、在线 DP、金泽（2027 年 8 月）。
- “约 30% 学生参与英语支持”“接受零英语”“IB DP 提供中文 A”：官网未找到；官网是 G1–G9 有限名额支持，K–G1 零基础可能录取，MYP 语言只有英语和日语。

## 东京国际学校 TIS（id 6）
- 年级：库里“幼儿园—初中”；官网 K–G12，2026-27 开 G12。课程应为 PYP/MYP/DP。https://tokyois.com/admissions/
- 地址：已于 2026 年 8 月迁到港区三田 3-15-2（TAKANAWA GATEWAY CITY RESIDENCE），库里还是南麻布、写“将于 2026 年 8 月迁”。https://tokyois.com/our-school/takanawa-gateway/
- “日籍学生不可申请”不准确：官网是接收少量，但不接收需要 EAL 的日籍学生。https://tokyois.com/faq/
- 学费与一次性费用和官网 2026-27 一致。
