# 第 19 期 · Anthropic 官方 Agent Skills（2026-11-11）

**源码仓库：** https://github.com/anthropics/skills
**分类：** 官方合集与专项
**推荐日期：** 2026-11-11

**一句话定位：** Anthropic 官方开源的技能仓库——Claude 亲授的“官方说明书”，19 个现成技能、5 个插件，一条命令装进你的 agent，文档活儿全按官方做法来。

> 说明：这不是一个本周刚发布的新仓库——它 2025 年 9 月建仓。但它正是过去一周最热的 skill：7 天狂涨 22,371 星、连续 3 天登顶 GitHub Trending 日榜第 1，是当周所有 AI 仓库里涨幅最大的一个。按任务规则第 6 条，选近两周最热的一个，并在此说明原因。

## 为什么选它

- **星数（GitHub 仓库页实测，2026-11-11 00:56 UTC）：192,335 stars、22,645 forks、1,171 watchers**；许可证 Apache-2.0；62 次提交。
- **涨得快：** 近 7 天新增 22,371 星（AI Frontier Post，2026-11-10 数据，当时 190,998 星）；2026-11-08、09、10 连续三天登上 GitHub Trending 日榜第 1，每天新增约 800–1,000 星；是当周 AI 类仓库里周涨幅最大的一名。
- **够官方：** 出品方就是 Anthropic——Agent Skills 规范的制定者。仓库里是 Claude 团队自己写的技能，包括支撑 Claude 文档能力的生产版技能（docx / xlsx / pptx / pdf），不是第三方仿写。
- **社区也在推：** AI Frontier Post 2026-11-10 专门做了上手实测（《Hands-on with Anthropic's official Agent Skills》）；dev.to 2026-11-08 热门文章《Don't Write More Prompts. Install These 10 Trending 'Skills' Instead》把它列为本周十大热门技能第 3 名；LinkedIn 上 ByteByteGo 的 12 大热门技能盘点也把它列在前排。
- **选它而非本周其他热门的原因：** 本周涨幅靠前的多为单点工具（Agent Autoloop、Teardown 等小众新库）或已推过的系列（mattpocock/skills 第 15 期、google/skills 第 18 期）；anthropics/skills 是“官方技能”这个品类的源头——规范、模板、生产级技能全在一处，且文档技能是真实在跑的生产代码，适合做一期。

## 详细功能描述

anthropics/skills 解决的核心问题是：**AI agent 干活常常凭“记忆”瞎编步骤**——写 Word 排版错乱、Excel 公式写错、PPT 结构跑偏。Anthropic 的解法是把官方做法写成技能，让 agent 照着做：

- **19 个技能，5 个插件：** 插件市场名为 `anthropic-agent-skills`，含 document-skills（docx / xlsx / pptx / pdf 四个文档技能）、example-skills（12 个示例技能）、claude-api、academy-guide、discernment-nudge 共 5 个插件。
- **文档四件套是重头戏（生产级）：** 这四个技能就是 Claude 文档功能背后的真实实现，现以 Apache-2.0 开源出来做参考。docx 技能尤其细：新建文档用 `docx`（npm）脚本写、改旧文档要解压改 `word/document.xml` 再打包、读内容用 `pandoc` 转 Markdown；还把一线踩坑都写成了“gotchas”清单——页面默认 A4、表格要同时设列宽和单元格宽、列表不能直接插 `•`、`\n` 不能用、目录依赖内置标题样式等等。
- **技能自带“验货”流程：** docx 技能要求写完文档必须渲染出来亲眼看——用 LibreOffice 转 PDF 再转图片逐页检查；配套脚本齐全：`merge_runs.py`（合并 Word 拆散的文本 run，让查找替换找得到词）、`comment.py`（一次写好批注所需的六个交叉链接文件）、`accept_changes.py`（接受修订）、`validate.py`（XSD 校验 + 修订人检查，红线改动漏了 `<w:ins>`/`<w:del>` 标记会被揪出来）。
- **示例技能覆盖三类活：** 创意设计类（algorithmic-art 算法艺术、canvas-design、theme-factory、frontend-design、brand-guidelines、slack-gif-creator）、开发技术类（mcp-builder、webapp-testing、web-artifacts-builder、claude-api）、企业沟通类（internal-comms、doc-coauthoring），外加 skill-creator（教你写技能的技能）、academy-guide（按需推荐 Claude Academy 课程）、discernment-nudge（回答后追加两三个追问，帮你核查关键事实与推理）。
- **规范与模板同仓：** 仓库里还有 `spec/`（Agent Skills 规范原文）和 `template/`（技能模板）。写一个新技能的门槛被压到最低：一个文件夹 + 一个 `SKILL.md`，frontmatter 只需 `name` 和 `description` 两个字段。
- **诚实的两处提醒（README 原文免责声明）：** 技能“仅供演示与教学”，Claude 内置行为可能与仓库里的实现不同；关键任务使用前务必在自己的环境里充分测试。

## 典型应用场景

1. **写 Word 报告：** 让 Claude 按 docx 技能出一份带目录、页码、信头的正式报告，写完自动渲染成 PDF 逐页验货，而不是凭感觉交稿。
2. **做 Excel 报价表：** xlsx 技能做出带实时公式的报价/预算表，公式是算出来的不是手填的数字。
3. **做 PPT 汇报：** pptx 技能 3 页讲清一件事，结构、母版、占位符都按官方做法来。
4. **读 PDF 表单：** pdf 技能提取 PDF 表单字段、重组内容，再转成别的格式接着用。
5. **按品牌规范出图做站：** brand-guidelines + frontend-design + canvas-design 一套，让 agent 按你的品牌色和设计规范出前端页面和视觉稿，不跑偏。

## 架构说明

Anthropic 官方技能的架构就是 Agent Skills 规范的标准形态——**渐进披露**：

- **L1 元数据层：** SKILL.md 顶部的 YAML frontmatter（`name`、`description`，文档技能另有 `license`），agent 靠这段精简摘要做发现与路由——只读几十个词就决定要不要加载这个技能。
- **L2 核心指令层：** SKILL.md 正文，写工作流总览、决策表（比如 docx 按“新建 / 改旧 / 读内容”三分法选做法）和护栏规则（gotchas 清单）。agent 被触发后才加载这一层。
- **L3 参考资料层：** 详细的脚本与参考文件放在技能目录下的 `scripts/` 里（确定性操作必须走脚本，不写在 Markdown 指令里），需要时按需读取。

```
用户需求
      │  agent 读 L1 frontmatter（name + description）做路由
      ▼
  命中技能 → 加载 L2 SKILL.md（流程 + 决策表 + gotchas 护栏）
      │  需要细节时按需读 L3 scripts/（确定性操作走脚本）
      │  写完 → 渲染验货（soffice 转 PDF → pdftoppm 看图）
      ▼
  按官方做法执行：docx / xlsx / pptx / pdf……
```

仓库 README 本身没有架构图或流程图（README 为技能说明与安装指南，只有一枚 skills.sh 徽章图），因此本报告不附仓库架构图，架构以上述文字说明为准。

## 安装 / 使用方式

```bash
# Claude Code：注册官方插件市场，再装文档技能插件
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills
# 示例技能插件同理
/plugin install example-skills@anthropic-agent-skills
```

```bash
# 通用方式（skills.sh）
npx skills add anthropics/skills
```

- **Claude.ai：** 付费版已内置这些示例技能，直接用；也可按官方文档上传自定义技能。
- **Claude API：** 可用预置技能并上传自定义技能，见官方 Skills API Quickstart。
- 装好后直接对 agent 说需求即可，例如：“用 PDF 技能提取这份表单的字段”“按 docx 技能给我出一份带目录的 Word 报告”。

---

## 源码与相关链接

- 仓库：https://github.com/anthropics/skills
- Agent Skills 标准说明：https://agentskills.io
- 官方介绍（Anthropic 博客）：https://www.anthropic.com/news/equipping-agents-for-the-real-world-with-agent-skills
- 上手实测（AI Frontier Post，2026-11-10）：https://aifrontierpost.com/articles/anthropic-official-agent-skills-tutorial/
- 许可证：Apache-2.0（仓库页实测，2026-11-11）
- 语言：技能本体为 Markdown + Python/JS 脚本；安装需 Node.js（npx 时）

## 抖音文案

- 标题：官方技能库，7 天涨 2.2 万星？
- 正文：Anthropic 官方出的 Agent Skills，19 个现成技能一次打包，Word、Excel、PPT 全按官方做法来，写完还自动渲染验货。源码免费：github.com/anthropics/skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Anthropic #Claude

## YouTube 文案

- Title: Anthropic's Official Agent Skills — +22K Stars in 7 Days? | Top Skills Daily Ep. 19
- Description: Anthropic's official Agent Skills: 19 ready-made skills in one repo — Word, Excel, PowerPoint and PDF, done the official way, with a built-in render-and-check step. One command installs them: /plugin marketplace add anthropics/skills. Source code: github.com/anthropics/skills
- Tags: #TopSkillsDaily #AIAgent #OpenSource #Anthropic #Claude

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2121440538385580405)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-11）实测，星数会持续增长，请以仓库页面实时数据为准。*
