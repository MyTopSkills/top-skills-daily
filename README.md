# Top Skills 每日推荐 · Top Skills Daily

每天一个最新、最热的 AI Agent Skill（适用于 Claude / 各类 AI agent 的技能包、技能市场与开源技能仓库），每天 09:00（Asia/Shanghai）更新一期。

A daily pick of the newest and hottest AI agent skills — one episode every day at 09:00 Asia/Shanghai.

- **系列：** Top Skills 每日推荐 / Top Skills Daily
- **更新：** 每天 09:00（Asia/Shanghai）推送一期，视频与文案同步更新
- **网站：** [iskills.top](https://iskills.top)
- **X：** [@ITopSkills](https://x.com/ITopSkills) —— 每期英文视频与文案同步发到 X
- **核实：** 每期内容均从源码仓库页面实际核对，不编造链接与数据。

## 说明

本仓库收录第 1–71 期（2026-10-24 至 2027-01-02），每期一页见 `skills/` 目录。
星数等热度数据为**推荐当日实测**（以每页标注的推荐日期为准），星数会持续增长，请以仓库页面实时数据为准。
视频文件不随仓库分发：每期中英文 54 秒竖屏视频见 X 帖（下表“视频”栏链接）与抖音 / YouTube（作者手动发布）。

分类统计：编程提效与方法论（17 期）、设计与 UI（26 期）、安全与审计（3 期）、搜索、数据与逆向（6 期）、官方合集与专项（7 期）、其他（12 期）

## 分类索引

| 期数 | 日期 | Skill | 一句话定位 | 分类 | 源码仓库 | 视频 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026-10-24 | [security-audit](skills/security-audit.md) | 把你的 coding agent（Claude Code / Codex 等） 变成安全审计员：用多组隔离的子 agent 做六阶段审计，每个"疑似漏洞"都交给另一个 独立 agent 去"证伪"，只输出经得起质疑的机器可读结论。 | 安全与审计 | [源码](https://github.com/cloudflare/security-audit-skill) | 未发 X |
| 2 | 2026-10-25 | [anatomy](skills/anatomy.md) | 一个让 agent 把技术概念“造”成一台真实、可动、可交互的等距立体机器来讲解的 skill：不画方框箭头流程图，而是发明一个物理物件，让它的运转本身就是你要讲的原理。 | 其他 | [源码](https://github.com/wheresryan22/anatomy) | 未发 X |
| 3 | 2026-10-26 | [graphify](skills/graphify.md) | 一个把整个代码库（代码、文档、SQL、配置、PDF、图片、视频）变成一张可查询知识图谱的 agent skill：让 agent 查图而不是一遍遍 grep、逐文件读源码。 | 搜索、数据与逆向 | [源码](https://github.com/Graphify-Labs/graphify) | 未发 X |
| 4 | 2026-10-27 | [imozuru](skills/imozuru.md) | 一个“拒绝摘要”的 Claude Code 调研 skill：不直接给你答案，而是顺着引用链一路挖到原始资料，并用程序逐字校验每一条摘录，让你自己读原文、自己下判断。 | 搜索、数据与逆向 | [源码](https://github.com/MaryCache/imozuru) | 未发 X |
| 5 | 2026-10-28 | [SkillSpector](skills/skillspector.md) | 一个“装 skill 之前先安检”的安全扫描器：回答一个问题——“这个 skill 装上机之前，到底安不安全？” | 安全与审计 | [源码](https://github.com/NVIDIA/skillspector) | 未发 X |
| 6 | 2026-10-29 | [Hallmark](skills/hallmark.md) | 一个“拒绝一眼 AI 味”的设计 skill：让 AI 编程助手生成的页面看起来像人做的，而不是像模板批量生产的。 | 设计与 UI | [源码](https://github.com/Nutlope/hallmark) | 未发 X |
| 7 | 2026-10-30 | [baoyu-design](skills/baoyu-design.md) | 把 Claude Design（claude.ai/design 背后的设计引擎）打包成可在本地 agent 里跑的 Agent Skill：不用上网站、不用另开订阅，直接在编辑器里让 agent 生成高保真 UI 原型、落地页、仪表盘和幻灯片，产出都是可直接交付的自包含 HTML。 | 设计与 UI | [源码](https://github.com/JimLiu/baoyu-design) | 未发 X |
| 8 | 2026-10-31 | [ai-design-skills](skills/ai-design-skills.md) | 一个专门做落地页的 Agent Skill：先问清卖点、受众和唯一转化动作，再按一套写死的视觉规则出页面，让 AI 生成的落地页不再是“模板味 + 模糊文案”的大路货。 | 设计与 UI | [源码](https://github.com/elayadesign/ai-design-skills) | 未发 X |
| 9 | 2026-11-01 | [unslop](skills/unslop.md) | 一个专门“去 AI 味”的 Agent Skill：不是从零做页面，而是先审计一张已经 vibe coding 出来的界面、找出所有 AI 痕迹，再按设计师红线批注的顺序一遍遍改，直到这张屏看起来像人设计的、而且只属于这个产品。 | 设计与 UI | [源码](https://github.com/heydamir/unslop) | 未发 X |
| 10 | 2026-11-02 | [claude-mem](skills/claude-mem.md) | 一个跨会话记忆压缩系统：不是聊天记录备份，而是让 agent 在会话结束后自动把做过的事记下来、开新会话时自动把相关上下文还回来，关掉的会话不断线。 | 编程提效与方法论 | [源码](https://github.com/thedotmack/claude-mem) | 未发 X |
| 11 | 2026-11-03 | [pixelfx](skills/pixelfx.md) | 244 个像素风游戏特效，每一个都是一小段代码画出来的，再加一个 Claude Code 技能，帮你找特效、用特效、导出特效，还能按“起草—渲染—看样张—再改”的流程做出新特效。 | 设计与 UI | [源码](https://github.com/patch-gg/pixelfx) | 未发 X |
| 12 | 2026-11-04 | [ponytail](skills/ponytail.md) | 让 AI agent 像“最懒的老程序员”那样写代码：能不写就不写，能复用就不重写，写出来的代码自然就少了。 | 编程提效与方法论 | [源码](https://github.com/DietrichGebert/ponytail) | 未发 X |
| 13 | 2026-11-05 | [Scenario Skills](skills/scenario-skills.md) | 教 70 多种 AI agent 用 Scenario MCP 生成“能直接上线”的图片、视频、音频、3D 与游戏素材的技能库：先帮你选对模型、花钱前先报价、整套素材保持同一个角色和品牌。 | 设计与 UI | [源码](https://github.com/scenario-labs/skills) | 未发 X |
| 14 | 2026-11-06 | [Impeccable](skills/impeccable.md) | 给 AI coding agent 的一套“设计词汇”：24 个动词命令指哪改哪（bolder、quieter、typeset……）、62 条确定性规则不用大模型就能抓 AI 味、改完 UI 自动审稿，目标是让 agent 生成的页面不再一眼像 AI 做的。 | 设计与 UI | [源码](https://github.com/pbakaus/impeccable) | 未发 X |
| 15 | 2026-11-07 | [mattpocock/skills](skills/mattpocock-skills.md) | 知名 TypeScript 教育者 Matt Pocock 亲用的 `.agents` 目录公开版：一套“给真工程师用的技能包”，先拷问需求、再写测试、最后审架构，让 Claude Code / Codex 等 coding agent 按真工程的规矩干活，而不是 vibe coding。 | 编程提效与方法论 | [源码](https://github.com/mattpocock/skills) | 未发 X |
| 16 | 2026-11-08 | [rea-video](skills/rea-video.md) | 给 AI agent 的视频逆向工程技能：给它任意一条视频，它逐镜告诉你每一镜是实拍、AI 生成还是代码做的，再给出一份复刻方案。 | 搜索、数据与逆向 | [源码](https://github.com/JuneYaooo/rea-video) | 未发 X |
| 17 | 2026-11-09 | [archify](skills/archify.md) | 一句话，让 AI 把你的想法或整个代码仓库，变成一张能点开、能搜索、能追踪的交互式架构图。 | 设计与 UI | [源码](https://github.com/tt-a1i/archify) | 未发 X |
| 18 | 2026-11-10 | [Google Agent Skills](skills/google-agent-skills.md) | Google 官方出的 190+ 个 Agent Skills 大合集，一条命令装进你的 AI agent，干谷歌云的活全按官方做法来。 | 官方合集与专项 | [源码](https://github.com/google/skills) | 未发 X |
| 19 | 2026-11-11 | [Anthropic 官方 Agent Skills](skills/anthropic-agent-skills.md) | Anthropic 官方开源的技能仓库——Claude 亲授的“官方说明书”，19 个现成技能、5 个插件，一条命令装进你的 agent，文档活儿全按官方做法来。 | 官方合集与专项 | [源码](https://github.com/anthropics/skills) | [X 帖](https://x.com/ITopSkills/status/2121440538385580405) |
| 20 | 2026-11-12 | [socratic-tutor](skills/socratic-tutor.md) | 量化交易巨头 Jane Street 开源的第一个 AI agent 技能——把任意大模型变成一位严格的苏格拉底式私教：先诊断摸底，再按 0–5 级技能图一题一题拷问你，直到真正掌握。 | 官方合集与专项 | [源码](https://github.com/janestreet/agent_skills) | [X 帖](https://x.com/ITopSkills/status/2121440774059655236) |
| 21 | 2026-11-13 | [improve](skills/improve.md) | shadcn（shadcn/ui 作者）开源的 agent skill——用你最强的模型审计代码库、写出可执行的改进计划，再交给便宜模型去执行；它自己绝不动一行源码，计划就是产品。 | 编程提效与方法论 | [源码](https://github.com/shadcn/improve) | [X 帖](https://x.com/ITopSkills/status/2121441011406701045) |
| 22 | 2026-11-14 | [Elephant-Goldfish Model](skills/elephant-goldfish-model.md) | Google 开源的 agent skills 插件——让编码 agent 先写设计文档、再写代码：大象记全局、写设计，金鱼零记忆、专挑设计里的毛病。 | 官方合集与专项 | [源码](https://github.com/google/elephant-goldfish-model) | [X 帖](https://x.com/ITopSkills/status/2121441736430133336) |
| 23 | 2026-11-15 | [Modern Web Guidance](skills/modern-web-guidance.md) | Google Chrome 团队牵头的 agent skill——把 250 个现代 Web 平台特性的专家写法 + 浏览器兼容数据直接喂给编码 agent，让它别再用几年前的老写法写前端。 | 官方合集与专项 | [源码](https://github.com/GoogleChrome/modern-web-guidance-src) | [X 帖](https://x.com/ITopSkills/status/2121777738277343463) |
| 24 | 2026-11-16 | [REA](skills/rea.md) | 一个 MCP，让你的 agent 不用源码也能逆向任何软件——从应用行为一直查到原生二进制。 | 搜索、数据与逆向 | [源码](https://github.com/morluto/rea) | [X 帖](https://x.com/ITopSkills/status/2122138523281072360) |
| 25 | 2026-11-17 | [Claude Trading Skills](skills/claude-trading-skills.md) | 74 个交易技能装进 Claude Code——从看大盘、筛标的、算仓位到写交易日记，把散户最容易凭感觉的每一步都变成有纪律的流程。 | 官方合集与专项 | [源码](https://github.com/tradermonty/claude-trading-skills) | [X 帖](https://x.com/ITopSkills/status/2122507145430086002) |
| 26 | 2026-11-18 | [Claude-BugHunter](skills/claude-bughunter.md) | 83 个技能装进 Claude Code——从侦察、找漏洞、验证到写上报报告，把一次授权漏洞狩猎做成有纪律的六步流程。 | 安全与审计 | [源码](https://github.com/elementalsouls/Claude-BugHunter) | [X 帖](https://x.com/ITopSkills/status/2122862650472407143) |
| 27 | 2026-11-19 | [last30days](skills/last30days.md) | 一个由 AI agent 驱动的搜索引擎——不搜编辑写好的文章，搜 Reddit、X、YouTube、HN、Polymarket 上真人正在点赞、讨论和下注的东西，然后合成一份有依据的简报。 | 搜索、数据与逆向 | [源码](https://github.com/mvanhorn/last30days-skill) | [X 帖](https://x.com/ITopSkills/status/2123226319152398732) |
| 28 | 2026-11-20 | [diagram-design](skills/diagram-design.md) | 一个让 AI agent 画出“能直接发表”的图的技能——一句话描述，得到一个自包含的 HTML + SVG 文件，51 种图表类型，全部按你的品牌配色出图，拒绝 Mermaid 默认风。 | 设计与 UI | [源码](https://github.com/cathrynlavery/diagram-design) | [X 帖](https://x.com/ITopSkills/status/2123588642132386208) |
| 29 | 2026-11-21 | [stitch-skills](skills/stitch-skills.md) | 让你的 coding agent 学会开 Google Stitch 的技能包——16 个技能、3 个插件，把“一句话出设计稿”和“设计稿变 React 代码”打通。 | 设计与 UI | [源码](https://github.com/google-labs-code/stitch-skills) | [X 帖](https://x.com/ITopSkills/status/2123949797703061683) |
| 30 | 2026-11-22 | [Superpowers](skills/superpowers.md) | 给 coding agent 立规矩的技能包——15 个可组合技能组成一整套开发方法论，让 agent 先想清楚、再动手写代码。 | 编程提效与方法论 | [源码](https://github.com/obra/superpowers) | [X 帖](https://x.com/ITopSkills/status/2124312278568952068) |
| 31 | 2026-11-23 | [ECC](skills/ecc.md) | 给 coding agent 装一套操作系统——72 个子 agent、328 个技能、钩子、记忆与安全扫描一次装齐，让 agent 按“计划 → 测试 → 实现 → 审查 → 验证 → 记住 → 改进”的固定流程干活。 | 编程提效与方法论 | [源码](https://github.com/affaan-m/ECC) | [X 帖](https://x.com/ITopSkills/status/2124674325592629620) |
| 32 | 2026-11-24 | [T3 Code](skills/t3-code.md) | 开源的 coding agent 控制台——Claude Code、Codex、Cursor、OpenCode 等装在你电脑上的 agent，一个界面全管，桌上开线程、手机上批活。 | 编程提效与方法论 | [源码](https://github.com/pingdotgg/t3code) | [X 帖](https://x.com/ITopSkills/status/2125037977302610003) |
| 33 | 2026-11-25 | [Caveman](skills/caveman.md) | 让 coding agent 说得更少、读得更少的技能 + 本地代理——回答变短、工具输出变小，代码原样不动，脑子照样大。 | 编程提效与方法论 | [源码](https://github.com/JuliusBrussee/caveman) | [X 帖](https://x.com/ITopSkills/status/2125399270886904020) |
| 34 | 2026-11-26 | [Orca](skills/orca.md) | 一支 agent 舰队，用你自己的订阅跑——把 30 多个 CLI agent 装进一个桌面 App，各自在独立 worktree 里并行干活。 | 编程提效与方法论 | [源码](https://github.com/stablyai/orca) | [X 帖](https://x.com/ITopSkills/status/2125762657668002180) |
| 35 | 2026-11-27 | [Auto Ontology](skills/auto-ontology.md) | 给 agent 的数据库装一本“业务词典”——先把“营收、订单、客户”这些业务概念对到真实的表和列，再让 agent 写 SQL，答得出才答，答不出就直说。 | 搜索、数据与逆向 | [源码](https://github.com/NVIDIA/auto-ontology) | [X 帖](https://x.com/ITopSkills/status/2126123343489208610) |
| 36 | 2026-11-28 | [fast-anything](skills/fast-anything.md) | 别把整个项目重写成 Rust，只把最慢的 5% 交给 coding agent 用 Rust 重写——先找到热点函数、再录真实调用、验证结果一致才启用，错了能一键回滚。 | 编程提效与方法论 | [源码](https://github.com/EL4CTEO/fast-anything) | [X 帖](https://x.com/ITopSkills/status/2126487219229614416) |
| 37 | 2026-11-29 | [stageshow](skills/stageshow.md) | X 设计总监把自己做产品演示图的一百个小决定写成了 skill：让 coding agent 做出像真产品一样的假 UI——静态图或带光标的循环小动画，做完自己拍片检查哪里穿帮。 | 设计与 UI | [源码](https://github.com/benjitaylor/skills) | [X 帖](https://x.com/ITopSkills/status/2126849950755557843) |
| 38 | 2026-11-30 | [planning-with-files](skills/planning-with-files.md) | 给 coding agent 的“硬盘式工作记忆”：计划、发现与进度写进三个 Markdown 文件，/clear、崩溃、上下文压缩之后，新会话照样从当前阶段接着干。 | 编程提效与方法论 | [源码](https://github.com/OthmanAdi/planning-with-files) | [X 帖](https://x.com/ITopSkills/status/2127215268300742799) |
| 39 | 2026-12-01 | [craft-anything](skills/craft-anything.md) | 看懂任何软件、再让 AI 照着做一个的纯 Rust 开源引擎：指着任意网站、App 或游戏说一句想要什么，它先用真凭实据拆解原作，再让 coding agent 从零重建、逐项比对打磨到像为止。 | 编程提效与方法论 | [源码](https://github.com/storytold/craft-anything) | [X 帖](https://x.com/ITopSkills/status/2127574711013900780) |
| 40 | 2026-12-02 | [autoclip](skills/autoclip.md) | 开源 AI 视频剪辑桌面工具：一个链接、一键出片——把播客、访谈、课程等长视频自动剪成短视频，字幕、封面和发布文案一次给齐，本地运行、零订阅，还自带 MCP 服务器让 AI agent 直接帮你剪片。 | 其他 | [源码](https://github.com/zhouxiaoka/autoclip) | [X 帖](https://x.com/ITopSkills/status/2127938645914988826) |
| 41 | 2026-12-03 | [rust-anything](skills/rust-anything.md) | 把你的应用一段一段重写成 Rust，每搬一段都拿原版的真实行为逐条核对——跑起来一模一样才算搬完；支持 TypeScript、Python、Go、Java 等 12 种语言，CLI、HTTP 服务、库全都能搬。 | 编程提效与方法论 | [源码](https://github.com/erkamyaman/rust-anything) | [X 帖](https://x.com/ITopSkills/status/2128300237580300378) |
| 42 | 2026-12-04 | [instagram-agent-skill](skills/instagram-agent-skill.md) | 13 个 Claude 技能跑通一个 Instagram 账号：写 Reels 先按 26 条钩子公式打分、文案先看 125 字可见窗口、发之前先过一遍去 AI 味检测，全部本地运行、免费开源、无需注册。 | 其他 | [源码](https://github.com/Jakeschincariol/instagram-agent-skill) | [X 帖](https://x.com/ITopSkills/status/2128660984638181883) |
| 43 | 2026-12-05 | [apple-design-skill](skills/apple-design-skill.md) | 把苹果 123 页人机界面指南原样装进 Claude、Cursor、Codex：审界面先引规范再给修复，连 Apple Pay 会不会被拒审、Liquid Glass 用得对不对都查得到。 | 设计与 UI | [源码](https://github.com/dickwu/apple-design-skill) | [X 帖](https://x.com/ITopSkills/status/2129022679638221215) |
| 44 | 2026-12-06 | [unslop-anything](skills/unslop-anything.md) | 你的 App 一眼像 AI 做的，梵高都看出来了——一个给界面看病的 AI 医生：先读 500 万条用户差评定规矩，再按 37 条规则给你的 App 诊断、打分、开方、复查。 | 设计与 UI | [源码](https://github.com/erkamyaman/unslop-anything) | [X 帖](https://x.com/ITopSkills/status/2129387219517681969) |
| 45 | 2026-12-07 | [visualize](skills/visualize.md) | 一句话就能变出会动的 3D 讲解，图还经过双重验算——喷气发动机、光刻机、火箭，都能转着讲，还带配音。 | 其他 | [源码](https://github.com/Aaryan1524/Visualize) | [X 帖](https://x.com/ITopSkills/status/2129751793404174341) |
| 46 | 2026-12-08 | [icm-architect](skills/icm-architect.md) | 文件夹就是智能体的架构——不用多智能体框架，一个 agent 在对的时间读对的文件，就能顶一个框架的活。 | 编程提效与方法论 | [源码](https://github.com/RinDig/icm-architect) | [X 帖](https://x.com/ITopSkills/status/2130110699409899638) |
| 47 | 2026-12-09 | [awesome-design-md](skills/awesome-design-md.md) | 复制大厂设计，让 AI 照着画——一个 DESIGN.md 文件，就把整套设计语言搬进你的项目。 | 设计与 UI | [源码](https://github.com/VoltAgent/awesome-design-md) | [X 帖](https://x.com/ITopSkills/status/2130470630017687697) |
| 48 | 2026-12-10 | [pixelcore](skills/pixelcore.md) | 一句话让 agent 画出会发光的像素画——游戏、循环动画、像素海报，都不用一张贴图，全靠算出来的光。 | 设计与 UI | [源码](https://github.com/xikhar/pixelcore) | [X 帖](https://x.com/ITopSkills/status/2130909793946931576) |
| 49 | 2026-12-11 | [HyperFrames](skills/hyperframes.md) | 写 HTML，就能剪出 MP4——不用时间线、不用 React，agent 直接把网页写成一支确定性的视频。 | 设计与 UI | [源码](https://github.com/heygen-com/hyperframes) | [X 帖](https://x.com/ITopSkills/status/2131199781473230890) |
| 50 | 2026-12-12 | [context-mode](skills/context-mode.md) | 工具输出别再塞爆上下文——本地沙盒里算完，只把答案给 agent，99% 字节留在你自己机器上。 | 编程提效与方法论 | [源码](https://github.com/mksglu/context-mode) | [X 帖](https://x.com/ITopSkills/status/2131557910853673079) |
| 51 | 2026-12-13 | [langcore-live2d-studio](skills/langcore-live2d-studio.md) | 一张设定图拆成 47 层，浏览器里的角色跟着你眨眼转头——零 SDK 的 WebGL2 Live2D 工作台，还附带让 agent 端到端复现的完整 skill。 | 设计与 UI | [源码](https://github.com/Misakago/langcore-live2d-studio) | [X 帖](https://x.com/ITopSkills/status/2131922322667835502) |
| 52 | 2026-12-14 | [ai-studio-skill](skills/ai-studio-skill.md) | 滚动一下，网页开始演戏——免费 Claude skill，拿 9 个真实成品网站的完整源码打底，做出滚动驱动的电影式页面，还带五点截图验收。 | 设计与 UI | [源码](https://github.com/scrolltide/ai-studio-skill) | [X 帖](https://x.com/ITopSkills/status/2132283103536390490) |
| 53 | 2026-12-15 | [explainer-video](skills/explainer-video.md) | 132 种爆款风格，一句话出片——Vox、Kurzgesagt 等 100+ 个爆款讲解频道风格纯代码复刻，本地渲染 1080p 成片，API 费 0 美元。 | 设计与 UI | [源码](https://github.com/doorlessai/explainer-video) | [X 帖](https://x.com/ITopSkills/status/2132646009062953416) |
| 54 | 2026-12-16 | [blender-skills](skills/blender-skills.md) | 95 个技能，指挥 Blender——一句话派活，director 自动拆任务，经 MCP 直接在 Blender 里建模、绑骨、导出到游戏引擎。 | 设计与 UI | [源码](https://github.com/arjun988/blender-skills) | [X 帖](https://x.com/ITopSkills/status/2134458022860919046) |
| 55 | 2026-12-17 | [Popost](skills/popost.md) | 爆款链接，贴上就复刻——14 个平台爆款视频/图文贴给 agent，拆钩子结构节奏，用你的内容做一版，成品 + 可编辑工程一起交付。 | 设计与 UI | [源码](https://github.com/PopostAI/popost) | [X 帖](https://x.com/ITopSkills/status/2134458274695217552) |
| 56 | 2026-12-18 | [Humanizer](skills/humanizer.md) | AI 腔，一键洗掉——把 AI 写的英文稿改得像你自己写的：查 26 种 AI 写作套路，还能喂你两三段旧文匹配你的语气。 | 其他 | [源码](https://github.com/blader/humanizer) | [X 帖](https://x.com/ITopSkills/status/2134458444946063394) |

| 57 | 2026-12-19 | [Taste Skill](skills/taste-skill.md) | AI 做的站为啥都一个样？给它一份简报和你的素材，它选版式、写文案、再到浏览器里验一遍——网站、作品集、仪表盘都行。 | 设计与 UI | [源码](https://github.com/Leonxlnx/taste-skill) | [X 帖](https://x.com/ITopSkills/status/2134458601771253869) |

| 58 | 2026-12-20 | [ffmpeg-skill](skills/ffmpeg-skill.md) | AI 剪视频为啥总翻车？给编码 agent 装一个本地视频编辑器：41 个 FFmpeg 工具，剪切、字幕、响度、各平台尺寸全包，剪完自己探查成片验证——不上云、不用 API key。 | 其他 | [源码](https://github.com/kajisho5/ffmpeg-skill) | [X 帖](https://x.com/ITopSkills/status/2134458760097890438) |
| 59 | 2026-12-21 | [agent-skills](skills/agent-skills.md) | AI 写代码为啥总翻车？Addy Osmani 把资深工程师的全流程纪律装成 26 个技能：定义→计划→构建→验证→审查→发布，每一步都有验证门槛，没证据不算完成。 | 编程提效与方法论 | [源码](https://github.com/addyosmani/agent-skills) | [X 帖](https://x.com/ITopSkills/status/2134819117769318738) |
| 60 | 2026-12-22 | [Freefall](skills/freefall.md) | 说话，它就点——开源的语音+屏幕 agent，任意模型都能驱动，你话还没说完它已经开始在你的电脑上点击打字，号称 OpenAI Skydive 的头号开源替代。 | 其他 | [源码](https://github.com/walidboulanouar/freefall) | [X 帖](https://x.com/ITopSkills/status/2135188962272477493) |
| 61 | 2026-12-23 | [Cinetic](skills/cinetic.md) | 给 coding agent 一份简报，它给你一支电影感发布片——写脚本、做动画、卡音乐、验成片，最后交付影片和能改的源码。 | 设计与 UI | [源码](https://github.com/Leonxlnx/cinetic) | [X 帖](https://x.com/ITopSkills/status/2135543164748411370) |
| 62 | 2026-12-24 | [Humanoit](skills/humanoit.md) | 不用装 Unreal，一个浏览器标签页就能捏完整个人——开源 3D 角色编辑器雕身体脸型、梳头发、做衣服、摆动画，还带 12 个 agent skills 和本地 MCP，AI 助手直接进编辑器帮你拟合角色。 | 设计与 UI | [源码](https://github.com/azakhary/humanoit) | [X 帖](https://x.com/ITopSkills/status/2135905131099258890) |

| 63 | 2026-12-25 | [Paywall Expert](skills/paywall-expert.md) | 付费墙涨价到底赚不赚，别拍脑袋——Adapty 团队出的 Claude Code skill，专给订阅 App 的付费墙和定价下裁决：上线、观望、回滚还是先修，并把背后的钱算给你看。 | 其他 | [源码](https://github.com/adaptyteam/paywall-expert) | [X 帖](https://x.com/ITopSkills/status/2136266950846058844) |

| 64 | 2026-12-26 | [Gemini DemoLab](skills/gemini-demolab.md) | 谷歌 Gemini 团队亲手做、亲手测的 4 个 AI Skill：深度研究盲测九成以上被选中，前端设计 67% 赢裸奔版，还有滚动视差故事站和研究配图——昨天 GitHub 热榜第 2，今天 10,198 星。 | 官方合集与专项 | [源码](https://github.com/google-gemini/demolab) | [X 帖](https://x.com/ITopSkills/status/2136630728775422362) |

| 65 | 2026-12-27 | [blender-anything](skills/blender-anything.md) | 手机拍一圈，房间按真实尺寸进 Blender——先逐帧测量、再建模，量过的/估的/猜的逐个标注；12 月 16 日发布，11 天 2,457 星。 | 其他 | [源码](https://github.com/TiElixir/blender-anything) | [X 帖](https://x.com/ITopSkills/status/2136993859951378464) |
| 66 | 2026-12-28 | [Agent Sprite Forge](skills/agent-sprite-forge.md) | 一句话做出能直接玩的二维游戏：拍板一张角色定妆图，全套动作、地图、完整游戏全包；12 月 24 日发 v1.0，单日涨 770 星、Trending 第 2，总星数 8,998。 | 其他 | [源码](https://github.com/0x0funky/agent-sprite-forge) | [X 帖](https://x.com/ITopSkills/status/2137357124485148803) |
| 67 | 2026-12-29 | [LinkedIn Skills](skills/linkedin-skills.md) | 12 个 AI 技能帮你把领英运营起来：写帖、写评论、去 AI 味、排一周计划，先访谈存你的真实故事，发布前必须你点头；一周涨约 2,150 星，总星数 8,937。 | 其他 | [源码](https://github.com/sergebulaev/linkedin-skills) | [X 帖](https://x.com/ITopSkills/status/2137717252359377253) |
| 68 | 2026-12-30 | [claymation](skills/claymation.md) | 一句话让 AI 用代码捏出黏土定格动画：不用 3D 模型、不用视频 AI，改一处只动一处；建仓 19 天、两天涨约 40 倍到 1,876 星。 | 其他 | [源码](https://github.com/fournarin/claymation) | [X 帖](https://x.com/ITopSkills/status/2138079535577145566) |
| 69 | 2026-12-31 | [wet-pixels](skills/wet-pixels.md) | 像素画会吃光：给 Claude Code / Codex 画、动画、导出精灵图，进 Godot 后实时光照天气昼夜、雨天地面反光；昨天建仓一天 1,933 星。 | 设计与 UI | [源码](https://github.com/DeadInternetStudios/wet-pixels) | [X 帖](https://x.com/ITopSkills/status/2138441748972286059) |
| 70 | 2027-01-01 | [Cinematic Scroll Websites](skills/cinematic-scroll.md) | 滚动就是播放键：10 个电影式滚动网站设计，汉堡拆层、毛线滚成毛衣，往回滚倒放；圣诞建仓一周 676 星。 | 设计与 UI | [源码](https://github.com/Motionsites-AI/cinematic-scroll) | [X 帖](https://x.com/ITopSkills/status/2138805560606621888) |

| 71 | 2027-01-02 | [Flywheel](skills/flywheel.md) | 让 AI 对结果负责，不只对任务负责：记忆优先的 AI 团队系统，队长定目标写计划、你批准才招人，复盘进团队记忆库；发布 4 天 1,998 星，单日涨幅第 1。 | 编程提效与方法论 | [源码](https://github.com/hindsightai/flywheel) | [X 帖](https://x.com/ITopSkills/status/2139166635717992711) |

## 持续维护

新一期会在每天 09:00 推送后追加到本仓库：在 `skills/` 下新增一页，并在上表加一行。
