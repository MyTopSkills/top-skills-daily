# 第 14 期 · Impeccable（2026-11-06）

**源码仓库：** https://github.com/pbakaus/impeccable
**分类：** 设计与 UI
**推荐日期：** 2026-11-06

**一句话定位：** 给 AI coding agent 的一套“设计词汇”：24 个动词命令指哪改哪（bolder、quieter、typeset……）、62 条确定性规则不用大模型就能抓 AI 味、改完 UI 自动审稿，目标是让 agent 生成的页面不再一眼像 AI 做的。

## 为什么选它

- **本周最热的设计技能之一**：第三方热度追踪（dedupedai）记录它本周新增 **+10,921 star**、总量约 104k；另一家追踪（scanradar，2026-11-03）也记录它一周涨了约 12,000 星、总量约 100,700 星；2026-11-06 仓库页面实测已达 **103,936 stars、6,158 forks**。
- **作者发文背书**：作者 Paul Bakaus（jQuery UI 传奇作者）在 paulbakaus.com 发文称，仅 skills.sh 一个渠道的安装量已超 16 万次（该文写作时星数约 4 万，现已超 10 万）；其背后的 Renaissance Geek 公司获 a16z 投资，并与 GitHub 达成合作。
- **和第 6 期 Hallmark 同赛道、不同打法**：Hallmark 是一套主题 + 门禁规则；Impeccable 在规则之外多出三样东西——62 条确定性检测器（不用 LLM）、每次改 UI 后自动跑的“设计钩子”、浏览器里点元素换变体的 Live 模式。本期不是重复推荐，是同一赛道里机制更完整的一支。
- **数据来源与日期**：星数、fork 数（6,158）、创建时间（2025-11-16）、提交数（2,667）、发布数（93）、许可证均为 2026-11-06 GitHub 仓库页面实测；周增量引自 dedupedai 与 scanradar（2026-11-03）；101k 星（11 月 4 日）引自 Medium 专文（Naved Alam，2026-11-05 更新）；16 万次安装引自作者 paulbakaus.com 发文。

## 详细功能描述

Impeccable 不是组件库、也不是模板，它是一套让 agent“会说设计行话、会自己审稿”的技能包：一个技能、24 条命令、一个检测器引擎，跑在 20 种 coding agent 里。

**1. 24 个动词命令：说人话，指哪改哪**

所有命令都挂在一个入口下：`/impeccable <动词> <目标>`（Codex 里是 `$impeccable`）。README 的命令表分五组：

- **Steer（调方向）**：`bolder`（把保守设计推得更大胆）、`quieter`（把吵闹的收一收）、`distill`（去掉页面不需要的东西）、`colorize`（给灰界面上色）、`typeset`（修字体、层级和字号）、`layout`（修间距和节奏）、`animate`（加过渡与交互反馈）、`delight`（加个性）、`overdrive`（上 shader、弹簧物理、滚动驱动特效）。
- **Review（审稿）**：`critique` 是打分制的 UX 评审（满分 40 分，按优先级排先修什么）；`audit` 是技术质量报告，查无障碍、性能、主题、响应式，问题按 P0（阻塞）到 P3（打磨）分级。
- **Finish（收尾）**：`polish`（发版前最后一遍）、`harden`（报错、i18n、溢出等边界情况）、`clarify`（重写含糊文案）、`adapt`（适配屏幕与设备）、`optimize`（修加载与渲染性能）、`onboard`（设计首次使用流程与空状态）。
- **Iterate live（浏览器里迭代）**：`live` 在浏览器里点元素循环换变体；`generate` 不用手动点、直接给指定元素出变体。
- **Plan and set up（先立规矩）**：`shape`（写代码前先规划 UX）、`init`（写 PRODUCT.md）、`document`（写 DESIGN.md）、`extract`（把重复模式抽进设计系统）。

第 24 个 `craft` 只是普通新建请求的已废弃别名。README 的原话是关键：“Make it pop”只会让 agent 猜；`/impeccable bolder the pricing cards` 会加载专为这一个动作写的 playbook、并指向一个目标。目标越窄效果越好：一段认真审过的区域，胜过整页走马观花。

**2. 上下文文件：先问清产品，再动手**

每项目先跑一次 `/impeccable init`：它读你的代码，只问推断不出的事（产品给谁用、要做什么、有什么约束），写出 `PRODUCT.md`；`/impeccable document` 再把你现有的视觉系统抽成 `DESIGN.md`，之后改动都贴着品牌走。之后每条命令都会读这两份文件，所以不用每句话重复讲品牌和受众。

**3. 62 条确定性检测：不用 LLM 的“AI 味探测器”**

检测器是这套技能和 Hallmark 最大的区别：62 条确定性规则，抓两类问题——AI 味特征（全站 Inter 字体、紫蓝渐变、卡片套卡片、彩色底上的灰字、每个标题上都顶个圆角图标块）和一般质量问题（拥挤的内边距、跳级的标题、过小的触控目标）。不跑大模型、不用 API key，所以能跑在三个地方：

- **agent 内**：设计钩子在 agent 每次改 UI 文件后自动扫描，把发现的问题在 agent 收工前交还给它——README 说大部分 AI 味都是在这里被抓住的，因为不靠钩子就只能靠人记得去跑；
- **终端 / CI**：`npx impeccable detect src/` 扫目录、`npx impeccable detect https://example.com` 扫渲染后的页面（用本机 Chrome/Edge），`--json` 出机器可读结果、`--github` 出 GitHub Actions 注解，退出码 2 表示有发现；
- **浏览器**：Chrome 扩展把同样的发现叠加在任何在线页面上，不管是不是你的站。

**4. Live 模式：浏览器里点一点，变体当场换**

`/impeccable live` 打开你本地跑着的开发服务器并加一个覆盖层：点中一个元素、选一个方向，变体就地热换；看中哪个就接受，改动直接写回源码。支持 Vite、Next、SvelteKit、Astro、Nuxt 和纯 HTML。

**5. 覆盖面：20 种工具，一个安装命令**

`npx impeccable install` 会探测你装了哪些 coding 工具、问装到本项目还是全局，并在支持的工具里装好设计钩子。覆盖 Claude Code、Cursor、Codex CLI、GitHub Copilot、Devin、Gemini CLI、Grok Build、OpenCode、Google Antigravity、Kiro、Trae、Qoder、Mistral Vibe、Pi、Hermes Agent、DeepSeek Harness、Veto 等。也可以走 Claude Code 插件市场（`/plugin marketplace add pbakaus/impeccable`）、git submodule 钉版本、或手动复制技能文件夹（但手动复制会跳过钩子）。

**6. 出处**：它源自 Anthropic 的 frontend-design skill（第一个被广泛使用的 Claude 设计技能），由 Paul Bakaus 在此基础上扩展成命令 + 检测器 + Live 模式。

**照实说的局限**：README 自己提醒——钩子在模型审批之外运行，第一次编辑可能下载引擎二进制，无人值守跑之前先检查已装的钩子；检测器对 JSX/TSX 等源码文件只跑模式规则，需要渲染页面的规则（低对比度、过小文字）要扫 URL 或开发服务器；Live 模式只改本地代码，不要往已部署站点注入脚本、也不要为它放宽生产 CSP；新设计开始时技能会从 impeccable.style 目录拉取视觉方向（可关遥测：`npx impeccable telemetry off` 或 `DO_NOT_TRACK=1`）；README 里没有传统架构图（只有前后对比图），故本期不附架构图、架构以下文字说明为准，前后对比图附在案例卡一节。

## 典型应用场景

1. **落地页总撞衫**：agent 默认出品就是居中标题 + 渐变 + 三张图标卡；先 `/impeccable shape` 定调子，再 `bolder` 把保守的设计往大胆推，同一 brief 能做出完全不同的页面。
2. **旧页面翻新**：`/impeccable critique the pricing cards` 先打分、按优先级列出先修什么，再一条条改；改完 `polish` 做发版前最后一遍。
3. **上线前安检**：`/impeccable audit` 查无障碍、性能、主题与响应式，P0 阻塞项修完再发；也可以把 `npx impeccable detect --github` 接进 CI，PR 里直接出注解。
4. **设计系统沉淀**：`/impeccable document` 把现有视觉抽成 DESIGN.md，`extract` 把重复模式抽进设计系统，之后的新页面自动贴着品牌走。
5. **团队协作**：git submodule 把技能钉在某个版本全员共用；或只用 CLI 做检测，不装 agent 也能跑。

## 架构说明

仓库 README 里**没有传统意义的架构图**（顶部只有前后对比图；因没有可核实的图片直链指向架构图，本期不附架构图，以下用文字讲清架构）：

```
你的一句话 / 一条命令
        │
        ▼
┌─ 入口层：/impeccable <动词> <目标> ─────────────────┐
│  24 个命令同一入口；目标越窄效果越好；常用命令可      │
│  pin 成独立快捷方式（如 /audit）                      │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 上下文层：PRODUCT.md / DESIGN.md ─────────────────┐
│  init 读代码、只问推断不出的事，写 PRODUCT.md；       │
│  document 把现有视觉系统抽成 DESIGN.md；每条命令      │
│  都先读这两份文件，品牌与受众不用重复讲              │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 技能层：命令 playbook ────────────────────────────┐
│  每个动词对应一份 reference/*.md：bolder、critique、  │
│  audit、live……；craft-floor.md 是每次 UI 编辑前必读  │
│  的底线；引擎是自包含二进制，随技能附带或首次下载     │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 执行层：改代码 / 出变体 / 打分 ───────────────────┐
│  直接改源码；live 模式在浏览器覆盖层里点元素、循环    │
│  换变体，接受后写回源码（Vite / Next / SvelteKit /   │
│  Astro / Nuxt / 纯 HTML）                           │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 检查层：62 条确定性检测（无 LLM、无 API key）──────┐
│  A. 设计钩子：agent 每次改 UI 文件后自动跑，发现交回  │
│     agent 流程；B. CLI：npx impeccable detect 扫目录 │
│     或渲染页，--json / --github；C. Chrome 扩展叠加  │
│     在任何在线页面上                                 │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 收尾层 ───────────────────────────────────────────┐
│  critique 打分（满分 40）→ audit 分级 P0–P3 →      │
│  polish / harden / clarify 做发版前最后一遍；        │
│  /impeccable doctor 排查过期上下文与坏掉的钩子       │
└────────────────────────────────────────────────────┘
```

关键思想是“**先给词汇，再给检查**”：agent 之所以总做出同一个页面，是因为它没有描述“想要什么”的词——只会说“make it pop”，就只能猜。Impeccable 先给它 24 个动词当词汇、再用 PRODUCT.md/DESIGN.md 当上下文、最后用 62 条确定性规则当验货门：动词管方向，规则管底线，钩子保证每一次改动都过一遍门。

## 案例：同一模型、同一需求，前后对比（README 原文）

README 开头放了一组前后对比图（以下为核实过的图片直链）：

- 不用 Impeccable：https://github.com/pbakaus/impeccable/raw/main/docs/images/readme-without.webp
- 用了 Impeccable：https://github.com/pbakaus/impeccable/raw/main/docs/images/readme-with.webp

同一模型（Fable 5.1）、同一 brief——利古里亚海岸上一家 14 间客房的家庭旅馆 Villa Castagneto。不用它，模型交出“体面的默认值”：奶油色页面、细衬线标题加斜体点缀、药丸按钮、圆角卡片里的扁平矢量插画；用了它，整页围绕一张图建：夜里从海面看过去的别墅全幅蚀刻夜景、浓缩字体的奶油色加朱红标题、底部一条月份条。README 还指了一个完整项目案例：Neo Mirai 会议站，从 mockup 到上线页面的全过程（见 impeccable.style 案例页）。

## 安装 / 使用方式

```bash
# 1. 从项目根目录安装（探测你的 coding 工具，装技能 + 设计钩子）
npx impeccable install

# 2. 重载你的 coding 工具，然后在 agent 里初始化一次
/impeccable init          # Codex 里是 $impeccable init

# 3. 指名命令 + 目标
/impeccable critique the pricing cards
/impeccable bolder the landing page
/impeccable audit blog
/impeccable polish settings

# 4. 不用 agent 也能跑检测（终端 / CI）
npx impeccable detect src/                    # 扫目录
npx impeccable detect https://example.com     # 扫渲染后的页面
npx impeccable detect --json .                # 机器可读
npx impeccable detect --github src/           # GitHub Actions 注解
npx impeccable detect --list-rules            # 列出全部 62 条规则

# 常用命令可钉成快捷方式
/impeccable pin audit    # 之后直接用 /audit
```

---

*数据核对日期：2026-11-06；星数（103,936）、fork 数（6,158）、创建时间（2025-11-16）、提交数（2,667）、发布数（93）、许可证（Apache-2.0）均为当日 GitHub 仓库页面实测；周增量 +10,921 星引自 dedupedai，约 +12,000 星引自 scanradar（2026-11-03），101k 星（11 月 4 日）引自 Medium 专文（2026-11-05 更新）；16 万次 skills.sh 安装引自作者 paulbakaus.com 发文（写作时星数约 4 万）；24 个命令分组、62 条确定性规则、critique 满分 40、audit 分级 P0–P3、Live 模式支持的框架、20 种工具覆盖、安装命令、检测命令及 Villa Castagneto 前后对比均为仓库 README 当日原文；前后对比图直链为仓库页面 Images 脚注核实过的地址；README 中无传统架构图，故本期不附架构图，架构以文字说明为准。*

---

## 抖音文案

标题：AI 做的页面总撞衫？这个技能一周涨 1 万星

正文：Impeccable 给 AI 一套设计词汇：24 个动词命令指哪改哪、62 条规则不用大模型就能抓 AI 味、改完自动审稿。11 月 6 日实测 103,936 星，源码在 pbakaus/impeccable，Apache 2.0 开源免费。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #AI设计 #ClaudeCode

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube 文案

Title: AI Pages All Look the Same? This Skill Gained 10K Stars in a Week

Description: Impeccable gives your coding agent a design vocabulary: 24 verb commands, 62 deterministic rules that catch AI slop with no LLM, and a hook that reviews every UI edit. Verified Nov 6, 2026: 103,936 stars. Source: pbakaus/impeccable, Apache 2.0, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #UIDesign #ClaudeCode

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-06）实测，星数会持续增长，请以仓库页面实时数据为准。*
