# Ep. 29 · stitch-skills (2026-11-21)

**Repository:** https://github.com/google-labs-code/stitch-skills
**Category:** Design & UI
**Date:** 2026-11-21

**Summary:** A skill pack that teaches your coding agent to use Google Stitch — 16 skills, 3 plugins, connecting "describe it in one sentence and get a design" with "turn the design into React code".

## Why this pick

- **#2 on GitHub Trending weekly this week (measured 2026-11-21 00:56 UTC), #10 on the daily list:** Not an old repo going viral again — a repo the whole internet is opening this week, alongside modern-web-guidance (already recommended in Ep. 15), last30days (Ep. 27), and claude-trading-skills (Ep. 25).
- **Stars (measured on the GitHub repo page, 2026-11-21 00:56 UTC): 11,037 stars, 1,407 forks**; Apache-2.0; created 2026-01-16, 112 commits.
- **Still climbing, not done climbing:** About +370 stars in a day in mid-November, passing 9,700 stars (asadwebs, measured 2026-11-17); a few days later AI Frontier Post measured 10,109 stars and #7 on the weekly list; today it measures 11,037 stars. From 9.7K to 11K within a week — the growth is still going.
- **Not a dead repo:** The latest commit was just yesterday, 2026-11-20 (merging PR #105, fixing the shadcn Tailwind v4 adapter); the last release was 2026-05-18, so this wave of heat isn't driven by a new version — it's a community discovery wave, with hands-on tutorials from DEV, AI Frontier Post, and runany.dev this week running all 16 skills end to end in clean sandboxes, from install to design to code.
- **A new mechanism for the series:** The first 28 episodes covered design skills (Hallmark, Impeccable, diagram-design) and MCP tools (REA), but stitch-skills is the first to explain "skills layered on top of MCP": MCP only provides the tools, skills provide the judgment of "when, in what order, and with what phrasing to call those tools". This is the Agent Skills open standard (agentskills.io) as implemented at Google Labs.
- **Honest disclosure:** Per task rule 6, this episode picks the hottest of the last two weeks, not a brand-new release — the repo was created in January, with no major release recently; the heat comes from November's discovery wave + ongoing maintenance. The last line of the README also states: this is not an officially supported Google product, it doesn't participate in Google's open-source vulnerability rewards program, and support comes from the maintainers.

## What it does

Stitch is Google Labs' AI interface design tool: describe it in one sentence and it generates a design draft, and you can keep editing it conversationally. Stitch itself already provides an MCP server (hosted at `https://stitch.googleapis.com/mcp`) that exposes design generation, editing, and management as tools. But MCP only hands over a loose set of tools — the agent knows what it can call, but not which to call first, how to write the prompt, or how to verify the result. stitch-skills fills in that layer with 16 skills: each skill is a folder containing SKILL.md (the task controller) + scripts (executable checks) + references (knowledge base) + examples (gold-standard examples), loaded on demand by the agent and dropped when done.

- **stitch-design (6 skills, design side):** `generate-design` generates a new interface from text or an image, edits an existing one, and produces 1–5 variants at once (creativeRange in three tiers: REFINE / EXPLORE / REIMAGINE; aspects can limit changes to layout, colors, images, fonts, or copy); `code-to-design` reverse-extracts existing frontend code (React, Vue, etc.) into a Stitch design — designs and code can flow in both directions; `manage-design-system` uploads a DESIGN.md and applies a theme across the whole project; `extract-design-md` extracts a complete DESIGN.md from source code; `extract-static-html` extracts self-contained static HTML (CSS and images all inlined) from a running web app; `upload-to-stitch` uploads local assets, mockups, and HTML into a Stitch project.
- **stitch-build (5 skills, code side):** `react-components` turns Stitch interfaces into a React component system, with automated checks and design-token consistency verification; `react-native` turns them into shippable React Native components (StyleSheet + platform-specific code); `react-vite-dashboard` turns them into a React + Vite dashboard (TanStack Query, DESIGN.md tokens, Web3 read mode); `shadcn-ui` builds apps the shadcn/ui expert way; `remotion` uses Remotion to generate a walkthrough video from a Stitch project with smooth transitions and zooms.
- **stitch-utilities (5 skills, tooling layer):** `enhance-prompt` rewrites a vague idea like "make a settings page" into a Stitch-optimized professional prompt; `design-md` analyzes a Stitch project and generates a semantic DESIGN.md; `site-md` synthesizes a SITE.md project constitution from the project brief; `taste-design` generates a DESIGN.md that enforces high-end, anti-generic-UI standards; `stitch-loop` is the most special one — an autonomous website-building loop (see below).
- **Prompt-enhancement pipeline (the core mechanism of generate-design, quoted from SKILL.md):** Before calling any generation tool, the agent must enhance the prompt: ① look up the project (`list_projects`, creating one with `create_project` if there is none) and the design system (if one exists, use the project-level tokens directly, and never write colors or fonts into the generated prompt); ② look up `design-mappings.md` to swap vague words for professional ones — "Make a nice header" → "Sticky navigation bar with glassmorphism effect and centered logo"; ③ structure the final prompt with a template, writing only layout, content, and structure — never hex color values, font names, or border-radius values (those are managed uniformly at the project level by the design system, and writing them in causes conflicts); ④ after every call, the text descriptions and suggestions in `outputComponents` must be shown to the user.
- **stitch-loop autonomous website-building loop (baton-passing mode):** `.stitch/next-prompt.md` is the baton file (YAML frontmatter holds the page name, the body holds the task + the DESIGN.md design-system block that must be attached). Each loop: read the baton → read `.stitch/SITE.md` (vision, site map, roadmap — don't rebuild pages that already exist) → call the Stitch MCP to generate the page → drop the HTML into `site/public/`, fix relative paths, wire up navigation → optionally visually verify with the Chrome DevTools MCP (start a local server, take screenshots, compare fidelity against the Stitch screenshots) → update the SITE.md map and check things off → write the next baton before finishing. Any driver works: GitHub Actions watching the baton file change, manual review round by round, agent chained dispatch, or repeated manual runs.
- **Verification is a hard gate (react-components, quoted from SKILL.md):** "Phase 1 only counts as complete once all screens have been downloaded via `scripts/fetch-stitch.sh` and visually audited; reading local files directly without this step is prohibited." Generated components also have an AST verification gate: every component file must contain a `Readonly` TypeScript interface named `[ComponentName]Props`, or `npm run validate` fails. Design-token consistency is also a check item.
- **Cross-agent portability is the selling point — and the lie detector:** The same skill set installs in Codex, Claude Code, Cursor, Gemini CLI, and Antigravity; OpenCode needs a manual install; Codex uses `codex plugin marketplace add … --sparse` to pull only the plugin directories it needs; Claude Code / Cursor use `npx plugins add`; but each host handles skill discovery, installation, and metadata slightly differently (a long DEV article dissects this plumbing layer), and OpenCode requires skill names to be lowercase kebab-case — a name like `stitch::…` has to be renamed first.
- **Prerequisites (know before installing):** The skills themselves are free text instructions, but you must first set up the Stitch MCP server per the official Stitch docs — without the MCP, the skills are inert and can't call any tools. The MCP server is hosted by Google, so you don't deploy it yourself.

## Typical use cases

1. **A browse tab for a dating app, in one sentence:** Tell the agent "Make a browse tab for a mobile app for romance and date night ideas." (the README's own words) — first enhance the prompt, then call Stitch to generate, then download the HTML and screenshots into `.stitch/designs/`.
2. **Old frontend code, back into a design draft:** "Upload the frontend code at `/path/to/dashboard` into a Stitch project named 'Dashboard-Migration-2026'." (the README's own words) — code-to-design pulls running code back into Stitch, and after editing it converts back to React, so designs and code flow back and forth.
3. **A 5-page portfolio site, in one sentence:** "Build a 5-page portfolio website with Stitch." (the README's own words) — the stitch-loop baton builds it page by page automatically, every page under the same DESIGN.md, navigation wired up automatically, and the Chrome DevTools MCP screenshots each page to verify fidelity.
4. **Bulk-converting designs to React components:** "Convert all screens in Stitch project `projects/123` to React components." (the README's own words) — react-components fetches each screen's design JSON, downloads, audits, and generates components with Props interfaces; if `npm run validate` fails, fix it until it passes.
5. **Setting a design constitution for a Stitch project:** "Upload our design system from `.stitch/DESIGN.md` and apply it to all screens." (the README's own words) — manage-design-system pins the brand tokens at the project level, so no generated prompt after that writes colors or fonts, and visual consistency is guaranteed by the system.

## Architecture

The repo README has a complete Repository Structure tree (text version) and no embedded architecture image (measured 2026-11-21); the architecture below is transcribed from the README and each SKILL.md — no image links invented:

- **Three layers: skill layer → MCP layer → Stitch service layer.** One sentence from the user → the agent loads skills on demand (at startup it only sees skill names and descriptions, ~100 tokens; the SKILL.md body loads only when used, then references on demand) → the skill calls Stitch MCP tools per the SKILL.md steps (`generate_screen_from_text`, `edit_screens`, `generate_variants`, `list_projects`, `create_project`, `get_screen`, etc.) → the Stitch MCP server (hosted by Google, `https://stitch.googleapis.com/mcp`) → Stitch generates/edits the design → returns `outputComponents` (text descriptions + suggestions + HTML/screenshot download links) → the agent downloads them to local `.stitch/designs/` and updates `.stitch/metadata.json`.
- **Skill set itself (`plugins/`, 3 plugins × 16 skills):** `stitch-design/` (generate-design, code-to-design, manage-design-system, extract-design-md, extract-static-html, upload-to-stitch); `stitch-build/` (react-components, react-native, react-vite-dashboard, remotion, shadcn-ui); `stitch-utilities/` (design-md, enhance-prompt, site-md, stitch-loop, taste-design). Every skill folder has the same structure: `SKILL.md` (task controller) + `scripts/` (executable checks, e.g. react-components' `fetch-stitch.sh`) + `resources/` or `references/` (knowledge base: design mappings, prompt keywords, checklists, style guides) + `examples/` (gold-standard examples, e.g. generate-design's enhanced-prompt.md).
- **Local project files (`.stitch/`, the stitch-loop workspace):** `metadata.json` (Stitch project ID and each screen's id, sourceScreen, canvas coordinates, and size — must be persisted); `DESIGN.md` (the visual design system); `SITE.md` (site vision, map, roadmap, idea pool); `next-prompt.md` (the baton: the next page's task); `designs/` (Stitch output staging: .html + .png per page). Deliverables live in `site/public/` (publishable pages).
- **Host adapter layer:** `.agents/plugins/` (Codex discovers via marketplace-index.json); Claude Code / Cursor install via `npx plugins add`; OpenCode copies skill folders by hand + adds a remote MCP entry in opencode.json; differences in each agent's tool names (e.g. OpenCode's `webfetch` / `bash` vs. Claude's `web_fetch` / `run_command`) are handled by prompt adaptations inside the skills.
- **Verification gates:** react-components' Phase 1 download + visual audit gate, AST checks (Props interfaces) and `npm run validate`; stitch-loop's optional Chrome DevTools MCP visual comparison gate; each skill's "no shortcuts" rules (e.g. generate-design forbids skipping prompt enhancement and forbids full regeneration instead of targeted edits).

```
One sentence from you ──▶ agent loads skills on demand (SKILL.md + only the references needed)
                                │
                                ▼
        Prompt enhancement: look up project/design system → swap vague words for professional ones
                            → structured template (layout and content only, no colors or fonts)
                                │
                                ▼
        Call the Stitch MCP (hosted by Google): generate_screen_from_text / edit_screens / generate_variants …
                                │
                                ▼
        Stitch produces the design → outputComponents (descriptions + suggestions + HTML/screenshot download links)
                                │
                                ▼
        Download to .stitch/designs/ → update metadata.json → convert to React/RN/video when needed
                                │
                                ▼
        stitch-loop: write the next baton .stitch/next-prompt.md, keep building the site
```

## Install & usage

```bash
# Prerequisite: set up the Stitch MCP server first per https://stitch.withgoogle.com/docs/mcp/setup/
# (hosted at https://stitch.googleapis.com/mcp, no self-deployment; without it the skills can't call anything)

# Option A — universal (Claude Code / Cursor / Codex / Gemini CLI, etc.):
npx skills add google-labs-code/stitch-skills

# Option B — Codex (recommended; --sparse pulls only the plugin directories needed):
codex plugin marketplace add google-labs-code/stitch-skills --ref main \
  --sparse .agents/plugins \
  --sparse plugins/stitch-design \
  --sparse plugins/stitch-build \
  --sparse plugins/stitch-utilities

# Option C — Claude Code / Cursor (install into the current project / workspace):
npx plugins add google-labs-code/stitch-skills --scope project --target claude-code
npx plugins add google-labs-code/stitch-skills --scope workspace --target cursor

# Option D — OpenCode (manual):
mkdir -p .opencode/skills
cp -R plugins/stitch-design/skills/generate-design .opencode/skills/generate-design
# Then add the stitch remote MCP entry in opencode.json (see the README)

# Getting started (just say one sentence after installing):
# > Make a browse tab for a mobile app for romance and date night ideas.
# > Edit the login screen to add a 'Remember Me' checkbox and change the button color to blue.
# > Build a 5-page portfolio website with Stitch.
# > Convert all screens in Stitch project `projects/123` to React components.
# > Upload our design system from `.stitch/DESIGN.md` and apply it to all screens.
```

- **Set up the MCP before installing the skills:** The skills are text instructions, the Stitch MCP is the hands; in the wrong order nothing will run.
- **Design system first:** Before generating, let the agent check whether the project has a design system — use it directly if it exists, or run manage-design-system or design-md to generate a DESIGN.md first; don't write colors or fonts into the generation prompt yourself.
- **Edit rather than regenerate:** If the layout is mostly right, use the Edit flow to change one thing at a time; only regenerate when the underlying layout is wrong.
- **Note on OpenCode renaming:** Skill names like `stitch::…` must be renamed to lowercase kebab-case matching the folder name in OpenCode, or they won't load.

---

## Source & links

- Source repo: https://github.com/google-labs-code/stitch-skills
- Stitch website / MCP setup: https://stitch.withgoogle.com (MCP setup page: https://stitch.withgoogle.com/docs/mcp/setup/)
- Agent Skills open standard: https://agentskills.io
- License: Apache-2.0 (measured on the repo page, 2026-11-21)
- From: google-labs-code (Google Labs); the README states clearly: not an officially supported Google product
- Hands-on references: DEV long read https://dev.to/mech_app_ai/stitch-skills-how-googles-agent-skills-standard-turns-mcp-servers-into-reusable-workflow-2la6 ; AI Frontier Post hands-on tutorial https://aifrontierpost.com/articles/stitch-skills-google-stitch-design-tutorial/ ; runany.dev https://runany.dev/blog/stitch-skills/

## Douyin copy

- 标题：让 AI 自己开设计工具？Google 这招绝了
- 正文：stitch-skills 是 Google Labs 的技能包，16 个技能教你的 coding agent 用 Stitch MCP 出设计稿、再转成 React 代码。本周 GitHub Trending 周榜第 2，11,037 星，源码在 google-labs-code/stitch-skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Stitch
- 发布由用户手动操作。

## YouTube copy

- Title: Teach Your Agent to Design in Google Stitch
- Description: stitch-skills is a Google Labs skill pack — 16 agent skills that teach your coding agent to design in Google Stitch over MCP, then turn designs into React code. #2 on GitHub Trending this week with 11,037 stars. Source: google-labs-code/stitch-skills.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Stitch #GoogleLabs
- 发布由用户手动操作。

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2123949797703061683) (@ITopSkills, with 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-21) and keep growing — check the repository page for live numbers.*
