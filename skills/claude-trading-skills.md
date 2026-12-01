# 第 25 期 · Claude Trading Skills（2026-11-17）

**源码仓库：** https://github.com/tradermonty/claude-trading-skills
**分类：** 官方合集与专项
**推荐日期：** 2026-11-17

**一句话定位：** 74 个交易技能装进 Claude Code——从看大盘、筛标的、算仓位到写交易日记，把散户最容易凭感觉的每一步都变成有纪律的流程。

## 为什么选它

- **今天 GitHub Trending 日榜第 3（2026-11-17 实测）：** 在当日趋势榜上排第 3，前面是 AG-UI 协议和一个 agent 工作台，后面是 Univer、Google Stitch Skills 等。
- **星数（GitHub 仓库页实测，2026-11-17 01:12 UTC）：6,318 stars、1,331 forks**；MIT 许可证；建仓 2025-10-19，不到一个月；已提交 1,078 次——更新极其活跃。
- **系列第一个金融赛道：** 前 24 期覆盖过代码审计、设计、视频逆向、家教、架构图等，还没有一个是关于投资交易的。今天正好是英伟达 Q3 财报日，仓库里就有财报动量分析技能，时间点对得上。
- **选它而非本周其他热门的原因：** Karpathy 规则合集（multica-ai/andrej-karpathy-skills，233,746 星）数字更大，但 2026-01-27 建仓、已不是新东西，且仓库里的安装命令至今还指向另一个作者名下的旧仓库（forrestchang/…），指引有滞后；Google Stitch Skills（google-labs-code/stitch-skills，9,739 星，今天日榜第 6）是设计转代码方向，与第 6–8 期（Hallmark、baoyu-design、ai-design-skills）角度重复。Trading Skills 是“新 + 热 + 新赛道”三点都占的。

## 详细功能描述

Claude Trading Skills 解决的核心问题是：**散户交易最大的敌人不是没信息，是没流程。** 看盘凭感觉、仓位凭胆量、亏了凭记忆——这套技能把“市场状态 → 筛标的 → 算仓位 → 纪律关 → 复盘记账”做成一套 Claude 能按步骤执行的流程，每一步都有检查清单和输出物。

- **74 个技能，分 9 大类（按 README 目录实数）：** 市场状态 16 个、核心组合 2 个、股息收入 5 个、波段机会 7 个、交易计划 7 个、交易记忆 6 个、策略研究 15 个、高级卫星策略 7 个、元工具 9 个。
- **先看大盘再谈个股：** `market-breadth-analyzer`（市场宽度）、`uptrend-analyzer`（上涨参与度）、`exposure-coach`（出一页 Market Posture 总结：仓位上限、成长/价值偏向、能不能开新仓）、`us-market-bubble-detector`（Minsky/Kindleberger 框架 v2.1 评估泡沫风险）、`ftd-detector`（O'Neil 跟进日确认底部）。
- **筛标的有名有姓的方法论：** `canslim-screener`（O'Neil CANSLIM 成长股）、`vcp-screener`（Minervini 波动收缩形态 VCP）、`breakout-trade-planner`（Minervini 式突破计划，含最坏情况风险与组合热度管理）、股息方向有 Kanchi 式五步法（`kanchi-dividend-sop` + 强制复核触发器）。
- **财报季专用：** `earnings-trade-analyzer`（5 因子打分：跳空幅度、财报前趋势、成交量趋势、MA200 位置、MA50 位置）、`pead-screener`（财报后漂移 PEAD）、`earnings-calendar`（查财报日程）。今天英伟达发财报，这个组合正好用得上。
- **纪律关是核心，不是摆设：** `pre-trade-discipline-gate`（没计划、仓位过大、报复性交易、被市场状态或熔断器拦住时直接挡下）、`drawdown-circuit-breaker`（按日亏损上限、连亏冷却、周/月回撤熔断决定今天能不能开新仓）。README 反复强调：这不是信号服务、不承诺盈利、不自动下单，人的决策关卡在中心。
- **交易记忆，越记越准：** `trader-memory-core`（用本地 YAML 跟踪每个投资论点从筛选到平仓的全生命周期）、`signal-postmortem`（逐笔复盘）、`weekly-performance-digest`（每周胜率、期望值与模式分析）。
- **策略研究到回测：** `backtest-expert`、`edge-pipeline-orchestrator`（从发现候选到策略设计、评审、修订、导出的全流程）、`stanley-druckenmiller-investment`（把 8 个上游技能的输出合成一个 0–100 的信心分）、`scenario-analyzer`（18 个月情景分析）。
- **质量自检机制：** `skills-index.yaml` 是唯一权威索引（目录由它自动生成）、`dual-axis-skill-reviewer`（确定性检查 + LLM 深评双轴打分）、`skill-integration-tester`（校验多技能流程的交接完整性）、仓库自带 Quality Dashboard。
- **成本可控：** 5 个技能的起步路径完全不用付费数据 API（`market-breadth-analyzer`、`uptrend-analyzer`、`position-sizer`、`trader-memory-core`、`signal-postmortem`，用公开 CSV、图表截图和本地文件）；进阶筛选用 FMP / Finviz / Alpaca，可选。需要 Python 3.11–3.13。
- **注意：** README 明确声明仅用于教育、研究与流程改进，不是投资建议、不是信号服务、不代客下单；交易有风险，过往表现与回测不保证未来收益。所有决策、仓位与合规责任都在用户自己手里。

## 典型应用场景

1. **每天 15 分钟盘前检查：** 经济日历 → 财报日历 → 隔夜新闻 → 宽度图，四步出当天市场姿态，决定今天能不能开新仓。
2. **每周组合复盘：** Alpaca 拉持仓，查配置、贝塔、波动率与集中度，逐个仓位打 HOLD/ADD/TRIM/SELL 候选，再定再平衡计划。
3. **财报季抓动量：** 用 `earnings-trade-analyzer` 给刚发财报的股票打 5 因子分，再用 `pead-screener` 找财报后漂移机会，止损设在红烛低点。
4. **搭一个收息组合：** `value-dividend-screener`（P/E <20、P/B <2、股息率 3%+）筛高股息价值股，再用 Kanchi 五步法建仓、设失效条件、定期强制复核。
5. **把每笔交易变成经验：** 平仓后 `signal-postmortem` 复盘、记进 `trader-memory-core`，周末 `weekly-performance-digest` 算胜率与期望值，下周的操作规则从这里来。

## 架构说明

仓库 README 里没有架构图或流程图（2026-11-17 实测），以下按 README 的文字结构转写，未编造图片链接：

- **导航层（Navigator）：** `trading-skills-navigator`——用一句话说目标，它推荐对应的工作流、技能包（skillset）、API 配置与安装路径。
- **工作流层（Workflows）：** `workflows/*.yaml` 是机器可读的工作流清单，按顺序点名技能、决策关卡与输出物（如 `market-regime-daily` 15 分钟盘前检查、`core-portfolio-weekly` 每周组合复盘），有校验器强制执行。
- **技能层（Skills）：** `skills/<技能名>/`，每个技能含 SKILL.md、参考资料与辅助脚本，并在 `skills-index.yaml` 里登记 id、类别、所需数据接口与所属工作流；共 6 个 skillset（市场状态、核心组合、股息收入、波段机会、交易记忆、策略研究）做成套安装包。
- **数据层：** FMP / Finviz / Alpaca MCP（可选付费）、公开 CSV、图表截图、本地文件；交易记忆存在本地 YAML，不上传。
- **人的决策关卡：** `pre-trade-discipline-gate` 与 `drawdown-circuit-breaker` 是硬关卡——流程可以建议，但下单永远由人决定；`exposure-coach` 只给仓位上限与姿态建议。
- **质量闭环：** `dual-axis-skill-reviewer` 与 `skill-integration-tester` 定期自检技能质量与流程交接，复盘结果回流进 `trader-memory-core`。

```
你的目标 ──▶ Navigator 推荐工作流
                │
                ▼
        工作流清单（YAML）──▶ 市场状态 → 筛选 → 仓位计算 → 纪律关 → 复盘记账
                │                    ▲                    │
                ▼                    │                    ▼
        技能执行（74 个）      数据：FMP / 公开 CSV / 图表 / 本地文件
                │                    │
                ▼                    ▼
        输出：姿态总结 / 计划 / 复盘 ──▶ 人决定是否下单（永不自动下单）
```

## 安装 / 使用方式

```bash
# Claude Web App（网页版）：
# 打开仓库 Releases 页下载想要的 .skill 包（核对 SHA256SUMS），
# 在 Claude 设置里开启 Code execution and file creation，
# 再到 Customize > Skills 上传 ZIP 启用。

# Claude Code（桌面/CLI）：
git clone https://github.com/tradermonty/claude-trading-skills.git
# 把想要的技能文件夹拷到 ~/.claude/skills/（个人）或 .claude/skills/（项目内）
cp -R claude-trading-skills/skills/market-breadth-analyzer ~/.claude/skills/
cp -R claude-trading-skills/skills/position-sizer ~/.claude/skills/
cp -R claude-trading-skills/skills/trader-memory-core ~/.claude/skills/
# Claude Code 会自动发现新技能；只有刚建了 skills 目录时才需重启

# 零付费 API 起步路径（5 个技能）：
# market-breadth-analyzer、uptrend-analyzer、position-sizer、
# trader-memory-core、signal-postmortem
# 进阶：按需配 FMP（筛选用）、Finviz Elite、Alpaca（组合拉取）
```

- **注意：** 不是信号服务、不自动下单、不承诺盈利；README 的免责声明写在最前面，先读它再装。

---

## 源码与相关链接

- 源码仓库：https://github.com/tradermonty/claude-trading-skills
- 文档站：https://tradermonty.github.io/claude-trading-skills/
- Quality Dashboard：仓库 README 内链（tradermonty.github.io 域名下）
- 许可证：MIT（仓库页实测，2026-11-17）
- 语言：Python 3.11–3.13；技能以 SKILL.md + 脚本为主

## 抖音文案

- 标题：让 AI 帮你炒股？先学会别冲动
- 正文：Claude Trading Skills 把 74 个交易技能装进 Claude：每天 15 分钟看大盘、筛标的、算仓位、写交易日记，冲动下单前先过一道纪律关。不是荐股、也不自动下单，决策还是你说了算。源码：github.com/tradermonty/claude-trading-skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #投资理财 #ClaudeCode
- 发布由用户手动操作。

## YouTube 文案

- Title: Stop Guessing. 74 Claude Skills for Disciplined Trading | Top Skills Daily Ep. 25
- Description: Claude Trading Skills packs 74 trading skills into Claude Code: a 15-minute daily market check, screeners, position sizing, trade journaling — with discipline gates before any order. It never places orders or sells signals; you decide. It even has an earnings analyzer — handy on NVIDIA earnings day. Source code: github.com/tradermonty/claude-trading-skills
- Tags: #TopSkillsDaily #AIAgent #OpenSource #Investing #ClaudeCode
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2122507145430086002)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-17）实测，星数会持续增长，请以仓库页面实时数据为准。*
