# 第 56 期 · Humanizer（2026-12-18）

**源码仓库：** https://github.com/blader/humanizer
**分类：** 其他
**推荐日期：** 2026-12-18

**一句话定位：** AI 腔，一键洗掉——把 AI 写的英文稿改得像你自己写的：查 26 种 AI 写作套路，还能喂你两三段旧文匹配你的语气。

## 为什么选它

- **热：** GitHub 实测（2026-12-18）：**81,852 stars、6,508 forks**。whatstrending.ai 快照显示它 2026-12-10 → 12-17 **一周涨了 2,667 星**（约 381 星/天，当时 81,492 星），是该榜当周涨幅第 3 名，仅次于 mattpocock/skills 与 archify。
- **新：** **v5.0.0 于 2026-12-13 发布**（新默认改写格式），仓库建于 2026-01-18，本周仍在高频更新。
- **痛点普遍：** AI 稿一眼能认出来——「不是 X，而是 Y」「game-changer」「Great question!」；Humanizer 把维基百科《Signs of AI writing》总结的套路做成可执行的编辑清单，装进 Claude Code / Codex / Cursor 就能改稿。

## 详细功能描述

Humanizer 解决的问题是：AI 写的英文没错，但不像人写的——套路化句式、销售腔、空转的连接词。它先问「这稿子写给谁看」，再按 26 种模式逐项编辑，最后对照原文读一遍才交付。

- **26 种 AI 写作套路（六组）：** 摆姿势不说事（Not X but Y、戏剧性碎句、假深奥金句）、按规则排节奏（强行三段式、破折号万能连接、被动语态藏主语）、夸大与借权威（delve / pivotal 等 AI 高频词、"Experts say"）、按规则排版（加粗当装饰、🚀 标题）、聊天残留（"Great question!"、"I hope this helps"）、写错读者（重复解释读者已知的事）。源自 Wikipedia 的 Signs of AI writing 与真实编辑案例。
- **匹配你的语气：** 给它两三段你自己的旧文（同体裁最好），它学你的节奏、标点、用词；稿子供故事，样本定声音。README 婚礼通知示例：同一封改室内通知，喂三种样本改出三种完全不同的语气。
- **四种用法：** 只给改写稿（`Humanize this:`）、改写+简短说明、只点评不改（`Review this for AI writing patterns. Don't rewrite it.`）、直接改文件（`Humanize the prose in docs/launch-post.md.`，保留代码、数据、元信息与链接目标，并报告覆盖范围）。支持 `/humanizer` 快捷命令的客户端可直接调用。
- **边界（重要）：** **只改英文 prose**，目标是写给真人读者看，**不以绕过 AI 检测器为目标**——README 明示社区盲测里检测器仍标记了多数输出（盲测中 AI 评委 16/16 偏好 Humanizer 改写稿，但评委同属一个模型家族）。它可能补入稿子里没有的具体事实，发布前要核对新细节；要严格校对就让它只用你给的事实。

## 典型应用场景

1. **产品发布文案：** README 真实案例——「🚀 We're thrilled to unveil Undo Send! It's not just a 10-second safety net. It's a game-changer…」改成「I kept sending emails that said "see attached" with nothing attached, so I built Undo Send. It gives you 10 seconds to take an email back.」
2. **客服/退款邮件：** 「An erroneous duplicate charge was refunded today…」改成「I'm sorry we charged you twice. We refunded the extra charge today, but it may take three business days to show up.」
3. **延迟发货通知：** README 完整示例——三段客服套话改成两句人话，道歉、原因、新日期、退款方式全保留。
4. **文档与发布说明：** 「Exporting a 2 GB file now takes 11 minutes, down from 14.」——给发布说明就只给数字，给个人随笔才留生活细节，按读者下刀。
5. **个人通知：** 婚礼改室内的通知，喂你的旧文样本，改出来就是你的口气，而不是场馆的公文腔。

## 架构说明

README 没有独立架构图图片；下面按仓库原文讲清它。

```
你的英文草稿 + 一句上下文（写给谁 / 你的语气样本）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 编辑层（SKILL.md：26 种模式清单 + 例外规则）                   │
│ 先定读者 → 按六组套路逐项查改 → 对照原文复读一遍               │
│ 样本定节奏/标点/用词，草稿供事实与故事                         │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 交付层                                                       │
│ 改写稿 / 改写+说明 / 只点评 / 直接改文件                       │
│ 改文件时保留代码、数据、元信息、链接目标，报告覆盖范围          │
└──────────────────────────────────────────────────────────────┘
```

- **核心机制：** 不是换同义词，而是把「AI 写作痕迹」拆成 26 条可检查的编辑规则，每条都有 Before/After 例句和例外；先判断读者需要什么，再决定删什么、留什么。
- **依据：** Wikipedia《Signs of AI writing》（WikiProject AI Cleanup 维护）+ 两篇实证研究（El Attar et al.、Rallapalli et al.，跨 8 体裁 11 模型）。

## 安装 / 使用方式

```bash
npx skills add blader/humanizer
```

- Claude Code：`/plugin marketplace add blader/humanizer` 后 `/plugin install humanizer@humanizer`（需 Claude Code 2.1.142+）。
- Codex / Cursor：`npx skills add blader/humanizer --global --agent codex`（或 `cursor`）；其他 agent 用 `--agent '*'` 一次装齐（含 Gemini CLI、Copilot、Windsurf）。
- 不想装：打开仓库 SKILL.md 复制提示词进聊天，把草稿贴在下面即可；Claude.ai / Claude Desktop 可下载 ZIP 在 Settings 里上传为 skill。

## 热度数据来源

- GitHub 仓库实测（2026-12-18）：81,852 stars、6,508 forks、建仓 2026-01-18、MIT 许可证；v5.0.0 提交 2026-12-13。
- whatstrending.ai（2026-12-17 更新）：blader/humanizer 2026-12-10 → 12-17 +2,667 星（381 星/天），当周涨幅第 3。



## 抖音文案
- 标题：AI腔，一键洗掉？
- 正文：Humanizer 专改英文稿的 AI 腔：26 种套路全查，还能喂你的旧文匹配语气，改完像你自己写的。一周涨 2,667 星，现 81,852 星，12 月 13 日刚发 v5.0。源码在 blader/humanizer。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #英文写作
- 发布由用户手动操作。


## YouTube 文案
- Title: AI Voice? Wash It Off
- Description: Humanizer by blader rewrites AI-sounding English into prose that sounds like you: it checks 26 AI writing patterns from Wikipedia's Signs of AI writing, matches your voice from 2-3 of your own texts, and edits for the reader on the other end. +2,667 stars in a week, 81,852 stars, v5.0 shipped Dec 13. Source: blader/humanizer.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #WritingTools

## 视频与发布

- X：https://x.com/ITopSkills/status/2134458444946063394
- 抖音：由作者手动发布（视频文件不随仓库分发）
- YouTube：https://www.youtube.com/watch?v=kJoVGXlJqaM

*本页内容来自 2026-12-18 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-18）实测，星数会持续增长，请以仓库页面实时数据为准。*
