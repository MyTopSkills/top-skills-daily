# 第 20 期 · socratic-tutor（2026-11-12）

**源码仓库：** https://github.com/janestreet/agent_skills
**分类：** 官方合集与专项
**推荐日期：** 2026-11-12

**一句话定位：** 量化交易巨头 Jane Street 开源的第一个 AI agent 技能——把任意大模型变成一位严格的苏格拉底式私教：先诊断摸底，再按 0–5 级技能图一题一题拷问你，直到真正掌握。

## 为什么选它

- **星数（GitHub 仓库页实测，2026-11-12 00:56 UTC）：5,860 stars、406 forks、31 watchers**；许可证 MIT；建仓 2026-11-03，至今只有 2 次提交、1 个技能。
- **涨得极快，而且在加速：** EarlySignal 2026-11-09 首次发现时 1,300 星；explainx 2026-11-10 核实 2,124 星；mlllm 2026-11-11 报道约 2,400 星；到 2026-11-12 仓库页实测已是 5,860 星——**最近一天就涨了约 3,400 星**，9 天从 0 涨到 5,860 星。
- **够特别：** 这是 Jane Street（以 OCaml 和严格训练文化著称的量化交易公司）第一次公开的 AI agent 技能，而且不是交易工具，是一个**教育技能**——苏格拉底式家教。Dealroom 2026-11-09 专门报道：“不是交易机器人，是严格的苏格拉底导师”。
- **社区也在推：** explainx、mlllm、Dealroom、EarlySignal 11 月 9–11 日密集报道；Hacker News 上有 2 个相关讨论帖。热度主要来自“一个 100 多行的 SKILL.md 就能把通用大模型变成私教”这个反差。
- **选它而非本周其他热门的原因：** 本周涨幅靠前的 addyosmani/agent-skills（11 月 11 日单日 +788 星、累计 115,717 星）是 2026 年 2 月的老仓库、且是工程流程技能合集；Jane Street 这个是**本周内全新发布**（11 月 3 日建仓），符合“新 + 热”优先的规则，且主题（AI 当老师）和往期 19 期都不重复。

## 详细功能描述

socratic-tutor 解决的核心问题是：**AI 太爱直接给答案，学习者看完就忘**。Jane Street 的解法是把自家实习生训练用的苏格拉底式教学法写成一个技能，让 agent 照着教——提问为主、讲课为辅：

- **先确认意图再开课（Guard）：** 这个技能只用于持续的教学会话，不是一次性问答。如果用户只是问“解释 X 是什么”，正常回答、不要启动教学循环；意图不明时先问一句：“要快速答案，还是我真的好好教你？”
- **开课先诊断（Session start）：** 把主题拆成 4–10 个具体子技能（大主题做两层树、先攻第一支）；用 3–5 道由易到难的探测题摸清每个子技能的起点，诊断做完之前不教任何东西；然后亮出初始技能图，让用户决定从哪开始。
- **0–5 级技能图（Skill map）：** 每个子技能按 0（不知道）到 5（能教别人 / 处理边界情况）打分，每次升级后都用 ASCII 图重新渲染进度；级别是“挣来的、不是送的”——升级必须在 2 次以上独立检查中证明，其中至少一次是无提示回忆。
- **教学循环（Teaching loop）：** 一次只问一题，问完立刻停下等回答，不加提示、不给示例答案；问题专门逼你推理、预测、找错、迁移；答错不给答案，只追问更窄的问题暴露你推理里的矛盾，2–3 次失败后才直接讲、讲完立刻换角度重测；答对了偶尔还要唱反调（“你确定吗？X 情况呢？”），逼你为正确答案辩护。
- **严格评分（Evaluation rules）：** 模糊或部分正确的答案不算对，要追问到确认你真懂为止；不把你没说过的见解算到你头上；定期无预警穿插间隔复习，复习失败就降级重学；5 级要求能处理边界情况或对抗性问题，并且讲得清楚到可以去教别人；不许吹捧——“不太对——如果 Y 为真，X 为什么会发生？”胜过“太棒了！”。
- **结业与命令：** 所有子技能达到目标等级（默认 4/5，点名要完全掌握则 5/5）才结课，然后做一次覆盖全部的期末混合测评（每个子技能至少一题 + 一道综合题）；通过才亮最终技能图和薄弱环节总结。用户随时可用命令：`show progress`（看技能图）、`harder` / `easier`（调难度）、`just tell me`（当前题直接给答案）、`save state`（导出可粘贴恢复的学习状态）、`resume from:`（从保存的状态续学）。

## 典型应用场景

1. **学编程：** “teach me Python”——先诊断你会什么，再一题一题带你过循环、函数、异常处理，答错只追问不给答案，练到能独立写代码才升级。
2. **学数学 / 备考：** 考前冲刺刷题，技能图一眼看出哪个子技能还停在 2 级，间隔复习专挑薄弱点复测，期末大考模拟真实考试。
3. **学外语：** 用苏格拉底式提问练语法和表达，答对了还要被反问“你确定吗”，逼你真正理解而不是背答案。
4. **团队新人培训：** 把内部知识（比如公司代码库规范）拆成子技能图，新人按图索骥，`save state` 随时断点续学，主管看技能图就知道练到哪了。
5. **任何“想真学会、不只看懂”的主题：** 触发词是 `teach me` / `tutor me` / `quiz me` / `drill me` / `help me master`，不适合一次性“解释 X 是什么”的问题。

## 架构说明

仓库 README 本身没有架构图或流程图（README 只有两节：Skills 清单 + How to use），因此本报告不附仓库架构图。技能本身的架构就是 Agent Skills 规范的**三层渐进披露**，外加一条严格的教学状态机：

- **L1 元数据层：** `socratic-tutor/SKILL.md` 顶部的 YAML frontmatter（`name: socratic-tutor` + `description`，含触发词 teach me / tutor me / quiz me / drill me / help me master），agent 靠这段摘要做发现与路由；并声明“不适合一次性 explain X 问题”。
- **L2 核心指令层：** SKILL.md 正文，六节：Guard（确认意图）→ Session start（拆子技能 + 诊断）→ Skill map（0–5 级 + ASCII 渲染规则）→ Teaching loop（一次一问、错了追问、对了唱反调）→ Evaluation rules（严格评分 + 间隔复习 + 不吹捧）→ Mastery and completion（期末测评）。
- **L3 用户命令层：** `show progress` / `harder` / `easier` / `just tell me` / `save state` / `resume from:`，随时可用的会话内命令，状态可导出、跨会话恢复。
- **技能图是唯一的“图”：** SKILL.md 里自带的 ASCII 技能图是真实的渲染格式（见下方案例卡），agent 每次升级后按此格式输出：

```
Topic: <topic>                          overall: ######.... 58%
-----------------------------------------------------------------
subskill A            [########..]  4/5  * independent
subskill B            [######....]  3/5  <- current focus
subskill C            [##........]  1/5
-----------------------------------------------------------------
```

```
用户说 "teach me X"
      │  Guard：确认是持续教学（不是一次性提问）
      ▼
  拆 4–10 个子技能 → 3–5 道诊断题摸底 → 亮初始技能图
      │  Teaching loop：一次一问 → 答错追问 / 答对唱反调
      │  间隔复习：无预警复测旧子技能，失败降级
      │  升级需 2+ 独立检查（至少一次无提示回忆）
      ▼
  全部子技能达目标等级 → 期末混合测评 → 通过结课
```

## 安装 / 使用方式

```bash
# 有支持 SKILL.md 格式的 coding agent（如 Claude Code）：
# 把 socratic-tutor 文件夹复制进 agent 的 skills 目录，然后说：
git clone https://github.com/janestreet/agent_skills
cp -r agent_skills/socratic-tutor ~/.claude/skills/   # 以 Claude Code 为例
# 然后对 agent 说：teach me X
```

```text
# 没有 agent、只有普通聊天机器人：
# 把 socratic-tutor/SKILL.md 的正文粘贴进对话（或自定义 / 系统提示词），
# 再加上你要学的内容，例如：teach me Python
```

- **触发词：** `teach me` / `tutor me` / `quiz me` / `drill me` / `help me master`；一次性问题（explain X / what is X）不会触发教学循环。
- **注意：** 仓库目前只有 1 个技能（socratic-tutor），README 说后续会继续加；技能本身是纯文本指令，不依赖任何模型或平台。

---

## 源码与相关链接

- 仓库：https://github.com/janestreet/agent_skills
- 技能文件：https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md
- 深度解析（explainx，2026-11-10）：https://explainx.ai/blog/janestreet-agent-skills-socratic-tutor-github-2026
- 报道（mlllm，2026-11-10）：https://www.mlllm.io/articles/3786-jane-street-opens-agent-skills-repository-socratic-tutor-skill-turns-llms-into-strict-tutors/
- 报道（Dealroom，2026-11-09）：https://dealroom.co/news/170804-jane-street-s-first-public-ai-skill-is-a-strict-socratic-tutor-not-a-tra/
- 许可证：MIT（仓库页实测，2026-11-12）
- 语言：技能本体为纯 Markdown（SKILL.md，102 行 / 5.12 KB）；无需安装任何包

## 抖音文案

- 标题：量化巨头改行当家教？9 天涨 5,860 星
- 正文：Jane Street 开源的 socratic-tutor 技能，把任意大模型变成严格私教：先诊断摸底、再画 0–5 级技能图，一次只问一题、答错不给答案。源码：github.com/janestreet/agent_skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #JaneStreet #苏格拉底

## YouTube 文案

- Title: Jane Street's Socratic Tutor — 5,860 Stars in 9 Days? | Top Skills Daily Ep. 20
- Description: Jane Street's socratic-tutor turns any LLM into a strict personal tutor: a diagnostic, a 0–5 skill map, one question at a time, spaced review, and a final exam. Copy one folder to install. Source code: github.com/janestreet/agent_skills
- Tags: #TopSkillsDaily #AIAgent #OpenSource #JaneStreet #Socratic

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2121440774059655236)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-12）实测，星数会持续增长，请以仓库页面实时数据为准。*
