# 第 13 期 · Scenario Skills（2026-11-05）

**源码仓库：** https://github.com/scenario-labs/skills
**分类：** 设计与 UI
**推荐日期：** 2026-11-05

**一句话定位：** 教 70 多种 AI agent 用 Scenario MCP 生成“能直接上线”的图片、视频、音频、3D 与游戏素材的技能库：先帮你选对模型、花钱前先报价、整套素材保持同一个角色和品牌。

## 为什么选它

- **本周刚被社区翻出来讲的新面孔**：2026-11-04 当天的英文专文（zendot）专门介绍了这个技能库，标题就叫《Scenario Skills：让编码 agent 直接产出可上线的游戏素材》；同一天它出现在 agent-skills 榜单的收录更新里。
- **星数在快速爬升**：2026-11-04 专文记录为 2,091 stars；2026-11-05 仓库页面实测已达 **2,438 stars、247 forks**，一天涨了约 350 星——对一个 8 月建仓的垂直技能库来说，这个斜率值得注意。
- **换赛道**：第 12 期是代码瘦身、第 11 期是像素特效、第 10 期是记忆压缩，这一期换到“生成式内容生产”赛道——图片、视频、音频、3D、游戏素材全覆盖，和前面几期不重叠；而且它面向的不只是程序员，做短视频、做游戏、做品牌内容的人都用得上。
- **数据来源与日期**：星数、fork 数、创建时间（2026-08-12）、提交数（298）、发布数（27）、许可证均为 2026-11-05 GitHub 仓库页面实测；2,091 星为 2026-11-04 zendot 专文记录；70+ agent 覆盖数为仓库 README 原文。

## 详细功能描述

Scenario Skills 不是一个模型、也不是一个新软件，它是一套按“开放 Agent Skills 格式”写的技能包：每个技能就是一份 `SKILL.md`，里面写满了某个生成任务的流程知识——选哪个模型、参数怎么填、有哪些坑、多少钱、花多久。agent 读到它，才知道怎么把“一句话需求”变成“能交付的成品”。

**1. 核心生成闭环：先报价，再花钱**

所有 Scenario 技能共用同一条主线，`scenario` 这个基础技能里写明了六步：discover（发现可用模型）→ schema（按模型要求组装参数）→ run（提交生成）→ wait（等结果）→ display（展示）→ download（下载）。关键一步在 run 之前：先做 dry-run 报价——跑之前就告诉你这一单多少钱，贵了就先换便宜的方案，而不是账单出来才心疼。

**2. 选模型这件事，技能替你做了**

仓库里按模型家族单列了深度技能：图片有 GPT Image、Gemini（Nano Banana）、Seedream、Reve、Ideogram、Grok Imagine、Luma；视频有 Veo、Seedance、Kling、Vidu、Wan、Runway、MiniMax、Gemini Omni；音频有 ElevenLabs、MiniMax 音乐、ACE-Step；3D 有 Meshy、Rodin、Sparc3D。每个家族技能都写清了该模型的“成员选择、参数方言、价格阶梯和专属陷阱”——比如某个模型换档位会改分辨率、某个模型的音频只能二选一。不会选模型的人，直接按技能走就行。

**3. 一致性：同一角色、同一品牌，整套不变形**

这是它和“随手生成一张图”最大的区别：`scenario-consistency` 用“基准 + 增量提示词”、参考图和控制图把角色、产品、风格锁住；`scenario-identity-library` 可以把角色和道具建成可复用的“身份库”，先访谈定 brief、再出 Grid Maker 对照表，后续整批复用；`scenario-model-training` 还能拿自己的画风、角色、产品去训专属模型。做系列内容、做品牌视觉，最怕的就是每张图长得不一样，这套技能就是治这个的。

**4. 验货与迭代：不是生成完就交差**

`scenario-quality-gate` 给图片出 pass / warn / fail 三档 verdict，免费复读已存结果、dry-run 先算价、把意见喂回下一轮；`scenario-refine-loop` 先立评分标准、再批量出评审意见、每次只做最便宜的针对性修正、且有轮数上限，不让“再改一版”无限烧钱；`scenario-model-comparison` 可以把几个候选模型放在同一 brief 上打擂：统一输入、先算一张成本矩阵、再比真实花费和延迟、最后出对照表。

**5. 专家团队：直接开你电脑上的专业软件**

仓库底部还有另一类技能——“专家工具”：ZBrush、Blender、Maya、Unreal、Unity、Godot、Roblox Studio 七大家族，每个家族都是“1 个 lead + 一批 specialist”。比如 Blender 家族有 15 个 specialist（雕刻、拓扑、UV 烘焙、毛发、绑定、动画、灯光渲染、导出……），通过本地 MCP 桥或 Python 直接驱动你机器上装好的 Blender 5.2；Unity 家族的每条流程都在 Unity 6.3 上实测过，Godot 家族在 Godot 4.7 上实测过。也就是说，agent 不只会“生成一张图”，还能在你真正的生产工具里干活。

**6. 社交与成片：从素材到可发的内容**

`scenario-ugc` 做 UGC 风格的创作者视频（口播、演示、无脸旁白）、`scenario-fan-cam` 把照片里的人放进赛事转播画面做 fan-cam、 `scenario-reel-recast` 让你的角色复演一条热门 reel（同动作、同机位、同配乐，只换衣服和房间）、`scenario-kinetic-music-video` 做 9:16 的歌词动态视频；`scenario-formats` 则把一个成片母版按各平台规格（比例、安全区）派生出全套投放版本。

**照实说的局限**：生成走的是 Scenario 托管的 MCP 服务，不是纯本地部署——需要 Scenario 账号（OAuth 或 API key），生成要按 Scenario 的 Creative Unit 计费，免费额度与价格以官网为准；专家工具家族需要你本机装好对应的 DCC 软件或引擎；ZBrush 家族 README 自己注明“桥已实测跑通，但每个技能的完整实测仍在进行中”；README 里没有传统架构图（顶部只有徽章），故本期不附图片，架构以下文字说明为准。

## 典型应用场景

1. **独立游戏 / 小团队做素材**：一句话让 agent 出 4 张风格一致、透明底的 RPG 药水图标（README 官方示例），再顺手出精灵行走循环、道具、贴图和天空盒，风格全套统一。
2. **短视频与品牌内容批量生产**：一支产品广告从 brief、故事板、镜头语法、保真门禁到预算一次走完；一个母版自动派生各平台尺寸；热门 reel 让自家角色复演一遍。
3. **做系列视觉、不想每张都变形**：先建角色身份库，之后出的每一张图、每一段视频都沿用同一张脸、同一套衣服、同一画风。
4. **音乐视频 / 播客 / 有声内容**：一首歌转成节拍对齐的 MV、歌词动态视频；视频配乐、音效、配音、字幕（burn-in 或 SRT）一条线做完。
5. **3D 与引擎管线**：概念草图转 3D 道具、预览后再导出 GLB；或让 agent 直接在 Blender / Unity / Godot 里建场景、调灯光、导 FBX，全程不用手写引擎脚本。

## 架构说明

仓库 README 里**没有传统意义的架构图**（顶部只有 skills.sh、release、CI、许可证等徽章；因未取得可核实的图片直链，本期不附图片，以下用文字讲清架构）：

```
你的一句话需求（人话）
        │
        ▼
┌─ 技能层：上百个 SKILL.md ────────────────────┐
│  按任务分组：起步 / 找方向 / 图片 / 游戏美术  │
│  与 3D / 视频音频 / 社交 / 一致性与训模型 /   │
│  验货整理 / 格式派生 / 工作流 / 排障 / 团队管理 │
│  再按模型家族单列深度技能（GPT Image、Veo、   │
│  Seedance、Kling、ElevenLabs、Meshy……）      │
└──────────────┬───────────────────────────────┘
               ▼
┌─ agent 层：70+ 种 agent ─────────────────────┐
│  Claude Code、Cursor、Codex、Copilot 等，      │
│  通过 skills CLI（npx skills add）装技能，     │
│  按开放 Agent Skills 格式按需加载 SKILL.md     │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 连接层：Scenario MCP 服务器 ────────────────┐
│  https://mcp.scenario.com/mcp（OAuth 或 API   │
│  key 登录）；核心生成闭环：discover → schema  │
│  → run → wait → display → download；run 前   │
│  先 dry-run 报价                              │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 生成层：Scenario 托管模型群 ─────────────────┐
│  图片 / 视频 / 音频 / 3D 各家族模型 + 自定义   │
│  训练模型；一致性靠基准+增量提示词、参考图、   │
│  控制图、身份库锁住角色与品牌                 │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 验货与迭代层 ───────────────────────────────┐
│  Quality Gate（pass/warn/fail）→ Refine     │
│  Loop（立标准 → 批量评审 → 最便宜修正 → 轮数  │
│  上限）→ Model Comparison（同 brief 打擂）   │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 落地层：两条路 ─────────────────────────────┐
│  A. 交付成片：formats 按平台规格派生全套版本   │
│  B. 专家工具：本地 MCP 桥 / Python 驱动本机    │
│     Blender、Maya、ZBrush、Unreal、Unity、    │
│     Godot、Roblox Studio 干活并导出           │
└──────────────────────────────────────────────┘
```

关键思想是“**技能即 know-how**”：模型本身谁都能调，难的是知道每个模型的参数方言、价格陷阱和验货标准——这套技能把 Scenario 团队的生产经验写成了 agent 能直接执行的流程，贵的那一步（生成）发生之前，先把便宜的决策（选模型、报价、验货标准）做完。

## 安装 / 使用方式

```bash
# 1. 先连 Scenario MCP（OAuth 登录，或用 API key）
claude mcp add --transport http scenario https://mcp.scenario.com/mcp

# 2. 装技能（打开菜单按主题挑，或一次装全部 Scenario 技能）
npx skills add scenario-labs/skills

# 3. 只装某一个技能
npx skills add scenario-labs/skills --skill scenario-image

# 4. 想锁定在某个已评审版本：用 release 的 commit 钉住
npx skills@1.7.4 add scenario-labs/skills#<commit> --skill <name>

# 更新：npx skills update
```

装好、连上 MCP 之后，直接用人话问 agent（README 官方示例提示词）：

```
Generate four style-matched potion icons with transparent backgrounds for my RPG inventory
Make a seamless brick texture, then upscale it to 2048 without breaking the tiling
Turn this concept sketch into a 3D prop and let me preview it before I export the GLB
```

---

*数据核对日期：2026-11-05；星数（2,438）、fork 数（247）、创建时间（2026-08-12）、提交数（298）、发布数（27）、许可证（MIT）均为当日 GitHub 仓库页面实测；2026-11-04 专文记录 2,091 星（zendot）；70+ agent 覆盖、核心生成闭环（discover、schema、run、wait、display、download）、专家工具家族（ZBrush、Blender、Maya、Unreal、Unity、Godot、Roblox Studio）及示例提示词均为仓库 README 当日原文；README 中无传统架构图，故本期不附图片，架构以文字说明为准。*

---

## 抖音文案

标题：AI 出图总翻车？这个技能先报价、再出图

正文：Scenario Skills 教 70 多种 AI agent 用 Scenario 出图、视频、音频和 3D：先报价再花钱、角色品牌锁得住、生成完先验货。11 月 5 日实测 2,438 星，源码在 scenario-labs/skills，MIT 开源免费。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #AI生图 #游戏美术

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube 文案

Title: AI Art Keeps Missing the Brief? This Skill Prices First, Then Delivers

Description: Scenario Skills teaches 70+ AI agents to produce images, video, audio, and 3D through Scenario's MCP: priced before you spend, characters locked on-brand, and quality-gated before delivery. Verified Nov 5, 2026: 2,438 stars. Source: scenario-labs/skills, MIT, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #AIGeneration #GameArt

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-05）实测，星数会持续增长，请以仓库页面实时数据为准。*
