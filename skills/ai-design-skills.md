# 第 8 期 · ai-design-skills（2026-10-31）

**源码仓库：** https://github.com/elayadesign/ai-design-skills
**分类：** 设计与 UI
**推荐日期：** 2026-10-31

**一句话定位：** 一个专门做落地页的 Agent Skill：先问清卖点、受众和唯一转化动作，再按一套写死的视觉规则出页面，让 AI 生成的落地页不再是“模板味 + 模糊文案”的大路货。

## 为什么选它

- **10 月 27 日单日暴涨，登上 GitHub Trending**：第三方 trending 记录（Jeacson 每日简报，2026-10-28）显示它 10 月 27 日单日新增 **1,395 star**、当时总量 9,288 star；10 月 28 日它仍在 GitHub Trending 当日榜上（当日 +681 star，Medium 2026-10-28 实测记录）。
- **还在涨，10 月 31 日实测已达 12,872 stars、942 forks**：从 10 月 27 日的约 9.1k 到 10 月 31 日的 12,872，四天净增约 3,700 star——是过去一周内热度上升最快的 skill 之一，符合“新 + 热”优先规则。
- **说清楚一点**：仓库创建于 2026-07-29，并不是 10 月 31 日当天新建的；它入选的原因是 10 月 24 日作者在 X 上开源分享后、10 月 27–28 日的 trending 暴涨，而不是“昨天刚发布”。按本栏规则，这属于“近一周热度快速上升”，不硬凑冷门。
- **和前两期设计 skill 的区别，要讲明白**：第 6 期 Hallmark 是“50 套主题材质 + 三档门禁，验页面有没有 AI 味”；第 7 期 baoyu-design 是“把 Claude Design 整套搬进本地 agent，什么 UI 都能出”。这一期更窄、更专：只做落地页，而且一半功夫在转化（先定一个 offer、一个受众、一个动作，再写文案），另一半是把字体、间距、圆角、动效全部钉死成规则——适合“我就缺一个能卖货的落地页，不想再调一遍样式”的人。
- **作者背景可查**：据 thakicloud 2026-10-24 的报道，作者 Elaya（@elayadesigns）是 8 年产品设计师，过去两个月用 Higgsfield、Claude、Cursor 加这个自研 skill 做了自己的全部落地页，才把它开源；仓库 README 也注明，部分内容改编自 Leon Lin 的 taste-skill（MIT）。

## 详细功能描述

这个 skill 只有一个文件：`skills/landing-page-design/SKILL.md`（实测 22,115 字节，约 16–22KB 量级，取决于换行统计口径）。它不是代码、不是组件库，是一份给 agent 的“施工规范”，分两半，先走 A 再走 B：

**Part A —— 策略与结构：先想清楚卖什么，再动手画**

1. **A1 需求 intake**：开工前先一次问齐——唯一主动作是什么（试用 / 预约演示 / 购买 / 等候名单 / 下载）、卖点到底是什么、转化怎么算、目标用户是谁、用户当下在解决什么问题、前三大不转化原因、流量从哪来（广告 / 搜索 / 社交 / 邮件）、已有证明材料（logo、证言、数字、案例、截图、退款条款）。答不上来也不卡壳：做一个合理假设、用一句话写明，继续往下做。
2. **A2 页面结构（12 段固定顺序）**：首屏必备——标题（结果 + 受众）、副标题、主 CTA（动词 + 能得到什么）、一个证明信号、主视觉；中段——问题到解法、3–5 条结果导向的好处、3 步使用流程、社会证明；底部——6–12 条 FAQ、风险逆转（试用 / 随时取消 / 退款保证）、与顶部完全相同的收尾 CTA。
3. **A3 布局四选一，并说清为什么选**：A 经典 hero + 分段（最常用，产品一眼能看懂时用）、B 长篇故事（需要教育市场、消除疑虑时用）、C 极简转化页（高意向流量、下载 / 等候名单时用）、D 对比页（搜索词含“X vs Y / 最好”时用，常配 SEO 页）。
4. **A4 转化规则**：广告流量要让 hero 标题照搬广告标题、承诺和视觉一致；首屏只能有一个主 CTA，绝不放竞争 CTA；先讲好处再讲功能；数字要具体——反面例子是“Save time and streamline”，正面例子是“Cut your weekly reporting from 4 hours to 15 minutes”；至少选一种风险逆转；异议要当成一个正式段落处理，而不是脚注。
5. **A5 文案公式**：标题三套公式——“{结果} without {痛苦}”“The {品类} for {受众}”“Ship {结果} in {时间}”；CTA 必须是动词 + 所得，禁写“Learn more”“Submit”，改写“Start free trial”“Book a demo”；好处条目是“粗体好处 + 证明或细节”。
6. **A6 施工顺序**：按 hero → 好处 → 使用流程 → 证明 → FAQ → 收尾 CTA 一段一段做，绝不每轮重建整页，这样 diff 可审、改动可控。
7. **A7 SEO / AEO**：只投广告的活动页、强时效的 offer 用 `noindex`；常青 offer、搜索意图匹配的页面要索引，并配标题、meta 描述、内链和问答式 FAQ（可加 FAQ schema，供 AI 搜索引用）。
8. **A8 常见坑**：首屏多个 CTA、价值主张含糊、只有功能清单没有结果、证明埋在底部、移动端排版崩、没有明确下一步。

**Part B —— 视觉系统：全部数值钉死，agent 不许现编**

9. **B1 字体**：只用 Geist、Manrope、Geist Mono、Poppins；禁用 Inter、Roboto、Arial、Open Sans、Helvetica；全站禁用斜体、禁用 900 超粗（上限 semibold / bold）；一个站点只用一种字体（代码 / 数据处可另配 Geist Mono）；文案禁连字符、禁孤词（标题用 `text-wrap: balance`、正文用 `text-wrap: pretty`）；所有字号必须落在 Tailwind 默认字阶上，离阶就向下取最接近的一档；全部文字必须用命名样式（Heading 1–6、Title 1–5、Body 1–6、Button-lg/md/sm/Xsm、Caption 1–5），不许随手写尺寸。
10. **B2 间距**：只允许 0 / 2 / 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64 / 80 / 96px 这 13 档；主按钮内边距固定 8px（上下）× 12px（左右）。
11. **B3 圆角**：只用 Tailwind 圆角值；嵌套形状遵循“内圆角 = 外圆角 − 间距”（差值大于 2 才适用），例如外卡 `rounded-2xl`（16px）配 8px 内边距时，内元素用 `rounded-lg`（8px）。
12. **B4 边框与背景**：卡片边框要么整圈、要么没有，禁单边边框；背景禁渐变（只能用纯色）；深色背景只允许 `#000000`、`#181818`、`#1F1F1F`、`#272727`、`#313131`、`#131209` 这 6 个值。唯一例外是 B5：标题文字本身可以用渐变（深色 `#FFFFFF → #9B9B9B`、浅色 `#000000 → #666666`），背景仍不许。
13. **B5 Hero**：标题与副标题最大宽度 680px；换行必须断在语义完整处，不许把短语拦腰切断。
14. **B6 图标**：只用 Phosphor、Solar、Iconamoon；禁用 Material Icons / Material Symbols。
15. **B7 动效**：只用 `cubic-bezier(0.22,1,0.36,1)` 配 `duration-500`（布局位移），hover 的颜色 / 透明度变化可用 `duration-300`、不短于 200ms；只动 `transform` 和 `opacity`，禁动 `top` / `left` / `width` / `height`；禁浏览器默认缓动；滚动显现用 `IntersectionObserver` 或 Framer Motion 的 `whileInView`，禁无节流的 scroll 监听；导航栏是悬浮居中毛玻璃条、移动端菜单是全高面板、菜单链接逐个上升 24px + 淡入、间隔 60ms、总时长封顶 400ms；必须支持 `prefers-reduced-motion`。
16. **B8 内容真实性**：不许写占位拉丁文、不许写“Your headline here”；证言和团队成员要给完整、符合受众与地区的真名，且同一张脸不许复用两个人；品牌 logo 名要像该行业会有的名字；真实产品的价格、保证、统计、客户数、证言、logo 必须来自用户或真实来源，缺失时用 `{{price}}`、`{{testimonial}}` 这类显式占位符，绝不编造；虚构演示里数字也要像真的（定价不取整齐数、指标带小数或奇数尾数、日期要错开）；禁写 “revolutionize”“supercharge”“cutting edge”“effortless”“world class” 等填充词；标题和按钮用 sentence case；系统消息要冷静具体（“Invoice sent to Dana”），错误要写清失败原因和下一步（“Upload failed. The file is over 20 MB.”），不许卖萌、不许感叹号。
17. **B9 全部状态**：每个可交互元素必须齐备 hover（背景变化 / 轻微缩放）、active（`scale(0.98)` 或下移 1px）、focus（可见焦点环，强制要求）、loading（按真实布局画的骨架屏，不是转圈）、empty（有引导的起始视图，不是空白面板）、error（行内具体错误，禁 `window.alert()`）；不许死链，指向 `#` 的按钮要么接上链接、要么视觉置灰；当前导航项必须标出。
18. **B10 上线清单**：页脚隐私政策与条款链接、品牌化 404、客户端表单校验（邮箱格式、必填项）、键盘用户的“跳到内容”链接、按需 cookie 同意、品牌 favicon、`<title>` / meta / `og:image` / 社交分享标签、所有有意义图片的 alt 文本、语义 HTML（`<nav>` / `<main>` / `<article>` / `<aside>` / `<section>`）、每个页面都有返回路径、390px 宽度下无横向溢出、按钮文字不溢出、首屏可见主动作。
19. **B11 强制标语揭示段（mandatory）**：每张落地页中段必须有一段独立的大字标语区（不在 hero 正下方），至少两行、写核心好处而非通用小标题；字号用 Heading 3 到 Heading 1；文字初始为约 25–35% 透明度的弱色，随滚动逐词过渡到全色（按阅读顺序、逐词触发，不是整块翻转），动效仍用 B7 的基准曲线，`prefers-reduced-motion` 下直接显示最终全色。
20. **输出格式 + 自检清单**：生成前必须先按顺序输出页面大纲、hero 文案、3–5 条好处、3 步流程、6–12 条 FAQ、SEO/AEO 建议、布局选型及理由，然后再一段一段建；文件末尾附一份可逐项打勾的清单（策略 / 视觉 / 内容与上线三组），覆盖上面全部硬规则。
21. **合规与可验证性**：仓库自带 `scripts/validate_skills.py` 与 `tests/test_validate_skills.py`，按 Agent Skills 规范校验每个 `SKILL.md` 的 frontmatter（name 必须与文件夹同名、1–64 字符小写字母数字单连字符、description 必填且 ≤1024 字符），并有 GitHub Actions 工作流自动跑；这意味着这份 skill 文件本身是“合规的 skill”，不是随便一段提示词。

**局限（照实说）**：它只管“从零新建落地页”，不负责改老站——改老站要去作者的另一个独立仓库 `redesign-skill`（README 原话：因早于本合集，故独立成仓）；规则非常硬（禁 Inter、禁渐变背景、禁连字符、禁斜体），和自有品牌规范冲突时，SKILL.md 明确写了“用户显式要求优先于规则、规则优先于框架默认”，但实际落地仍需人工裁决；仓库里没有生成页面的成品示例图、没有 A/B 转化实测数据，README 也没有架构图或流程图（只有一个 skills.sh 徽章），所以“转化率提升”这部分目前是方法论承诺，不是实测证据；它只有 1 个 skill（`landing-page-design`），README 说“More on the way”，不要把它当成一个 skill 合集来期待——个别二手报道提到的 `design-to-motion`，在 2026-10-31 实测的仓库主分支里并不存在（根目录与 `skills/` 下均只有 `landing-page-design`），本期不采信、不写入推荐。

## 典型应用场景

1. **给新产品一夜做出能上线的落地页**：如给一款效率工具做首发页——先回答 intake（卖给谁、唯一动作是免费试用还是预约演示、三大异议是什么），agent 按 12 段结构出 hero、好处、流程、证明、FAQ、收尾 CTA，全程不用再纠结字号和间距。
2. **把广告落地页和广告文案对齐**：投放渠道来的流量，hero 标题照搬广告标题、承诺和视觉保持一致，首屏只留一个主 CTA，避免“广告说 A、页面说 B、按钮有三个”的流失。
3. **给已有品牌规范做一次“可执行的翻译”**：团队已有字体、配色、间距偏好时，fork 仓库、只改文件底部“设计值”一节，其余规则自动跟随——README 原话：改这一节，整份 skill 跟着变。
4. **做一次落地页评审，而不是重做**：把 skill 的触发描述写明了“建、改、排版、评审、写文案时都要先查它”，所以也可以让 agent 按 B1–B11 逐项审一张现成页面，输出违反清单（比如 6 处字号离阶、2 处标题用了 title case），而不是凭感觉说“有点 AI 味”。
5. **给非设计背景的独立开发者兜底**：不懂设计也能交出一张“数值全对”的页面——字阶、间距、圆角、动效曲线、390px 移动端检查、404 / favicon / meta / alt 文本这些容易漏的上线项，清单里都列好了，照着打勾即可。

## 架构说明

仓库 README 里**没有架构图或流程图**（只有一个 skills.sh 徽章），故此处不附图片，以下是按实际仓库结构核实的文字架构：

```
用户一句话需求（“给我的产品做个落地页”）
        │
        ▼
┌─ 触发层：SKILL.md frontmatter ────────────────┐
│  name: landing-page-design                    │
│  description 很长，写明触发条件：建、改、排版、 │
│  评审、写文案时都要先查它，哪怕用户没提设计     │
└──────────────┬───────────────────────────────┘
               ▼
┌─ Part A：策略层（先定说什么）──────────────────┐
│  A1 intake → A2 12 段结构 → A3 布局四选一 →    │
│  A4 转化规则 → A5 文案公式 → A6 分段施工顺序 → │
│  A7 SEO/AEO → A8 常见坑                       │
└──────────────┬───────────────────────────────┘
               ▼
┌─ Part B：视觉系统层（再定长什么样）────────────┐
│  B1 字体 / 字阶 / 命名样式 → B2 间距 13 档 →    │
│  B3 圆角嵌套公式 → B4 边框 / 背景 → B5 Hero    │
│  → B6 图标 → B7 动效曲线 → B8 内容真实性 →    │
│  B9 全部交互状态 → B10 上线清单 →              │
│  B11 强制标语揭示段（逐词滚动显现）             │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 输出层：先给大纲再给代码 ─────────────────────┐
│  页面大纲 → hero 文案 → 好处 → 流程 → FAQ →   │
│  SEO 建议 → 布局选型理由，然后一段一段建页面     │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 自检层：文件末尾清单 + 仓库校验脚本 ───────────┐
│  策略 / 视觉 / 内容与上线三组逐项打勾；          │
│  scripts/validate_skills.py 按 Agent Skills     │
│  规范校验 frontmatter，GitHub Actions 自动跑     │
└───────────────────────────────────────────────┘
```

关键架构思想是“**策略在前、数值在后、规则压过框架默认**”：先把“卖给谁、卖什么、让人点什么”想清楚，再让全部视觉数值从一张固定表里查，不许现编；用户显式要求可以推翻规则，规则可以推翻框架默认——三层优先级写死在文件开头，agent 不用每次猜。另一个思想是“**一份文件就是全部**”：没有运行时、没有构建步骤、没有组件库，纯 Markdown + 一段校验脚本，装进 `.claude/skills/` 或 `.cursor/rules/` 就能用，fork 后只改底部设计值一节即可变成自己的版本。

## 安装 / 使用方式

```bash
# 推荐：用 skills CLI 安装（需 Node.js，会问装哪个 skill、装给哪个 agent）
npx skills add elayadesign/ai-design-skills

# 只装这一个 skill / 指定 agent / 装给所有项目 / 只看不装
npx skills add elayadesign/ai-design-skills --skill landing-page-design
npx skills add elayadesign/ai-design-skills -a claude-code -a cursor
npx skills add elayadesign/ai-design-skills -g
npx skills add elayadesign/ai-design-skills --list

# 以后更新
npx skills update
```

装好后 skill 落在 Claude Code 的 `.claude/skills/`、Cursor / Codex 等的 `.agents/skills/` 里；手动安装也可以：

```bash
# Claude Code 手动装
mkdir -p .claude/skills
git clone https://github.com/elayadesign/ai-design-skills.git /tmp/ai-design-skills
cp -r /tmp/ai-design-skills/skills/landing-page-design .claude/skills/

# Cursor 手动装（取单个 SKILL.md 放进 rules）
mkdir -p .cursor/rules
curl -o .cursor/rules/landing-page-design.md \
  https://raw.githubusercontent.com/elayadesign/ai-design-skills/main/skills/landing-page-design/SKILL.md
```

使用（装好后用自然语言描述即可，skill 会按 description 自动触发；Codex 是把 SKILL.md 放进 `AGENTS.md`、Windsurf 是 `.windsurfrules`、Cline 是 `.clinerules`，无终端时也可把 SKILL.md 上传到 Claude.ai 的 Project 里说“follow this”）：

```
Use the landing-page-design skill to build a one-page site for [my product] aimed at [who it is for]. Ask me the intake questions first.
```

---

*数据核对日期：2026-10-31；星数（12,872）、fork 数（942）、许可证（MIT）、创建时间（2026-07-29）、技能数（1 个：landing-page-design）、SKILL.md 大小（22,115 字节）、安装命令与示例提示均为当日仓库页面 / 本地克隆实测；10 月 27 日单日 +1,395 star、总量 9,288 为第三方 trending 记录（Jeacson 每日简报 2026-10-28），10 月 28 日当日 +681 star 为 Medium 2026-10-28 实测记录，仅作热度对照。README 中无架构图或流程图，故本期不附图片，架构以文字说明为准；二手报道中提到的 design-to-motion 在当日主分支实测中不存在，已在正文说明、不采信。*

---

## 抖音文案

标题：落地页总像模板货？这份规则先钉死它

正文：ai-design-skills 只做一件事：落地页。先问清卖点、受众和唯一转化动作，再用一套写死的字体、间距、圆角规则出页面，禁编数据、禁 AI 味填充词。10 月 27 日单日涨了 1395 star，4 天冲到 12872 star，源码在 elayadesign/ai-design-skills，MIT 开源，免费就能装。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode #落地页

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube 文案

Title: Your Landing Page Looks Like a Template? Pin It Down First

Description: ai-design-skills does one thing: landing pages. It starts with intake questions on offer, audience, and the one conversion action, then builds the page under strict rules for type, spacing, radius, and motion — no invented data, no AI-flavored filler. It gained 1,395 stars in a single day on October 27 and reached 12,872 stars within four days. Source: elayadesign/ai-design-skills, MIT open source and free to install.

Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #LandingPage

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-10-31）实测，星数会持续增长，请以仓库页面实时数据为准。*
