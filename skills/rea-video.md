# 第 16 期 · rea-video（2026-11-08）

**源码仓库：** https://github.com/JuneYaooo/rea-video
**分类：** 搜索、数据与逆向
**推荐日期：** 2026-11-08

**一句话定位：** 给 AI agent 的视频逆向工程技能：给它任意一条视频，它逐镜告诉你每一镜是实拍、AI 生成还是代码做的，再给出一份复刻方案。

## 为什么选它

- **新：**仓库建于 2026-10-29，至今仅 10 天。
- **热：**2026-11-03 左右仅 24 星（upstar 新榜记录 spotted at 24），2026-11-08 00:56 UTC 实测已达 **3,685 stars、529 forks**——5 天涨了约 3,600 星，登上 GitHub 日榜与 SkillsLLM、HotRepo 等新榜；另有 GitHunt 的介绍短视频同步传播。
- **对得上读者的线：**做短视频的人每天都在问"这条爆款怎么拍的"——这个 skill 就是把这个问题自动化、证据化。

## 详细功能描述

rea-video 不是一键生成视频的工具，而是一台"视频拆解仪"。输入一条视频，它输出三样东西：

1. **一句话摘要**，例如"41% AI video + 59% code UI, 8 s of real screen recording, library music at 122 BPM"；
2. **复刻方案**，按"自己拍 / 用模型生成 / 用代码写"三类分工；
3. **完整 `report.html`**，逐镜配帧、证据、提示词、机位灯光说明与音频拆解。

它能拆的视频类型（README "What it can break down"）：

| 类型 | 例子 | 能给你的结论 |
| --- | --- | --- |
| 实拍 | 口播、桌面摆拍、手持产品演示、vlog、探店 | 机位与布景、景别、运镜、灯光（12 种布景方案附器材清单）、调色 |
| AI 视频 | 文生/图生视频、AI 短剧、AI MV | 判定证据、每镜反推提示词、按生成次数分批、推荐模型 |
| 数字人 | 音频驱动肖像、唇形同步 | 哪些镜是数字人、需要什么肖像与音频 |
| 3D / 动画 | Blender/C4D 讲解、产品动画、二维动画、定格 | 该用视频模型生成，还是用 3D 代码渲染 |
| 代码 / 模板 | 动态文字、UI 演示、图表、卡片式幻灯 | 文字、版式与动效时序，可直接重建为 Remotion 工程 |
| 录屏 | 软件教程、网页演示 | 哪些部分是必须自己录的真实素材 |
| 混合 / 剪辑 | AI 人物 + 代码 UI + 真实录屏 | 每镜单独判定，再按原时间线拼回 |

除画面之外，每条视频还会拆：**字幕与花字**（每行起止时间，可导出 SRT/ASS，含颜色、描边与入场方式）、**贴纸/emoji/画中画**（位置与停留时长）、**剪辑**（切点位置、节奏、是否卡点）、**音频**（真人还是 AI 配音、AI 音乐还是曲库音乐及 BPM、每个音效落点）、**需自备的素材**（录屏、截图、产品照片）。

**准确率（README Accuracy 表，41 条视频实测，按镜头时长加权）：**

| 模式 | 调优集（15 条） | 留出集（16 条） | 转码后微信视频（10 条） |
| --- | --- | --- | --- |
| 仅离线工具（免费） | 98.3% | 99.6% / 98.9% | 88.6% |
| + 视觉模型（Gemini） | — | 99.6% / 99.8% | 99.6% |
| + agent 人工复核 | — | 99.6% / 99.8% | 100% |

真实资产检出率 97–99%，分镜边界全部正确。复现方法见仓库 `eval/RESULTS.md`。离线工具模式不联网、免费，在原始文件上已足够准；平台下载的转码视频会抹掉噪声证据，需加视觉模型（Gemini 或豆包均可）或 agent 看图复核。

**与 Hypit 的区别（README FAQ）：**Hypit 是"给参考视频、直接出成片"；rea-video 不渲染视频，它先弄清原片是怎么做的，再给拍摄方案、提示词或代码路径。想快速出个像的用 Hypit，想搞懂原片做法并便宜复刻用 rea-video，两者可搭配。

## 典型应用场景

1. **拆爆款学拍法：**看到一条数据好的口播/带货视频，丢给它，拿到机位、灯光、剪辑节奏与字幕样式的完整拆解，照着拍下一条。
2. **鉴别 AI 视频：**收到一条"看起来像实拍"的视频，让它用帧率规律、噪声、元数据 AIGC 标签等硬证据判定，AI 痕迹无处藏（实测曾靠卷轴上的假汉字识破 AI 镜头）。
3. **复刻产品广告：**把竞品广告拆成"拍什么 / 生成什么 / 写什么代码"三张清单，换自己的产品重拍，成本可控。
4. **代码还原动效视频：**动态文字、图表、卡片类视频直接拆成 Remotion 工程方案，不用逐帧猜时序。
5. **做视频选题研究：**批量拆解同类账号的视频，总结出可复用的镜头结构与节奏模板。

## 架构说明

四步流水线（README "How it works"，仓库配有流程图 `docs/rea-flow_en.svg`）：

![rea-video pipeline](https://raw.githubusercontent.com/JuneYaooo/rea-video/HEAD/docs/rea-flow_en.svg)

1. **Split（切分）：**把视频切成镜头；把音频分离成人声、音乐、音效三轨。
2. **Gather evidence（取证）：**量帧（帧率规律、传感器噪声、整幅画面是否整体平移、元数据中的 AIGC 标签）；看图（手、文字、物理合理性）；听音（BPM、调性、人声还是歌唱）。
3. **Decide（判定）：**硬证据（AIGC 标签、帧率规律）优先于"看起来像"；有冲突的镜头标记出来交 agent 人工看图复核。
4. **Plan the remake（复刻排镜）：**按目标视频模型的实际能力（最长片段、多镜支持、参考图数量）把镜头分批，生成拍摄清单、反推提示词或代码方案。

报告语言可选中英文（agent 传 `--lang` 参数）；详细文档目前为中文，agent 会读中文文档、用你的语言回答。

## 真实案例（仓库 README Examples，原数据）

- **165 秒 AI 音乐视频 · 86 镜：**正确判定整首歌为 AI 生成（Suno 制作）；视觉模型曾把部分镜头误判为"实拍剧情"，agent 发现卷轴上的假汉字后纠正为 AI。
- **19 秒混合剪辑 · 10 镜：**AI 人物对话 + 代码 UI + 8 秒真实录屏；5 个对话镜头共用同一布景，一次生成即可覆盖。
- **67 秒 3D 讲解 · 21 镜：**全 3D、AI 旁白；10 次视频生成可完成，或让 LLM 写 Blender / Three.js 代码。
- **70 秒产品宣传片 · 12 镜：**83% 代码动效、12% 录屏，无需视频模型，一个 Remotion 工程即可复刻。
- **72 秒实拍开箱 · 29 镜：**全实拍，顶置手机机位、一块地毯、一个机位、无旁白；离线工具曾误判 35% 为 AI，agent 复核后纠正为 97% 实拍。
- **58 秒 AI+真人混合 · 21 镜：**75% 真实（口播 + 实拍手机屏）、25% AI；AI 部分靠即梦水印与礼盒上的乱码文字被抓出。
- **翻拍（Remakes）：**配合姊妹项目 capsule-cinema，可按原片的机位、动效、节奏与转场换元素重拍；仓库展示了 OiiOii 公众号文章中的三组翻拍对照（俯拍换装、纸雕水彩动画、手持产品视频），每组含原版与换装版四路同步对比。

仓库头图案例：左侧 TikTok 手机实拍广告 vs 右侧 AI 翻拍换产品——rea-video 判定左侧全实拍、一个布景两个机位，右侧全 AI 生成、8 个镜头 3 次生成即可。

![rea-video 判定示例](https://raw.githubusercontent.com/JuneYaooo/rea-video/HEAD/docs/cases/demo.gif)

## 安装 / 使用方式

在 Claude Code、Codex 或任何能跑命令的 agent 里说一句话：

```
Install https://github.com/JuneYaooo/rea-video, then break down this video: /path/to/video.mp4
```

agent 会自行安装 CLI、学习工作流并跑完全程。手动安装：

```bash
brew install ffmpeg            # 或 sudo apt install ffmpeg
git clone https://github.com/JuneYaooo/rea-video && cd rea-video
bash scripts/install_skill.sh  # 安装 CLI，并把 skill 链接进 ~/.claude、~/.codex、~/.agents
rea-video --help
```

可选：接一个视频模型（Gemini 或豆包），把 endpoint 与 key 交给 agent，可提升实拍/AI/3D 判定准确率，并为每镜写出反推提示词；不接也能用，agent 能看图时会自行复核不确定的镜头。自动翻拍（capsule-cinema）先免费试跑，确认后才调用付费模型。

**注意：**作者在 FAQ 中明确表示，rea-video 是用来学习视频结构、节奏与技法、再用自己有版权的素材复刻，不要直接挪用他人的 footage、音乐、人物形象，发布时遵守平台规则与 AI 内容标注要求。

---

## 抖音文案

**标题：**爆款视频怎么拍的？它 5 天涨了 3600 星

**正文：**rea-video 是个 AI agent 技能，给它任意一条视频，它能逐镜拆出每镜是实拍、AI 生成还是代码做的，连字幕、剪辑节奏、配乐 BPM 都给你，再附一份复刻方案。10 月 29 日才建仓，5 天就冲到 3685 星。源码：github.com/JuneYaooo/rea-video

**话题标签：**#TopSkills每日推荐 #AI智能体 #开源工具 #视频逆向 #rea-video

## YouTube 文案

**Title:** This Skill Reverse-Engineers Any Video Shot by Shot — 3,685 Stars in 5 Days

**Description:** rea-video is an agent skill for Claude Code and Codex. Hand it any video and it tells you shot by shot what was filmed, AI-generated or built in code — captions, cuts, audio and all — then hands you a plan to remake it. Launched Oct 29, 2026, it jumped from 24 to 3,685 GitHub stars in 5 days. Source: https://github.com/JuneYaooo/rea-video

**Tags:** #TopSkillsDaily #AIAgents #OpenSource #VideoAnalysis #ClaudeCode

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-08）实测，星数会持续增长，请以仓库页面实时数据为准。*
