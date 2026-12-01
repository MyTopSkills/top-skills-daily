# 第 37 期 · stageshow（2026-11-29）

**源码仓库：** https://github.com/benjitaylor/skills
**分类：** 设计与 UI
**推荐日期：** 2026-11-29

**一句话定位：** X 设计总监把自己做产品演示图的一百个小决定写成了 skill：让 coding agent 做出像真产品一样的假 UI——静态图或带光标的循环小动画，做完自己拍片检查哪里穿帮。

## 为什么选它

- **本周设计类第 1、新血榜首：** Weekly Skill Leaderboard（2026-11-27）设计类第 1 名，评语称它是“本月故事”（the story of the month）——“the person who designs X's actual product wrote down his hundred small decisions so agents can make them too, and the agent *films its own result* to fix what it finds.”
- **一个月 4,262 星，还在涨：** GitHub 仓库页实测（2026-11-29 00:57 UTC）：**4,262 stars、267 forks**；建仓 2026-10-26，3 次提交、2 个 release，当前版本 1.1.1。星数轨迹：11 月 2 日 624 星 → 11 月 7 日约 2,237 星 → 11 月 27 日 4.2K 星；周榜同时记录它 27 小时内被收藏 19,174 次。
- **出品方分量：** 作者 Benji Taylor，X 的设计总负责人（Head of Design，X / SpaceX）；他 10 月 31 日在 benji.org/stageshow 亲自写长文讲清做法与取舍，不是匿名小号。
- **新角度：** 往期设计类 skill（Hallmark、Impeccable、baoyu-design）教 agent“按规则出图”，stageshow 补上的是“品味 + 自检”——先把“假 UI 最容易翻车的 5 种样子”写死，再让 agent 拍下自己的成品逐帧对照、不过关不许交货；这是系列里第一个把“拍片验货”做到 skill 里的设计技能。
- **独立实测背书，不只 README 自说自话：** reposprites.com 2026-11-08 真机实测：完整装上并跑了 10 轮拍片验证，约 1 小时 40 分钟，结论是无 skill 的对照组“连最好的模型也会过度发挥、细节翻车”，有 skill 的版本“更接近作者自己会做的东西”。
- **安装量佐证：** skills.sh 登记 7.2K 次综合安装（corpusiq.io，2026-11-02 统计）。

## 详细功能描述

stageshow 解决的问题是：好模型现在不借助专门 skill 也能做产品演示图，但结果往往“sloppy and heavy-handed”（作者原话）——一眼看去就是 AI 生成的：每行都塞满真字、整个窗口缩进卡片里像截图粘贴、所有元素一样重、配色和产品气质对不上。作者本人手工做这类图“far longer than they should”，因为“a hundred small decisions and every one of them shows”——他把这一百个决定写下来，变成 agent 能执行的 skill。

- **一句话核心：** “It reads as a real product, simplified to what the viewer needs, framed with intent, and every motion has a cause.”（看起来像真产品，只保留观众需要的那部分，构图有意图，每个动作都有原因。）
- **五种翻车样子，先写死再开工：** too much（每行真字、塞得满满当当，细节越多越像生成的）、wireframe（两团灰块加个按钮，缩得太小、认不出是哪个产品）、boxed（整个窗口等比缩进卡片，像截图粘贴）、flat（所有东西同一重量、同一描边卡片，眼睛没处落）、bland（不管 brief 要什么风格，一律灰窗加光标）。解法是：安静灰底上的完整结构、真字只写在故事讲的那几处、其余用占位线、留白、裁切先定好——“Simplify the words, not the context.”
- **七步工作流（大部分质量在写代码前就定了）：** ① Medium and place（静态还是动画、放页面哪、按多大尺寸设计：配文案的 hero 约 720×340、整宽 hero 900–1100、卡片 400×300，演示不小于 320 宽）；② Look（浅色/深色/蓝图/玻璃四种主题 + 强调色/单色 + 保真度 minimal/standard/realistic，可直接映射产品自己的设计 token）；③ Story（3–5 个节拍 + 一个 payoff，10–16 秒，每个光标移动都要能解释）；④ Start from an example（找最近的黄金示例，先拍下来，复制文件夹再改成自己的产品，不从头写）；⑤ The screen（真字通常只留 3–7 个，是“字数预算”不是元素预算）；⑥ Choreograph（Act API：`a.click()` 画出光标按下、`a.set()` 切换场景，元素保持挂载、进出有动画、循环首尾相接）；⑦ Rehearse（先定 poster 帧、拍完整循环、390px 手机宽度也验一遍、逐帧读、对照最近的黄金示例，直到 `--gate` 输出 `rehearsal passed` 才交货）。
- **69 个黄金示例 + 13 个真实产品研究：** 金示例覆盖静态卡片（static-card）、深色 bento（dark-bento）、hero 演示（hero-demo，五节拍、带注释与终端卫星）、AI 对话（ai-chat，问题发出 → Thinking → 答案流式出现）、表单报错、拖拽排序、图表 scrub、表格内编辑、加载骨架、多人协作、订阅流水、手机触摸、Dynamic Island、消息气泡等；产品研究覆盖 Figma、Linear、Slack、Raycast、Finder、Spotify、Notion、Gmail、Google 日历、PowerPoint/Excel、Wikipedia、Telegram、iMessage——只借交互，不借别家产品的身份。
- **可复制的 React 套件（kit/，42 个组件文件）：** Stage（设计尺寸、缩放适配、播放、光标）、Window / Phone（含 LockScreen、Notification）、Keyboard、Thread / Bubble / Stamp / Receipt；动效件 Collapse、Roll、Swap、Count、Connector、Fly、Follow、States、Stream、Popover、Scroll、Camera、Expand；小部件 Bar、Text、Row、Card、Avatar、Button、Tabs、Badge、Chip、Toast、Chart 等。React 18+，不需要第三方动画运行时；各部件自带 CSS，改外观只改 token、不改几何。
- **拍片自检是 skill 的一半：** `film.mjs` 把演示拍成一整张 contact sheet 并报告能量化的毛病；`jumps.mjs` 抓 contact sheet 漏掉的一帧跳变；`layout.mjs` 检查文字与控件是否装得进盒子。作者的原话：agent 越来越会“检查自己的工作”，但通常是读一遍代码或截一张静止图——都看不到中间的动效，而 bug 往往就在中间（一颗 pill 进场时跳了 4px、某一帧全淡出了）。拍片 + 逐帧读才是正路。
- **自带 playground：** `npm install && npm run dev`（需 Node 20.19+），本地打开 stageshow.localhost:1355，可看全部示例、9 种视觉风格、好坏对照对（bad/good teaching pairs），可暂停、重播、慢放、逐帧步进，手机宽度切到 358px、减弱动效看静态帧。
- **作者的打磨方法本身值得学：** 同一个提示词，给两个全新 agent——一个带 skill、一个不带——并排比较；凡是看着不对的地方，他不亲手改输出，而是把毛病写进 skill、从头再跑一轮，“I did this a lot.”

## 典型应用场景

1. **官网 hero 要一段产品演示动画：** “给首页 hero 做个小循环动画：有人把 issue 指派给队友”——agent 按七步走，3–5 个节拍、光标点按、循环首尾相接，成品就是普通 React 组件，直接嵌进页面。
2. **功能卡片网格：** 一张卡片讲一个功能——邮件稍后提醒、日程拖拽改期、图表上 scrub 看每天数值，hover 播放、静止时是一张干净的图。
3. **手机端产品演示：** iPhone 锁屏收到消息 → 点开 → 回复；健身卡片点开变成整屏、滑动归档，手机永远裁出画框、不整机展示。
4. **API 文档配图：** 蓝图风格静态插画，讲清一次 webhook 从服务器到客户、失败一次、重试、被确认的完整旅程。
5. **给投资人/客户的发布物料：** 深色 bento 四宫格、订阅流水（价格飞进账单、MRR 滚动上涨）、仪表盘峰值放大讲解——不用设计师手工逐帧画。

## 架构说明

README 里没有内嵌的架构图（实测 2026-11-29），只有一张示例拼贴图；架构按下述结构转写，未编造图片链接。

```
一句话核心：像真产品、只留观众需要的那部分、构图有意图、每个动作都有原因
        │
        ▼
┌─────────────────────────────────────────────────────────────────┐
│ SKILL.md（149 行）+ 15 篇 references                            │
│  五种翻车样子（too much / wireframe / boxed / flat / bland）     │
│  七步工作流：定尺寸 → 定风格 → 定故事 → 抄黄金示例 → 做屏 → 编排  │
│  → 拍片排练（--gate  verdict: rehearsal passed 才交货）         │
└──────┬──────────────────────┬──────────────────┬────────────────┘
       │ 69 个黄金示例         │ kit/ 42 个组件    │ scripts/ 12 个验证脚本
       │ examples/            │ React 18+，自带   │  film.mjs 拍 contact
       │ hero-demo / ai-chat  │ CSS，无第三方动   │  sheet + 可量化报告
       │ / bento / phone…    │ 画运行时          │  jumps.mjs 抓一帧跳变
       │                      │                   │  layout.mjs 验文字装盒
       ▼                      ▼                   ▼
  playground（Vite，stageshow.localhost:1355）
  全部示例 + 9 种风格 + 好坏对照对，可暂停/慢放/逐帧
       │
       ▼
  成品 = 普通 React 组件（Stage + Window/Phone + Act 脚本）
  a.click() 画光标按下、a.set() 切换场景——是手绘插画，不是浏览器自动化
```

- **两层：** 第一层是“品味层”（SKILL.md + references + 黄金示例）：先把判断写死，质量在写代码前定；第二层是“执行层”（kit + playground + 拍片脚本）：组件只解决手绘容易错的部分（真实几何、逐帧动效、数字滚动），外观留给产品自己的 token。
- **信任边界：** 拍片 `--gate` 是唯一放行关口——contact sheet 看着顺也不够，gate 打印的每一行都是“观众会看到的毛病”，先修 gate 的行，再补静态图；poster 帧（缩略图/截图里唯一会被看到的那帧）必须自己讲得通故事，绝不能是变化中的半帧。
- **可复现：** 作者的验证方法是 A/B 对照——同一提示词、两个全新 agent（带 skill vs 不带），只改 skill、不手改输出；独立实测 reposprites（2026-11-08）用同一方法跑了 10 轮拍片，结论一致。
- **一张提醒（作者自己的保留意见）：** “It's opinionated, though, and a lot of it is just my taste.”——它是 Benji Taylor 个人的品味，不是中立标准；第一版通常仍要几轮反馈才到位，不要指望一次成片。

## 安装 / 使用方式

```bash
# 安装（一条命令，装到任意 agent）
npx skills add benjitaylor/skills --skill stageshow
# 适用：Claude Code、Codex、Gemini、Grok Build 等（--skill 不可省，仓库按 skill 分文件夹）

# 然后提一个小需求：一个交互、一个产品、一个尺寸
# 例：“A small looping demo for our homepage hero: someone assigns an issue to a teammate.”

# 本地 playground（看全部示例与好坏对照）
cd stageshow && npm install && npm run dev
# macOS / Linux 打开 http://stageshow.localhost:1355；Windows 打开 Vite 打印的本地地址

# 拍片自检（--gate 是放行关口）
npm run typecheck
npm run check:css
node scripts/film.mjs '<your URL>' --select '.your-demo' --gate
node scripts/film.mjs '<your URL>' --select '.your-demo' --width 390 --gate   # 手机宽度再验一遍
node scripts/film.mjs '<your URL>' --select '.your-demo' --states --gate

# 在自己项目里用 kit
# 复制 kit/ 进项目：import { Stage, Window, type Act } from './kit'
```

- **前置要求：** playground 需 Node 20.19+；kit 需 React 18+ 与 lucide-react（Icon 用）；拍片需 playwright-core 与本地安装的 Chrome（或 `CHROME_PATH`），这些不是演示成品的运行时依赖。
- **注意：** 成品是手绘插画式 React 组件——`a.click()` 是画出光标按下、`a.set()` 是切换场景，不驱动真实应用控件；仓库根目录没有 LICENSE 文件，MIT 授权在 stageshow 文件夹内；作者坦言这是他的个人品味，第一版通常要几轮反馈，别指望一次成片。

## 源码与相关链接

- 源码仓库：https://github.com/benjitaylor/skills
- 官方 skill：https://github.com/benjitaylor/skills/blob/main/stageshow/SKILL.md
- 作者长文（做法与取舍）：https://benji.org/stageshow
- 作者 / 出品方：Benji Taylor（X 设计总负责人）
- 许可证：MIT（skill 文件夹自带；仓库根目录无统一 LICENSE 文件，README 注明“Each skill includes its own licence”）
- 实测参考：GitHub 仓库页 https://github.com/benjitaylor/skills（2026-11-29 00:57 UTC：4,262 stars、267 forks；建仓 2026-10-26T06:08:56Z；3 commits；2 releases；版本 1.1.1）；周榜：Weekly Skill Leaderboard 2026-11-27（设计类第 1，4.2K 星、27 小时 19,174 次收藏）；星数轨迹：2026-11-02 624 星、2026-11-07 约 2,237 星；安装量：skills.sh 7.2K 次综合安装（2026-11-02）；独立实测：reposprites.com（2026-11-08：10 轮拍片验证、约 1 小时 40 分钟）

## 抖音文案

- 标题：X 设计总监的品味，agent 也能学？
- 正文：stageshow 是 X 设计总监 Benji Taylor 开源的技能：教 coding agent 做出像真产品一样的假 UI——官网 hero 动画、功能卡片、手机演示，还会自己拍片检查哪里穿帮。一个月 4,262 星，源码在 benjitaylor/skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #设计
- 发布由用户手动操作。

## YouTube 文案

- Title: X's Head of Design Taught Agents His Taste
- Description: stageshow is the skill X's Head of Design Benji Taylor open-sourced: it teaches coding agents to build faux product UI that looks like the real thing — homepage heroes, feature cards, phone demos — then films the result to catch what looks off. 4,262 stars in a month. Source: benjitaylor/skills.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Design
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2126849950755557843)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-29）实测，星数会持续增长，请以仓库页面实时数据为准。*
