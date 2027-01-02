# 第 70 期 · Cinematic Scroll Websites（2027-01-01）

**源码仓库：** https://github.com/Motionsites-AI/cinematic-scroll
**分类：** 设计与 UI
**推荐日期：** 2027-01-01

**一句话定位：** 滚动就是播放键——免费 Skill 内置 10 个电影式滚动网站设计，给 Claude Code / Codex / Cursor 装上，挑最接近你生意的 1 个，换上你的故事、图片、文案、颜色和字体，就能建出往下滚播放、往回滚倒放的网站。
**出品方：** MotionSites
**许可证：** MIT

## 为什么选它

- **新 + 热：** 2026-12-25T04:56:32Z 建仓，2027-01-01 08:56（Asia/Shanghai）仓库页实测 **676 星 / 91 fork / MIT / 3 commits**；Upstar 本周（12-25–31）agent-skills 涨幅榜第 6；12-27 时第三方记录 288 星，一周多涨到 676。
- **品类新意：** 不是又一个落地页模板，而是把「滚动」本身做成播放键：页面动画双向跟随滚动，往回滚就倒放。
- **X 无相关讨论：** 本次检索未找到火热 X 原帖，视频用官方案例（Emberbun 汉堡拆层、Knitwear 毛线球滚成毛衣等），如实记录。

## 详细功能描述

- 免费 Skill，适用于 Claude Code / Codex / Cursor 等编程 Agent，内置 10 个电影式滚动网站设计，每个设计带完整构建 prompt（滚动动作、时序、排版）。
- 滚动即播放键：汉堡浮起拆成带标签的层再合上进菜单（Emberbun）、镜头扎进旋转浓缩咖啡再出来到咖啡袋（Coffee Spiral）、石磨磨抹茶、毛线球滚成毛衣（Knitwear）、集装箱吊上卡车（Haulpoint）、穿棒球夹克的狐狸走秀（Novu）、浮空苔藓岛（Mossline）等；往回滚倒放。
- 工作流 5 步：Agent 挑最接近你生意的 1 个设计并告知 → 读其完整 prompt → 换成你的故事/图片/文案/颜色/字体 → 用 Skill 内置滚动引擎建站（双向跟随滚动）→ 桌面+手机检查，并列出它编造的内容供替换。

**诚实边界：** 影片需要 Agent 能用的图片/视频工具或自备素材；没有则用代码场景，并给出素材清单。

## 典型应用场景

1. 餐饮/食品品牌：汉堡拆层、咖啡漩涡式产品故事页。
2. 服装/手作品牌：毛线球滚成毛衣，讲清从原料到成品。
3. 物流/工业：集装箱吊上卡车，把流程演出来。
4. 个人 IP/吉祥物：穿棒球夹克的狐狸走秀式自我介绍页。
5. 文旅/自然主题：浮空苔藓岛式沉浸滚动叙事。

## 架构说明

README 无架构图图片，文字流程：

```
用户说清生意/故事 → Agent 从 10 个设计中挑最接近的 1 个并告知
→ 读该设计的完整 prompt（滚动动作/时序/排版）
→ 换入你的故事、图片、文案、颜色、字体
→ Skill 内置滚动引擎建站（动画双向跟随滚动，往回滚倒放）
→ 桌面+手机检查，列出编造内容供替换
```

## 安装 / 使用方式

- Claude Code：`/plugin marketplace add Motionsites-AI/cinematic-scroll`，然后 `/plugin install cinematic-scroll-websites@cinematic-scroll-websites-skill`。
- Claude.ai / 桌面版：下载 release 的 cinematic-scroll-websites.zip，在 Customize → Skills 上传。
- Codex / Cursor：让它 clone 仓库，读 `plugins/cinematic-scroll-websites/skills/cinematic-scroll-websites/SKILL.md` 后照做。
- 或手动复制该文件夹到 `~/.claude/skills/`。

## 热度数据来源

- GitHub 仓库页实测（2027-01-01 08:56 CST）：676 星、91 fork、MIT、3 commits，建仓 2026-12-25T04:56:32Z。
- Upstar 本周（12-25–31）agent-skills 涨幅榜第 6；12-27 时 288 星（第三方记录）；X 未找到火热原帖。

## 抖音文案
- 标题：滚动一下，汉堡拆开了
- 正文：Cinematic Scroll Websites 是个免费建站 AI Skill：内置 10 个电影式滚动网站设计，给 Claude Code / Codex / Cursor 装上，挑最接近你生意的 1 个，换上你的故事、图片和文案就能建站，滚动就是播放键，往回滚还能倒放。圣诞节刚建仓，一周涨到 676 星。源码在 Motionsites-AI/cinematic-scroll。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #网页设计 #建站

## YouTube 文案
- Title: Scrolling Is the Play Button — 676 Stars in a Week
- Description: Cinematic Scroll Websites is a free agent skill for Claude Code, Codex and Cursor with 10 cinematic scroll-driven website designs. Your agent picks the closest one, swaps in your story, images and copy, and builds the site — scroll to play, scroll back to rewind. Source: Motionsites-AI/cinematic-scroll.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #WebDesign #ClaudeCode

## 视频与发布

- X：https://x.com/ITopSkills/status/2138805560606621888
- YouTube：https://www.youtube.com/watch?v=NyejszHVYb4

*本页内容来自 2027-01-01 的每日推荐报告；星数为推荐当日实测。第 70 期，2026-10-24 首期起连续 70 天。*
