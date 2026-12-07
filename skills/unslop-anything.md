# 第 44 期 · unslop-anything（2026-12-06）

**源码仓库：** https://github.com/erkamyaman/unslop-anything
**分类：** 设计与 UI
**推荐日期：** 2026-12-06

**一句话定位：** 你的 App 一眼像 AI 做的，梵高都看出来了——一个给界面看病的 AI 医生：先读 500 万条用户差评定规矩，再按 37 条规则给你的 App 诊断、打分、开方、复查。

## 为什么选它

- **本周涨幅榜第 1，新上榜：** hotskills.dev 本周涨幅榜（2026-12-06 00:56 UTC 抓取，按 7 天 star 增速排名）将其列为第 1 名，NEW：★ 约 3.1k，**+369.2% / 7 天**，是本周涨得最快的 agent skill。
- **3,063 星，275 forks：** GitHub 仓库页实测（2026-12-06 00:57 UTC）：**3,063 stars、275 forks、2 watchers**；建仓 2026-11-09，427 次提交，当前 commit d215579，9 个 release。
- **一周从 622 星涨到 3,063 星：** 作者 11 月 28–29 日在 Reddit（r/claudeskills、r/ClaudeCode、r/coolgithubprojects）发帖后，日增 star 从约 10 个跳到 +67 / +31 / +69（11 月 28–30 日，stringers.io 统计的 GitHub 日增数据），11 月 29 日 622 星 → 12 月 1 日 1,427 星（reapi.ai 实测）→ 12 月 2 日 2,300+ 星（3bqriino 实测）→ 12 月 6 日实测 3,063 星。
- **同一作者三天前刚上过榜：** 作者 Erkam Yaman（erkamyaman，土耳其伊斯坦布尔）也是第 41 期 rust-anything 的作者；本期是同一作者的另一条线：rust-anything 是把代码搬去 Rust，unslop-anything 是把界面从 AI 味里救出来，问题域不重复。另：heydamir/unslop（第 8 期）只做网页端，unslop-anything 覆盖移动端 + 网页端，还自带离线检测器与 24 分制评分。
- **有独立第三方较真文章：** stringers.io 2026-12-04 发文《"Read 5M negative reviews, the purple gradient showed up once"》，拆解了它的走红路径并核对了 star 日增数据；reapi.ai 2026-12-01 把 4 个同名 unslop 技能拉通对比，实测了 SKILL.md 体积与检测器规则数。

## 详细功能描述

unslop-anything 解决的问题是：AI 写的界面一眼就很 AI——紫渐变、卡片套卡片、emoji 当图标、编出来的数据、到处贴的 AI 横幅。它不靠“感觉不好看”来改，而是先读了 500 万条真实用户评论，知道用户真正骂的是什么，再动手。

- **一句话核心：** “Your app looks AI-generated. Vincent Van Gogh noticed.”（你的 App 一看就是 AI 做的，梵高都看出来了）——一个给界面看病的医生：诊断、打分、治疗、复查。
- **医生先读了 500 万条差评：** Dr. Unslopovich 读了 App Store 与 Google Play 上 7,786 个应用的 5,008,684 条评论。“Gradient（渐变）”被提到 163 次，大多是用户主动想要一个；“purple gradient（紫渐变）”只出现 1 次，还是在一条 2 星评论里要求 Copilot 把蓝紫渐变加回来——紫渐变根本不是用户最恨的东西。
- **用户真正骂的是这些：** 2,072,794 条 3 星及以下评论里，排前面的依次是“坏了，根本用不了”（App Store 35% / Google Play 35%）、“没人管，客服/退款/诈骗”（22% / 20%）、“背后的生意有问题”（18% / 21%）、“太贵了”（20% / 18%）、“登不进去”（11% / 11%）、“广告弹窗打断我”（9% / 12%）、“东西藏得太深找不到”（9% / 7%）、“你把按钮挪走了”（7% / 5%）。约四分之一的差评（App Store 26%、Google Play 24%）是设计 + 前端一轮就能修掉的；崩溃、卡顿、Bug 加起来占 41%，那是测试的活，设计救不了。方法与代码全公开在仓库 `research/` 里：1,200 条低分评论随机抽样、Claude 按书面定义逐条标注、95% 置信区间约 ±3–4 个点。
- **37 条检测规则，离线跑、零依赖：** 检测器读 SwiftUI、UIKit、Jetpack Compose、Android XML、React Native、Flutter、Ionic、React、Vue、Svelte、Astro、HTML、服务端模板（Blade、ERB、Twig、Nunjucks、Liquid、Handlebars、EJS）、CSS 与 Tailwind class。不用模型、不用联网、零依赖。能抓：紫渐变与模板残留的紫色、嵌套卡片、装饰性状态圆点、渐变文字、发光阴影、emoji 图标、未虚拟化的长列表、无视用户字号的文本、被禁用的返回手势、汉堡菜单、触屏应用里的 hover、键盘盖住输入框、编出来的统计数字、“Oops! Something went wrong”；网页端另加可点击 div、被去掉的 focus ring、被禁用的缩放、无 alt 文本的图片、全大写描边的 eyebrow、带色块的图标、`transition-all`、hover 变大的卡片、永不停的脉冲动画、“Trusted by 10,000+ teams”。
- **看病分六种门诊（命令）：** `review` 只诊断不改动，给 24 分制评分；`treat` 诊断、修复、验证，给前后对比；`style` 按现成风格治（Material 3、苹果 HIG、黑白、衬线阅读风共 4 种，品牌色保留）；`scan` 只跑检测器做快速代码扫描；`chart` 把你的核心任务与品牌规则一次性写进 `.unslop-anything/chart.md`（比如“渐变就是品牌，别再提了”）；`follow-up` 复查并与上次就诊对比。
- **治之前先告诉你病得多重：** 大改之前先报病情（重 / 轻 / 健康）并写一段 5 行的治疗方向等你批准；健康的屏幕会直接告诉你“没病”，不动手；只想听坏消息就只做 review。有些发现一见即 Critical：无名字的控件、无 focus ring、加载失败却显示空白列表、200% 缩放下内容被裁。每条发现都标注文件与行号；代码里核实不了的会标“未核实”，不冒充缺陷。
- **先删，再换，最后才加：** 修复需要写代码时，顺序是先试删掉、再用平台自带的元素、最后用你已有的 token；先修共享组件，再修单个屏幕；绝不会不问你就挪走用户最喜欢的按钮；也不会把你的紫渐变换成另一个默认——模型最爱的那种“白卡片、灰边框、一个蓝 accent”的冷静默认。治好的标准只有一条：遮住 logo，它还得像你的 App。
- **检测器能单独用、能进 CI：** `npx unslop-anything detect src/` 直接跑；`--json` 给 agent 与 CI 用；`--sarif` 输出 SARIF 2.1.0， findings 直接嵌进 GitHub 代码扫描、显示在 PR 里（critical → error、noticeable → warning、minor → note）；退出码 2 表示有发现，可直接拦 PR；`--fail-on noticeable` 起步，只让 noticeable 及以上级别失败；`--list-rules` 列出全部规则与修复方法；按行忽略用 `// unslop-anything-ignore <rule-id>`（各语言注释格式都支持），整规则忽略写 `.unslop-anything/config.json`。
- **它从四位前辈那里学的手艺：** Impeccable（Paul Bakaus，第 13 期）——确定性检测器 + 设计词汇胜过更长的提示词；Hallmark（Nutlope / Together AI，第 6 期）——绝不弯曲的底线、可记录的豁免、最后由 fresh-eyed reviewer 复核；Unslop（Damir Sokolovsky，第 8 期）——先定改多少再动手、丰富度放在内容里不在 chrome 上；idnd（agnogad）——修复成本阶梯与一见即 Critical 清单。README 明确说明：思路是借鉴的，没有复制任何文字或代码。
- **安装一次，六个 agent 都能用：** `npx unslop-anything` 会自动找到本机上的 coding agent 并逐个安装（需 Node 18+）：Claude Code、Codex、Cursor、OpenCode、Gemini CLI、GitHub Copilot；也支持 Claude Code / Codex 插件市场、Hermes Agent 插件、`npx skills add erkamyaman/unslop-anything`、手动复制 `skills/unslop-anything`。
- **它不会做的事（README 明说）：** 看不到 App 真跑起来的样子（检测器只读代码；agent 能打开屏幕时技能会先看屏幕，看不到会明说）；不能做性能分析（卡顿与耗电要真机 + profiler，报告里写 **Not profiled**）；不修 Bug（差评里最大的桶“它坏了”是测试套件的活）；品味最终还是你的（规则来自评论与平台规范，最终怎么好看由你定，写进 chart）。

## 典型应用场景

1. **新界面先审后改：** 首页、设置页做好先别急着发版，让它 review 一遍：24 分制评分 + 每条发现带文件行号，改完再上线。
2. **结账页的死按钮排雷：** treat 一遍结账流程：加载失败显示空白下拉框、点不动的死按钮，它会修成“明确报错 + Try again”，上线前先修掉。
3. **给 App 换风格不丢品牌：** 已经不 AI 味了、想换个方向？`/unslop-anything style material-you` 或 `monochrome`，品牌色保留，治完还像你的 App。
4. **把检测接进 CI 拦住新 slop：** PR 里跑 `detect --sarif`，新提交的紫渐变、emoji 图标、嵌套卡片直接在 PR 里标出来，合入前先修。
5. **多端同一套标准：** 同一个产品有 iOS、Android 与网页版？它按平台分开查：手机端查“你是不是把网站塞进了手机”，网页端查“你是不是把网页做坏了”，一套规矩、两种反射。

## 架构说明

README 里没有内嵌的独立架构图文件；架构以下述结构转写，核心是 README 自述的“1 个技能 + 37 条规则的离线检测器 + 病历本（chart/visits/config）+ CI 输出”结构，未编造图片链接。案例卡用核实过的 README 真实运行数据。

```
你（要看病的 App：运行中的屏幕，或源码仓库）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 技能层：skills/unslop-anything/SKILL.md + reference/（按需读）     │
│ 人设 Dr. Unslopovich + 六种门诊（review / treat / style /        │
│ scan / chart / follow-up）+ 24 分制评分 + 治疗方向审批              │
└──────────────────────┬───────────────────────────────────────┘
                       ▼  先跑检测器（离线、零依赖），再看运行中的屏幕
┌──────────────────────────────────────────────────────────────┐
│ 检测器：scripts/detect.js（37 条规则，Node 18+，零依赖）            │
│ 读 SwiftUI / UIKit / Compose / React Native / Flutter / Ionic /  │
│ React / Vue / Svelte / Astro / HTML / 服务端模板 / CSS / Tailwind │
│ 输出：--json（给 agent 与 CI）/ --sarif（进 GitHub 代码扫描）         │
│ 退出码 2 = 有发现，可直接拦 PR；--fail-on 设门槛                      │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 依据库：research/（500 万条评论的研究：方法、代码、置信区间全公开）      │
│ 症状清单（按钮挪走、AI 挡路、数字说谎、卡片套卡片……）+ 平台规范        │
│ 风格库：material-you / ios-native / monochrome / editorial（4 种）    │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 病历本：.unslop-anything/（项目内）                                │
│ chart.md（核心任务 + 品牌规则，一次写好）/ config.json（忽略规则与路径）│
│ visits/<日期>-<范围>.md（每次就诊的报告，可复查对比）                  │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 治疗输出：诊断 + 24 分制评分 + 每条发现（文件:行号）+ 修复（先删、        │
│ 再用平台原生元素、最后用已有 token）+ 前后对比 + 复查（follow-up）       │
│ 一见即 Critical：无名控件、无 focus ring、空白列表、200% 缩放裁切       │
└──────────────────────────────────────────────────────────────┘
        ▲
        │  安装：npx unslop-anything（6 个 agent：Claude Code / Codex /
        │  Cursor / OpenCode / Gemini CLI / GitHub Copilot）
        └──────────────────────────────────────────────────────
```

- **四层：** 第一层是“技能层”（SKILL.md 定人设、定六种门诊、定 24 分制评分与审批流程）；第二层是“检测器”（37 条规则的零依赖 Node 脚本，先扫代码、不靠模型，输出 JSON / SARIF 给 agent 与 CI）；第三层是“依据库”（500 万条评论的研究 + 症状清单 + 4 种风格，回答“凭什么说这是病”“治成什么样”）；第四层是“病历本”（chart 写死品牌规则、visits 存每次就诊报告，复查时能跟上次对比）。
- **技术栈（README 自述）：** 纯 Markdown 技能 + 零依赖 Node 检测器（scripts/detect.js，Node 18+）；`npx unslop-anything` 安装器；支持 Claude Code、Codex、Cursor、OpenCode、Gemini CLI、GitHub Copilot；无 API key、无注册、无服务器、无模型调用（检测器离线跑）。
- **关键不变量：** 检测器只读代码、不跑模型、不联网；修复顺序先删、再用平台原生元素、最后用已有 token；不挪用户最喜欢的按钮、不经批准不做大改；治好后遮住 logo 还得像你的 App；核实不了的标“未核实”不冒充缺陷；报告写明 Not profiled（没实测性能就不装作测过）。
- **信任边界：** 检测器看不到运行时的 App，按钮挪走、弹窗挡路、列表卡顿这类问题只有看运行中的屏幕才能确诊；规则来自评论抽样（1,200 条低分评论人工标注口径，95% 区间 ±3–4 个点）与平台规范，不是放之四海的审美标准；“紫渐变只被提到 1 次”这个结论来自作者自己的研究，方法与代码在 `research/` 里公开可查。
- **热度证据图：** star-history 增长曲线（核实过的图片直链，200 验证通过）：https://api.star-history.com/svg?repos=erkamyaman/unslop-anything&type=Date

## 安装 / 使用方式

```bash
# 最快上手：一行装（自动找到本机上的 agent 并逐个安装，需 Node 18+）：
npx unslop-anything

# 只装给某几个 agent / 装到单个项目（团队共用）/ 装到任意读 SKILL.md 的 agent：
npx unslop-anything --agent codex,cursor
npx unslop-anything --project
npx unslop-anything --dir path/to/its/skills

# 或用 open skills 安装器：
npx skills add erkamyaman/unslop-anything

# 或当插件装（Claude Code / Codex / Hermes）：
# /plugin marketplace add erkamyaman/unslop-anything
# /plugin install unslop-anything@unslop-anything
# codex plugin marketplace add erkamyaman/unslop-anything
# codex plugin add unslop-anything@unslop-anything

# 常用问法（都在 agent 里）：
/unslop-anything review my app          # 诊断 + 24 分制评分，不改动
/unslop-anything treat checkout         # 诊断、修复、验证，给前后对比
/unslop-anything style material-you     # 按现成风格治，品牌色保留
/unslop-anything scan src/              # 只跑检测器，快速代码扫描
/unslop-anything chart                  # 一次写好核心任务与品牌规则
/unslop-anything follow-up home         # 复查并与上次就诊对比

# 检测器单独用（不靠 agent 也能跑）：
npx unslop-anything detect src/
npx unslop-anything detect --json ios/ android/   # 给 agent 与 CI
npx unslop-anything detect --sarif out.sarif src/ # 进 GitHub 代码扫描
npx unslop-anything detect --list-rules           # 全部规则与修复方法

# CI 里拦 PR（GitHub Actions 示例，README 原样）：
# - run: npx unslop-anything detect --sarif unslop.sarif .
# - uses: github/codeql-action/upload-sarif@v4
```

- **前置要求：** Claude Code、Codex、Cursor、OpenCode、Gemini CLI 或 GitHub Copilot 任一；安装器与检测器需 Node 18+。
- **使用步骤：** 安装 → 先 `review` 听诊断与 24 分制评分 → 认可治疗方向后 `treat` 动手修 → `follow-up` 复查对比。
- **注意：** 它审的是界面与体验，不是修 Bug；性能问题它只会写 Not profiled；大改前会先报病情与 5 行治疗方向等你批准；紫渐变是品牌时先写进 chart，免得每次都被翻出来。

## 源码与相关链接

- 源码仓库：https://github.com/erkamyaman/unslop-anything
- 作者：Erkam Yaman（erkamyaman，土耳其伊斯坦布尔；也做了 rust-anything、safe-anything；曾参与 Angular 文档与工具贡献）
- 出品方：个人维护（README 明确：与 Van Gogh 无关，纯属致敬梗；无代币、无币，任何打着 unslop-anything 名义卖币的都与项目无关）
- 许可证：MIT
- 实测参考：GitHub 仓库页 https://github.com/erkamyaman/unslop-anything（2026-12-06 00:57 UTC：3,063 stars、275 forks、2 watchers；建仓 2026-11-09T19:42:33Z；427 commits；当前 commit d215579；9 个 release）；近 7 天热度：hotskills.dev 本周涨幅榜（2026-12-06 更新）：第 1 名（NEW）、+369.2% / 7 天；星数轨迹：2026-11-29 约 622 星 → 2026-12-01 约 1,427 星 → 2026-12-02 2,300+ 星 → 2026-12-06 实测 3,063 星；状态：持续维护（3 周内发了 6 个大版本，v1.0 11-09 至 v3.3 11-29，stringers.io 统计）

## 抖音文案

- 标题：你的 App 一眼像 AI 做的？梵高都看出来了
- 正文：unslop-anything 是个给界面看病的 AI 医生：37 条规则先扫紫渐变、卡片套卡片这些 AI 味，再打分、开方、复查，连 500 万条用户差评都读过才定的规矩。一周涨了 369%，已经 3,063 星，源码在 erkamyaman/unslop-anything。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #AI味
- 发布由用户手动操作。

## YouTube 文案

- Title: Your App Looks AI-Made — Even Van Gogh Noticed
- Description: unslop-anything is an AI doctor for your UI: 37 rules scan for purple gradients, cards inside cards and emoji icons, then it scores your screens out of 24, fixes them and re-checks. Its rules come from reading 5,008,684 real app reviews. Up 369% this week, 3,063 stars. Source: erkamyaman/unslop-anything.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Design
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2129387219517681969)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-06 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-06）实测，星数会持续增长，请以仓库页面实时数据为准。*
