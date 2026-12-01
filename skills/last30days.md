# 第 27 期 · last30days（2026-11-19）

**源码仓库：** https://github.com/mvanhorn/last30days-skill
**分类：** 搜索、数据与逆向
**推荐日期：** 2026-11-19

**一句话定位：** 一个由 AI agent 驱动的搜索引擎——不搜编辑写好的文章，搜 Reddit、X、YouTube、HN、Polymarket 上真人正在点赞、讨论和下注的东西，然后合成一份有依据的简报。

## 为什么选它

- **连续两天登上 GitHub Trending 日榜前列（2026-11-19 00:56 UTC 实测）：** 当日趋势榜第 2，仅次于 Cursor 官方插件仓库；11 月 18 日同样排第 2。README 自带 “GitHub Trending #1 Repository Of The Day” 徽章，社区原帖也印证：“5 of the 10 trending repos on GitHub today are Claude tools. #1: mvanhorn/last30days-skill”（@yieldhunter95，见仓库 README “What people are saying” 一节）。
- **星数（GitHub 仓库页实测，2026-11-19 00:56 UTC）：70,008 stars、6,243 forks**；MIT 许可证；建仓 2026-01-23，已提交 1,565 次、发布 83 个版本。
- **最近三天刚发 v4.3.x，不是旧仓库翻红：** v4.3.0（2026-11-16）、v4.3.1 和 v4.3.2（均为 2026-11-17），最近一次提交 2026-11-17。v4 这一代新增了专利与招聘页“秘密信号”、引用行、Polymarket 赔率行、股价行等能力，是当前最新形态。
- **系列新赛道：** 前 26 期覆盖了安全审计、漏洞狩猎、设计、交易、记忆、架构图等方向，这一期是“调研”——让 agent 替你把全网最近 30 天的真实讨论读完再开口。做内容、做销售、做投资尽调、开会前摸底，用的都是同一套东西，不重复。
- **一句话说清它的不同：** Google 聚合的是编辑，ChatGPT 搜不到 X 和 TikTok，Gemini 只有 YouTube，Claude 原生哪个都没有。/last30days 的解法是：你自带各平台的 key 或浏览器会话，agent 一次把十几个围墙花园全打通，再按真实互动量打分排序。

## 详细功能描述

last30days 解决的核心问题是：**AI 的训练数据永远比社区慢几个月，而真正重要的信息——一个人的最新动向、一家公司的未公开动作、一个话题正在怎么发酵——都散落在 Reddit 评论、X 帖子、YouTube 口播、预测市场里，Google 搜不到、单个 AI 也够不着。** 这个技能把“跨平台调研”做成一条命令：`/last30days <任何主题>`，agent 自己去找、去读、去打分、去合成。

- **30 多个信源，一次并行搜索（README 实数）：** Reddit、X、YouTube、TikTok、Instagram Reels、Hacker News、Polymarket、GitHub、Bluesky、arXiv、Techmeme、Yahoo Finance、LinkedIn、Digg、Perplexity、DEV 社区、Truth Social、Telegram 公开频道、Trustpilot、Amazon 评论、DripStack 财经通讯、公司招聘页、美国专利申请、本地文档库、小红书（需本地浏览器服务）。零配置即可用的是 Reddit（含评论）、HN、Polymarket、GitHub、专利与招聘页——免费、不用 key。
- **按“真人互动”打分，不按 SEO 排序：** 一条 1,500 赞的 Reddit 帖比没人读的博客权重高；一条 360 万播放的 TikTok 比一篇通稿更能说明文化热度；Polymarket 上 6.6 万美元成交量撑起的赔率比专家预测更难反驳。合成时按社交相关性排序，不是搜索引擎的相关性。
- **深度不是标题党：** 读的是 45 分钟 YouTube 视频的完整口播稿、Reddit 热评的原文与点赞数、TikTok 字幕、预测市场的赔率与变动幅度，而不是标题和链接列表。
- **同一件事只讲一次：** 无线音乐节的消息在 Reddit 爆出、在 X 上讨论、票价在 TikTok 上流传——合并成一个事件簇，而不是三条重复信息。
- **v4 的“秘密信号”（2026-11-16/17 刚发布）：** 查一家公司时自动读它当月的美国专利申请，只标记那些“反常或描述了未发布产品”的；读它自己的招聘页，只标记那些“泄露了新团队、新方向”的岗位。Apple 的例子里，招聘页信号抓到了一个测试“请求触发合作方 API 交易”的总监岗，专利信号抓到了一份“点一下保存的房间照片就能改变设备状态”的申请。
- **引用行与市场行：** 最好的 Reddit、X、YouTube、TikTok、Instagram 评论单独成行、贴在它佐证的故事下面（视频里的话也能引用，必要时翻译）；Polymarket 赔率一行写在相关故事下，附带赔率变动幅度；上市公司的股价 30 天走势与标普 500 并排，附带最大单日涨跌。
- **发现模式（不用先想好主题）：** 问 `/last30days what's exploding in AI agents?`，引擎横扫 Reddit 分类、HN 热榜、Digg 与 X，agent 自己提名、过滤垃圾、打分，交出 5–10 个按增速排好的话题，每条带跨信源数字、动量标签和一条可直接跑的 `/last30days "<话题>"` 命令。
- **持续追踪与私人研究库：** `--store` 把结果存进本地 SQLite，用 `watchlist.py` 定时跑、发现新内容时经 Slack/webhook 推送，用 `briefing.py` 出日报/周报；`library feed` 把攒下的简报变成可订阅的 Atom feed 与网页索引，`library search` 离线检索你以前研究过的一切——跑新主题时还会自动带上“你以前查过”的相关段落。
- **装一次，50+ 宿主通用：** Claude Code（插件市场，推荐，自动更新）、Codex / Cursor / Copilot / Gemini CLI 等（`npx skills add`）、Grok（xAI Build CLI 插件与 Grok Bot）、claude.ai 网页版（上传 `.skill` 文件）、Claude Desktop（拖入 `.mcpb`）、OpenClaw（`clawhub install last30days-official`）。技能本体就是标准 SKILL.md，运行时以 Python 3.12+ 引擎 + yt-dlp + Node.js 实现。
- **隐私口径写在 README 里：** 默认全程跑在你自己的机器上，不追踪、不统计，研究内容不上传；只有你主动配了推理 key 时，话题与检索片段才会发给对应的推理服务做重排，否则用本地打分模型。X 搜索可用官方 API key，也可用你自己登录过的浏览器会话（免费）。
- **社区的原话（README “What people are saying” 一节，照录）：** “我每写一篇内容前都要手动在 Reddit 和 X 上做调研，一个一个标签页、一条一条帖子翻——那部分要花 90 分钟。这个技能把它消灭了。”（@itsjasonai）；“这一个技能取代了我整个调研流程。”（@itswilsoncharles）

## 典型应用场景

1. **开会前摸一个人的底：** `/last30days Peter Steinberger`——不看 2023 年的 LinkedIn，看他这个月在干什么：加入 OpenAI 做 Codex、23 个 PR、85% 合并率、在做的 LobsterOS，以及 r/ClaudeCode 上 569 个赞的争论。
2. **尽调一家公司还没发布的东西：** `/last30days Apple`——专利信号 + 招聘页信号 + Polymarket 赔率 + 股价 30 天线，四路证据拼出它在造什么，而不是读公关稿。
3. **追一个正在爆的话题：** `/last30days what's exploding in AI agents?`——不用先知道话题名，让引擎按增速把 5–10 个候选排好，再挑一个深挖。
4. **做内容选题与写稿：** `/last30days Nano Banana Pro prompting`——社区已经验证有效的 JSON 结构化提示词写法、谁的格式防“概念串味”、先编辑后生成的 workflow，agent 直接按社区共识给你写一条可用的生产级提示词。
5. **出行与消费决策：** `/last30days Universal Epic Universe`——在建的扩建工程、已备案未公布的烟花秀、Mine-Cart Madness 平均排队 148 分钟、Stardust Racers 停运到 4 月 5 日——去之前先知道哪项在修、哪项值得排。

## 架构说明

仓库 README 里没有内嵌架构图（2026-11-19 实测），架构按 README “How it works” 七步流程与配置文档转写，未编造图片链接：

- **信源层（Sources）：** 30+ 平台适配器分三档——免费免 key（Reddit、HN、Polymarket、GitHub、专利、招聘页、arXiv、Techmeme、Yahoo Finance）；自带 key/免费 CLI（X 官方 API、YouTube 用 yt-dlp、Bluesky 应用密码、Brave Search）；付费或第三方服务（ScrapeCreators 覆盖 TikTok/Instagram/Threads/Pinterest/LinkedIn 评论、Perplexity、Xiaohongshu 本地浏览器服务）。X 也支持直接复用你已登录的浏览器会话，不花 API 点数。
- **解析层（Resolve）：** 主题先做实体解析——人名找 X 账号、创始人、相关 subreddit、TikTok 标签、YouTube 频道；公司名自动对应官网、股票代码与 GitHub 组织；“OpenClaw”这类词直接解析到 openclaw/openclaw 仓库并实时拉 star 数。
- **并行检索层（Search）：** 多查询扩展后全信源并行搜索，按互动量、相关性、新鲜度三维打分；深度抓取 YouTube 完整口播稿、Reddit 热评原文、TikTok 字幕、Polymarket 赔率与成交量。
- **合并层（Merge）：** 跨平台同一事件去重成簇（Reddit 爆料 + X 讨论 + TikTok 票价 = 一个事件），再按社交相关性排序。
- **合成层（Synthesize）：** agent 法官写成一份有依据、可引用的简报：每个结论贴着来源与数字，引用行、赔率行、股价行各就其位；v4 的专利与招聘页信号在这里作为“秘密信号”单独标出。
- **记忆层（Library）：** 每次运行默认落一份 Markdown 快照到 `~/Documents/Last30Days/`；`--store` 进 SQLite 后可做 watchlist 追踪、briefing 日报、library feed（Atom 订阅）与离线 library search；新任务自动带上历史研究的重叠段落。
- **输出层：** Markdown 简报（默认）、结构化 JSON（`--emit=json`，供 agent 与工作流消费）、发现模式简报（5–10 个增速话题）。

```
你输入一个主题 ──▶ 实体解析：X 账号 / 创始人 / subreddit / 仓库 / 股票代码
                        │
                        ▼
        并行搜索 30+ 信源：Reddit · X · YouTube · TikTok · HN · Polymarket · GitHub · arXiv…
                        │   按互动量 / 相关性 / 新鲜度打分
                        ▼
        深度抓取：YouTube 完整口播稿 · Reddit 热评原文 · TikTok 字幕 · 赔率与成交量
                        │
                        ▼
        跨平台合并：同一事件只讲一次（爆料 + 讨论 + 票价 = 一个簇）
                        │
                        ▼
        合成简报：结论贴着来源与数字 + 引用行 + 赔率行 + 股价行 + 秘密信号
                        │
                        ▼
        记忆入库：Markdown 快照 / SQLite 追踪 / Atom 订阅 / 离线检索
```

## 安装 / 使用方式

```bash
# 方式 A — Claude Code 插件（推荐，自动更新）：
/plugin marketplace add mvanhorn/last30days-skill
/plugin install last30days

# 方式 B — 50+ 宿主通用（Codex / Cursor / Copilot / Gemini CLI 等）：
npx skills add mvanhorn/last30days-skill -g
npx skills update last30days -g   # 之后更新

# 方式 C — Grok：
grok plugin marketplace add mvanhorn/last30days-skill
grok plugin install last30days

# 方式 D — OpenClaw：
clawhub install last30days-official

# 上手（装完直接说一句话，不用记命令参数）：
# > /last30days Peter Steinberger
# > /last30days what's exploding in AI agents?
# > /last30days Apple
```

- **零配置起步：** Reddit、HN、Polymarket、GitHub、专利与招聘页不用 key 就能跑；第一次运行有设置向导，30 秒解锁 X、YouTube、TikTok、arXiv、Techmeme 等更多信源。
- **X 怎么接（三选一）：** 设 `X_BEARER_TOKEN` 用官方 API；在任意浏览器里登录 x.com 后复用会话（免费）；或用 `XAI_API_KEY` / `XQUIK_API_KEY`。
- **YouTube 口播稿：** `brew install yt-dlp` 即可；TikTok / Instagram / Threads / Pinterest / LinkedIn 评论走 ScrapeCreators（每月 10,000 次免费调用，之后按量付费）。

---

## 源码与相关链接

- 源码仓库：https://github.com/mvanhorn/last30days-skill
- 技能本体：https://github.com/mvanhorn/last30days-skill/blob/main/skills/last30days/SKILL.md
- 配置文档：https://github.com/mvanhorn/last30days-skill/blob/main/CONFIGURATION.md
- 更新日志：https://github.com/mvanhorn/last30days-skill/blob/main/CHANGELOG.md
- 许可证：MIT（仓库页实测，2026-11-19）
- 作者：mvanhorn；v3 引擎架构：@j-sperling；社区贡献者名单见仓库内 CONTRIBUTORS.md

## 抖音文案

- 标题：Google 搜不到的，它能搜到？
- 正文：last30days 是个 AI agent 驱动的搜索引擎，不搜编辑写好的文章，搜 Reddit、X、YouTube 上真人正在点赞、讨论和下注的东西，合成一份有依据的简报。70,008 星、连登两天 GitHub Trending 日榜，v4.3.2 刚发布，装上就能用，源码在 mvanhorn/last30days-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #last30days
- 发布由用户手动操作。

## YouTube 文案

- Title: What Google Can't Search, It Can
- Description: last30days is an AI agent-powered search engine. Instead of edited articles, it searches what real people are upvoting, discussing and betting on across Reddit, X, YouTube, HN and Polymarket — then synthesizes a grounded brief. 70,008 stars on GitHub and #2 on Trending two days running. Source: mvanhorn/last30days-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #AISearch #last30days
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2123226319152398732)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-19）实测，星数会持续增长，请以仓库页面实时数据为准。*
