# 第 51 期 · langcore-live2d-studio（2026-12-13）

**源码仓库：** https://github.com/Misakago/langcore-live2d-studio
**分类：** 设计与 UI
**推荐日期：** 2026-12-13

**一句话定位：** 一张设定图拆成 47 层，浏览器里的角色跟着你眨眼转头——零 SDK 的 WebGL2 Live2D 工作台，还附带让 agent 端到端复现的完整 skill。

## 为什么选它

- **本周新仓里涨得最快：** 仓库建于 2026-12-09，GitHub 实测（2026-12-13）：**2,900 stars、330 forks**——4 天涨到近三千星。hez744712-ui 的每周 Skill 精选（2026-12-11）把它列为本周新出现的 Skill 第一名（当时 2,585 星），两天后已到 2,900。
- **已经长出生态：** 创意工坊已收 **23 件社区作品**（X、B 站、GitHub 各路投稿，含 87 层、50 部件的衍生版本）；GitHub 上已出现多个派生仓库（whale-maid、千问大小姐、Muse Live2D 等，均标注 derived from 本仓）。
- **品类新：** 前 50 期有像素画（pixelcore）、视频、设计类 skill，但没有 Live2D / 虚拟形象这一类；它把「一张图 → 会动的角色」整条链做成了可复用的 Agent Skill。
- **不只是演示，skill 是真能复现的：** 内置 `.agents/skills/nb3-live2d-studio/SKILL.md` 是 6 阶段端到端流程 + 4 份模块化技术参考，任何支持 Skill 的 coding agent 读了就能把任意一张设定图复现为 Web Live2D Studio。

## 详细功能描述

langcore-live2d-studio 解决的问题是：做一个会动的 Live2D 角色通常要 Cubism SDK + 专业绑定师，门槛高、还被闭源 SDK 绑住。它的做法是**用 Nano Banana 3 把一张设定图拆成 47 个图层，再用自研的零 SDK WebGL2 引擎在浏览器里驱动**——转头、眨眼、微笑，角色跟着你动。

- **47 层精细拆件：** 每眼 7 层果冻眼结构（眼白 Stencil 蒙版、虹膜、双层高光、星星眼、上下睫毛、双眼皮、微笑闭眼）、6 层 AIUEO + VBridger 口腔、无耳脸模 + 反视差双耳 + 高视差鼻尖、分层刘海/侧发/后发/呆毛、发光机械猫耳、独立双臂、百褶裙摆与垂坠飘带。四轮拆件流程：身体 → 脸与头发并行 → 眼睛，最多生成 21 个角色部件 + 1 张背景。
- **零 SDK 自研 WebGL2 2.5D 引擎**（`src/engine/`）：不依赖闭源 Cubism SDK；4×4 三次贝塞尔曲面变形（FFD）、1D 贝塞尔路径变形、`Body → Neck → Head` 统一前向运动学（大幅转头零头颈错位），以及透眉、透眼、动态刘海额头投影等二次元渲染约定。
- **Physics3 耦合多段摆锤物理：** 10 组耦合摆锤实时驱动刘海、三段侧发/后发、高弹呆毛、机械猫耳、果冻眼高光晃动、外眼角睫毛微颤、百褶裙摆与机能飘带。
- **纯本地隐私面捕：** 离线打包 MediaPipe Face Landmarker（ARKit 52 项信号）+ 逐通道 One-Euro 自适应滤波 + 麦克风音频口型；隐私模式默认开启，隐藏摄像头画面、只渲染暗色面部捕捉点云，数据不出本机。
- **完整 Studio 工作台：** 桌面 + 移动端双 UI（Material Design 3 + Apple HIG 毛玻璃）、5 语言切换（简中/繁中/English/日本語/한국어）、明暗双主题；角色胶囊一键切换（内置 10 个角色 + AI 娘合集 17 套造型）、表情/口型面板、图层独立放大预览（50%–500%、单层 PNG 下载）、快照导出、全息闪卡导出离线 HTML、桌宠模式（Windows 无边框透明浮窗、鼠标穿透）。
- **去中心化扩展包体系：** 任何公开 GitHub 仓库都能通过 `?pkg=owner/repo` 一条链接分享全量角色、配饰、声明式表情/动作/主题包和沙箱插件——无需提 PR、无需 Fork 重新部署；沙箱脚本插件必须经用户显式授权才运行。
- **附带可复用 Agent Skill（nb3-live2d-studio）：** 6 阶段主流程（拆件 → WebGL2 绑定与物理 → Studio UI 与面捕 → 打包部署 → Playwright 视觉验收 → 发布）+ 4 份按需渐进加载的技术参考。把 `.agents/skills/nb3-live2d-studio/` 复制到你的项目，给 agent 一张人设图就能端到端复现。
- **许可证边界要看清：** 源代码 AGPL-3.0（分发/网络服务须提供对应源码）；角色立绘与拆分层素材 CC BY-NC-ND 4.0（非商业、禁演绎商用）；自己绘制并独立绑定的原创角色可按文档核对接单范围。README 还专门点名了两家复用其 Studio 界面做商用的站点，态度很明确。

## 典型应用场景

1. **虚拟主播做自己的 Live2D 形象：** 一张设定图拆 47 层，浏览器里开本地面捕就能播，摄像头画面不出本机。
2. **画师把 OC 变成会动的桌宠：** 桌宠模式透明浮窗 + 鼠标跟随，角色在桌面上陪你写代码。
3. **独立开发者给产品加动态角色：** 零 SDK、100% 离线自包含静态产物，`npm run build` 后丢到 Cloudflare Workers 就能上线。
4. **粉丝二创：** 创意工坊 23 件作品就是现成例子——给喜欢的角色做 42 层、50 部件甚至 87 层的版本，一条 `?pkg=` 链接分享。
5. **前端学 WebGL2 绑定：** 贝塞尔 FFD、Stencil 蒙版、耦合摆锤物理，源码 + skill 参考文档都是现成教材。

## 架构说明

README 里没有内嵌的独立架构图文件（以实机预览 GIF + 核心特性文字结构呈现）；下面按仓库原文讲清它。

```
一张正面全身设定图
        │  Nano Banana 3 四轮拆件（身体 → 脸与头发 → 眼睛）
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 拆件层（47 图层 + rig 数据）                                    │
│ 果冻眼 7 层/眼、口腔 6 层、发丝分层、猫耳、双臂、裙摆飘带；      │
│ pngjs 像素对齐提取，rigkit schema 2 打包（z 序 + 像素枢轴）      │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 引擎层（零 SDK WebGL2，src/engine/）                            │
│ 4×4 贝塞尔 FFD 网格变形 + Stencil 蒙版；Body→Neck→Head 前向     │
│ 运动学；Physics3 10 组耦合摆锤驱动头发/裙摆/飘带                │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 输入层（纯本地）                                               │
│ MediaPipe ARKit 52 面捕 + One-Euro 滤波 + 麦克风口型；          │
│ 隐私模式默认开，只显示捕捉点云；鼠标跟随 / 陀螺仪 / 手动参数     │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 交付层（Studio + 扩展包）                                       │
│ 桌面/移动双 UI、5 语言、角色胶囊、桌宠、全息闪卡导出；          │
│ ?pkg=owner/repo 去中心化扩展包；Cloudflare Workers 静态部署     │
└──────────────────────────────────────────────────────────────┘
```

- **四层：** 拆件层把一张图变成 47 层可动部件；引擎层用 WebGL2 网格变形 + 物理摆锤让它动得自然；输入层在本地把你的表情映射到角色脸上；交付层是能直接玩、能分享、能扩展的工作台。
- **技术栈（README 自述）：** TypeScript + React + Vite；WebGL2 自研引擎；MediaPipe Face Landmarker（离线打包）；构建产物 100% 离线自包含（`base: './'`，零外部 CDN）；Cloudflare Workers Static Assets 部署。
- **Agent Skill 的位置：** nb3-live2d-studio 不是附属文档，而是把上面四层全部封装成 agent 可执行的 6 阶段流程——拆件提示词策略、绑定防错位规范、UI/面捕细节、打包与 Playwright 视觉验收，都有 battle-tested 的参考文件。

## 安装 / 使用方式

```bash
# 方式一：直接玩在线版（免安装）
# https://langcore-live2d-studio.togetherconsider.workers.dev/

# 方式二：本地运行
git clone https://github.com/Misakago/langcore-live2d-studio.git
cd langcore-live2d-studio
npm install
npm run dev

# 构建离线自包含静态产物 / 一键部署 Cloudflare Workers
npm run build
npm run deploy

# 方式三：把 skill 交给你的 agent 做自己的角色
# 复制 .agents/skills/nb3-live2d-studio/ 到你的项目 .agents/skills/
# 给 agent 一张正面全身设定图，让它按 nb3-live2d-studio 执行
```

- **使用步骤：** 打开在线工作台 → 点左上角头像选角色 → 试眨眼、按 W 看线框 → 开面捕（首次授权相机，隐私模式默认开）→ 快照存 PNG 或导出造型。做自己的角色：准备一张正面全身立绘，按四轮拆件流程拆层，或直接让 agent 读 skill 端到端做。
- **注意：** 代码 AGPL-3.0、素材 CC BY-NC-ND 4.0，商用前先看 docs/ASSETS_LICENSE.md；云端朗读会把文本和密钥发给所选服务，用前核对接口地址。

## 源码与相关链接

- 源码仓库：https://github.com/Misakago/langcore-live2d-studio
- 在线工作台：https://langcore-live2d-studio.togetherconsider.workers.dev/
- 作者：Misakago（语核 LangCore）
- 许可证：源代码 GNU AGPL-3.0；角色立绘/拆分层素材 CC BY-NC-ND 4.0；MediaPipe 依赖资产 Apache-2.0
- 实测参考：GitHub 仓库（2026-12-13 实测：2,900 stars、330 forks、48 open issues；建仓 2026-12-09T12:17:22Z；语言 TypeScript）；每周 Skill 精选 2026-12-11 期列为本周新 Skill 第一（2,585 星）；创意工坊 23 件作品（README，2026-12-13 读）

## 抖音文案
- 标题：一张图拆47层，她会跟你眨眼
- 正文：langcore-live2d-studio 把一张设定图拆成 47 层，零 SDK 的 WebGL2 引擎在浏览器里驱动，本地面捕 52 项信号、数据不出本机，还附带让 agent 端到端复现的 skill。12 月 9 日建仓，4 天 2,900 星。源码在 Misakago/langcore-live2d-studio。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Live2D
- 发布由用户手动操作。

## YouTube 文案
- Title: One Drawing, 47 Layers — She Moves With You
- Description: langcore-live2d-studio splits one character sheet into 47 layers and drives her in the browser with a zero-SDK WebGL2 engine: Physics3 pendulums, local ARKit 52 face tracking, 5-language studio UI — plus an agent skill that rebuilds the whole thing end to end. 2,900 stars in 4 days. Source: Misakago/langcore-live2d-studio.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Live2D
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2131922322667835502)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-13 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-13）实测，星数会持续增长，请以仓库页面实时数据为准。*
