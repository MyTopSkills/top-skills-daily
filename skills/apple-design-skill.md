# 第 43 期 · apple-design-skill（2026-12-05）

**源码仓库：** https://github.com/dickwu/apple-design-skill
**分类：** 设计与 UI
**推荐日期：** 2026-12-05

**一句话定位：** 把苹果 123 页人机界面指南原样装进 Claude、Cursor、Codex：审界面先引规范再给修复，连 Apple Pay 会不会被拒审、Liquid Glass 用得对不对都查得到。

## 为什么选它

- **近 7 天 +46.5%，Cursor 榜单连升 70 位：** hotskills.dev Cursor 分类榜（2026-12-04 更新，按实测 star 增速排名）将其列为第 19 名，较上期上升 70 位：★ 约 5.7k（+46.5% / 7 天），是该榜单本周涨幅最快的技能之一。
- **6,101 星，465 forks：** GitHub 仓库页实测（2026-12-05 00:56 UTC）：**6,101 stars、465 forks、25 watchers**；建仓 2026-02-27，34 次提交，当前 commit f3379aca。
- **两个月翻 6 倍：** 2026-10-06 约 988 星（SCALR 文章记录）→ 2026-11-06 约 2,880 星（corpusiq 收录）→ 2026-12-05 实测 6,101 星；skills.sh 上 13,047 次安装（第三方收录，2026-11-06）。
- **12 月 2 日刚有独立评测：** Sulat 2026-12-02 发文《Apple's design guidelines as an agent skill》，实测拿 5 个模型重做一个故意做坏的手机界面、对比装与不装这个 skill 的效果，并坦白它让 4/5 的运行变慢、5/5 变得更贵——有独立第三方较真评测的仓库，值得推。
- **设计类是本系列的常胜题材：** baoyu-design（第 7 期）、ai-design-skills（第 8 期）、Hallmark（第 6 期）、Impeccable（第 13 期）、diagram-design（第 20 期）都是设计向技能；这次是第一次把苹果官方规范本身搬进来的评审型技能，定位不重复。

## 详细功能描述

apple-design-skill 解决的问题是：AI 做的界面一眼就很 AI——配色、字号、间距都像是从同一个模板里倒出来的，因为它手里没有一把真正的尺子。这个技能把苹果的《人机界面指南》（HIG）整套搬进来，让 agent 在给设计意见之前，先按苹果的标准量一遍。

- **一句话核心：** “An AI design reviewer grounded in Apple's Human Interface Guidelines”（一个以苹果 HIG 为依据的 AI 设计评审员）。
- **123 页 HIG 原文，不是转述：** `references/hig/` 里是 123 页从 developer.apple.com 直接拉取的指南原文，保留苹果的措辞、标题、表格、注释与变更记录，每页顶部带源链接；另有 1 份精编的 Liquid Glass 指南。35 页只适用于 tvOS / visionOS / watchOS 或苹果内部服务的页面被略去，原因列在 `references/hig-lookup.md` 末尾。
- **每条意见都有出处：** 评审员先读相关的指南文件再开口，每条发现都是三件套——What（什么问题）、Why（引用哪份指南文件、哪个标题）、Fix（按你用的框架写的修复方法），而不是“感觉不好看”式的空话。
- **无障碍是硬门槛：** 文字缩放、对比度、控件尺寸、读屏器、键盘操作、动态与透明度设置，都带实际数字先卡一遍；不过这一关，不谈美观。
- **八条设计原则打底：** 苹果 2026 年 6 月重新提出的八条原则——目的、自主、责任、熟悉、灵活、简洁、工艺、愉悦（purpose, agency, responsibility, familiarity, flexibility, simplicity, craft, delight），评审按这八条先定调。
- **跨平台翻译：** 苹果的词汇按你实际用的框架翻译——Flutter、React Native、Tauri、Electron、SwiftUI、UIKit、AppKit，写出来的修复能直接用，不用你自己换算。
- **专项模式很全：** 应用图标、无障碍审计、深色模式、Liquid Glass、导航结构、iPhone Duo、Apple Pay、代码审计、引导与权限、表单、生成式 AI、小组件与 Live Activities、单个组件，各有专门的评审路径。
- **iPhone Duo 模式：** 按苹果的双屏 iPhone Duo 指南逐项走外屏、内屏、半折叠与分屏视图：布局用尺寸类别而非固定宽度、两屏功能一致、工具栏与标签栏留在系统默认位置、内容避开摄像头与折痕；还会标出 Flutter 或 JavaScript 自绘的工具栏与对话框——它们拿不到系统的自动适配。
- **代码审计模式：** 直接读源码而不是截图：搜出不是苹果画的 Apple Pay 按钮与标识——这是 App Store 审核指南 4.9 拒审的成因，包括应用内打开的网页结算页；Liquid Glass 用在内容上、叠加使用或着色过重；以及让应用无法适配 iPhone Duo 的代码（固定宽度、自绘工具栏、无视折痕的浮层）。每处命中都标注 `path:line` 与违反的指南。
- **设计传承：** `references/heritage.md` 汇总了苹果 1987 年《Apple Desktop Interface》到 2014 年 iOS 7 / OS X 版的存档指南：把今天的原则逐条追溯到当年的表述与测试方法（四条一致性问题、可接受的模式清单、“频繁弹窗说明设计有问题”），列出苹果后来已经改掉的旧建议（评审绝不拿旧建议当现行标准），复古风设计（经典 Mac OS、Platinum、Aqua、早期 iOS）仍按今天的无障碍底线来审。
- **改进模式：** 不止挑毛病，还能往前推一步：先把设计锚定在产品本身，再规划一套 token 体系（配色、字阶角色、布局线框、一个标志性元素、动效），拿这套方案先跟通用默认值较真批判一遍，再按“无障碍 → 打磨”的顺序排修复。
- **指南永不过期：** 苹果一年改几次 HIG，`node scripts/pull-hig.mjs`（Node 18+、零依赖、约 170 次请求）能从苹果官网的同一份 JSON 重新拉取全部页面并写回 `references/hig/*.md` 与索引，跑两次输出完全一致，第二次跑完 `git status` 干净即为通过测试。
- **Agent 接入面：** skills CLI 一行装（Claude Code、Codex、Cursor、Antigravity、OpenCode、Windsurf 全支持）；Codex / Claude Code 插件市场；手动 clone 进 `~/.claude/skills/`；Cursor 用 `.cursorrules`；Codex 也可作 submodule 由 `AGENTS.md` 引用；触发方式是设计评审请求，或直接用 `/apple-design` 命令。

## 典型应用场景

1. **新界面先审后改：** 首页、设置页做好先别急着发版，让它按 HIG 审一遍：每条问题带出处与按你框架写的修复，改完再上线。
2. **上架前排雷 Apple Pay：** 代码审计模式扫一遍结算流程，不是苹果画的 Apple Pay 按钮、网页结算页的标识问题，提交审核前先修掉，避开指南 4.9 拒审。
3. **Liquid Glass 用得对不对：** iOS 新材质最容易用错——用在内容上、叠加、着色过重，它按精编指南逐项核对，告诉你哪处越线了。
4. **双屏新机型适配：** 给 iPhone Duo 做布局时，按双屏模式检查外屏、内屏、半折叠与分屏，固定宽度与自绘工具栏提前标出来。
5. **老界面换风格不丢底线：** 想给工具类应用换个经典 Mac OS 复古风？它按传承指南给风格建议，同时把无障碍底线钉死，不为复古牺牲可读性。

## 架构说明

README 里没有内嵌的独立架构图文件；架构以下述结构转写，核心是 README 自述的“1 个技能 + 123 页指南库 + 3 类辅助文件 + 1 个拉取脚本”结构，未编造图片链接。案例卡用核实过的 README 数据与第三方收录数据。

```
你（要评审的界面：截图，或源码仓库）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 技能层：SKILL.md（约 425 行）                                    │
│ 立场 + 页面索引 + 八条原则 + 评审视角 + 报告格式 + 改进模式          │
│ 触发：设计评审请求，或 /apple-design 命令                            │
└──────────────────────┬───────────────────────────────────────┘
                       ▼  按任务只读相关的指南页（先读无障碍/布局/
┌──────────────────────────────────────────────────────────────┐
│ 指南库：references/hig/（123 页 HIG 原文 + 1 份 Liquid Glass 精编）  │
│ 入门 6 页 │ 基础 16 页 │ 模式 24 页 │ 组件 57 页 │ 输入 7 页 │ 技术 13 页 │
│ 每页保留苹果措辞、标题、表格、注释、变更记录，顶部带源链接               │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 辅助文件（同仓库，技能按需引用）                                     │
│ hig-lookup.md 生成索引（苹果摘要、变更日期、略去的页面）                │
│ cross-platform.md 苹果词汇 → Flutter / React Native / Tauri / Electron │
│ code-audit.md 代码审计模式（Apple Pay、Liquid Glass、iPhone Duo）    │
│ heritage.md 设计传承（1987–2014 存档指南摘要）                      │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 评审输出：每条发现 = What + Why（指南文件 + 标题）+ Fix（你的框架）      │
│ 专项模式：图标 / 无障碍 / 深色 / Liquid Glass / 导航 / iPhone Duo /     │
│ Apple Pay / 代码审计 / 引导权限 / 表单 / 生成式 AI / 小组件与 Live Activities│
└──────────────────────────────────────────────────────────────┘
        ▲
        │  指南更新：node scripts/pull-hig.mjs 从 developer.apple.com 重拉
        └──────────────────────────────────────────────────────
```

- **四层：** 第一层是“技能层”（SKILL.md 定立场、定评审流程、定报告格式）；第二层是“指南库”（123 页原文，按入门/基础/模式/组件/输入/技术六类组织，评审时只读相关的几页，不是一股脑全塞进上下文）；第三层是“辅助文件”（索引、跨平台翻译、代码审计、设计传承四份参考，解决“苹果词怎么翻成我的框架”“代码里的问题怎么定位”“老指南还算不算数”）；第四层是“输出格式”（每条发现固定三件套，专项模式各走各的检查清单）。
- **技术栈（README 自述）：** 纯 Markdown 技能 + 零依赖 Node 拉取脚本（pull-hig.mjs，Node 18+，约 170 次请求）；skills CLI / 插件市场分发；支持 Claude Code、Codex、Cursor、Antigravity、OpenCode、Windsurf；无 API key、无注册、无服务器。
- **关键不变量：** 指南原文不动苹果的措辞，只在每页顶部加源链接；评审先读指南再给意见，每条意见必须能引用到文件与标题；无障碍是阻塞项；复古设计也守今天的无障碍底线；与苹果无隶属或背书关系，HIG 文本版权属 Apple，MIT 只覆盖技能、精编指南与拉取脚本。
- **信任边界：** 指南快照日期为 2026-10-28（Sulat 实测记录），苹果改版后需跑 pull-hig.mjs 刷新；技能面向应用设计，网站场景需按 README 的适用范围换算（SCALR 指南有对照表）；独立评测提醒：装上它会让评审变慢、token 花费变多（Sulat：5 个模型里 4 个变慢、5 个都更贵），换来的是有出处的意见。
- **热度证据图：** star-history 增长曲线（核实过的图片直链）：https://api.star-history.com/svg?repos=dickwu/apple-design-skill&type=Date

## 安装 / 使用方式

```bash
# 最快上手：一行装（skills CLI，支持 Claude Code / Codex / Cursor / Antigravity / OpenCode / Windsurf）：
npx skills add dickwu/apple-design-skill

# 只装给某一个 agent / 用户级安装 / 先看装什么 / 以后更新：
npx skills add dickwu/apple-design-skill -a claude-code
npx skills add dickwu/apple-design-skill -g
npx skills add dickwu/apple-design-skill --list
npx skills update apple-design

# 或当插件装（Codex / Claude Code）：
codex plugin marketplace add dickwu/apple-design-skill
codex plugin add apple-design@apple-design-skill
# claude plugin marketplace add dickwu/apple-design-skill
# claude plugin install apple-design@apple-design-skill

# 或手动装（Claude Code）：
git clone https://github.com/dickwu/apple-design-skill.git ~/.claude/skills/apple-design

# 常用问法（都在 agent 里）：
# "Review my Flutter app's home screen against Apple's guidelines"
# "Audit this Tauri app for accessibility"
# "Is my Flutter app ready for iPhone Duo's two displays?"
# "How do I do Liquid Glass in React Native?"
# "Audit this repo for anything App Review would reject in our Apple Pay checkout"
# 或直接用命令：/apple-design

# 苹果改版 HIG 后刷新本地指南库（Node 18+，零依赖，约 170 次请求）：
node scripts/pull-hig.mjs
```

- **前置要求：** Claude Code、Codex、Cursor、Antigravity、OpenCode 或 Windsurf 等任一支持 Agent Skills 的 agent；刷新指南库需 Node 18+。
- **使用步骤：** 安装 → 直接问评审问题（或 `/apple-design`）→ 先看它列出的问题与出处，无障碍项先修 → 需要改设计时再让它按改进模式给方案。
- **注意：** 它审的是设计，不是替你写代码；评审会变慢、token 花费会变多（Sulat 实测：5 个模型里 4 个变慢、5 个都更贵），换来的是每条意见都有出处；HIG 文本版权属苹果，本项目与苹果无隶属或背书关系。

## 源码与相关链接

- 源码仓库：https://github.com/dickwu/apple-design-skill
- 作者：Peilin Wu（dickwu，个人维护；Sulat 2026-12-02 文章确认作者名）
- 出品方：个人维护（非苹果官方；README 明确声明与苹果无隶属或背书关系）
- 许可证：MIT（技能、精编指南、拉取脚本）；`references/hig/` 内的 HIG 文本版权属 Apple Inc.，不在 MIT 覆盖范围内
- 实测参考：GitHub 仓库页 https://github.com/dickwu/apple-design-skill（2026-12-05 00:56 UTC：6,101 stars、465 forks、25 watchers；建仓 2026-02-27T21:02:01Z；34 commits；当前 commit f3379aca）；近 7 天热度：hotskills.dev Cursor 分类榜（2026-12-04 更新）：第 19 名（▲70 位）、+46.5% / 7 天；星数轨迹：2026-10-06 约 988 星 → 2026-11-06 约 2,880 星 → 2026-12-05 实测 6,101 星；skills.sh 13,047 次安装（第三方收录，2026-11-06）；状态：持续维护

## 抖音文案

- 标题：让 AI 按苹果的标准审你的界面
- 正文：apple-design-skill 把苹果 123 页人机界面指南原样装进 Claude、Cursor、Codex：审界面先引规范再给修复，连 Apple Pay 会不会被拒审、Liquid Glass 用得对不对都查得到。一周涨了 46%，已经 6,101 星，源码在 dickwu/apple-design-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Apple设计
- 发布由用户手动操作。

## YouTube 文案

- Title: Your AI Reviews UI the Way Apple Would
- Description: apple-design-skill loads Apple's 123-page Human Interface Guidelines into Claude Code, Cursor and Codex: every review cites the exact HIG page, checks accessibility first, and even flags Apple Pay buttons that would fail App Store review. Up 46.5% in a week, 6,101 stars. Source: dickwu/apple-design-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #AppleDesign
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2129022679638221215)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-05 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-05）实测，星数会持续增长，请以仓库页面实时数据为准。*
