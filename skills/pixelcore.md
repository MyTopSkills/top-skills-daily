# 第 48 期 · pixelcore（2026-12-10）

**源码仓库：** https://github.com/xikhar/pixelcore
**分类：** 设计与 UI
**推荐日期：** 2026-12-10

**一句话定位：** 一句话让 agent 画出会发光的像素画——游戏、循环动画、像素海报，都不用一张贴图，全靠算出来的光。

## 为什么选它

- **6 天涨了 2,257 星：** 建仓 2026-12-04，GitHub 仓库页实测（2026-12-10 00:57 UTC）：**2,257 stars、192 forks、3 watchers**，平均每天约 376 星，是近一周新出 skill 里涨得最快的一档。
- **新 + 热双达标：** 12 月 4 日才建仓，12 月 10 日已 2,257 星；当前版本 0.2.0（SKILL.md metadata），1 个 release、2 次提交，作者在冷用 0.1.0 跑通静帧、循环、小游戏、角色表之后才发的修复版，不是空壳仓库。
- **品类新：** 前 47 期有设计类、视频类 skill（第 7 期 baoyu-design、第 8 期 ai-design-skills、第 35 期 rea-video、第 42 期 apple-design-skill、第 47 期 awesome-design-md），但没有一个是"像素画 + 游戏 + 动画"的创作型 skill；它是第一期教 agent 从零"画"像素画而不是"拼"像素画的。
- **方法论 + 引擎一起给：** 不只是提示词：自带一个零依赖 WebGL2 引擎（146 个 ES 模块）+ 15 个 Node 工具 + 画廊实例，README 开头两张 6 秒无缝循环 GIF 就是 agent 用自家引擎从一句话 brief 做出来的。
- **MIT 协议开源，零依赖：** 引擎无 npm 包、无打包器、无 CDN；看效果只要一个支持 WebGL2 的浏览器，跑脚本要 Node.js 22+ 与 Chrome/Chromium。

## 详细功能描述

pixelcore 解决的问题是：AI 生成的像素画常常是"贴出来的"——拿现成素材拼一拼、把光影画死在图上，放大看是模糊的 upscale，动起来是抖动的贴纸。它反过来——**每一帧都从六个基本元素现场拼出来，光是引擎实时算出来的**：深度平面、表面（形状 + 形态 + 材质）、光算子（主光、补光、灯、投射阴影与接触阴影、雾、反射、 gloss、透光、bloom）、运动算子；一帧的画面先算光、再按调色板取色，绝不把阴影画进贴图里。agent 按这套方法工作：从你的输入（一句话、一张照片、一幅画、一段像素画、一张草图、自己游戏的截图、一段视频）出发，先写计划（每个可见物一行：平面 | 形状 | 形态 | 材质 | 光 | 运动），再逐层搭表面、一个算子一个算子地加光、最后加运动；中间有"看图轮次"（look rounds）对照原图检查、有预算时钟管时间，80% 预算时喊 CAPTURE NOW，一次成片交接。

- **一句话核心：** "An Agent Skill for making lit, layered, living pixel art: games, films and seamless loops, stills, posters, UI screens and animated characters, for any subject, from whatever you bring."（做有光、有层次、活着的像素画：游戏、影片、无缝循环、静帧、海报、UI 界面、动画角色；什么主题都行，从你带来的任何东西出发。）
- **六大家族（SKILL.md）：** ① PLANE 平面（深度带、视差、明暗范围、雾占比）；② SHAPE 形状（任意来源的遮罩，边缘故意打碎）；③ FORM 形态（每像素的朝向与在表面上的位置）；④ MATERIAL 材质（色阶、图案、磨损、发光、投射、光属性）；⑤ LIGHT OPERATOR 光算子（每种光一个开关、一个调试视图）；⑥ MOTION OPERATOR 运动算子（任何画好的形状随时间变化的方式）。
- **十条定律：** 一像素 = 一内部像素（整数倍缩放，拒绝模糊 upscale）；不用精灵表、不贴现成图（贴图的光是画死的、没有法线和深度）；光只算不画（albedo 只能是未打光的中间调材质）；每个表面必须同时有形状、形态、材质；深度靠平面（约 70% 平静、30% 细节）；色阶与调色板要装得下光造出来的颜色；用色块集群不用噪点；发光点要少、要小、要是真光源；运动按整像素、按固定 1/60 秒节拍、循环必须严丝合缝；任何尺寸都确定性输出（有种子的随机数，不用 Math.random）。
- **自带引擎（assets/engine/）：** 146 个纯 ES 模块，WebGL2 + Web Audio，零依赖。分层堆叠（每层深度、视差、雾）、一个 `paintSurface(shape, form, material)` 画任意表面、延迟式 2D 光照（两角度定的主光、灯、反弹、投射与烘焙接触阴影、雾、光柱、发射体溢光、沿直线反射、bloom、调色板取色）、人物套件（身体方案与视角、物理、相机、自动驾驶）、UI 套件、合成音效语音、带脚本输入的应用框架；每个默认长度都随画面尺寸缩放。
- **六种交付物，各有一张首页：** still（静帧）、loop（循环）、film（影片）、game（游戏）、character（角色）、ui（界面），另附一张故意做旧的灰色演示场景供拆解，占位符都标着 `REPLACE ME`。
- **15 个 Node 脚本：** `new-project`（--kind still/loop/film/game/character/ui，任意 --size WxH）、`ref`（按交付物只读需要的那节参考）、`serve`、`refkit`（从图片或 brief 出计划、方块图、按材质分区检查、调色板、裁剪、对比）、`round`（一轮看图：预算时钟与结论、带裁剪的帧、待办、NEXT 块；--handover 是唯一交接方式）、`shot`（定稿 PNG、每个光算子一张调试视图、光扫掠）、`record`（逐帧 MP4/GIF，带脚本输入与声音、无缝结论与运动度量）、`look`（风格度量）、`rigid`（背景光检查）、`node-run`（在 Node 里烘焙与步进页面）、`build-single`（打成一个 HTML 文件）、`harness`（无头 Chrome 驱动）、`selftest`。
- **画廊三分法（README 明码标注）：** Engine render（引擎真渲染，640×360 实拍帧）、Made with the engine（agent 用引擎从一句话 brief 做的 6 秒无缝循环：下午阳光玻璃房、黄昏钟楼内部）、Generated（图像模型以引擎渲染为风格参考生成的图，明确说明"不是引擎输出、没有算光"）。
- **它不会做的事：** 不做矢量、3D 或照片级写实（SKILL.md 明确排除）；不依赖任何参考图或图像生成器——只给文字也能出计划；不装 npm 包、不走 CDN。

## 典型应用场景

1. **做一个能玩的像素小游戏：** "480×270 横版过关：正午山坡伐木营，硬阴影，一个可控角色，单个 HTML 文件分享"——agent 从计划到光照到运动一次做完，交出来就是能直接打开玩的页面。
2. **做 6 秒无缝循环当壁纸/社交素材：** "黄昏缆车站的 6 秒无缝循环，车厢在动、灯一盏盏亮起来，给我 MP4 和 GIF"——循环是时间的纯函数，首尾严丝合缝。
3. **做一张像素海报：** "270×480 雾夜采石场升降机，被工作灯照亮"——竖版海报，灯池颜色由引擎算，不会断成色环。
4. **设计一个像素角色：** "一只狐狸小旅人：前、三 quarter、侧、背四视图，加待机与走路循环 GIF"——人物套件出模型表，动作按整像素、固定节拍走。
5. **把自己的照片/草图/游戏截图变成像素画：** "这是我家街道的照片，做一张黎明时分的像素静帧"；"这是我游戏的截图（256×224 俯视角），按这个风格加一间锅炉房"——参考图只被测量、从不被当贴图用。

## 架构说明

README 里没有内嵌的独立架构图文件（架构以"六大家族 + 十条定律 + 引擎 + 脚本 + 画廊"的文字结构呈现）；下面这张调试视图是仓库自带的真实图片（引擎一帧的六个渲染通道：albedo、normal、depth、emissive、light、final），它正是"光是算出来的"最直观的证据：albedo 只是平坦的中间调材质，结构全在 light 视图里。

![一帧的六个渲染通道：albedo、normal、depth、emissive、light、final](https://raw.githubusercontent.com/xikhar/pixelcore/main/skills/pixelcore/assets/gallery/source/render-passes-sheet.png)

- 图片来源：https://github.com/xikhar/pixelcore（README Gallery 一节，2026-12-10 核实）
- 另两张 README 顶部的真实循环（agent 用引擎从一句话 brief 做的 6 秒无缝循环）：
  - 玻璃房下午阳光：https://raw.githubusercontent.com/xikhar/pixelcore/main/skills/pixelcore/assets/gallery/made-with-engine/glasshouse-afternoon-loop.gif
  - 黄昏钟楼内部：https://raw.githubusercontent.com/xikhar/pixelcore/main/skills/pixelcore/assets/gallery/made-with-engine/clocktower-interior-dusk-loop.gif

```
你的输入（一句话 / 照片 / 画 / 像素画 / 草图 / 游戏截图 / 视频片段）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 翻译成计划（references/translate.md）：每个可见物一行            │
│ PLANE | SHAPE | FORM | MATERIAL | LIGHT | MOTION              │
│ 先眯眼分 3–5 个明暗带定平面，再描轮廓、定形态、定材质、找光源、定运动 │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 六大家族拼帧（SKILL.md）                                          │
│ 平面（深度带/视差/雾）→ 形状（遮罩）→ 形态（每像素朝向）            │
│ → 材质（色阶/图案/发光）→ 光算子（主光/灯/阴影/反射/bloom）          │
│ → 运动算子（整像素、1/60 秒节拍、循环严丝合缝）                      │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 引擎算光（assets/engine/，146 个 ES 模块，WebGL2 + Web Audio，零依赖）│
│ 延迟式 2D 光照 + 调色板取色；调试视图：albedo / normal / depth /    │
│ emissive / light / final（light 视图单独成像，结构全在光里）          │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 看图轮次 + 预算时钟（scripts/round.mjs、refkit.mjs）               │
│ 每轮：带裁剪的帧 + 度量 + 剩余时间 + 待办 + NEXT；无预算时默认静帧     │
│ 45 分钟、循环/影片/小游戏 90 分钟；约 80% 预算时 CAPTURE NOW          │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 成片交接（round.mjs --handover，唯一交接方式）                      │
│ record.mjs 出逐帧 MP4/GIF（带脚本输入与声音、无缝结论）；             │
│ build-single.mjs 打成一个 HTML 文件；shot.mjs 出定稿 PNG 与调试视图   │
└──────────────────────────────────────────────────────────────┘
```

- **三层：** 第一层是"方法层"（SKILL.md + references/*.md：六大家族、十条定律、从任意输入到计划的翻译法）；第二层是"引擎层"（assets/engine/：零依赖 WebGL2，算光不画光）；第三层是"工具层"（scripts/：计划、看图、录制、检查、交接的 15 个 Node 工具）。
- **技术栈（README 自述）：** 146 个纯 ES 模块，WebGL2 + Web Audio，无依赖、无 npm 包、无打包器、无 CDN；看效果只需支持 WebGL2 的浏览器；脚本需 Node.js 22+ 与 Chrome/Chromium；ffmpeg 可选（出 MP4/GIF 用，没有就只写 PNG 帧）。
- **信任边界：** 画廊里"Generated"那组图明确标注不是引擎输出、没有算光；参考图只被测量、从不被当贴图；升级只换 engine/ 文件夹、旧项目自带旧引擎；0.2.0 是 0.1.0 冷用四种交付物后的修复版，未删改任何 0.1.0 的脚本参数（CHANGELOG.md）。

## 安装 / 使用方式

```bash
# 1. 安装（一行命令）
npx skills add xikhar/pixelcore            # 装进当前项目
npx skills add xikhar/pixelcore -g         # 装给当前用户，所有项目可用
npx skills add xikhar/pixelcore -a claude-code

# 手动安装：把 skills/pixelcore/ 文件夹拷到 ~/.claude/skills/pixelcore/
# （Claude Code）或你家 agent 的 skills 文件夹（如 .agents/skills/pixelcore/）

# 2. 直接对 agent 说人话（skill 会在像素画、复古视觉、2D 游戏、平台跳跃、
#    像素动画、视差、2D 光照这些话题上自动触发）
#    例："480×270 横版过关：正午山坡伐木营，硬阴影，一个可控角色，单个 HTML 文件分享"
#    例："黄昏缆车站的 6 秒无缝循环，车厢在动、灯亮起来，给我 MP4 和 GIF"

# 3. 自检机器（可选）
node skills/pixelcore/scripts/selftest.mjs
```

- **前置要求：** 看效果：任意支持 WebGL2 的浏览器；跑脚本：Node.js 22+ 与 Chrome/Chromium（自动发现，可用 `CHROME=/path/to/chrome` 指定）；可选 ffmpeg（出 MP4/GIF，没有就只写 PNG 帧）；不装任何东西：无 npm 包、无打包器、无 CDN。
- **使用步骤：** 装 skill → 对 agent 说人话提需求（主题、心情、调色板、尺寸、时长、预算）→ agent 起预算时钟、定交付物（still/loop/film/game/character/ui）、只读该交付物需要的参考 → 出计划 → 首张已打光的帧 → 逐轮看图打磨 → 80% 预算 CAPTURE NOW → 一次成片交接。
- **注意：** 不给预算时默认静帧/UI 约 45 分钟、循环/影片/小游戏约 90 分钟，agent 会先告诉你；升级时重装一次或替换文件夹即可，旧项目自带旧引擎、不受影响。

## 源码与相关链接

- 源码仓库：https://github.com/xikhar/pixelcore
- 作者：xikhar
- 出品方：xikhar（个人作者）
- 许可证：MIT
- 实测参考：GitHub 仓库页 https://github.com/xikhar/pixelcore（2026-12-10 00:57 UTC：2,257 stars、192 forks、3 watchers；建仓 2026-12-04T00:52:37Z；2 commits；当前 commit d6ed15e；1 个 release、1 个 tag；版本 0.2.0，见 skills/pixelcore/SKILL.md metadata）；近 7 天热度：建仓 6 天即 2,257 星，约 376 星/天；状态：持续维护（2026-12-10 当天仍有更新，updated_at 2026-12-10T00:25:01Z）

## 抖音文案

- 标题：像素游戏不用画？一句话就让 AI 生成
- 正文：pixelcore 是个像素画 agent skill：不贴图、不拼素材，光是 WebGL2 引擎实时算出来的，6 天涨了 2,257 星。横版过关、6 秒无缝循环、像素海报都能做，源码在 xikhar/pixelcore。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #像素画
- 发布由用户手动操作。

## YouTube 文案

- Title: Pixel Games Without Drawing a Single Sprite
- Description: pixelcore is an agent skill for pixel art that computes its own light — no sprite sheets, no pasted images. A zero-dependency WebGL2 engine renders games, seamless loops, posters and characters. 2,257 stars in 6 days since Dec 4. Source: xikhar/pixelcore.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #PixelArt
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2130909793946931576)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-10 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-10）实测，星数会持续增长，请以仓库页面实时数据为准。*
