# 第 42 期 · instagram-agent-skill（2026-12-04）

**源码仓库：** https://github.com/Jakeschincariol/instagram-agent-skill
**分类：** 其他
**推荐日期：** 2026-12-04

**一句话定位：** 13 个 Claude 技能跑通一个 Instagram 账号：写 Reels 先按 26 条钩子公式打分、文案先看 125 字可见窗口、发之前先过一遍去 AI 味检测，全部本地运行、免费开源、无需注册。

## 为什么选它

- **近 7 天 +20.2%，研究类榜单冲上第 6：** hotskills.dev 研究分类（2026-12-03 更新，按实测 star 增速排名）将其列为第 6 名，较上期上升 23 位：★ 11.5k（+20.2% / 7 天）。
- **11,765 星，1,829 forks：** GitHub 仓库页实测（2026-12-04 00:56 UTC）：**11,765 stars、1,829 forks、104 watchers**；建仓 2026-09-13，仅 2 次提交就成型，内容一次写到位。
- **12 月新增 6,655 星：** GitHub 12 月趋势榜（git-trending-rank，2026-12-02 更新）显示本月新增 6,655 星，是当月涨幅最快的技能类仓库之一。
- **不是“替你发帖”，而是“发之前先验货”：** 它明确不碰自动发布（违反 Instagram 条款会被封号），而是把功夫花在发之前：钩子先打分、文案先看可见窗口、草稿先去 AI 味——每一项都有可运行的本地工具和实测数据背书。
- **诚实到罕见的 README：** 作者用 74 条真实钩子实测了自己的打分器，坦白它“能筛掉烂钩子，但挑不出爆款”（AUC 0.56，约等于抛硬币），并把失效的检测逻辑和修好的 bug 全写了出来——这种不吹牛的仓库值得推。

## 详细功能描述

instagram-agent-skill 解决的问题是：AI 写出来的 Instagram 内容一眼就是 AI 味——开头是“大家好”、满篇破折号、文案前 125 字就露馅，拍了也白拍。它把一个 Instagram 账号的全部日常工作拆成 13 个技能，每条都是一条命令，配 5 个真正在你本机跑的 Python 工具。

- **一句话核心：** “These skills write. You post.”（技能负责写，你负责发。）
- **`/ig-reel` 写 Reels：** 一个想法变成一条 Reel：26 条钩子公式各出 3 条候选，`hookscore.py` 按五项指标打分，先筛掉弱钩子再写脚本、屏幕文字和逐秒时间轴；`beats.py` 估算每行台词耗时，标出超过 3 秒的钩子、超过 4 秒无画面的长段和没有回扣首句的结尾。
- **`/ig-viral` 找爆款：** 去同行账号里找真正跑起来的 Reels，按“超过该账号自己中位数的倍数”排名（不是看绝对播放量），点名它用的钩子公式，输出一份 swipe file；只读不爬，你自己开浏览器、人速浏览，不碰密码、不登录你的账号。
- **`/ig-caption` 写文案：** 先把 feed 里实际显示的约 125 字窗口画出来给你看（其余藏在“… more”后面），再做 lint：长度、首行是否被截断、钩子是否具体、标签数、只有一个行动号召、搜索词是否齐全；强制执行 Instagram 2025 年 12 月 18 日起的标签上限——每帖 5 个，不是 30 个。
- **`/ig-human` 去 AI 味：** 核心技能，也是其余技能能用的原因。`humanize.py` 做三遍清洗：清掉零宽空格、连接符等 18 类不可见字符（复制粘贴都带不走的 AI 指纹），破折号改逗号、弯引号改直引号，154 个套话词换成大白话；`detect.py` 用五项检查打分（BURSTINESS / SPECIFICITY / SLOP DENSITY / FINGERPRINT / VOICE），给出 HUMAN SCORE。
- **`/ig-profile` 评主页：** 12 项评分表、满分 100 分给主页打分，按“先修丢分最多的项”顺序重写简介。
- **`/ig-carousel` / `/ig-story` / `/ig-plan`：** 轮播帖的封面与 1080×1350 分镜文案；每日 story 序列、贴纸分工与 DM 引流漏斗；一周发帖计划（发什么、什么形式、几点发、去互动哪 10 个账号）。
- **`/ig-comment` / `/ig-reply` / `/ig-dm`：** 给别人帖子写评论分 9 种类型，按帖子实际内容挑，绝不发“🔥🔥🔥”；自己帖子下的评论按关键词 / 线索 / 实质 / 提问 / 支持 / 噪音分类后按序回复；DM 关键词自动回复、首条消息、合作邀约与两次跟进。
- **`/ig-repurpose` / `/ig-audit`：** 一条视频、播客或 newsletter 拆成一周能独立成篇的 Reels 与轮播；已发内容的复盘，按“超过账号中位数倍数”排名，不按播放量。
- **声音档案是地基：** 装完先花 10 分钟填 `templates/voice.md`（或发 3 条自己的 Reels 让 Claude 帮你写出来），13 个技能都读它——因为 Reels 是要说出口的，声音对不上全白搭。
- **Agent 接入面：** Claude Code 插件市场一键装（`/plugin marketplace add Jakeschincariol/instagram-agent-skill` 后 `/plugin install instagram-agent`）；或把 `skills/ig-*` 拷进 `~/.claude/skills/`；没有 Claude Code 也能把任意一条 `SKILL.md` 粘贴到对话顶部当模式用（只是少了 5 个 Python 工具）。
- **红线写在明处：** 不自动发帖、不自动评论关注私信（浏览器自动化与第三方工具违反 Instagram 条款、会被 action-block）；不伪造数据——草稿里缺的数字一律留 `{{your number}}` 占位并标出，绝不编客户与战绩。

## 典型应用场景

1. **Reels 脚本先打分再开拍：** 一个想法出 3 条钩子，hookscore 打分筛掉弱的（比如开场问好的直接判弱），beats.py 排成逐秒时间轴再开拍。
2. **找同行爆款抄方法不抄内容：** `/ig-viral` 按“超账号中位数倍数”找出真爆款，点名钩子公式，写进自己的 swipe file。
3. **文案先看 125 字可见窗口：** 发之前先看 feed 里实际显示的前 125 字，首行被截断、钩子不具体、标签超 5 个，lint 一次全拦下。
4. **草稿去 AI 味再发：** 发之前跑 `humanize.py` + `detect.py`，清掉不可见字符与套话，HUMAN SCORE 过关再发。
5. **一周内容一次排好：** `/ig-plan` 排好一周发什么、什么形式、几点发，再加 10 个要去互动的账号；`/ig-audit` 每周复盘，按倍数排名找真有效的内容。

## 架构说明

README 里没有内嵌的独立架构图文件；架构以下述结构转写，核心是 README 自述的“13 技能 + 5 本地工具 + 1 份声音档案”三层结构，未编造图片链接。案例卡用 README“实测”一节的真实数据。

```
你（发帖的人，唯一能点“发布”的环节）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 13 个技能（每条一条命令，都是 SKILL.md + 指令）                  │
│ /ig-reel /ig-viral /ig-caption /ig-carousel /ig-story          │
│ /ig-profile /ig-plan /ig-human /ig-comment /ig-reply           │
│ /ig-dm /ig-repurpose /ig-audit                                 │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 5 个本地 Python 工具（无依赖、不联网、不上传，只跑你的文字）       │
│ hookscore.py 钩子五项打分 │ beats.py 脚本→逐秒时间轴              │
│ caption.py 可见窗口 + 文案 lint │ humanize.py 三遍清洗            │
│ detect.py 五项检测打分 │ swipe.py 爆款倍数排名与公式归类          │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 数据文件（技能读的“知识库”）                                     │
│ hooks.json 26 条钩子公式 │ slop.json 154 套话 + 18 不可见字符类     │
│ rubric.json 12 项 100 分主页评分表 │ templates/voice.md 你的声音档案 │
└──────────────────────────────────────────────────────────────┘
        ▲
        │  每一步都以 copy-ready 文案块结束，人工确认后你自己发
        └──────────────────────────────────────────────────────
```

- **三层：** 第一层是“技能层”（13 条命令，覆盖选题、写作、复盘全流程）；第二层是“工具层”（5 个本地 Python 脚本，把打分、计时、清洗、检测变成可运行的确定性计算，而不是让模型凭感觉）；第三层是“数据层”（钩子公式库、套话词库、评分表、声音档案，全部是可编辑的 Markdown/JSON，改了就生效）。
- **技术栈（README 自述）：** 纯 Markdown 技能 + 零依赖 Python 3 脚本（hookscore.py、beats.py、caption.py、humanize.py、detect.py、swipe.py）；Claude Code 插件市场分发；无 API key、无注册、无服务器。
- **关键不变量：** 技能只写不发，发布永远由人做；工具只在本地跑你的文字，不上传、不联网；草稿缺数字就留 `{{your number}}` 占位，绝不编造。
- **信任边界：** `/ig-viral` 只读不爬、你自己开浏览器人速浏览；检测五项是本地启发式、不是 GPTZero 等商业检测 API，不能承诺那些服务的判定结果；平台数字会变（标签上限 30→5 就是例子），与 Instagram 现行规则冲突时以 Instagram 为准。
- **热度证据图：** star-history 增长曲线（核实过的图片直链）：https://api.star-history.com/svg?repos=Jakeschincariol/instagram-agent-skill&type=Date

## 安装 / 使用方式

```bash
# 最快上手：把下面这两行贴进 Claude：
#   https://github.com/Jakeschincariol/instagram-agent-skill
#   Install this skill, then confirm /ig-reel works.

# 或在 Claude Code 里当插件装：
/plugin marketplace add Jakeschincariol/instagram-agent-skill
/plugin install instagram-agent

# 或手动安装：
git clone https://github.com/Jakeschincariol/instagram-agent-skill.git
cp -r instagram-agent-skill/skills/ig-* ~/.claude/skills/

# 先花 10 分钟填声音档案（13 个技能都读它）：
#   把 templates/voice.md 拷到 ~/.claude/instagram/voice.md 并填好，
#   或发 3 条自己的 Reels 给 Claude，说 "write my voice.md from these"。

# 常用命令（都在 Claude 里）：
/ig-reel       # 一个想法变成一条 Reel：钩子打分 → 脚本 → 逐秒时间轴
/ig-viral      # 找同行真爆款，按超中位数倍数排名，输出 swipe file
/ig-caption    # 写文案：先看 125 字可见窗口，再过 lint
/ig-human      # 去 AI 味：清不可见字符 + 套话，五项检测打分
/ig-profile    # 主页 12 项打分（满分 100），按丢分顺序重写
/ig-plan       # 排一周：发什么、什么形式、几点发、互动哪 10 个账号
/ig-audit      # 复盘已发内容，按倍数排名不按播放量

# 本地工具（零依赖，直接跑）：
python3 hookscore.py hooks.txt              # 给候选钩子打分排名
python3 beats.py script.txt --target 30     # 脚本排成逐秒时间轴
python3 caption.py caption.txt --keywords "client contracts,freelance pricing"
python3 humanize.py draft.txt --report      # 清洗并列出每一处改动
python3 detect.py draft.txt                 # 五项检测，给 HUMAN SCORE
python3 swipe.py captured.tsv --out ~/.claude/instagram/swipe.md
```

- **前置要求：** Claude Code（插件或手动安装）或任意支持 Agent Skills 的 agent；Python 3（仅 5 个本地工具需要，零依赖）。
- **使用步骤：** 安装 → 填好 `voice.md` 声音档案 → `/ig-reel` 写第一条 Reel（先打分再拍）→ `/ig-human` 去 AI 味 → 自己发帖。
- **注意：** 这些技能不替你发帖、不自动评论关注私信——那是 Instagram 条款红线；所有文案都以 copy-ready 文案块结束，由你确认后自己发。

## 源码与相关链接

- 源码仓库：https://github.com/Jakeschincariol/instagram-agent-skill
- 作者主页：https://opusjake.ai（作者 Jake Schincariol；同思路姊妹仓库：LinkedIn 版 linkedin-agent-skill）
- 出品方：Jake Schincariol（个人维护）
- 许可证：MIT（Free, MIT, no signup, no API key, nothing to connect）
- 实测参考：GitHub 仓库页 https://github.com/Jakeschincariol/instagram-agent-skill（2026-12-04 00:56 UTC：11,765 stars、1,829 forks、104 watchers；建仓 2026-09-13T14:09:50Z；2 commits；当前 commit d03c56bb598be770c60b201f94237e5d1a4268a6）；近 7 天热度：hotskills.dev 研究分类（2026-12-03 更新）：第 6 名（▲23 位）、+20.2% / 7 天；GitHub 12 月趋势（2026-12-02 更新）：本月新增 6,655 星；状态：持续维护

## 抖音文案

- 标题：13 个技能替你运营 Instagram 账号
- 正文：instagram-agent-skill 是 13 个 Claude 技能的合集：写 Reels 先按 26 条钩子公式打分，文案先看 125 字可见窗口，发之前先过一遍去 AI 味检测，全部本地运行、免费开源。一周涨了 20%，已经 11,765 星，源码在 Jakeschincariol/instagram-agent-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Instagram
- 发布由用户手动操作。

## YouTube 文案

- Title: 13 Claude Skills That Run an Instagram Account
- Description: instagram-agent-skill packs 13 Claude skills for running an Instagram account: score Reel hooks against 26 formulas, preview the 125 characters the feed actually shows, and humanize every draft before you post. Free, MIT, no signup, nothing uploaded. 11,765 stars and +20.2% in the last 7 days. Source: Jakeschincariol/instagram-agent-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Instagram
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2128660984638181883)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-04 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-04）实测，星数会持续增长，请以仓库页面实时数据为准。*
