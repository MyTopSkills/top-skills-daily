# Ep. 19 · Anthropic Official Agent Skills (2026-11-11)

**Repository:** https://github.com/anthropics/skills
**Category:** Official Collections & Specials
**Date:** 2026-11-11

**Summary:** Anthropic's official open-source skills repo — the "official manual" taught by Claude itself: 19 ready-made skills and 5 plugins, one command installs them into your agent, and document work gets done the official way.

> Note: this is not a brand-new repo from this week — it was created in September 2025. But it is the hottest skill of the past week: +22,371 stars in 7 days, #1 on GitHub Trending's daily ranking for 3 straight days, the biggest weekly gain of any AI repo that week. Per rule 6 of this series, we pick the hottest skill of the last two weeks, and state the reason here.

## Why this pick

- **Stars (measured live on the GitHub repo page, 2026-11-11 00:56 UTC): 192,335 stars, 22,645 forks, and 1,171 watchers**; license Apache-2.0; 62 commits.
- **Growing fast:** +22,371 new stars in the last 7 days (AI Frontier Post, 2026-11-10 data, when it had 190,998 stars); #1 on GitHub Trending's daily ranking on 2026-11-08, 09, and 10, three days in a row, gaining about 800–1,000 stars a day; the biggest weekly gain of any AI repo that week.
- **Official enough:** the publisher is Anthropic itself — the author of the Agent Skills spec. The repo holds skills written by the Claude team, including the production skills behind Claude's document features (docx / xlsx / pptx / pdf), not third-party imitations.
- **The community is pushing it too:** AI Frontier Post ran a hands-on test on 2026-11-10 ("Hands-on with Anthropic's official Agent Skills"); dev.to's hot article on 2026-11-08, "Don't Write More Prompts. Install These 10 Trending 'Skills' Instead", ranks it #3 among the week's ten hottest skills; ByteByteGo's roundup of the 12 hottest skills on LinkedIn also puts it near the front.
- **Why this one instead of the week's other hot picks:** the week's other fast climbers were mostly single-point tools (small new libraries like Agent Autoloop and Teardown) or series already covered (mattpocock/skills in Episode 15, google/skills in Episode 18); anthropics/skills is the origin of the "official skill" category — spec, templates, and production-grade skills all in one place — and the document skills are real production code in use, which makes it a good episode.

## What it does

anthropics/skills solves a core problem: **AI agents doing work often make up the steps from "memory"** — Word layouts come out broken, Excel formulas are wrong, PPT structure drifts. Anthropic's fix is to write the official way into skills and have the agent follow them:

- **19 skills, 5 plugins:** the plugin marketplace is called `anthropic-agent-skills`, with document-skills (the four document skills: docx / xlsx / pptx / pdf), example-skills (12 example skills), claude-api, academy-guide, and discernment-nudge — 5 plugins in total.
- **The document quartet is the main event (production-grade):** these four skills are the real implementation behind Claude's document features, now open-sourced under Apache-2.0 as a reference. The docx skill is especially detailed: create new documents with a `docx` (npm) script, edit old ones by unzipping and changing `word/document.xml` then repacking, and read content by converting to Markdown with `pandoc`; it also writes front-line pitfalls into a "gotchas" list — default page size is A4, tables need both column widths and cell widths set, lists can't take a raw `•`, `\n` can't be used, and the table of contents depends on built-in heading styles, and more.
- **Skills come with a built-in "inspection" flow:** the docx skill requires the finished document to be rendered and eyeballed — convert to PDF with LibreOffice, then to images, and check page by page; the companion scripts cover everything: `merge_runs.py` (merges Word's split text runs so find-and-replace can find words), `comment.py` (writes the six cross-linked files a comment needs in one go), `accept_changes.py` (accepts revisions), and `validate.py` (XSD validation + revision-author checks — redline changes missing `<w:ins>`/`<w:del>` markers get caught).
- **Example skills cover three kinds of work:** creative design (algorithmic-art, canvas-design, theme-factory, frontend-design, brand-guidelines, slack-gif-creator), development (mcp-builder, webapp-testing, web-artifacts-builder, claude-api), and enterprise communication (internal-comms, doc-coauthoring), plus skill-creator (the skill that teaches you to write skills), academy-guide (recommends Claude Academy courses on demand), and discernment-nudge (adds two or three follow-up questions after an answer, helping you verify key facts and reasoning).
- **Spec and templates in the same repo:** the repo also holds `spec/` (the Agent Skills spec itself) and `template/` (a skill template). The bar for writing a new skill is as low as it gets: one folder + one `SKILL.md`, with frontmatter needing only two fields, `name` and `description`.
- **Two honest caveats (from the README's disclaimer):** the skills are "for demonstration and teaching only" — Claude's built-in behavior may differ from what's in the repo; for critical work, test thoroughly in your own environment first.

## Typical use cases

1. **Writing a Word report:** have Claude produce a formal report with a table of contents, page numbers, and letterhead following the docx skill, then render it to PDF and inspect it page by page before delivery — instead of submitting on a feeling.
2. **Making an Excel quote sheet:** the xlsx skill builds a quote/budget sheet with live formulas — the numbers are computed, not typed in by hand.
3. **Making a PPT briefing:** the pptx skill tells one story in 3 slides, with structure, master slides, and placeholders done the official way.
4. **Reading PDF forms:** the pdf skill extracts PDF form fields and reassembles the content, then converts it to another format for further use.
5. **Producing visuals and sites on brand:** brand-guidelines + frontend-design + canvas-design together let the agent produce frontend pages and visuals in your brand colors and design rules, without drifting.

## Architecture

Anthropic's official skills follow the Agent Skills spec's standard form — **progressive disclosure**:

- **L1 metadata layer:** YAML frontmatter at the top of SKILL.md (`name`, `description`; document skills also carry `license`) — the agent uses this compact summary for discovery and routing, deciding whether to load the skill after reading only a few dozen words.
- **L2 core instruction layer:** the SKILL.md body, with a workflow overview, decision tables (docx, for example, picks its approach three ways: "new / edit old / read content"), and guardrail rules (the gotchas list). The agent loads this layer only after being triggered.
- **L3 reference layer:** detailed scripts and reference files sit in the skill directory's `scripts/` (deterministic operations must go through scripts, not Markdown instructions), read on demand.

```
User request
      │  the agent reads the L1 frontmatter (name + description) to route
      ▼
  Matching skill → load the L2 SKILL.md (flow + decision tables + gotchas guardrails)
      │  read L3 scripts/ on demand when details are needed (deterministic ops go through scripts)
      │  after writing → render and inspect (soffice to PDF → pdftoppm to images)
      ▼
  Execute the official way: docx / xlsx / pptx / pdf…
```

The repo README itself has no architecture or flow diagram (the README is skill descriptions and an install guide, with only a skills.sh badge image), so this report includes no repo architecture diagram — the architecture is explained in words above.

## Install & usage

```bash
# Claude Code: register the official plugin marketplace, then install the document-skills plugin
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills
# The example-skills plugin works the same way
/plugin install example-skills@anthropic-agent-skills
```

```bash
# Universal way (skills.sh)
npx skills add anthropics/skills
```

- **Claude.ai:** the paid version already has these example skills built in; custom skills can also be uploaded per the official docs.
- **Claude API:** pre-built skills can be used and custom skills uploaded — see the official Skills API Quickstart.
- Once installed, just tell the agent what you need — for example: "use the PDF skill to extract this form's fields", "give me a Word report with a table of contents using the docx skill".

---

## Source & links

- Repo: https://github.com/anthropics/skills
- Agent Skills standard: https://agentskills.io
- Official intro (Anthropic blog): https://www.anthropic.com/news/equipping-agents-for-the-real-world-with-agent-skills
- Hands-on test (AI Frontier Post, 2026-11-10): https://aifrontierpost.com/articles/anthropic-official-agent-skills-tutorial/
- License: Apache-2.0 (measured on the repo page, 2026-11-11)
- Language: the skills themselves are Markdown + Python/JS scripts; Node.js needed (for npx install)

## Douyin copy

- 标题：官方技能库，7 天涨 2.2 万星？
- 正文：Anthropic 官方出的 Agent Skills，19 个现成技能一次打包，Word、Excel、PPT 全按官方做法来，写完还自动渲染验货。源码免费：github.com/anthropics/skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Anthropic #Claude

## YouTube copy

- Title: Anthropic's Official Agent Skills — +22K Stars in 7 Days? | Top Skills Daily Ep. 19
- Description: Anthropic's official Agent Skills: 19 ready-made skills in one repo — Word, Excel, PowerPoint and PDF, done the official way, with a built-in render-and-check step. One command installs them: /plugin marketplace add anthropics/skills. Source code: github.com/anthropics/skills
- Tags: #TopSkillsDaily #AIAgent #OpenSource #Anthropic #Claude

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2121440538385580405) (@ITopSkills, with a 54-second English video)
- Douyin / YouTube: Published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-11) and keep growing — check the repository page for live numbers.*
