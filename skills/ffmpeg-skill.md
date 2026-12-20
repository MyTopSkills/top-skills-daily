# 第 58 期 · ffmpeg-skill（2026-12-20）

**源码仓库：** https://github.com/kajisho5/ffmpeg-skill
**分类：** 其他
**推荐日期：** 2026-12-20

**一句话定位：** AI 剪视频为啥总翻车？给编码 agent 装一个本地视频编辑器：41 个 FFmpeg 工具，剪切、字幕、响度、各平台尺寸全包，剪完自己探查成片验证——不上云、不用 API key。

## 为什么选它

- **新：** **v4.40.43 于 2026-12-19 发布**（昨天），这个项目迭代极快（12 月 18–19 日连发多个 4.40.x 小版本）。
- **热：** GitHub API 实测（2026-12-20）：**17,914 stars**、1,362 forks；whatstrending.ai 快照（2026-12-19）：17,704 stars，2026-12-12 → 12-19 **一周涨 1,717 星**（245 星/天），30 天涨 9,682 星，技能类仓库周涨幅第 5（前 4 名 Taste Skill、Humanizer、icm-architect、last30days 均已推荐过）。
- **痛点普遍：** 让 agent 写 FFmpeg 命令，它靠猜：猜帧率、选容器装不下的编码、该无损拷贝的偏要重编码，最后不看成片就报「完成」。ffmpeg-skill 把猜测拿掉：先探查真实文件、只用带类型的工具、剪完再探查输出验证。

## 详细功能描述

ffmpeg-skill 是给 Claude Code、Cursor、Codex 及任意读 SKILL.md / 支持 MCP 的 agent 的本地视频编辑技能，README 原话：「Give your coding agent a video editor.」

- **41 个工具，12 个核心稳定：** 剪切、拼接、去静音（跳剪）、改时长/画幅、字幕与卡拉 OK、叠加与动态图形、HDR 转 SDR 与 LUT、音频清理、音画同步漂移修正、多机位、响度、交付检查、整片工程渲染、批量文件夹。12 个核心工具（render、look、caption、export、check、fit、cut、audio、loudness、graphics、silence、probe）到 5.0 前保证名字/参数/输出不变，其余 29 个为 beta。
- **固定流程：** probe（先测时长/帧率/分辨率/色彩/音轨）→ edit（能无损拷贝就不重编码）→ check → verify（探查写出的文件，画面变了还要看 contact sheet）。原文件永不覆盖，输出已存在须显式 `--overwrite`。
- **不接受原始命令：** agent 只能传带类型的命名参数（如 `--aspect 9:16`），不接受 filter graph、`-vf` 字符串或任意 FFmpeg 选项；工具自己拼命令，不走 shell。
- **机器可读 contract + MCP：** `contract --json` 描述全部 41 个工具（输入/输出 schema、所需 FFmpeg 组件、验证方式）；MCP 工具表由 contract 自动派生，默认只列核心 12 个省上下文，`FFMPEG_SKILL_MCP_FULL=1` 列全部。
- **平台交付模板：** tiktok、reels、shorts、youtube、x、linkedin、facebook、podcast、audiogram 等模板一条命令出片，字幕避开各平台 UI 遮挡区、响度 -14 LUFS、出片后自动 `check`；`--template all` 一份母带出七个平台版本。
- **本地优先：** 无云、无 API key、Python 标准库零依赖；可选本地转写（Parakeet/whisper）做字幕，音频不上传。

## 典型应用场景

1. **访谈切竖屏短片：** README 示例——「Take interview.mp4, keep 0:45–1:20 and 5:00–5:25, and make it a 60-second Reel.」agent 依次跑 probe、cut、fit 9:16、export reels、check、look，回报「final.mp4: 60.00 s, 1080×1920, 30 fps, AAC stereo」。
2. **口播去停顿：** silence 去死气跳剪，可按句子边界保留呼吸、去掉填充词（需本地转写引擎计时）。
3. **一份母带多平台发：** `render.py talk.mp4 --template all`，七个平台尺寸/安全区/响度一次出齐。
4. **播客做音频图：** audiogram 模板，波形 + 字幕出竖屏视频。
5. **双机位讲座：** 多机位对齐、幻灯片与讲者同框、切成带字幕的短片。

## 架构说明

README 没有独立架构图图片（顶部是 logo、OG 图、四个 demo 动图与 showcase 截图，另链 references/architecture.md）；下面按仓库原文讲清它。

```
你的原片（本地文件，不上传）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 判断层（SKILL.md）                                            │
│ probe 先测真实文件 → 选工具 → 带类型参数（不传原始命令）      │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 执行层（41 个 Python 工具 + 本地 ffmpeg/ffprobe）             │
│ cut / fit / caption / loudness / export / render …           │
│ 能无损就不重编码；原文件不覆盖                               │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 验证层（check + look + 输出探查）                             │
│ 时长/尺寸/响度对规格核对，画面变了看 contact sheet            │
│ contract --json 描述全部工具，MCP 工具表由此派生             │
└──────────────────────────────────────────────────────────────┘
```

- **核心机制：** SPEC（Self-Producing Execution Contract）——每个工具的输入 schema 从它自己的 argparse 解析器运行时派生，CLI、contract、MCP 三处永不漂移，CI 查到漂移就挂。
- **两条入口：** 有 shell 的 agent 直接跑脚本；无 shell 的客户端走 MCP server（`npx -y ffmpeg-skill mcp`）。

## 安装 / 使用方式

```bash
npx ffmpeg-skill setup
```

- 一条命令：给找到的每个 agent（Claude Code / Cursor / Codex）装技能、缺 FFmpeg 时装 FFmpeg、最后跑 `doctor` 体检。只装一个：`npx ffmpeg-skill`（Claude Code，加 `--cursor` / `--codex` / `--all`）。
- Claude Code 插件：`/plugin install ffmpeg-skill --marketplace kajisho5/ffmpeg-skill`；无 shell 客户端：`npx -y ffmpeg-skill mcp`。
- 要求：**FFmpeg 6.1+、Python 3.10+**（标准库）、Node 16+（仅安装器）；字幕转写需另装本地语音引擎（如 `pip install faster-whisper`）。

## 热度数据来源

- GitHub API 实测（2026-12-20）：kajisho5/ffmpeg-skill 17,914 stars、1,362 forks、MIT；v4.40.43 发布于 2026-12-19。
- whatstrending.ai（2026-12-19 快照）：17,704 stars，2026-12-12 → 12-19 +1,717 星（245 星/天），30 天 +9,682 星。
- GitHub README 实读（2026-12-20）：41 工具/12 核心、流程、contract/MCP、平台模板、示例提示词、FFmpeg 6.1+/Python 3.10+ 要求。

## 抖音文案
- 标题：AI剪视频，为啥总翻车？
- 正文：ffmpeg-skill 给编码 agent 装了个本地视频编辑器：41 个 FFmpeg 工具，剪切、字幕、响度、各平台尺寸全包，剪完自己探查成片验证。无云、无 API key，17,914 星，一周涨 1,717 星。源码在 kajisho5/ffmpeg-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #视频剪辑
- 发布由用户手动操作。

## YouTube 文案
- Title: Why Do AI Edits Keep Failing?
- Description: ffmpeg-skill by kajisho5 gives your coding agent a local video editor: 41 FFmpeg tools for cutting, captions, loudness and platform exports — then it probes its own output to verify. No cloud, no API keys. 17,914 stars, +1,717 in a week. Source: kajisho5/ffmpeg-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #VideoEditing

## 视频与发布

- X：https://x.com/ITopSkills/status/2134458760097890438
- 抖音：由作者手动发布（视频文件不随仓库分发）
- YouTube：https://www.youtube.com/watch?v=L5TV-wKL9j4

*本页内容来自 2026-12-20 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-20）实测，星数会持续增长，请以仓库页面实时数据为准。*
