# 第 30 期 · Superpowers（2026-11-22）

**源码仓库：** https://github.com/obra/superpowers
**分类：** 编程提效与方法论
**推荐日期：** 2026-11-22

**一句话定位：** 给 coding agent 立规矩的技能包——15 个可组合技能组成一整套开发方法论，让 agent 先想清楚、再动手写代码。

## 为什么选它

- **体量最大的一档，仍在涨：** GitHub 仓库页实测（2026-11-22 00:56 UTC）：**323,731 stars、28,714 forks**，MIT 许可证；建仓 2025-10-09，687 次提交，17 个 release。
- **不是涨完的旧仓库：** RepoTrending 2026-11-21 实测：当日 +738 星、GitHub Trending 日榜第 25、本周 +5,673 星（周榜第 13）、30 天（10 月 22 日–11 月 21 日）+19,712 星；2026-11-18 的 GitHub Trending 日榜文章实测当日 +1,917 星。七个月前就已过 10 万星，现在 32 万星还在爬。
- **11 月 7 日那周的周榜就是技能专场：** Medium 2026-11 月文章核对，11 月 7 日 GitHub 周榜 18 个仓库里就有 Superpowers（当时 313,782 星），同榜还有 Anthropic 官方 skills、Impeccable、Hallmark——这波技能潮里它是资格最老、星数最高的一家。
- **进官方市场了：** 已上 Anthropic 官方 Claude Code 插件市场（`/plugin install superpowers@claude-plugins-official`），同时覆盖 Codex、Cursor、Gemini CLI、OpenCode、Devin、Kimi Code 等 17 种 agent 宿主，一个仓库通吃。
- **诚实说明：** 按任务第 6 条，本期选的是近两周最热而非全新发布——仓库 2025 年 10 月就建了，最近没有大版本发布；热度来自持续增长 + 11 月的技能发现潮。作者 Jesse Vincent（Prime Radiant），README 明确说了商业支持走 sales@primeradiant.com，企业级才收费，个人用免费。

## 详细功能描述

Superpowers 不是教你 agent 某个具体本事（画图、查资料、写 SQL），而是给它立一套**工作方法**：从你开口说要做什么，到代码合并进主分支，全程按固定流程走，技能在该触发的时候自动触发，不用你每次手动喊。

- **它解决的问题：** coding agent 最大的毛病不是不会写代码，是上来就写——需求没聊透、没计划、没测试、没审查，跑两小时偏到姥姥家。Superpowers 把“先想清楚”钉死成流程：agent 一看到你在造东西，先问你到底要什么、为什么要，而不是直接开干。
- **七步基本工作流（README 原文照录）：**
  1. **brainstorming**——开工前先激活：通过提问把你真正想要的东西和原因抠出来，再把理解复述给你纠正；小改动在聊天里定，大项目写成设计文档。
  2. **using-git-worktrees**——设计通过后激活：新建分支、建隔离工作区、跑项目搭建、验证测试基线是干净的。
  3. **writing-plans**——拿着通过的设计写实现计划：拆成 2–5 分钟一个的小任务，每个任务写明确切文件路径、完整代码、验证步骤，细到“一个热情但品味差、没项目上下文、讨厌测试的初级工程师”也能照着做。
  4. **subagent-driven-development** 或 **executing-plans**——执行计划：前者每个任务派一个全新子 agent，做完逐个审查（最彻底）；后者在当前会话内联执行，最后对整个分支做一次审查（最省 token）。
  5. **test-driven-development**——实现时激活：强制红-绿-重构，先写失败测试、看它失败、写最少代码、看它通过、提交；测试之前写的代码会被删掉。
  6. **requesting-code-review**——任务之间激活：按计划审查，按严重程度报告问题，严重问题会卡住进度。
  7. **finishing-a-development-branch**——任务完成时激活：验证测试、给出合并/PR/保留/丢弃选项、清理 worktree。
  8. **README 原话：** “The agent checks for relevant skills before any task. Mandatory workflows, not suggestions.”——是强制流程，不是建议。
- **技能库（15 个，分 4 组，README「What's Inside」照录）：**
  - **Testing：** test-driven-development——红-绿-重构循环，附测试反模式参考。
  - **Debugging：** systematic-debugging——四阶段根因定位（附根因追踪、纵深防御、条件等待技巧）；verification-before-completion——确认真的修好了再收工；diagnosing-superpowers——出了问题读会话记录、按行给证据，还能打包一份脱敏 bundle 去报 bug。
  - **Collaboration（9 个，占大头）：** brainstorming、writing-plans、executing-plans、dispatching-parallel-agents（并发子 agent 工作流）、requesting-code-review、receiving-code-review（回应审查意见）、using-git-worktrees、finishing-a-development-branch、subagent-driven-development（两阶段审查：先合规、再代码质量）。
  - **Meta：** writing-skills——按最佳实践写新技能（含测试方法）；using-superpowers——技能系统介绍。
- **理念（README「Philosophy」照录，四条）：** 测试驱动开发——永远先写测试；系统化胜过临场发挥——流程胜过猜测；化繁为简——简单是首要目标；证据胜过断言——宣布成功前先验证。
- **跨宿主是卖点：** 同一个仓库带 17 种宿主的插件入口（Claude Code、Codex、Cursor、Gemini CLI、OpenCode、Devin、Antigravity、Factory Droid、GitHub Copilot CLI、Grok Build CLI、Kimi Code、Pi、Qwen Code、Hermes Agent、Muse 等），各家安装命令不同，但技能内容同一套；README 明确提醒：用多个宿主要分别装。
- **两个要注意的点（README 原文）：** ① test-driven-development 会删掉测试之前写的代码——别把它指向一个你想保留的半成品分支。② brainstorming 的可选可视化伴侣默认从 Prime Radiant 官网加载一个 logo，会带上你用的 Superpowers 版本号（不含项目、提示词或任何你在造什么的信息）；不想用就设环境变量 `SUPERPOWERS_DISABLE_TELEMETRY`，也认 Claude Code 的 `DISABLE_TELEMETRY` 和 `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC`。
- **出了问题有自诊技能：** 会话跑偏（技能该触发没触发、不该触发触发了、无视计划、重复干活、烧 token 过多）时，让 agent「figure out what went wrong with superpowers in this session」，会调用 diagnosing-superpowers 技能读记录给证据。

## 典型应用场景

1. **从零做一个产品：** 对 agent 说 “Let's make a react todo list.”（README 原句）——正常安装会先自动触发 brainstorming，问清你要什么、为什么要，复述给你确认后才写设计文档、拆计划、开干，而不是直接甩出一堆代码。
2. **大重构 / 多任务并行：** 设计通过后 agent 建 git worktree 隔离分支、写好 2–5 分钟粒度的任务清单，subagent-driven-development 每个任务派一个子 agent 干活，做完先审合不合 spec、再审代码质量，严重问题直接卡住。
3. **修一个顽固 bug：** systematic-debugging 四阶段根因定位（追踪根因、纵深防御、条件等待），修完 verification-before-completion 再验一遍是真修好了还是碰巧不报错了。
4. **给团队立规矩：** 同一套流程所有人共用：需求先聊透、计划先写好、测试先写、审查再合并；新人（或新 agent）照着计划就能干，不用口口相传。
5. **写自己的技能：** writing-skills 教你按最佳实践写新技能，还附测试方法；贡献指南要求新技能必须在所有支持的 agent 上都能跑，仓库自带 drill eval 测试框架（superpowers-evals）验技能行为。

## 架构说明

仓库 README 里没有内嵌架构图或流程图（2026-11-22 实测），架构按 README 与技能库结构转写，未编造图片链接：

- **三层：启动指令层 → 技能层 → 执行层。** 你一句话 → agent 启动时只加载各技能的名和描述（约 100 token 一个，按 Agent Skills 标准的渐进披露）→ 会话开始 / 任务切换时，`using-superpowers` 启动指令让 agent 在每个任务前先查有没有相关技能 → 命中时才加载对应 SKILL.md 正文（再按需加载 references）→ 技能按步骤调 agent 自身的工具（写文件、跑测试、派子 agent、建 worktree）→ 每步结果回吐给审查技能（requesting-code-review / verification-before-completion）把关。
- **技能本体（`skills/`，15 个技能 × 4 组）：** 每个技能一个文件夹：`SKILL.md`（任务总控）+ `references/`（知识库：反模式、追踪技巧、检查清单）+ `scripts/`（可执行校验）。测试 1 个、调试 3 个、协作 9 个、元技能 2 个；协作组占大头，因为这套方法论的核心是流程，不是单点技巧。
- **宿主适配层（17 个插件入口目录）：** `.claude-plugin/`、`.codex-plugin/`、`.cursor-plugin/`、`.opencode/`、`.agents/plugins/`、`.muse-plugin/`、`.pi/extensions/` 等，各宿主的安装与发现方式不同（Claude Code 走官方市场、Codex 走插件搜索、OpenCode 走 INSTALL.md 指引），但技能内容同一套；README 明确：用多个宿主要分别装。
- **审查门（强制流程的落点）：** 计划粒度门（任务 2–5 分钟、写明文件路径与验证步骤）；TDD 门（先写失败测试，测试前写的代码删除）；两阶段审查门（subagent-driven-development：先审合不合 spec、再审代码质量）；完成验证门（verification-before-completion：确认真修好了）；分支收尾门（finishing-a-development-branch：验证测试、清理 worktree）。
- **自诊与反馈回路：** diagnosing-superpowers 读会话记录、按行给证据，定位哪一步跑偏；可选的版本遥测只报版本号（可关）；技能行为测试走 drill eval（`evals/`），插件基建测试在 `tests/`。

```
你一句话 ──▶ agent 启动时只看到技能名 + 描述（约 100 token/个）
                │
                ▼
        using-superpowers 启动指令：每个任务前先查相关技能
                │
                ▼
        命中 → 加载 SKILL.md（+ 按需加载 references）
                │
                ▼
        七步强制流程：问清需求 → 隔离分支 → 写计划 → 子 agent 执行
                → TDD 实现 → 任务间审查 → 收尾合并
                │
                ▼
        审查门：计划粒度 / TDD 先行 / 两阶段审查 / 完成验证
                │
                ▼
        跑偏时 diagnosing-superpowers 读记录、按行给证据
```

## 安装 / 使用方式

```bash
# Claude Code（推荐，Anthropic 官方市场）：
/plugin install superpowers@claude-plugins-official

# Claude Code（Superpowers 自家市场，先注册再装）：
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace

# Codex CLI（官方市场）：打开 /plugins 搜 superpowers 安装
# Cursor：/add-plugin superpowers
# Gemini CLI：gemini extensions install https://github.com/obra/superpowers
# OpenCode：让 OpenCode 按 https://raw.githubusercontent.com/obra/superpowers/refs/heads/main/.opencode/INSTALL.md 操作
# Devin CLI：devin plugins install obra/superpowers
# Qwen Code：qwen extensions install obra/superpowers

# 装完验证（README 原句）：新开会话说一句话——
# > Let's make a react todo list.
# 正常安装会自动先触发 brainstorming，问清需求再动手；
# 如果直接开始写代码，说明没装上。

# 不想上报版本号：export SUPERPOWERS_DISABLE_TELEMETRY=true
```

- **装完不用学新命令：** 技能按场景自动触发，平时该怎么跟 agent 说话还怎么说。
- **多宿主分别装：** Claude Code、Codex、Cursor 各装各的，装一个不等于全装了。
- **别指着它写具体本事：** 它是方法论，不管画图、查资料这类垂直技能；要垂直能力再叠别的技能包（比如设计类的 Hallmark、Impeccable）。
- **TDD 会删代码：** 先写测试再写实现，测试之前写的代码会被删掉；别把它指向想保留的半成品分支。

---

## 源码与相关链接

- 源码仓库：https://github.com/obra/superpowers
- 官方插件市场（Claude Code）：`/plugin install superpowers@claude-plugins-official`
- 作者：Jesse Vincent / Prime Radiant（https://primeradiant.com）
- 原始发布文章：README 链接的 https://blog.fsck.com（Jesse Vincent 的发布公告）
- 许可证：MIT（仓库页实测，2026-11-22）
- 出品方：obra（Jesse Vincent）/ Prime Radiant
- 实测参考：RepoTrending 星数页 https://repotrending.com/repo/obra/superpowers/ ；Claude Code 技能横评（2026-11-14 实测）https://urielpapa.com/blog/best-claude-code-skills-plugins-github ；GitHub Trending 日榜文章（2026-11-18，Superpowers 当日 +1,917 星）https://medium.com/@lssmj2014/offense-takes-the-top-spot-the-veterans-return-and-a-tiny-model-you-can-train-in-two-hours-day-089d58e54a4e ；技能横评（2026-11-14，systematic-debugging 332.4K 安装）https://www.w3docs.com/article/most-popular-claude-skills.html

## 抖音文案

- 标题：别让 AI 上来就写代码！这套规矩绝了
- 正文：Superpowers 是给 coding agent 立规矩的技能包，15 个技能组成一整套开发方法论：先问清需求、再写计划、测试先行、子 agent 分工干活。32 万星还在涨，源码在 obra/superpowers。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube 文案

- Title: Stop Your AI From Coding Blind — Give It Rules First
- Description: Superpowers is a rulebook for your coding agent — 15 skills forming a full dev methodology: clarify the spec, plan first, test first, subagents build. 323K stars and still climbing. Source: obra/superpowers.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2124312278568952068)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-22）实测，星数会持续增长，请以仓库页面实时数据为准。*
