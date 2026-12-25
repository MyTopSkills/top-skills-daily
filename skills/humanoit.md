# 第 62 期 · Humanoit（2026-12-24）

**源码仓库：** https://github.com/azakhary/humanoit
**分类：** 设计与 UI
**推荐日期：** 2026-12-24

**一句话定位：** 不用装 Unreal，一个浏览器标签页就能捏完整个人——Humanoit 是开源 3D 角色编辑器，雕身体脸型、梳头发、做衣服、摆动画，还带 12 个 agent skills 和本地 MCP，让 AI 助手直接进编辑器帮你拟合角色。


**出品方：** Avetis Zakharyan（azakhary，一人开发）
**许可证：** MIT（代码与文档；角色模型/贴图等第三方素材另有条款，分享或导出前须查 LICENSES.md）

## 为什么选它

- **新到离谱、热得发烫：** GitHub API 实测（2026-12-24）：仓库 2026-12-15 才创建，9 天 **7,234 stars**、1,064 forks。HotSkills.dev 本周上升榜（2026-12-23 更新、实读）排 **第 1**，7 天 **+579.5%**，把第 61 期 Cinetic（+391.7%）和第 55 期 Popost（+236.1%）都压在后面。
- **X 上先爆的：** 作者 12 月 16 日在 X 发开源演示（76 秒实录），12 月 18 日的 1.1 版帖子到 12 月 20 日已有 **875,680 次浏览、7,148 赞、5,711 收藏**（EPTA 统计实读）；1.2 版 12 月 20 日发布，新增给 AI agent 的 wizard 工作流。
- **不是噱头：** README 原话把三套专业工作流装进一个标签页——MetaHuman Creator 的身体/脸部控制、Ornatrix 的发丝梳理、Marvelous Designer 的版型做衣；「One character. One project. One editor.」

## 详细功能描述

Humanoit 是跑在桌面 Chrome / Edge 里的开源 3D 角色编辑器（Three.js），在线版 humanoit.dev 可直接打开，也可本地跑：

- **雕身体和脸：** Body → Params 捏比例、Face → Sculpt 拖标记点改鼻尖/下巴，Expression → Smile 立刻验表情；眼睛能跟随光标（README 顶部动图）。
- **梳头发：** 发丝级梳理——选发型、进 Strands 用 Tint 笔刷给一绺头发挑染、修剪单根发束。
- **做衣服：** Clothing 库里加单品，在 Pattern 里改 2D 版型面板、缝合后模拟布料垂坠；改了身材比例再回来查合身度，不用在几个软件间倒文件。
- **摆动画：** Animation → Library 播放 Idle 等动作，暂停「Keep this frame」继续改姿势；手部姿势、测量工具（腕到指尖链长等）都有。
- **12 个 agent skills：** `skills/` 下 humanoit-wizard（总协调）、body、face、hair、clothing、anime、fitting、feet、hands、smoothing、stylization、tripo 各一个 SKILL.md，教 agent 按参考图/照片/测量数据拟合可编辑的身体、脸、发型与服装。
- **MCP 进编辑器：** 本地 Companion 带 MCP server，配对后 AI 助手能在你批准的权限内检查服装、给衣服染色、按 wizard 流程分工拟合；每件衣服、鞋、配饰拟合完都要等你单独 Approve / Reject，控制权限可随时撤销。
- **导出齐全：** 可编辑工程 `.humanoit`、带骨骼 GLB、动画骨骼 GLB、OBJ 曲面模型、测量 CSV、视口 PNG。

## 典型应用场景

1. **独立游戏角色：** 捏好角色导出带骨骼 GLB / 动画骨骼，直接进游戏引擎，不用先装 Unreal 学 MetaHuman。
2. **3D 短视频主角：** 做一个可编辑的固定角色，换装、换发型、摆姿势都改工程文件，不用每期重新生成。
3. **按照片/设定图拟合：** 给 wizard 参考图和简报，agent 分工拟合身体、头、头发、衣服，你逐件审批。
4. **动漫风角色：** Explore Templates → Anime，身体和脸分开套用、配设定图、换渲染器。
5. **服装原型：** 画版型、缝面板、看垂坠，改比例后复查合身，再决定要不要打样。

## 架构说明

仓库 `docs/browser-and-mcp.md` 有官方 mermaid 架构图，要点如下：

```
静态 HTTPS 站点 → 浏览器编辑器（Three.js）
编辑器 ↔ 项目文件夹（.humanoit 工程，你选位置）
编辑器 ↔ Companion（本地原生工具：布料模拟、求解器、语音模型）
编辑器 ↔ MCP server（配对的 loopback WebSocket）
MCP server ↔ 本地 AI 客户端（MCP over stdio）
Companion → 外部服务（Google / Tripo，仅显式 AI 请求时）
```

- **权威在编辑器：** 配对后 MCP bridge 向已认证的标签页要工具目录与 JSON schema，标签页校验输入输出并执行控制/截图/项目权限；目录不跑功能代码。
- **本地优先：** 项目文件、角色数据都在你机器上；首次使用浏览器下载约 83 MB 角色数据；布料模拟等原生工具走 Companion。
- **技能包：** `skills/` 12 个 SKILL.md 与编辑器解耦，wizard 指南同时以 `humanoit://wizard` 资源形式随 MCP 提供，离线可用。

## 安装 / 使用方式

- 在线试：桌面 Chrome / Edge 打开 https://humanoit.dev/ ，选 New Project（Petite 模板）即可开始。
- 本地跑（Node.js 22.12+）：`npm ci` → `npm run setup:local`（选角色文件保存位置、确认发布者条款）→ `npm run dev`，打开 localhost:5848 选 New Project。
- 接 AI 助手：装好 Companion 后，在编辑器 Settings → Integrations → AI assistant (MCP) 勾选 Allow editor control、点 Enable MCP，把 Copy instructions 的配对行贴给可信的本地 MCP 助手；或用 Open wizard 丢参考图、写简报，Copy LLM instructions 交给助手跑拟合流程。
- 注意：代码 MIT，但角色模型、骨骼、贴图等素材有各自条款（LICENSES.md），商用/分享导出前先查；可选的 Nano Banana / Tripo 高保真流程会产生外部 API 费用，启用前编辑器会明示。

## 热度数据来源

- GitHub API 实测（2026-12-24）：azakhary/humanoit 7,234 stars、1,064 forks、MIT，创建于 2026-12-15，最新推送 2026-12-23，主页 humanoit.dev。
- HotSkills.dev 上升榜（hotskillsdev/awesome-agent-skills，2026-12-23 更新、2026-12-24 实读）：本周上升第 1，7 天 +579.5%，约 7k 星（榜单时点）。
- EPTA 对作者 @azakhary 12 月 18 日 Humanoit 1.1 帖的统计（截至 2026-12-20）：875,680 浏览、7,148 赞、355 转发、5,711 收藏。
- GitHub README 与 docs/browser-and-mcp.md、skills/*/SKILL.md 实读（2026-12-24）：三套工作流、导出表、本地运行命令、12 个 skills 名单、MCP 配对与审批流程、许可说明。

## 抖音文案
- 标题：不用装 Unreal，也能捏 3D 人
- 正文：Humanoit 是开源 3D 角色编辑器：一个浏览器标签页里雕身体脸型、梳头发、做衣服、摆动画，还带 12 个 agent skills 和 MCP，AI 助手能进编辑器帮你拟合。12 月 15 日建仓，9 天 7,234 星、本周上升榜第 1。源码在 azakhary/humanoit。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #3D建模
- 发布由用户手动操作。

## YouTube 文案
- Title: Sculpt 3D People in a Browser Tab: 7,234 Stars in 9 Days
- Description: Humanoit is an open-source 3D character editor in your browser: sculpt body and face, groom hair strands, pattern and sew clothes, animate — plus 12 agent skills and a local MCP bridge so your AI assistant can fit characters with your approval. 7,234 stars in 9 days, No.1 on the HotSkills rising chart. Source: azakhary/humanoit.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #3D

## 视频与发布

- X：https://x.com/ITopSkills/status/2135905131099258890
- 抖音：由作者手动发布
- YouTube：https://www.youtube.com/watch?v=g4ob2MGmIf0（视频文件不随仓库分发）

*本页内容来自 2026-12-24 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-24）实测，星数会持续增长，请以仓库页面实时数据为准。第 62 期，2026-10-24 首期起连续 62 天。*
