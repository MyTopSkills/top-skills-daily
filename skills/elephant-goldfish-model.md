# 第 22 期 · Elephant-Goldfish Model（2026-11-14）

**源码仓库：** https://github.com/google/elephant-goldfish-model
**分类：** 官方合集与专项
**推荐日期：** 2026-11-14

**一句话定位：** Google 开源的 agent skills 插件——让编码 agent 先写设计文档、再写代码：大象记全局、写设计，金鱼零记忆、专挑设计里的毛病。

> 说明：EGM 建仓于 2026-09-13，并非本周新发布；但它本周正在加速冲榜，是近两周最热的 agent skill 之一，按规则选近两周最热的推荐。往期 21 期中没有同类“先写设计、再用零上下文评审团审设计”的规约驱动（Spec-Driven）skill，不重复。

## 为什么选它

- **星数（GitHub 仓库页实测，2026-11-14 00:57 UTC）：18,624 stars、1,388 forks、76 watchers**；许可证 Apache-2.0；建仓 2026-09-13，202 次提交。
- **本周正在加速：** 2026-11-01 约 8,800 星 → 11 月 8 日约 13,400 星 → 11 月 9 日 15,225 星（GitHub API，02:22 UTC）→ 11 月 11 日 17,558 星 → **11 月 14 日实测 18,624 星**。GitHub Trending 周榜：**本周 +5,560 星**，位列周榜前 5；11 月 6–11 日五天涨了 4,738 星（whatstrending.ai AI Repo Acceleration Report）。
- **官方发布节奏：** Google Open Source Blog 2026-10-22 发文官宣；v0.1.0 发布于 2026-10-27，v0.1.1 发布于 2026-11-06。
- **社区密集讨论：** 11 月 8–13 日，AI Frontier Post 做了全流程 hands-on 教程、Medium / FourWeekMBA / The Metaverse Guy 等多篇深度解析集中出现；Shubham Saboo（@Saboo_Shubham_）11 月 8 日在 X 上发帖称它是“Google 给 AI 编码 agent 的新开源插件”。主题都是同一个反差——“大象记得一切，金鱼什么都不记得，而这正是它能挑出毛病的原因”。
- **选它而非本周其他热门的原因：** 本周涨幅更大的 anthropics/skills（第 19 期已推）、mattpocock/skills（第 15 期已推）、cloudflare/security-audit-skill（第 1 期已推）都已覆盖；addyosmani/agent-skills（本周 +3,502 星）是 2026 年 2 月的老仓库合集，第 21 期已评估过、暂不重复；EGM 是本周 Trending 前列中**唯一没推过的纯 skill 插件**，且“设计先行 + 零上下文评审”的思路是往期没有的角度。

## 详细功能描述

EGM 解决的核心问题是：**AI 写代码越快，错得越快**。一个会话既采访需求、又写设计、又写代码，上下文里攒满了自己的猜测和对话偏见，模型会拿自己的错误假设当真（作者称之为“上下文崩塌”）；而且 agent 默认跳过设计、直接写代码，事后才发现架构放错了地方。EGM 的解法是把“设计”和“评审”变成两个记忆状态完全相反的角色，外加一条写死的流程：

- **Elephant（大象）：** 一个深上下文会话，装着项目历史、需求、既往决策和代码库地图，负责采访你、讨论取舍、起草设计文档。它记得一切，但**绝不写代码**。
- **Goldfish（金鱼）：** 一群零上下文的子 agent 评审员，只拿到成稿的设计文档和它引用的源材料，完全不知道设计是怎么讨论出来的——因此能揪出“写的人默认你懂、读的人其实不懂”的隐含假设和盲区。每位金鱼只按一份评审标准（rubric）打分。
- **You（你）：** 人始终是决策者：解决取舍、批准设计、决定造什么；评审不代替测试，也不代替人的判断。
- **7 个技能（都在 `skills/` 下，各是一个 SKILL.md + 评审员 persona + 文档标准）：**
  1. `egm-brainstorm`——头脑风暴：大象先锚定核心假设，再派出 7 个视角的金鱼群起“枪毙”站不住脚的假设，产出 `concepts_brief.md`。
  2. `egm-draft`——逐节起草设计文档，写完一节停下来等你在聊天里反馈，产出 `docs/designs/FEATURE.md`。
  3. `egm-review`——五阶段评审流水线（见架构节），8 位评审员依次过堂，每阶段结束有人工确认关卡。
  4. `egm-review-loop`——按配置并发派发一组评审员，针对特定评审任务定制评审团。
  5. `egm-resolve`——交互式处理评审发现、商定修改并落成补丁。
  6. `egm-drift-report`——把已入库的设计文档和 README 拿去跟当前代码逐项比对，报告哪里已经漂移了（文档写完会烂，代码一改文档就过期）。
  7. `egm-bootstrap`——自底向上为已有代码库递归生成文档，给后续 agent 上岗用的地图。
- **60 秒快速上手：** 不用走完整流程也能用——对已有文档直接跑 `/egm:egm-review docs/designs/webhooks.md`，新鲜评审员当场检查设计、清晰度、与代码的契合度和实施计划；或跑 `/egm:egm-drift-report docs/designs/` 一次扫整个设计文档目录的漂移。
- **硬规则（写死在 skill 里）：** 金鱼评审必须用全新的子 agent 上下文；如果宿主 agent 造不出全新的子 agent 上下文，EGM 直接停下评审——同上下文里“假装没看过”的评审不算金鱼评审。设计文档是入库的活资产（`docs/designs/`），不是聊天记录里的长文。
- **诚实说明（仓库自述）：** 这不是一个模型，没有权重可下载、没有新服务、不用买 API key；它是一组 skills + 评审员 persona + 文档标准，跑在你已有的 agent 会话里（订阅或 API 费用照付）。README 明确写着“这不是 Google 官方支持的产品”。Google 称“数千名 Google 工程师每天用它交付生产代码”——这是 Google 的说法，尚无独立验证；也**没有已发布的准确率基准**来证明它能比常规流程多抓多少缺陷。

## 典型应用场景

1. **新功能先出设计再动手：** 接一个要做架构取舍的功能（比如 webhook 投递失败怎么办、同一事件到了两次怎么处理），先 `/egm-brainstorm` 吵清楚，再 `/egm-draft` 逐节写设计，评审通过后才让编码 agent 照着实现。
2. **发版前审一份现成设计：** 手头已有设计文档或 PR 计划，60 秒跑一次 `/egm-review`，让没参与讨论的评审员冷读一遍，专抓含糊的需求和没写明的假设。
3. **文档漂移大扫除：** 项目跑了几个月，跑 `/egm-drift-report` 比对 `docs/designs/` 和当前代码，逐项标出文档已过期、还是代码走偏了，你再决定改哪边。
4. **接手陌生代码库：** 跑 `/egm-bootstrap` 自底向上生成代码库文档地图，之后的新 agent 上岗先读这份地图，不用再靠人肉口头交接。
5. **评审别人的方案：** 把别人的设计文档丢进来，用 `/egm-review-loop` 配一组评审员（理解度、设计批判、实施就绪度……）做结构化评审，结论落成带证据的发现清单再逐条 resolve。

## 架构说明

仓库 README 本身没有架构图或流程图（README 只有 Install / Quickstart / How it works 等文字章节），因此本报告不附仓库架构图。架构细节在仓库的 `docs/designs/architecture.md`（《EGM Architecture & System Lifecycle》，2026-06-06），内含一幅 Mermaid 时序图（此处转写为文字流程），架构本身是四层解耦子系统 + 五阶段流水线：

- **L1 技能层（`skills/`）：** 7 个模块化技能，可通过斜杠命令或直接调用执行（brainstorm / draft / review / review-loop / resolve / drift-report / bootstrap）。
- **L2 人设层（`agents/`）：** 无状态的系统提示词，定义 8 位金鱼评审员：理解度（Comprehension）、设计批判（Design Critic）、实施就绪度（Implementation Readiness）、代码库审计（Codebase Auditor）、结构校验（Structural Validator）、风格编辑（Style Editor）、创新催化（Inventive Catalyst）、综合（Synthesizer）。
- **L3 文档标准层（`resources/document_standards/`）：** 带版本的评审标准（rubrics），金鱼评审员按标准打分；标准与技能实现分离，可独立演进。
- **L4 活文档层（`docs/`）：** 用户指南 + 技术设计文档；设计文档入库后由 drift-report 持续监控。
- **五阶段评审流水线（egm-review 内核，Stage 5 → 9）：** ① 初始拉远评审（Initial Zoom Out）→ ② 理解度测试（Comprehension Test：没参与设计的评审员能不能读懂）→ ③ 批判评审（Critic Review）→ ④ 中期拉远评审（Intermediate Zoom Out）→ ⑤ 实施就绪度测试（Implementation Readiness Test）；每阶段结束都有人工确认关卡，每阶段最多重审 1 次。
- **端到端数据流（按仓库架构文档的时序图转写）：**

```
人 ──/egm-brainstorm──▶ 大象（多视角构思 + 枪毙）──▶ concepts_brief.md
人 ──/egm-draft───────▶ 大象（逐节起草）───────────▶ docs/designs/FEATURE.md
人 ──/egm-review──────▶ 金鱼评审团（拉远 → 理解 → 批判 → 拉远 → 就绪）
                          每阶段人工确认关卡，最多重审 1 次
                       ▶ 评审报告 + 发现清单（写进文件，不塞聊天）
人 ──/egm-resolve─────▶ 逐条处理发现、商定修改
人 ──开 PR────────────▶ 设计文档随代码入库、合并
人 ──交给编码 agent──▶ 按已批准的设计实现
      ▲
      └─ /egm-drift-report 持续比对文档与代码，发现漂移即报告
```

## 安装 / 使用方式

```bash
# Claude Code（2.1.271+）：
claude plugin marketplace add google/elephant-goldfish-model
claude plugin install egm@egm

# Codex CLI：
codex plugin marketplace add google/elephant-goldfish-model
codex plugin add egm@egm

# Antigravity CLI：
agy plugin install https://github.com/google/elephant-goldfish-model

# ChatGPT / Codex 桌面版：在应用内打开已发布的 EGM 插件安装（仅桌面版）。
# 装完后开一个新会话。Claude Cowork / ChatGPT Work 见仓库 setup 指南。
```

```text
# 60 秒快速上手：审一份已有文档（Claude Code / Antigravity 用 /egm: 前缀，
# Codex 在技能选择器里选对应技能）：
/egm:egm-review docs/designs/webhooks.md
/egm:egm-drift-report docs/designs/

# 完整流程（新功能）：
/egm-brainstorm Add webhook delivery to this project.   # 吵出方向 → concepts_brief.md
/egm-draft                                              # 逐节起草 → design_draft.md
/egm-review design_draft.md                             # 五阶段评审，每阶段人工确认
/egm-resolve                                            # 逐条处理发现
# 批准后让编码 agent 按设计实现；设计文档存入 docs/designs/ 随代码入库
```

- **注意：** 金鱼评审要求宿主 agent 能创建全新的子 agent 上下文，否则评审会直接停下；评审不代替测试和人的判断；暂无已发布的准确率基准；仓库实测记录（docs/verification）：Antigravity CLI 1.4.5 上 16 位原生评审员顺序跑完、干净通过；Codex 0.163.0 上 15 位原生评审员完成，两轮实测耗时 573.13 秒（约 10 分钟一个完整评审周期）。

---

## 源码与相关链接

- 仓库：https://github.com/google/elephant-goldfish-model
- 架构文档：https://github.com/google/elephant-goldfish-model/blob/main/docs/designs/architecture.md
- 快速上手：https://github.com/google/elephant-goldfish-model/blob/main/docs/getting_started.md
- 评审技能：https://github.com/google/elephant-goldfish-model/blob/main/skills/egm-review/SKILL.md
- 官网：https://egm.dev
- 思想来源（Dave Rensin 原文）：https://medium.com/@drensin/elephants-goldfish-and-the-new-golden-age-of-software-engineering-c33641a48874
- Google 官宣（Google Open Source Blog，2026-10-22）：Introducing the Elephant-Goldfish Model plugin
- Hands-on 教程（AI Frontier Post）：https://aifrontierpost.com/articles/google-elephant-goldfish-model-hands-on-tutorial/
- 许可证：Apache-2.0（仓库页实测，2026-11-14；README 注明“不是 Google 官方支持的产品”）
- 语言：技能本体为 Markdown（SKILL.md + 评审员 persona + 文档标准），无模型权重、无自带服务

## 抖音文案

- 标题：写代码前先让金鱼挑刺？一周涨5600星
- 正文：Google 开源的 EGM 插件，大象记全局写设计，金鱼零记忆审稿，写代码前先把设计文档审透。18,624 星，本周 GitHub Trending 周涨 5,560 星。源码：github.com/google/elephant-goldfish-model。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Google #ClaudeCode

## YouTube 文案

- Title: Design Like an Elephant, Review Like a Goldfish | Top Skills Daily Ep. 22
- Description: Google's Elephant-Goldfish Model (EGM) makes your coding agent write the spec before it writes the code. The Elephant holds all project context and drafts the design; Goldfish reviewers read it with zero memory of the conversation and tear it apart. 18,624 stars, +5,560 this week on GitHub Trending. Source code: github.com/google/elephant-goldfish-model
- Tags: #TopSkillsDaily #AIAgent #OpenSource #Google #ClaudeCode

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2121441736430133336)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-14）实测，星数会持续增长，请以仓库页面实时数据为准。*
