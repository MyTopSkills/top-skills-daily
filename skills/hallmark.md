# 第 6 期 · Hallmark（2026-10-29）

**源码仓库：** https://github.com/Nutlope/hallmark
**分类：** 设计与 UI
**推荐日期：** 2026-10-29

**一句话定位：** 一个“拒绝一眼 AI 味”的设计 skill：让 AI 编程助手生成的页面看起来像人做的，而不是像模板批量生产的。

## 为什么选它

- **昨天刚登顶 GitHub Trending 第 1 名**：DEV 社区 2026-10-28 的 trending 实录显示，Hallmark 当日新增 **2,830 star**，位列当日榜首；同日榜单前五里有三个是“治 AI 味”的设计 skill，说明大家已经从“AI 能不能做页面”转向“做出来的页面够不够好”。
- **涨势仍在继续**：第三方评测（Digital Soul Hub）记录它 2026-10-25 为 **32,133 stars**；2026-10-29 仓库页面实测已达 **40,722 stars、2,111 forks**——4 天涨约 8,600 star，热度没有见顶。
- **切中当下最痛的点**：过去一个月 skill 生态大爆发，人人都在让 agent 写页面，结果是满屏紫粉渐变、Inter 字体、居中一切的“AI 标配脸”。Hallmark 不教你写代码，它给 agent 立规矩、验成品，正好补上“生成之后、发布之前”这一环，和往期推荐的安全扫描、知识图谱方向完全不同，不重复。

## 详细功能描述

Hallmark 的核心判断是：**AI 页面难看，不是因为模型不会设计，而是因为模型总抄同一套默认值**。它的做法不是换一套模板，而是给每一次生成立规矩、走流程、验成品：

1. **50 套主题材质（v2 新版）**：每套主题是一种“材质”（纸张、字体、色彩、表面、专属组件与质感），配一张成品图；每套只有一个 ≤8KB 的文件，生成时只读一套。主题只定材质、不定版式，所以同一主题、两次提示会做出两张不同的页面。
2. **按“活儿”建页**：预订页就负责订、商店页就负责卖、订阅页就负责订——行动按钮放在该品类该放的位置，页面收束在行动上；不是先摆一个好看的 hero 再想内容。
3. **不编造**：预检先读项目（字体、配色、框架、锁定的 design.md），并只问一次要真实素材：照片、截图、真实数字；没有的东西不发明。
4. **真实照片库**：755 张公开授权照片，按主题挑选并在页面上署名；不用 Unsplash、Pexels、Pixabay（它们的条款不允许 AI 工具挑图）。
5. **三档门禁，分级处理**：
   - **Floor（底线）**：对比度、焦点、减动效、不编造事实、手机布局不断——**永不放行**；
   - **Reflex（本能）**：模型最容易掉进去的默认值——有理由可以申诉推翻，并留档；
   - **Finish（打磨）**：纯工艺细节——**永远不挡发布**。
6. **真浏览器验页**：`sloplint --render` 在 **8 种宽度**下渲染成品，逐项查“AI 味特征”：每个标题上都顶个小标签、字母间距拉满的大写标签、标题里单字变色、满页空框或只剩照片、hero 撑不满一屏、每页结尾必有订阅框、点了“感谢”其实什么都没发的假表单……查出来先修再发。
7. **新视角复核**：hero 单独先做先审，整页做完再由一个全新上下文的子 agent 冷审一遍，最后才放行——相当于出图前再请一个没参与的人看一眼。
8. **三种用法**：新建（`/hallmark <prompt>`）、旧页重做（`/hallmark redesign <path>`，内容和接线全保留，只换系统与布局）、只审计不动代码（`/hallmark audit <path>`）；重做前 `sloplint --before` 先把所有链接、字段、处理函数、标题记下来，`sloplint --kept` 发现丢了一个就判失败，并给出改前改后对照。
9. **可定制**：说 custom 就抛开主题，只用底线、门禁和一小段方向说明，从“只有这个客户才有的想法”出发做一页；也可以指向真实 URL、开发服务器或应用，让它自己截屏。

**局限（照实说）**：它只管“页面看起来像不像人做的”，不管业务对不对、转化高不高；浏览器检查需要额外装 `puppeteer-core` 和 Chrome，没有它们时只跑静态检查；主题与门禁都非常主观强势——如果你的品牌规范和它的规则冲突，需要自己申诉或绕过，README 也承认 Reflex 门禁就是为这种冲突留的口子。

## 典型应用场景

1. **让 agent 新建落地页不再千篇一律**：给小店、产品、活动做落地页时，不用再手动骂它“别用紫渐变、别用 Inter”，发三套主题、挑一套开工，出来的页面自带材质感和版式变化。
2. **给已上线页面换皮**：旧官网、旧落地页看着像 AI 模板时，用 redesign 重做一遍——内容、链接、表单处理函数全保留，只换设计系统与布局，改前改后还能对照验收。
3. **接手别人的 AI 页面先审计**：接手一个 AI 生成的页面不知道哪里别扭时，跑 audit 只出报告不动代码，先拿到一份“AI 味清单”再决定改哪里。
4. **团队统一出图标准**：多人、多 agent 同时出页面时，用同一套主题库和 Floor 底线兜底，交付物不再出现“每人一套 AI 脸”，评审时只吵业务、不吵审美默认值。
5. **做给客户看的演示页**：需要快速出几版风格迥异的方案给客户挑时，同一需求换主题连发几版，每版材质、结构都不同，客户挑的是方向、不是同一模板换色。

## 架构说明

仓库 README 里**没有现成的架构图或流程图**（只有主题成品图），故此处不附图，以下是按 README「How a build runs」一节核实的文字架构：

```
用户一句话需求（/hallmark <prompt>）
        │
        ▼
┌─ 预检（Pre-flight）────────────────────────┐
│  读项目：字体、配色、框架、锁定的 design.md   │
│  只问一次：照片 / 截图 / 真实数字，不编造     │
└──────────────┬────────────────────────────┘
               ▼
┌─ 发牌（Deal）───────────────────────────────┐
│  scripts/theme.mjs deal：发 3 套贴合需求的主题 │
│  draw：按页面的“活儿”抽出页面结构             │
└──────────────┬────────────────────────────┘
               ▼
┌─ 先做 hero ────────────────────────────────┐
│  hero 单独建、单独渲染、冷审通过，才做整页    │
└──────────────┬────────────────────────────┘
               ▼
┌─ 整页生成 ────────────────────────────────┐
│  自包含 HTML + CSS；首行 CSS 注释盖章记录决策 │
└──────────────┬────────────────────────────┘
               ▼
┌─ 验页（sloplint --render）──────────────────┐
│  真浏览器在 8 种宽度下渲染，逐项查 AI 味特征   │
│  Floor 底线不过 → 不发；Reflex 可申诉留档     │
└──────────────┬────────────────────────────┘
               ▼
┌─ 新视角复核 ──────────────────────────────┐
│  全新上下文的子 agent 冷审整页，最后把关      │
└──────────────┬────────────────────────────┘
               ▼
        成品页面（可发布）
        │
        ├─→ redesign：先 --before 记账，重做后 --kept 验货
        └─→ audit：只出报告，不动代码
```

关键架构思想是“**先立规矩、再生成、最后验货**”：主题和门禁在生成前就把默认值堵死，sloplint 和冷审在生成后把漏网的 AI 味拦下来——不是靠提示词喊“好看点”，而是靠流程保证每一页都过同一道关。

## 安装 / 使用方式

```bash
# 安装（-g 装给所有项目；去掉 -g 只装当前项目）
npx skills add nutlope/hallmark -g

# 仅装某一个 agent
npx skills add nutlope/hallmark -g --agent claude-code  # 或 codex / opencode / cursor / github-copilot
```

使用（Claude Code / Cursor / OpenCode 用 `/hallmark`，Codex CLI 用 `$hallmark`）：

```bash
/hallmark <prompt>                  # 新建页面
/hallmark redesign ./src/app        # 旧页重做，内容与接线全保留
/hallmark audit ./index.html        # 只审计，出报告不动代码

# 只 lint 任意页面（不走 agent）
node skills/hallmark/scripts/sloplint.mjs <file-or-dir> --render
```

**前提要求**：Node 18+；浏览器检查（`sloplint --render`、截图）还需 `npm i -g puppeteer-core` 和 Chrome，没有它们时静态检查仍可运行。Claude Code 插件方式：`/plugin marketplace add nutlope/hallmark` 后 `/plugin install hallmark@hallmark`。

---

*数据核对日期：2026-10-29；星数（40,722）、fork 数（2,111）、许可证（MIT）、创建时间（2026-04-27）、50 套主题、755 张照片、8 种宽度、Floor/Reflex/Finish 三档门禁、安装与三条命令均为当日仓库页面实际核对；2026-10-28 trending 第 1 名、当日 +2,830 star 为 DEV 社区 2026-10-28 实录，2026-10-25 的 32,133 stars 为第三方评测（Digital Soul Hub）实际显示，仅作热度对照。README 中无架构图/流程图，故本期不附图片，架构以文字说明为准。*

---

## 抖音文案

**标题**：AI做的网页，一眼就露馅了

**正文**：Hallmark 是 Together AI 出的设计 skill，专治 AI 生成页面的“模板脸”：50 套主题材质、三档门禁、真浏览器验页，发布前先把 AI 味拦下来。昨天刚登顶 GitHub Trending，一条命令就能装。源码：github.com/Nutlope/hallmark，开源免费。

**话题标签**：#TopSkills每日推荐 #AI智能体 #开源工具 #Hallmark #AI设计

---

## YouTube 文案

**Title**: Your AI Website Looks AI-Made. Fix It in One Command

**Description**: Hallmark is Together AI's design skill that stops agent-built pages from looking generated: 50 theme materials, three-tier gates, and real-browser linting before anything ships. It just topped GitHub Trending. Source: github.com/Nutlope/hallmark — free and open source.

**Tags**: #TopSkillsDaily #AIAgents #OpenSource #WebDesign #Hallmark

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-10-29）实测，星数会持续增长，请以仓库页面实时数据为准。*
