# 第 40 期 · AutoClip（2026-12-02）

**源码仓库：** https://github.com/zhouxiaoka/autoclip
**分类：** 其他
**推荐日期：** 2026-12-02

**一句话定位：** 开源 AI 视频剪辑桌面工具：一个链接、一键出片——把播客、访谈、课程等长视频自动剪成短视频，字幕、封面和发布文案一次给齐，适配抖音、小红书、TikTok、Reels 与 YouTube Shorts；本地运行、零订阅，还自带 MCP 服务器让 AI agent 直接帮你剪片。

## 为什么选它

- **近 7 天新增约 4,900 星：** findarepo Agent Skills Directory（2026-12-01 更新，按实测 star 增速排名）将其列为增速第 4：★ 20k（+4.9k / 7 天）。
- **20,204 星，2,884 forks：** GitHub 仓库页实测（2026-12-02 00:56 UTC）：**20,204 stars、2,884 forks**；建仓 2025-07-08，1,687 次提交、28 个 release；v1.6 为当前最新大版本。
- **不止是桌面工具，更是 agent skill：** 仓库自带 `skills/` 目录与 agent 插件（`.claude-plugin`、`.codex-plugin`、`.agents/plugins`），另有 MCP 服务器 `autoclip-mcp`——Claude Code、Cursor、Codex、OpenCode 里一句话就能让 agent 剪视频。
- **开源 OpusClip 平替，本地优先：** 剪辑与渲染全在本机跑，不上传视频、无月费；也可以完全离线（Ollama / LM Studio + Whisper / SenseVoice），MIT 协议。
- **v1.6 刚上新玩法：** AI Style Cloner——丢一段爆款短视频进去，约 60 秒就能把它的字体、配色、动效克隆成可复用的本地模板包；另有 36 个模板工作室、6 路直播回放源、OBS 自动抓取。

## 详细功能描述

AutoClip 解决的问题是：长视频（播客、访谈、课程、游戏直播）里有价值的片段很多，但手动剪成短视频又慢又贵，OpusClip 这类 SaaS 还要按月付费。它把“找亮点 → 追踪说话人 → 重构竖屏 → 烧字幕 → 生成封面与文案”做成一条本地流水线，agent 也能直接驱动。

- **一句话核心：** “Turn any video, link, or live stream into ready-to-post clips.”（把任何视频、链接或直播变成可直接发布的短视频。）
- **输入三路：** 贴视频链接（YouTube / Bilibili 等）、拖本地视频文件，或走 Live Replay 接 OBS、Twitch、YouTube、Kick、Discord 与本地录制。
- **找亮点：** 用大模型分析转录文本挑出最佳时刻；游戏或低对白直播可开视觉模型辅助；游戏高光检测支持 8 秒以上的独立精彩镜头。
- **智能重构：** 追踪说话人、竖屏 9:16 裁切适配各平台；36 个模板工作室（含 14 个品牌变量旗舰模板、5 个本地 ONNX 三层 3D 纵深模板、2 个 GSAP 动效旗舰模板 `kinetic_slam_pro` 与 `cinema_card_motion`），CPU 上 119 FPS 渲染。
- **AI Style Cloner（v1.6 新）：** 丢入任意爆款 Short/Reel 参考片，提取字体、配色、动效与 3D 纵深，约 60 秒生成可复用的 `.zip` 模板包；可在自己素材上预览、实时调品牌色与缩放、保存 Brand Kit、一键分享。
- **字幕与封面：** 自动烧录字幕（本地 Whisper / SenseVoice 或云端 ASR）、生成封面、标题与发布文案；界面与文档支持 20 种语言（含阿拉伯语 RTL）。
- **直播回放：** 专用 Live Replay 标签页支持 OBS Studio、Twitch、YouTube、Kick、Discord 与本地录制 6 路来源；接 OBS WebSocket（4455）可在结束直播后自动无损截取并排队剪辑。
- **一键多平台：** 统一的可播放剪辑卡片，一键切换目标平台（TikTok、Shorts、Reels、YouTube、抖音、小红书、Bilibili）而不丢失已导出的版本。
- **Agent 接入面：** MCP 服务器（`uvx autoclip-mcp` 或 `pip install autoclip-mcp`）、agent skill（`npx skills add zhouxiaoka/autoclip`）、插件市场（Claude Code `/plugin marketplace add zhouxiaoka/autoclip`、Codex `codex plugin marketplace add zhouxiaoka/autoclip`）；CLI：`autoclip produce talk.mp4 --srt talk.srt --platform tiktok --portrait-style podcast --json`、`autoclip outputs PROJECT_ID --export-kits`。
- **本地优先与隐私：** 剪辑与渲染在本机；云端分析只发转录文本、视觉模型只收采样帧、云端 ASR 才上传音频；本地 LLM + Whisper / SenseVoice 可全程离线；分析与崩溃上报可在设置里关掉。
- **桌面 App：** Tauri + React + FastAPI；macOS（Apple Silicon）与 Windows 10/11 有预编译安装包，Python 与 FFmpeg 已打包；另支持 Docker / Web 自托管（`docker compose up -d --build`，Web UI 在 `http://localhost:3000`）。

## 典型应用场景

1. **播客访谈剪短视频：** 一期 1 小时 43 分的英文访谈，7.5 分钟出 10 条可发短视频（README 实测数据）。
2. **课程讲座切片：** 把 2–3 小时的课程录像按知识点切成短视频，配字幕与封面发抖音 / Bilibili。
3. **游戏直播高光：** 接 OBS 或 Twitch 回放，自动抓 8 秒以上的精彩操作镜头，做成竖屏高光合集。
4. **直播回放一键出片：** 直播结束即自动截取、排队剪辑，第二天就有成片可发。
5. **让 agent 批量剪片：** 在 Claude Code 里一句话“把这期播客剪成 5 条抖音”，agent 经 MCP 直接跑完整条流水线，不用开 App。

## 架构说明

README 里没有内嵌的独立架构图文件；架构以下述结构转写，核心是 README 自述的技术栈与三层入口，未编造图片链接。README 内含真实应用截图（首页 Link / File / Live Replay 三标签、OBS WebSocket 设置、Twitch 回放导入、成品剪辑页）与 16+ 条真实剪辑示例（Bill Gates 访谈、AI Experts Debate、Tony Robbins 播客等，附原片来源链接），案例卡用其 Benchmark 实测数据。

```
输入：视频链接 / 本地文件 / 直播回放（OBS / Twitch / YouTube / Kick / Discord）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 入口层（三者驱动同一后端）                                     │
│ 桌面 App（Tauri + React）· CLI / MCP 服务器 · Docker / Web     │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ 1 转录   │───▶│ 2 选亮点 │───▶│ 3 重构   │───▶│ 4 渲染   │
│ Whisper/ │    │ LLM 分析 │    │ 追踪说话人│    │ FFmpeg   │
│ SenseVoice│    │ 转录文本 │    │ 竖屏裁切 │    │ 烧字幕   │
│ 或云端ASR │    │ 挑最佳时刻│    │ 模板/动效 │    │ 封面/文案 │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
        ▲              │               │               │
        └──────────────┴── 本地模型（Ollama / LM Studio）──┘
                       或自带 API Key 的云端模型
```

- **三层：** 第一层是“入口层”（桌面 App、CLI / MCP 服务器、Docker / Web，三者驱动同一后端）；第二层是“流水线层”（转录 → 选亮点 → 重构 → 渲染四步）；第三层是“模型层”（本地 Ollama / LM Studio + Whisper / SenseVoice 可全程离线，或自带 Key 走云端模型与云端 ASR）。
- **技术栈（README 自述）：** FastAPI、React、Tauri、FFmpeg、yt-dlp、Whisper、FunASR。
- **关键不变量：** 剪辑与渲染永远在本机跑；云端只收转录文本与采样帧（云端 ASR 除外）；无订阅、无付费墙，MIT 协议。
- **信任边界：** 云端分析、转录与 AI 封面使用你自己的 API Key、按提供商价格计费（本地封面排版免费）；直接发布用你自己的 Bilibili 或 Upload-Post 账号。
- **热度证据图：** README 内嵌 star-history 增长曲线（核实过的图片直链）：https://api.star-history.com/svg?repos=zhouxiaoka/autoclip&type=Date

## 安装 / 使用方式

```bash
# 桌面 App（最简单）：GitHub Releases 页下载安装包
#   macOS Apple Silicon 用 aarch64.dmg，Windows 10/11 x64 用 x64-setup.exe
#   Python 与 FFmpeg 已打包；首次启动未签名包 macOS 需
#   xattr -dr com.apple.quarantine "/Applications/AutoClip Desktop.app"

# AI agent / CLI / MCP（Claude Code、Cursor、Codex、OpenCode）：
uvx autoclip-mcp
pip install autoclip-mcp
npx skills add zhouxiaoka/autoclip
autoclip --version
autoclip produce talk.mp4 --srt talk.srt --platform tiktok --portrait-style podcast --json
autoclip outputs PROJECT_ID --export-kits

# Claude Code 插件：
#   /plugin marketplace add zhouxiaoka/autoclip，然后安装 autoclip 插件
# Codex 插件：
#   codex plugin marketplace add zhouxiaoka/autoclip
#   codex plugin add autoclip@autoclip

# 自托管 / Linux / Intel Mac（Docker）：
git clone https://github.com/zhouxiaoka/autoclip.git
cd autoclip
cp env.example .env
mkdir -p data logs uploads
docker compose up -d --build
# Web UI 在 http://localhost:3000，API 文档在 http://localhost:8000/docs
```

- **前置要求：** CLI / MCP 需 Python 3.10+（推荐 3.11）与 FFmpeg；桌面 App 已打包、无需另装。
- **使用步骤：** 打开 App → 设置里选云端模型（或启动 Ollama / LM Studio）并测试连接保存（也可点内置示例、零 Key 试用）→ 贴视频链接、拖文件或切 Live Replay 接 OBS / 导直播录像 → 选目标平台 → 点 Generate。
- **注意：** 作者 solo 维护，README 说明请预期异步回复、无 1 对 1 上手支持；平台有长度限制（YouTube 长视频需 ≥180 秒，短片请用 Shorts、TikTok 或 Bilibili）。

## 源码与相关链接

- 源码仓库：https://github.com/zhouxiaoka/autoclip
- 官网：https://zhouxiaoka.github.io/autoclip/
- 文档：https://docs.autoclip.tv
- 出品方：zhouxiaoka（个人维护，README 自述 solo maintained）
- 许可证：MIT
- 实测参考：GitHub 仓库页 https://github.com/zhouxiaoka/autoclip（2026-12-02 00:56 UTC：20,204 stars、2,884 forks；建仓 2025-07-08T04:51:15Z；1,687 commits；28 releases；35 tags）；近 7 天热度：findarepo Agent Skills Directory（2026-12-01 更新）：★ 20k（+4.9k / 7 天），增速第 4；状态：v1.6 最新版，持续维护

## 抖音文案

- 标题：一周涨 4900 星的剪片神器
- 正文：AutoClip 是开源 AI 视频剪辑工具：把播客、访谈、课程等长视频自动剪成短视频，字幕、封面、发布文案一次给齐，还能让 Claude Code 直接帮你剪。近 7 天涨了约 4,900 星，源码在 zhouxiaoka/autoclip。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #视频剪辑
- 发布由用户手动操作。

## YouTube 文案

- Title: This Free Tool Turns Long Videos Into Viral Clips — 4.9K Stars in a Week
- Description: AutoClip is an open-source AI video clipper: it turns podcasts, interviews and courses into ready-to-post short clips — captions, covers and post copy included — and your coding agent can drive it through MCP. 20,204 stars and ~4,900 gained in the last 7 days. Source: zhouxiaoka/autoclip.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #VideoEditing
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2127938645914988826)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-02 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-02）实测，星数会持续增长，请以仓库页面实时数据为准。*
