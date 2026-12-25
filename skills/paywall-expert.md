# 第 63 期 · Paywall Expert（2026-12-25）

**源码仓库：** https://github.com/adaptyteam/paywall-expert
**分类：** 其他
**推荐日期：** 2026-12-25

**一句话定位：** 付费墙涨价到底赚不赚，别拍脑袋——Paywall Expert 是 Adapty 团队出的 Claude Code skill，专门给订阅 App 的付费墙和定价下裁决：上线、观望、回滚还是先修，并把背后的钱算给你看。

**源码仓库：** https://github.com/adaptyteam/paywall-expert
**出品方：** adaptyteam（Adapty 团队；README 注明本项目独立、未经 Adapty 背书）
**分类：** 其他
**许可证：** MIT（Adapty 基准数据另有 MIT 声明，见 NOTICE.md）

## 为什么选它

- **昨天才建仓，今天已经千星：** GitHub API 实测（2026-12-25）：仓库 2026-12-24 创建，约一天 **1,087 stars**、67 forks，是近一周新建 skill 仓库里涨得最快的之一。
- **出品方有真数据：** 基准数据来自 Adapty 的《State of Paywalls 2026》报告，不是模型凭空编的「行业平均」；App Review 规则核对日期写明为 2026-12-23。
- **方法论硬气：** README 原话——「Net revenue per user wins, not conversion.」看每用户净收入，不看转化率；所有数学由脚本算，不靠模型心算。

## 详细功能描述

Paywall Expert 给订阅 App 的付费墙、价格和优惠方案下四种裁决：**SHIP（上线）/ HOLD（观望）/ ROLL BACK（回滚）/ FIX FIRST（先修）**，每个裁决都附上涉及的金额。8 个命令：

- **audit：** 给付费墙截图打分、列问题、写替代文案。
- **test：** 判读 A/B 测试谁赢，或告诉你还差多少用户才能下结论。
- **price：** 涨价最多能流失多少买家才不亏（盈亏平衡）。
- **compare：** 把你的转化率/价格和市场基准比。
- **next：** 找出漏斗最弱一环和下一步该做的一件事。
- **apple：** 查 App Review 被拒风险。
- **build：** 从零做一面新付费墙：方案、文案、布局。
- **log：** 记录历史决策，同一个想法不测两次。

核心机制三条：① 每用户净收入说了算，不看转化率；② 盈亏平衡、样本量、显著性全部由 `scripts/pw.py` 脚本计算，SKILL.md 明令每个数字必须有出处、没出处的删掉；③ 证据分级——有 A/B 实测支撑的建议和「大家都这么做」的经验分开标注；样本太小一律 HOLD，再好看也不放行。也可以直接用大白话提问（如「我的 CPI 是 $0.40、8% 的人买，能不能多投广告？」），它用你提问的语言回答。

## 典型应用场景

1. **独立开发者涨价前：** 周价从 $6.99 涨到 $8.99，转化跌了但每用户收入涨了——到底上不上？让 test 命令判。
2. **订阅 App 做 A/B：** 两组数据一丢，它算显著性和还需要的样本量，避免「看着赢了其实没赢」就全量。
3. **投放算账：** CPI 和转化率已知，算单位经济模型，判断广告还能不能加码。
4. **上架前排雷：** apple 命令查付费墙的 App Review 拒绝风险，免得提审被打回。
5. **新 App 冷启动：** build 命令按基准数据设计第一面付费墙的方案、文案和布局。

## 架构说明

仓库结构小而清晰（GitHub 实读）：

```
SKILL.md            技能主体：裁决规则、命令表、数字出处铁律
scripts/pw.py       计算器（Python 3.8+、零依赖）：基准/漏斗/对比/样本量/定价/单位经济/金额影响/决策日志
data/benchmarks.json  Adapty《State of Paywalls 2026》基准数据
references/         audit（审计与建墙）、decisions（决策库）、numbers（分段细节）、app-review（审核规则）
.claude-plugin/     Claude Code 插件市场清单
~/.paywall-expert/  你的 rules.md（个人规则，覆盖通用建议）与决策日志，存在本机、更新不覆盖
```

工作流：先读你的个人规则和历史决策 → 取你给的数字（或项目/分析工具，只读）→ 检查数据口径（试用是否结束、两组时间是否对齐等）→ pw.py 计算 → 给出裁决和金额 → 经你同意才记入日志。绝不擅自改线上付费墙、价格或配置。

## 安装 / 使用方式

- Claude Code 插件：`/plugin marketplace add adaptyteam/paywall-expert` → `/plugin install paywall-expert@paywall-expert`
- 或当普通 skill：`git clone https://github.com/adaptyteam/paywall-expert ~/.claude/skills/paywall-expert`（命令更短：`/paywall-expert`）
- Codex / Cursor 等其他 agent：`npx skills add adaptyteam/paywall-expert`
- 装完开新会话；计算器需要 Python 3.8+、无第三方包。
- 注意：基准数据只覆盖 App Store，转化率按地区不按国家；个人规则写进 `~/.paywall-expert/rules.md`（如「美国区永不低于 $4.99」），优先级最高。

## 热度数据来源

- GitHub API 实测（2026-12-25）：adaptyteam/paywall-expert 1,087 stars、67 forks、MIT，创建于 2026-12-24，最新推送 2026-12-24。
- GitHub README、SKILL.md、scripts/pw.py 实读（2026-12-25）：8 个命令、四种裁决、官方示例（$6.99→$8.99，转化 8.0%→7.1%，每用户净收入 $0.48→$0.54，裁决 HOLD）、安装方式、数据口径与限制。

## 抖音文案
- 标题：涨价赚不赚？先让它算
- 正文：Paywall Expert 是 Adapty 团队出的 Claude Code skill，专给订阅 App 的付费墙和定价下裁决：上线、观望、回滚还是先修，看每用户净收入不看转化，数字全由脚本算。昨天建仓，一天 1,087 星。源码在 adaptyteam/paywall-expert。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #独立开发
- 发布由用户手动操作。

## YouTube 文案
- Title: Will a Price Rise Pay? 1,087 Stars in a Day
- Description: Paywall Expert is a Claude Code skill by the Adapty team that decides paywall and pricing questions for subscription apps: SHIP, HOLD, ROLL BACK or FIX FIRST, judged on net revenue per user with every number scripted. 1,087 stars in its first day. Source: adaptyteam/paywall-expert.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Paywall

## 视频与发布

- X：https://x.com/ITopSkills/status/2136266950846058844
- 抖音：由作者手动发布
- YouTube：英文版视频文件不随仓库分发

*本页内容来自 2026-12-25 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-25）实测，星数会持续增长，请以仓库页面实时数据为准。第 63 期，2026-10-24 首期起连续 63 天。*
