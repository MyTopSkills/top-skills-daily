# 第 65 期 · blender-anything（2026-12-27）

**源码仓库：** https://github.com/TiElixir/blender-anything
**分类：** 其他
**推荐日期：** 2026-12-27

**一句话定位：** 手机拍一圈，房间按真实尺寸进 Blender——一个先测量、再建模、猜的地方明说的 AI Skill 神器，12 月 16 日发布，11 天 2,457 星。

**源码仓库：** https://github.com/TiElixir/blender-anything
**出品方：** TiElixir（个人开源项目，与 Blender Foundation 无关联）
**分类：** 其他
**许可证：** MIT

## 为什么选它

- **新 + 热：** GitHub 仓库页实测（2026-12-27）：**2,457 stars**、209 forks，创建于 2026-12-16；HotSkills 本周涨幅榜（2026-12-26 更新）第 3，7 天 +137.6%。
- **打法反 AI 套路：** 不是一句话生成 3D，而是先逐帧标记、求解相机与墙面、量出实寸，再写 Python 在 Blender 里建普通几何体；每个物件标注 measured / estimated / guessed（量过的 / 估的 / 猜的）。
- **有实测精度：** 官方两个合成测试场景（真值已知）：24/24 台相机全部解出，典型位置误差夜房间 0.8 cm、庭院 1.6 cm；真实 33 秒片段 38 帧解出 32 帧，房间尺寸与手工精修解相差约 5% 以内（均为作者自测，README 明说合成测试比真实素材干净）。
- **X 无相关讨论：** 2026-12-27 检索 X 未找到主题相关原帖（讨论主要在 Reddit / 博客），本期视频用官方案例数据，未嵌入 X 录屏，如实记录。

## 详细功能描述

给 coding agent 一段真实地点的手机视频，它算出相机每帧在哪、量出场景、在 Blender 里重建、匹配光线，并告诉你哪些是量出来的、哪些是猜的：

- **解出的相机：** 每个标记帧的手机位置，与墙、地面、屋顶、物件一起求解，场景内相机沿你的拍摄路径走。
- **真实尺寸：** 全部以米为单位，用地砖、砖块或一个已知门高定标（示例：60 cm 地砖）。
- **匹配光线：** 拟合手机的曝光变化与镜头辉光，再对着素材校色。
- **证据清单：** 每个物件标 measured / estimated / guessed，有误差的给厘米数；视频没拍到的就是猜测，并明说。
- **交叉验证输入：** 可选扫地机器人户型图截图（作者房间：地图与地砖定标相差约 5% 以内）、手机 LiDAR 扫描、RealityScan 等摄影测量模型。
- **诚实边界：** 不是一键出片，细致房间要 agent 循环一小时以上；树木、地形、水面、人群、镜面玻璃效果差；目前只实测过 Claude Code + Claude Opus 5.5。脚本在本地跑，但 agent 会看到它查看的帧，隐私按模型服务商条款。

核心机制：看（抽帧找光源与已知尺寸）→ 标记（墙角、螺丝、地砖缝在各帧的位置）→ 求解（同时解释所有标记的相机与表面）→ 建模（Python 脚本生成场景）→ 匹配光线 → 对比修正，循环往复。

## 典型应用场景

1. **装修/改造前量房：** 手机绕房间拍一圈，拿到可编辑、带实寸的 Blender 模型，再摆家具试布局。
2. **游戏关卡复刻真实地点：** 街道、庭院、店铺拍成视频，重建成可改几何体当关卡底稿。
3. **影视预演：** 用真实房间的实寸模型 + 同路径相机做镜头预演。
4. **房产/空间存档：** 搬家前把旧居拍下来，留一份能量的 3D 存档。
5. **3D 打印/测量核对：** 物件尺寸带误差标注，量过和猜的一眼分清。

## 架构说明

README 内有 Mermaid 流程图（文字版如下），无单独架构图片文件，故不附图片：

```
Phone video → Mark → Solve ← Known size
Vacuum floor plan / 3D scan -. checks .-> Solve
Solve → Build → Match light → Compare -. fix and repeat .-> Build
```

仓库结构（GitHub 实读）：

```
skills/blender-anything/   SKILL.md 工作流 + 参考文档
.claude-plugin/            Claude Code 插件清单
examples/                  示例场景（如 courtyard 片段）
tests/                     测试
requirements.txt           Python 依赖
```

独立脚本（不用 agent 也能跑）：frames.py 抽帧标记、solve_scene.py 相机/表面求解、measure.py 像素定位与日照、scan.py 扫描清理、fit_look.py 曝光拟合、compare.py 对比图、blender/kit.py 建模套件、blender/render_views.py 渲染。

## 安装 / 使用方式

- 前提：Blender 5、ffmpeg、Python 3.10+。
- Claude Code：`/plugin marketplace add TiElixir/blender-anything` → `/plugin install blender-anything@blender-anything`
- 然后直接说：「用 living-room.mp4 在 Blender 里重建这个房间，地砖 60 cm，floorplan.jpg 是扫地机器人地图。」agent 会把 Python 包装进项目内 .venv。
- 其他能读 SKILL.md 的 agent 可直接用 `skills/blender-anything` 目录（目前只实测 Claude Code）。
- 拍摄建议：走着拍别只转圈、慢一点开灯、画面重叠、带上地面和已知尺寸物、最后回到起点。
- 注意：拍别人家先征得同意；技能会让 agent 去掉人物、替换可读屏幕/信件/车牌。

## 热度数据来源

- GitHub 仓库页实测（2026-12-27）：TiElixir/blender-anything 2,457 stars、209 forks、MIT，创建于 2026-12-16，README 全文实读（精度表、输入表、脚本表、边界说明）。
- 涨幅榜：HotSkills 本周涨幅第 3（2026-12-26 更新，7 天 +137.6%，当时约 2.4k 星）。
- X 讨论：2026-12-27 检索未找到主题相关原帖，记录为『X 无相关讨论』；官方案例为 README 的 33 秒真实房间片段与两个合成测试场景。

## 抖音文案
- 标题：手机拍一圈，房间进Blender
- 正文：blender-anything 是个先量后建的 AI Skill：手机视频丢给它，地砖 60 厘米定标，逐帧算相机位置，房间按真实尺寸重建进 Blender，猜的地方还明说。12 月 16 日发布，11 天 2,457 星。源码在 TiElixir/blender-anything。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Blender
- 发布由用户手动操作。

## YouTube 文案
- Title: Phone Video to a Real-Size Blender Room — 2,457 Stars in 11 Days
- Description: blender-anything is an agent skill that measures first and labels its guesses: film a room on your phone, anchor scale with a 60 cm floor tile, and it solves every camera position and rebuilds the room in Blender at real size. Official tests: 24/24 cameras solved, 0.8 cm typical error. Source: TiElixir/blender-anything.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Blender

## 视频与发布

- X：https://x.com/ITopSkills/status/2136993859951378464
- 抖音：由作者手动发布
- YouTube：https://www.youtube.com/watch?v=IRCLYqkJuJ8（英文版视频文件不随仓库分发）

*本页内容来自 2026-12-27 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-27）实测，星数会持续增长，请以仓库页面实时数据为准。第 65 期，2026-10-24 首期起连续 65 天。*
