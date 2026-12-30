# 第 68 期 · claymation（2026-12-30）

**源码仓库：** https://github.com/fournarin/claymation
**分类：** 其他
**推荐日期：** 2026-12-30

**一句话定位：** 一句话让 AI 用代码捏出黏土定格动画的神器——不用 3D 模型、不用视频 AI，改一处只动一处，建仓 19 天、两天涨约 40 倍到 1,876 星。
**出品方：** fournarin 发起、社区共同贡献（README 称 built by 36 people）
**分类：** 其他
**许可证：** MIT

## 为什么选它

- **极新 + 暴涨：** 2026-12-11 建仓，至今仅 19 天。12-24 时只有 46 星；three.js 官方 X 账号 12-28 转发演示视频后，Hacker News 帖 "Claymation with Three.js" 冲上首页第一（12-29 上午快照 695 points / 116 comments），12-30 上午仓库页实测 **1,876 星 / 113 fork**，两天约 40 倍。一周百分比增速为 Skill Leaderboard 第一（12-22→12-29 从 46 星涨到 1,611 星）。
- **品类全新：** 往期 67 期没有黏土定格动画类；画面感强、适合短视频，浏览器首页还能免安装手画几笔变活的黏土生物。
- **X 讨论如实记录：** X 有 three.js 官方账号 12-28 转发（322 likes / 21,000 views，Stringers 复盘记录），热度以 Hacker News 为主；本次未取得 X 原帖直链，视频与小红书用官方案例（青蛙跳荷叶、HELLO 黏土字等），未嵌入 X 录屏，不编造链接。
- **最新版本：** v1.7.0 于 12-29 发布，仓库 12-30 仍有推送，迭代很快。

## 详细功能描述

给 Claude Code / Codex / Cursor 等编程 Agent 装上这个 Skill 后，说一句话描述场景，Agent 用 three.js 代码"捏"出黏土场景并渲染成定格动画视频：

- **代码塑形：** signed-distance 形状融合捏出形体，再压出疙瘩与拇指凹痕，蜡质表面 + 纸背景 + 暖灯 + 微距镜头，做出手捏黏土感；表面每帧轻微"爬动"，模拟手工定格的呼吸感。
- **每秒 12 姿态：** 按经典定格动画节奏动画，循环首尾姿态一致、无跳帧。
- **自检修正：** Agent 会看自己渲染的静帧，发现不对之处自己改（官方测试单场景耗时 3–21 分钟，全部测试运行公开、含失败案例）。
- **输出是代码不是视频：** 改一个参数只动那一处、其余画面不动；可实时跑在网页上互动，嵌入示例约 240 KB（含 three.js）。
- **浏览器免安装玩法：** 官网首页画几笔，线条膨胀成黏土生物、睁眼、长出手脚；可加 18 件贴纸（帽子/眼镜/胡子等），放进黏土池塘/浮岛/黏土字母旁，保存成短片或分享链接；手机可用、不上传。
- **导出齐全：** MP4 / WebP / GIF / 静帧（最高 4K）/ GLB（可进 Blender，带定格关键帧）/ OBJ。
- **自带四场景 + 小游戏：** 黏土早餐、热气球+浮岛小屋、青蛙跳荷叶、HELLO 黏土字母+跳动的心，每场景附原始提示词；还有完整小游戏 Pad Hop。社区作品包括 Clay Loot 把 Loot 的 101 件装备全做成黏土+烛光短片。

**诚实边界：** README 自述手和人脸难做；人群、真人脸、城市飞越镜头仍建议视频模型；复杂场景首帧塑形需数秒。需 Node 22.20+，出视频需 ffmpeg。

## 典型应用场景

1. **产品发布循环动画：** 一句话生成黏土风产品 loop，改文案/颜色只动一处。
2. **网页 hero / 落地页：** 代码实时跑在网页上，访客可互动，比视频文件轻。
3. **节日问候与标题字：** HELLO 式黏土字母、任意字母黏土字做片头。
4. **社交媒体短片：** 青蛙跳荷叶式小场景，导出 GIF/MP4 直接发。
5. **3D 工作流衔接：** 导出 GLB 进 Blender 继续加工，带定格关键帧。

## 架构说明

README 无架构图/流程图图片（有演示图与"黏土感三阶段"对比图：光滑形状→压出疙瘩拇指印→蜡质表面+灯光+镜头），文字版流程（仓库实读）：

```
用户一句话 → Agent 按 SKILL.md 写 three.js 场景代码
→ 渲染静帧自检修正（M1 Max 单帧约 0.5 秒，README 数字）
→ 每秒 12 姿态定格动画（表面轻微爬动）
→ 导出 MP4/GIF/GLB 或网页实时播放
```

仓库组成（release 说明 + 目录实读）：

```
skills/claymation/SKILL.md  工作流、黏土感规则、渲染-修正检查清单
claykit.js                  SDF 形状塑形、蜡质材质、拇指凹痕、灯光预设
claypost.js                 移轴微距镜头、暗角、颗粒
claystage.js                浏览器与无头渲染共用舞台
claytext.js                 黏土字母/Logo
clayexport.js               GLB/OBJ 导出
scripts/render.mjs          无头渲染（--still/--mp4/--webp/--gif/--glb）
evals/ gallery/ site/       公开评测（含失败案例）/ 社区作品 / 官网画板
```

## 安装 / 使用方式

- Skill 安装（Claude Code / Codex / Cursor 等）：`npx skills add fournarin/claymation`（需 Node 22.20+，出视频需 ffmpeg；升级 `npx skills update`）
- 用法示例（官方原句）：「A clay cat asleep on a windowsill while rain runs down the glass, as a 6 second loop.」
- 无 Agent 用法：`npm install claymation three@0.162.0`，场景是一个 JS 模块（meta + build + update，update 每秒调用 12 次），`npx claymation bunny.js --mp4` 渲染。
- 免安装先玩：README 链接的官网 fournarin.github.io，浏览器里画几笔变黏土生物。

## 热度数据来源

- GitHub 仓库页实测（2026-12-30 上午）：fournarin/claymation 1,876 stars、113 forks、MIT，创建于 2026-12-11，README 全文实读。
- 涨势：Skill Leaderboard 记 12-22→12-29 一周 46→1,611 星、百分比增速第一；Stringers 复盘记 12-24 仅 46 星、three.js 官方 X 12-28 转发 322 likes / 21,000 views、HN 首页第一；HN 快照 695 points / 116 comments（12-29 上午，AI Frontier Post 记录）。
- X 讨论：有官方转发（中等热度），爆发在 Hacker News；未取得原帖直链，本期用官方案例，如实记录。

## 抖音文案
- 标题：一句话捏出黏土动画
- 正文：claymation 是个黏土定格动画 AI Skill：说一句话，AI 用代码捏出黏土场景、每秒摆 12 个姿势拍成片，不用 3D 模型、不用视频 AI，改一处只动一处。建仓 19 天、两天涨约 40 倍到 1,876 星。源码在 fournarin/claymation。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #定格动画 #黏土动画

## YouTube 文案
- Title: One Sentence Makes a Clay Stop-Motion Film — 40x in Two Days
- Description: claymation is an agent skill that sculpts clay stop-motion scenes in three.js code — no 3D models, no video AI, twelve poses a second, and edits move only what you change. It grew roughly fortyfold in two days to 1,876 stars. Source: fournarin/claymation.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #StopMotion

## 视频与发布

- X：https://x.com/ITopSkills/status/2138079535577145566
- 抖音：由作者手动发布
- YouTube：https://www.youtube.com/watch?v=t_5RpmIoGg0（英文版视频文件不随仓库分发）

*本页内容来自 2026-12-30 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-30）实测，星数会持续增长，请以仓库页面实时数据为准。第 68 期，2026-10-24 首期起连续 68 天。*
