# 第 11 期 · pixelfx（2026-11-03）

**源码仓库：** https://github.com/patch-gg/pixelfx
**分类：** 设计与 UI
**推荐日期：** 2026-11-03

**一句话定位：** 244 个像素风游戏特效，每一个都是一小段代码画出来的，再加一个 Claude Code 技能，帮你找特效、用特效、导出特效，还能按“起草—渲染—看样张—再改”的流程做出新特效。

## 为什么选它

- **上周才公开的新仓库**：仓库页面显示创建于 **2026-10-30**，到今天只有 4 天。
- **涨得很快**：第三方评测 2026-11-01 记录约 2,000 star；2026-11-03 仓库页面实测 **3,505 stars、474 forks**，两天涨了约 1,500 star（核查期间 GitHub 各处缓存显示 fork 在 471–475 间浮动，仍在快速上涨，录屏截图时显示 475）。
- **换赛道**：第 6–9 期连着四期是设计类 skill，第 10 期是记忆类，这一期换到游戏开发赛道——给独立开发者和游戏 Jam 用的“打击感”工具包，和前面几期不重叠。
- **数据来源与日期**：星数、fork 数、创建时间、许可证均为 2026-11-03 GitHub 仓库页面实测；11 月 1 日约 2,000 star 为 explainx.ai 评测文章记录。

## 详细功能描述

pixelfx 不是一堆 PNG 动画素材，而是一个“用代码画特效”的库 + 一个教 Claude Code 用这个库的技能：

**1. 244 个现成特效，21 个分类**

README 表格列出的分类包括：moves（招式，12 个）、fire（火焰，12 个）、explosions（爆炸，12 个）、water（水，12 个）、ice（冰，10 个）、lightning（闪电，11 个）、sci-fi（科幻，12 个）、melee（近战，12 个）、impacts（命中，11 个）、projectiles（投射物，13 个）、spawn & death（生成与死亡，10 个）、arcane（奥术，12 个）、holy（神圣，10 个）、shadow（暗影，12 个）、status（状态，13 个）、nature（自然，13 个）、weather（天气，12 个）、ui（界面，12 个）、pickups（拾取，11 个）、transitions（转场，10 个）、critters（小生物，12 个）。每个特效都是 `src/fx/<分类>/<名字>.js` 里的一个文件。

**2. 代码画帧：可换色、可镜像、体积小**

每个特效是一个画帧的函数，不是一张图。好处有三点：改 `palette`（深到亮的一组颜色）就能换色——火焰可以烧成蓝色、治疗可以泛粉光，不用改代码；同一份代码在任何帧率下表现一致；不用背一堆精灵表文件，浏览器里直接调用，零依赖（支持 canvas、Phaser、PixiJS、Kaplay、three.js）。

**3. 角色会“表演”，不只是贴一张特效**

61 个带角色的特效和 12 个完整招式都带“表演”时间线：起手（wind-up）→ 命中时冻结一小会儿（freeze）→ 收招（recovery），目标还会受击后仰。用 `createAct` 替代 `createFx` 就能把角色和目标一起播出来；README 的原话是：光有效果像贴纸，真正卖出打击感的是身体的动作。

**4. 技能 + 工具链：找、用、导出、做新的，全包了**

- **找和用**：装好技能后直接说人话，如“给法师大招加个冰霜新星”“做 5 个金币拾取闪光、挑最好的两个给我看”“这下打击感太飘，改得更脆一点”。
- **导出**：`node tools/render.mjs ice/frost-nova --sheet` 导出透明精灵表 + Aseprite 风格 JSON，Godot、Unity、GameMaker、Defold、LÖVE、Bevy 都能导入；`node tools/sheets.mjs` 可以一次导出整个库。
- **做新的**：`node tools/new.mjs arcane/my-spell` 生成起点 → `node tools/render.mjs` 渲染样张（contact sheet）→ `node tools/check.mjs` 查溢出、接缝、未固定随机数、慢帧 → 看样张、改最差的一处、再渲染，循环直到满意。作者的方法来自 Hugo Duprez（Sprite Fusion）的像素特效做法：代码是黏土、相信眼睛、多喂参考。

**5. 底层机制（README“how it works”一节）**

- **两种特效**：纯特效只导出 `draw(p, t, o)`（第 t 秒的帧只由 t 决定，循环无接缝）；模拟类特效导出 `create(o)`，以 120 Hz 步进真实粒子、碎片和光照，火花弹跳、烟雾翻滚在任何帧率下都一致。
- **两个缓冲区**：`color` 管像素（不透明、抖动或半透明），`light` 管叠加辉光，最后叠上去——热的东西看起来热，靠的就是 light 层。
- **全部固定种子**：所有随机数都来自特效自己的种子，第 40 帧每次渲染都一样，agent 可以渲染出来自己检查。
- **局部空间 + 骨架**：特效在自己的原点周围画，由调用者摆放、镜像、旋转；带角色的特效画在一个 24×38 的标准假人身上，假人是一副 3D 骨架（固定骨长、骨盆—脊柱—肩膀），按 12 fps 的步进摆姿势、粒子全速跑，像手绘精灵的节奏。

**照实说的局限**：仓库才 4 天，没有长期稳定性记录，API 可能还会变，重要项目建议锁定某个 commit 再用；画在角色身上的特效是按标准假人画的，自己的角色形象不同就要重新生成；Patch Pixel 字体不在 MIT 范围内，打包前先看 NOTICE.md；技能来自新作者的市场，启用前先读一遍 `skills/pixelfx` 和工具脚本（和装任何第三方技能一样）。

## 典型应用场景

1. **独立游戏 / 游戏 Jam 现成打击感**：48 小时 Jam 里没时间一帧帧画爆炸、受击、拾取闪光，直接调库里的现成特效，砍、砸、炸、捡金币的反馈一次给全。
2. **浏览器小游戏快速加反馈**：Phaser / PixiJS / Kaplay 项目里几行代码接一个特效，剑挥出去有冲击闪、落地有尘土、拾取有星星，不用搭素材管线。
3. **给已有游戏换皮、换配色**：同一套特效改 palette 就能从“火焰红”变“寒冰蓝”，做节日活动皮肤或不同阵营的技能配色时不用重画。
4. **Godot / Unity 项目导精灵表**：不走浏览器路线时，用 `--sheet` 导出透明 PNG + JSON，导入自己熟悉的引擎，美术管线不用改。
5. **让 agent 帮你批量做特效变体**：说一句“冰爆做 5 个不同配色让我比一比”，技能走渲染—看样张—再改的循环出变体，人只负责挑，不用自己逐帧调。

## 架构说明

仓库 README 里**没有架构图或流程图**（顶部只有一张特效网格动图和一张假人招式图），故此处不附图片，以下是按 README“how it works”“use one”“acting”“make your own”四节核实的文字架构：

```
你要的效果（人话需求）
        │
        ▼
┌─ 技能层：skills/pixelfx ──────────────────────┐
│  Claude Code 插件 / 技能：找特效、用特效、      │
│  导出精灵表、按样张循环做新特效                │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 调用层：src/core ────────────────────────────┐
│  createFrame / createFx / createAct /          │
│  composite：建帧、建特效、建表演、合成输出      │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 特效层：src/fx/<分类>/<名字>.js ─────────────┐
│  244 个特效文件；纯特效 draw(p,t,o)，          │
│  模拟类 create(o) 以 120 Hz 步进粒子与光照      │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 渲染层：双缓冲区 + 固定种子 ─────────────────┐
│  color 缓冲区画像素，light 缓冲区叠加辉光；    │
│  所有随机数来自特效种子，帧帧可复现；          │
│  24×38 标准假人 + 3D 骨架画角色表演            │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 输出层：两条路 ──────────────────────────────┐
│  ① 浏览器：逐帧画到 canvas（Phaser 等直调）    │
│  ② 其他引擎：tools/render.mjs --sheet 导出     │
│     透明精灵表 + Aseprite 风格 JSON            │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 创作循环：tools/new → render → check ────────┐
│  新特效起草 → 渲染样张 → 检查溢出/接缝/慢帧 →  │
│  看样张改最差处 → 再渲染，直到满意             │
└───────────────────────────────────────────────┘
```

关键思想是“**特效即代码、渲染即验货**”：因为特效是代码不是图片，换色、复现、检查都便宜；又因为渲染结果是确定的，agent 可以自己渲染出来看、自己改，不用靠人眼逐帧验收。

## 安装 / 使用方式

```bash
# 1. 只用库：浏览器游戏直接调
npm i github:patch-gg/pixelfx

# 2. 装成 Claude Code 插件（在 Claude Code 里执行）
/plugin marketplace add patch-gg/pixelfx
/plugin install pixelfx@pixelfx

# 3. 只用技能：把 skills/pixelfx 复制到 ~/.claude/skills/
```

浏览器里用一个特效（README 原例，冰霜新星）：

```js
import { createFrame, clearFrame, createFx, composite } from "pixelfx";
import * as frostNova from "pixelfx/fx/ice/frost-nova";
const fx = createFx(frostNova, { x: 160, y: 140 }); // 还可传 flip、angle、seed、palette、light…
```

导出给其他引擎（README 原例）：

```bash
node tools/render.mjs ice/frost-nova --sheet
```

装好技能后可以直接说（README 原例句）：

```
"Add a frost nova to my mage's ultimate."
"Make five takes on a coin pickup sparkle and show me the best two."
"Export the fire and explosions categories as sprite sheets for Godot."
"This hit effect feels floaty. Make it punchier."
"Give this spell a wind-up and make the enemy react to it."
```

---

*数据核对日期：2026-11-03；星数（3,505）、fork 数（474，核查期间各处显示 471–475 间浮动）、创建时间（2026-10-30）、许可证（MIT）、特效数（244）、分类数（21）均为当日 GitHub 仓库页面实测；2026-11-01 约 2,000 star 为 explainx.ai 评测文章记录；特效分类与数量、调用与导出命令、双缓冲区与 120 Hz 模拟、24×38 假人与 3D 骨架、创作循环命令均为仓库 README 原文；README 中无架构图或流程图，故本期不附图片，架构以文字说明为准。*

---

## 抖音文案

标题：游戏打击感差？244 个特效直接装

正文：pixelfx 不是图片素材，是 244 个用代码画出来的像素特效，火焰爆炸魔法天气全都有，换个配色就能变蓝火，还能导出精灵表给 Godot、Unity 用。10 月 30 日才建仓，11 月 3 日已经 3505 星，源码在 patch-gg/pixelfx，MIT 开源免费。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #游戏开发 #ClaudeCode

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube 文案

Title: Your Hits Feel Weightless? 244 Code-Drawn Effects Fix That

Description: pixelfx isn't image files — it's 244 pixel-art effects drawn by code: fire, explosions, magic, weather, UI and more, recolorable with a palette and exportable as sprite sheets for Godot and Unity. Created Oct 30, 2026, already 3,505 stars on Nov 3. Source: patch-gg/pixelfx, MIT, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #GameDev #ClaudeCode

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-03）实测，星数会持续增长，请以仓库页面实时数据为准。*
