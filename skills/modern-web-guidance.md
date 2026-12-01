# 第 23 期 · Modern Web Guidance（2026-11-15）

**源码仓库：** https://github.com/GoogleChrome/modern-web-guidance-src
**分类：** 官方合集与专项
**推荐日期：** 2026-11-15

**一句话定位：** Google Chrome 团队牵头的 agent skill——把 250 个现代 Web 平台特性的专家写法 + 浏览器兼容数据直接喂给编码 agent，让它别再用几年前的老写法写前端。

> 说明：Modern Web Guidance 建仓于 2026-01-27，并非本周新发布；但它 11 月 12 日登上 GitHub Trending 日榜第 3，v7.0.2 于 11 月 3 日发布，仓库 11 月 14 日仍在推送更新，是近两周最热的 agent skill 之一，按规则选近两周最热的推荐。往期 22 期中没有“Web 平台新特性指导”类 skill，不重复。

## 为什么选它

- **星数（GitHub 仓库页实测，2026-11-15 00:56 UTC）：源码仓 6,061 stars、403 forks；分发仓 15,251 stars、553 forks**；代码 Apache-2.0，指南内容 CC-BY 4.0；建仓 2026-01-27，1,612 次提交。
- **本周正在冲榜：** 2026-11-12 GitHub Trending 日榜第 3（luongnv.com 当日 digest）；v7.0.2 发布于 2026-11-03，v7.0.1 发布于 2026-10-21，v7.0.0 发布于 2026-10-10；仓库最后推送 2026-11-14。
- **实测数据，不是口号（README “Evals” 快照，2026-11-08）：** Claude Code（opus-5-5）215 任务 / 1,801 检查点，通过率 **57% → 88%（+31pp）**；Codex（gpt-6.1-sol）**54% → 82%（+28pp）**；Antigravity（gemini-4-argon）**58% → 94%（+36pp）**。11 月 2 / 4 / 6 / 8 日四轮 eval，提升稳定在 +27 ~ +36pp。
- **出品方分量：** README 原文——由 Google Chrome、Microsoft Edge、Mozilla Firefox、MDN 四方团队与 Web 开发社区共同维护（Stewarded by the Google Chrome, Microsoft Edge, Mozilla Firefox, and MDN teams）。
- **选它而非本周其他热门的原因：** obra/superpowers（31.7 万星）本周也在榜，但它是 2025 年 10 月的老仓库，且“开发方法论”路线与第 15 期 mattpocock/skills、第 19 期 anthropics/skills、第 22 期 EGM 的流程规约角度重叠；addyosmani/agent-skills（11.5 万星）第 21、22 期已评估过、暂不重复。Modern Web Guidance 是系列里第一个“Web 平台知识库”型 skill，角度全新。

## 详细功能描述

Modern Web Guidance 解决的核心问题是：**LLM 训练数据里全是老代码**。编码 agent 默认用过时写法：为弹窗、动效、表单验证手写一堆 JS，其实浏览器早有原生高性能方案；即使模型知道某个 API 存在，也缺少生产级写法的密度，写出来的代码能跑但不现代、不好维护。

- **250 个现代 Web 特性指南：** CSS & Layout 140 个、HTML & DOM 36 个、JavaScript & APIs 74 个，覆盖近几年到最前沿的 Web 平台能力：View Transitions、容器查询、Popover API、Anchor Positioning、滚动驱动动画、`:user-invalid` 表单验证、Passkey、WebMCP、浏览器内置 AI（原生翻译 / 摘要 / 语言检测）等。每个指南含专家写法、坑点（gotchas）、轻量降级方案和 Baseline 浏览器兼容数据。
- **三步工作流（README “How It Works”）：** ① agent 接到相关任务时激活 `modern-web-guidance` skill；② 本地语义搜索——`modern-web-guidance search "<query>"`，用离线 embedding 模型 + BM25 搜索引擎匹配最相关指南，**零网络调用、零 API key**；③ 取回指南——`modern-web-guidance retrieve <guide-id>`，把目标代码模式、坑点和降级方案插进 agent 上下文。
- **legacy-scan 一键扫老写法：** `npx modern-web-guidance@latest legacy-scan .` 扫描整个代码库，找出还在用的 legacy 模式并给出可现代化的清单。
- **安全采用（Safe Adoption）：** 区分纯加法增强（旧浏览器静默忽略即可）与关键行为（写 <50 行轻量降级，不用重型 polyfill）；用 Baseline 项目的实时兼容数据动态适配；Origin Trial API 与易变特性（近 3 个月内单引擎新特性）默认只搜不取，需开发者在 `.mwgrc` 里明确解锁，避免 agent 擅自用不稳定 API。
- **两个 skill 包（`install --choose` 可选装）：** `modern-web-guidance`（约 205 tokens，现代浏览器 API / 布局 / 性能综合指导）、`chrome-extensions`（约 175 tokens，Manifest V3、后台 worker、扩展 API、Chrome Web Store 上架）。
- **拿 eval 说话的校验体系：** 闭环验证流水线——专家指南 → 真实 Web 应用（daily-grind、devtools-times）上的模拟开发任务 + Playwright 评分器（源码模式、计算样式、运行时 DOM、无障碍状态）→ 金标准解必须 100% 通过、未改基线必须 0% 通过的自愈校准 → 有指导 / 无指导的端到端 agent 对比；模型已会的内容会被剪掉，只保留能带来提升的指导。
- **隐私：** CLI 完全离线工作；Google 只收集匿名用量（安装量、调用 agent 名、检索的指南 ID、搜索词），不收集原始 prompt；`DISABLE_TELEMETRY=1` 可退出。
- **注意（README 原文）：** Anthropic 于 10 月 12 日停止更新 `claude-plugins-official` 市场里的第三方插件，旧市场安装会停留在 v0.0.194，应改用 `googlechrome` 市场安装以获得更新。

## 典型应用场景

1. **弹窗 / 抽屉 / 提示条不用手写状态机：** 让 agent 用 Popover API + Anchor Positioning + top-layer 入场动画实现，原生自带无障碍与焦点管理，少写几十行 JS。
2. **页面动效升级：** 滚动驱动动画、跨文档 View Transitions、`@starting-style` 入场过渡，替代重型动效库，动画跑在合成器上更流畅。
3. **老项目现代化大扫除：** 跑一次 `legacy-scan` 扫整个仓库，列出可替换的 legacy 写法清单，再按指南逐个改掉。
4. **表单与验证原生搞定：** `:user-invalid`、field-sizing、invoker commands、声明式 dialog/popover 控制，少写 JS、少出无障碍 bug。
5. **给 agent 接浏览器内置 AI：** 用浏览器端原生翻译 / 摘要 / 语言检测 API 做功能，不用再调外部服务、不用传用户数据出设备。

## 架构说明

仓库 README 本身没有架构图或流程图（只有 eval 流水线文字框图），因此本报告不附仓库架构图。架构按 README 的 “How It Works”“Evals”“Available Skill Packs”章节转写为文字：

- **内容层（`guides/` + `features/` + `skills-src/`）：** 250 个专家指南与特性索引，skill 定义源文件；指南内容 CC-BY 4.0，部分源自 MDN / W3C / WHATWG / IETF 规范文档。
- **检索层（`src/` + `bin/` CLI）：** npm 包 `modern-web-guidance`，自包含、零外部依赖；内置离线 embedding 模型 + BM25 搜索引擎，search / retrieve 全程本地、无网络调用。
- **分发层：** 生成的 skill 包（`.agents/skills`）、npm（`npx modern-web-guidance@latest install` 交互向导）、`npx skills add`、GitHub CLI（`gh skill install`）、Claude Code / Codex / Copilot / Antigravity / Grok / Kimi 各家插件市场。
- **校验层（evals + Eval Dashboard）：** 模拟开发任务 + Playwright 评分器 + 校准循环 + 有/无指导端到端对比，公开仪表盘在 googlechrome.github.io。
- **配置层（`.mwgrc`）：** Origin Trial 与易变特性的解锁开关，可提交进仓库与团队共享。
- **端到端数据流：**

```
用户任务 ──▶ skill 激活 ──▶ 本地语义搜索（离线 embedding + BM25）
                              │
                              ▼
                        retrieve 指南（写法 + 坑点 + 降级 + Baseline 兼容数据）
                              │
                              ▼
                        agent 按指南写代码（原生 API 优先）
                              │
                              ▼
                 eval 闭环：Playwright 评分器校验 → 指南持续校准
```

## 安装 / 使用方式

```bash
# 交互向导安装（推荐）：
npx modern-web-guidance@latest install

# 不安装，先试用：
npx modern-web-guidance@latest search "animate a dialog modal backdrop"
npx modern-web-guidance@latest retrieve "animate-to-from-top-layer"
npx modern-web-guidance@latest legacy-scan .

# 其他安装方式：
npx skills add GoogleChrome/modern-web-guidance
gh skill install GoogleChrome/modern-web-guidance

# Claude Code 插件（用 googlechrome 市场，别用已停更的 claude-plugins-official）：
/plugin marketplace add GoogleChrome/modern-web-guidance
/plugin install modern-web-guidance@googlechrome

# Codex：
codex plugin marketplace add GoogleChrome/modern-web-guidance
codex plugin add modern-web-guidance@googlechrome

# Antigravity：
agy plugin install https://github.com/GoogleChrome/modern-web-guidance

# 更新：
npx modern-web-guidance@latest update
```

- **注意：** 实验性 Origin Trial API 与易变特性默认不上手，需 `.mwgrc` 里 `"allowOriginTrials": true` / `"allowVolatileFeatures": true` 明确解锁；CLI 完全离线工作，`DISABLE_TELEMETRY=1` 可关闭匿名用量统计。

---

## 源码与相关链接

- 源码仓库：https://github.com/GoogleChrome/modern-web-guidance-src
- 分发仓库：https://github.com/GoogleChrome/modern-web-guidance
- 官方文档：https://developer.chrome.com/docs/modern-web-guidance
- Eval Dashboard：https://googlechrome.github.io/modern-web-guidance-src/
- 指南目录（250 个指南，按 CSS / HTML / JS / 表单 / 无障碍等分类）：https://github.com/GoogleChrome/modern-web-guidance-src/tree/main/guides
- 许可证：代码 Apache-2.0，指南内容 CC-BY 4.0（仓库页实测，2026-11-15）
- 语言：TypeScript CLI + Markdown 指南；npm 包自包含、零外部依赖

## 抖音文案

- 标题：AI 写前端还在用 5 年前的老写法？Chrome 出手了
- 正文：Google Chrome 出品的 Modern Web Guidance，250 个现代 Web 特性指南直接喂给编码 agent，弹窗、动效、表单全用浏览器原生能力，实测 Claude Code 通过率 57% 涨到 88%。源码：github.com/GoogleChrome/modern-web-guidance-src。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Chrome #ClaudeCode

## YouTube 文案

- Title: Your AI Writes Frontend Like It's 2019. Chrome Fixed That | Top Skills Daily Ep. 23
- Description: Google Chrome's Modern Web Guidance feeds your coding agent 250 expert guides on modern web platform features — Popover, View Transitions, Anchor Positioning — so it stops reaching for legacy patterns. Eval results (Nov 8): Claude Code 57% → 88%. Source code: github.com/GoogleChrome/modern-web-guidance-src
- Tags: #TopSkillsDaily #AIAgent #OpenSource #Chrome #ClaudeCode

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2121777738277343463)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-15）实测，星数会持续增长，请以仓库页面实时数据为准。*
