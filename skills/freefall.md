# 第 60 期 · Freefall（2026-12-22）

**源码仓库：** https://github.com/walidboulanouar/freefall
**分类：** 其他
**推荐日期：** 2026-12-22

**一句话定位：** 说话，它就点——开源的语音+屏幕 agent，任意模型都能驱动，你话还没说完它已经开始在你的电脑上点击打字，号称 OpenAI Skydive 的头号开源替代。

## 为什么选它

- **新 + 热：** GitHub API 实测（2026-12-22）：仓库 2026-12-15 才创建，**38,543 stars**、6,494 forks——一周冲到 3.8 万星；Skill Tastemakers 日报（2026-12-20）统计一周 **+24,484 星**，技能类周涨幅第一。v0.3.0 于 2026-12-17 发布，Mac / Windows / Linux 三平台齐发（Win/Linux 为预览版）。
- **定位锋利：** README 原话「The #1 open-source alternative to OpenAI Skydive. Talk, it clicks.」——不绑模型：OpenAI、Anthropic、Gemini、OpenRouter、本地 Ollama 都行，也能用你已登录的 ChatGPT 计划（经 Codex CLI，无需 API key）。
- **给 agent 当眼睛和手：** 自带 MCP server，Claude Code / Codex / Cursor 可以看它的屏幕、派任务、发命令——所以它既是桌面 agent，也是其他 agent 的执行层。

## 详细功能描述

Freefall 是语音+屏幕 agent：持续流式传输你的屏幕和语音，边听边动手；快速判断（这话是不是对我说的、这步做完没、这个动作危不危险）交给一个快的决策模型，大模型只负责规划。

- **四种模式：** Dry-run（只规划、指出会点哪、绝不点）、Background（在别的 App 里干活，你的指针不动）、Drive（直接接管）、Guide（只讲解、指路、画线，永不动手）。
- **任意模型：** 一个 `vendor:model` 字符串选规划模型；无厂商 SDK，每个适配器都是薄 HTTP 客户端。首次启动按公开基准自动选通过全部安全检查的最佳模型。
- **快在哪：** 屏幕只发变化的帧（降采样、带时间戳）；规划模型逐行写命令（click / type / press / drag / scroll），每行写完立刻执行；「scroll down」「next tab」「open Safari」等即时命令不走模型，README 实测约 23ms（p50，M1 Pro 离线基准）。
- **安全门：** 每条命令都过 safety gate；发送、删除、付款、输密码前先问你；Esc 连按两次全部停下，动鼠标键盘即暂停（Background 模式除外）。CLI 默认 dry-run。
- **隐私选项：** 语音可全程留在本机（本地 Whisper，`--stt whisper-local`）；Live 模式有 Private 模式只采一个 App；无遥测。注意：用云端模型时，运行期间整屏和语音会发给你选的服务商——README 有专节说明，选本地模型则不出机器。
- **Live 模式（预览）：** 一个实时多模态模型持续听你说、看屏幕、边说边用工具动手（Gemini Live 默认，OpenAI Realtime 可选）。
- **MCP server：** `freefall mcp` 让 Claude Code / Codex / Cursor 观察屏幕、启动任务、发送命令，全部走同一道安全门。

## 典型应用场景

1. **重复点选填表：** 按住 ⌃Space 说一句「在浏览器里搜 Jev」，它自己找搜索框、打字、回车。
2. **不会操作某个 App：** Guide 模式只指路讲解不点，跟着它学一遍。
3. **边干活边派活：** Background 模式在另一个 App 里整理文件/查资料，你的指针和当前窗口不受影响。
4. **给 coding agent 装眼睛和手：** Claude Code 经 MCP 看真实屏幕、验证 UI 改动是否真的生效。
5. **先试后信：** Dry-run 在你的真实屏幕上规划每一步并指出落点，确认靠谱再切 Drive。

## 架构说明

README 有架构图（assets/freefall-feature-how-it-works.png）与 Mermaid 流程图。按仓库原文：

```
屏幕流（只发变化帧） ──▶ 规划模型（逐行写命令）──▶ 安全门 ──▶ 执行器（鼠标键盘）──▶ 你的电脑
语音（部分转写）    ──▶ 决策模型（对我说的？做完没？危险吗？）──▶ 安全门
新帧持续回流；Esc 两次全停，动鼠标/键盘暂停
```

- **客户端：** macOS 原生菜单栏 App（Swift，macOS 14+ Apple 芯片）；Windows MSI 与 Linux AppImage 为预览版。
- **大脑（brain）：** Python 服务（`freefall serve`，本地 WebSocket），跑规划模型、决策模型、安全门与任务列表；App 自动拉起。
- **决策层：** OpenAI Decisions、任意服务商结构化输出、TypeSafe，或离线启发式。
- **可观测：** 每个动作记录观察/传输/推理/派发/App 响应/反馈六个时钟到本地 JSONL，`freefall replay` 出表、`freefall bench` 测延迟。

## 安装 / 使用方式

- Mac：从仓库 Releases 下载 DMG（macOS 14+、Apple 芯片；Intel Mac 不支持）。App 尚未用 Apple Developer ID 签名，首次打开需在「系统设置 > 隐私与安全性」点「仍要打开」。
- Windows / Linux：Releases 页有 MSI（未签名）与 AppImage，均为预览版。
- 首次启动：先跑无模型无权限的演示 dry-run，再依次授予屏幕录制、辅助功能、麦克风权限，选模型并粘贴 key（存登录钥匙串）；没 key 可选 Demo（脚本模型）或 Local（本机 Ollama）。
- 日常使用：按住 ⌃Space 说话，松开即执行；或点菜单栏图标打字。源码构建与 CLI 用法见仓库 README。

## 热度数据来源

- GitHub API 实测（2026-12-22）：walidboulanouar/freefall 38,543 stars、6,494 forks、MIT，创建于 2026-12-15，最新推送 2026-12-21。
- Skill Tastemakers 日报（2026-12-20）：35,777 星、一周 +24,484 星，技能类周涨幅第一；v0.3.0 于该周发布。
- GitHub README 实读（2026-12-22）：四种模式、任意模型、MCP server、安全门、即时命令约 23ms 基准、安装与权限说明。

## 抖音文案
- 标题：说话它就点，7天3.8万星
- 正文：Freefall 是开源语音屏幕 agent：按住快捷键说话，它看屏幕自己点击打字，你话没说完它已开工。任意模型都能驱动，还能给 Claude Code 当眼睛和手。12月15日建仓，一周38,543星。源码在 walidboulanouar/freefall。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #电脑自动化
- 发布由用户手动操作。

## YouTube 文案
- Title: Talk, It Clicks: 38K Stars in 7 Days
- Description: Freefall is an open-source voice and screen agent: hold a shortcut, talk, and it clicks and types on your desktop while you are still speaking — with any model, plus an MCP server so Claude Code can use it as eyes and hands. Created Dec 15, already 38,543 stars. Source: walidboulanouar/freefall.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ComputerUse

## 视频与发布

- X：https://x.com/ITopSkills/status/2135188962272477493
- 抖音：由作者手动发布
- YouTube：https://www.youtube.com/watch?v=R-qyZgIslDI（视频文件不随仓库分发）

*本页内容来自 2026-12-22 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-22）实测，星数会持续增长，请以仓库页面实时数据为准。第 60 期，2026-10-24 首期起连续 60 天。*
