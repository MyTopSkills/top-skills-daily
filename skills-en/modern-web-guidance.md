# Ep. 23 · Modern Web Guidance (2026-11-15)

**Repository:** https://github.com/GoogleChrome/modern-web-guidance-src
**Category:** Official Collections & Specials
**Date:** 2026-11-15

**Summary:** An agent skill led by the Google Chrome team — it feeds a coding agent expert write-ups plus browser compatibility data for 250 modern web platform features, so it stops writing frontend code the way people did years ago.

> Note: Modern Web Guidance was created on 2026-01-27, not a new release this week; but it hit #3 on GitHub Trending daily on Nov 12, v7.0.2 shipped Nov 3, and the repo was still pushing updates on Nov 14 — one of the hottest agent skills of the last two weeks, so it was picked under the "hottest in the last two weeks" rule. None of the previous 22 episodes covered a "web platform new-features guidance" skill, so there is no overlap.

## Why this pick

- **Stars (measured on the GitHub repo page, 2026-11-15 00:56 UTC): source repo 6,061 stars, 403 forks; distribution repo 15,251 stars, 553 forks**; code Apache-2.0, guide content CC-BY 4.0; created 2026-01-27, 1,612 commits.
- **Climbing the charts this week:** #3 on GitHub Trending daily on 2026-11-12 (luongnv.com daily digest); v7.0.2 released 2026-11-03, v7.0.1 on 2026-10-21, v7.0.0 on 2026-10-10; last push to the repo 2026-11-14.
- **Measured results, not slogans (README "Evals" snapshot, 2026-11-08):** Claude Code (opus-5-5), 215 tasks / 1,801 checkpoints, pass rate **57% → 88% (+31pp)**; Codex (gpt-6.1-sol) **54% → 82% (+28pp)**; Antigravity (gemini-4-argon) **58% → 94% (+36pp)**. Four eval rounds on Nov 2 / 4 / 6 / 8 showed stable gains of +27 to +36pp.
- **The team behind it carries weight:** In the README's own words — stewarded by the Google Chrome, Microsoft Edge, Mozilla Firefox, and MDN teams, together with the web developer community.
- **Why this one over other hot repos this week:** obra/superpowers (317K stars) is also on the charts this week, but it is a repo from October 2025, and its "development methodology" angle overlaps with Ep. 15 mattpocock/skills, Ep. 19 anthropics/skills, and Ep. 22 EGM's process-spec angle; addyosmani/agent-skills (115K stars) was already evaluated in Eps. 21 and 22 and is not being repeated yet. Modern Web Guidance is the first "web platform knowledge base" skill in the series — a brand-new angle.

## What it does

Modern Web Guidance solves one core problem: **LLM training data is full of old code**. A coding agent defaults to outdated patterns: hand-writing piles of JS for dialogs, animations, and form validation, when the browser has long had native, high-performance solutions; and even when the model knows an API exists, it lacks the density of production-grade write-ups, so the code it writes works but isn't modern or maintainable.

- **250 modern web feature guides:** 140 on CSS & Layout, 36 on HTML & DOM, 74 on JavaScript & APIs, covering web platform capabilities from recent years to the cutting edge: View Transitions, container queries, Popover API, Anchor Positioning, scroll-driven animations, `:user-invalid` form validation, Passkeys, WebMCP, built-in browser AI (native translation / summarization / language detection), and more. Each guide includes expert write-ups, gotchas, lightweight fallback plans, and Baseline browser compatibility data.
- **Three-step workflow (README "How It Works"):** ① the agent activates the `modern-web-guidance` skill when it gets a relevant task; ② local semantic search — `modern-web-guidance search "<query>"`, matching the most relevant guides with an offline embedding model + BM25 search engine, **zero network calls, zero API keys**; ③ retrieve the guide — `modern-web-guidance retrieve <guide-id>`, injecting the target code patterns, gotchas, and fallback plans into the agent's context.
- **legacy-scan finds old patterns in one pass:** `npx modern-web-guidance@latest legacy-scan .` scans the whole codebase, finds legacy patterns still in use, and returns a list of what can be modernized.
- **Safe Adoption:** distinguishes purely additive enhancements (old browsers silently ignore them) from critical behavior (write a <50-line lightweight fallback, no heavy polyfill); adapts dynamically using real-time compatibility data from the Baseline project; Origin Trial APIs and volatile features (new single-engine features from the last 3 months) are searchable but not retrievable by default — a developer must explicitly unlock them in `.mwgrc`, so the agent never adopts an unstable API on its own.
- **Two skill packs (`install --choose` lets you pick):** `modern-web-guidance` (~205 tokens, general guidance on modern browser APIs / layout / performance), `chrome-extensions` (~175 tokens, Manifest V3, background workers, extension APIs, Chrome Web Store publishing).
- **A validation system that talks in evals:** a closed-loop verification pipeline — expert guides → simulated dev tasks on real web apps (daily-grind, devtools-times) + a Playwright scorer (source patterns, computed styles, runtime DOM, accessibility state) → self-healing calibration where the gold-standard solution must pass 100% and the unmodified baseline must pass 0% → end-to-end agent comparisons with and without guidance; anything the model already knows gets cut, keeping only guidance that actually improves results.
- **Privacy:** the CLI works fully offline; Google only collects anonymous usage (install counts, the agent name making the call, guide IDs retrieved, search terms), never the raw prompt; `DISABLE_TELEMETRY=1` opts out.
- **Note (README, quoted):** Anthropic stopped updating third-party plugins in the `claude-plugins-official` marketplace on October 12, so an install from the old marketplace stays stuck at v0.0.194 — install from the `googlechrome` marketplace instead to keep getting updates.

## Typical use cases

1. **Dialogs / drawers / banners without hand-written state machines:** Let the agent build them with the Popover API + Anchor Positioning + top-layer entry animations — native accessibility and focus management included, dozens of lines of JS saved.
2. **Upgrading page animations:** Scroll-driven animations, cross-document View Transitions, `@starting-style` entry transitions — replacing heavy animation libraries, with animations running on the compositor for smoother motion.
3. **Modernizing a legacy project in one sweep:** Run `legacy-scan` across the whole repo once, get a list of replaceable legacy patterns, then fix them one by one following the guides.
4. **Native forms and validation:** `:user-invalid`, field-sizing, invoker commands, declarative dialog/popover controls — less JS, fewer accessibility bugs.
5. **Giving the agent built-in browser AI:** Use the browser's native translation / summarization / language detection APIs for features, without calling external services or sending user data off the device.

## Architecture

The repo README has no architecture or flow diagram (only a text box diagram of the eval pipeline), so this report includes no repo architecture diagram. The architecture below is transcribed from the README's "How It Works", "Evals", and "Available Skill Packs" chapters:

- **Content layer (`guides/` + `features/` + `skills-src/`):** 250 expert guides and a feature index, the skill definition source files; guide content CC-BY 4.0, some derived from MDN / W3C / WHATWG / IETF spec documents.
- **Retrieval layer (`src/` + `bin/` CLI):** the `modern-web-guidance` npm package, self-contained with zero external dependencies; built-in offline embedding model + BM25 search engine, so search / retrieve run fully locally with no network calls.
- **Distribution layer:** generated skill packs (`.agents/skills`), npm (`npx modern-web-guidance@latest install` interactive wizard), `npx skills add`, GitHub CLI (`gh skill install`), and the plugin marketplaces for Claude Code / Codex / Copilot / Antigravity / Grok / Kimi.
- **Validation layer (evals + Eval Dashboard):** simulated dev tasks + Playwright scorer + calibration loop + with/without-guidance end-to-end comparisons, with a public dashboard at googlechrome.github.io.
- **Configuration layer (`.mwgrc`):** unlock switches for Origin Trial and volatile features, committable to the repo and shareable with the team.
- **End-to-end data flow:**

```
User task ──▶ skill activates ──▶ local semantic search (offline embedding + BM25)
                                     │
                                     ▼
                          retrieve a guide (patterns + gotchas + fallbacks + Baseline compat data)
                                     │
                                     ▼
                          agent writes code per the guide (native APIs first)
                                     │
                                     ▼
                     eval loop: Playwright scorer validates → guides keep being calibrated
```

## Install & usage

```bash
# Interactive install wizard (recommended):
npx modern-web-guidance@latest install

# Try it without installing:
npx modern-web-guidance@latest search "animate a dialog modal backdrop"
npx modern-web-guidance@latest retrieve "animate-to-from-top-layer"
npx modern-web-guidance@latest legacy-scan .

# Other install methods:
npx skills add GoogleChrome/modern-web-guidance
gh skill install GoogleChrome/modern-web-guidance

# Claude Code plugin (use the googlechrome marketplace, not the discontinued claude-plugins-official one):
/plugin marketplace add GoogleChrome/modern-web-guidance
/plugin install modern-web-guidance@googlechrome

# Codex:
codex plugin marketplace add GoogleChrome/modern-web-guidance
codex plugin add modern-web-guidance@googlechrome

# Antigravity:
agy plugin install https://github.com/GoogleChrome/modern-web-guidance

# Update:
npx modern-web-guidance@latest update
```

- **Note:** Experimental Origin Trial APIs and volatile features are off by default — unlock them explicitly in `.mwgrc` with `"allowOriginTrials": true` / `"allowVolatileFeatures": true`; the CLI works fully offline, and `DISABLE_TELEMETRY=1` turns off anonymous usage stats.

---

## Source & links

- Source repo: https://github.com/GoogleChrome/modern-web-guidance-src
- Distribution repo: https://github.com/GoogleChrome/modern-web-guidance
- Official docs: https://developer.chrome.com/docs/modern-web-guidance
- Eval Dashboard: https://googlechrome.github.io/modern-web-guidance-src/
- Guide index (250 guides, grouped by CSS / HTML / JS / forms / accessibility etc.): https://github.com/GoogleChrome/modern-web-guidance-src/tree/main/guides
- License: code Apache-2.0, guide content CC-BY 4.0 (measured on the repo page, 2026-11-15)
- Language: TypeScript CLI + Markdown guides; the npm package is self-contained with zero external dependencies

## Douyin copy

- 标题：AI 写前端还在用 5 年前的老写法？Chrome 出手了
- 正文：Google Chrome 出品的 Modern Web Guidance，250 个现代 Web 特性指南直接喂给编码 agent，弹窗、动效、表单全用浏览器原生能力，实测 Claude Code 通过率 57% 涨到 88%。源码：github.com/GoogleChrome/modern-web-guidance-src。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Chrome #ClaudeCode

## YouTube copy

- Title: Your AI Writes Frontend Like It's 2019. Chrome Fixed That | Top Skills Daily Ep. 23
- Description: Google Chrome's Modern Web Guidance feeds your coding agent 250 expert guides on modern web platform features — Popover, View Transitions, Anchor Positioning — so it stops reaching for legacy patterns. Eval results (Nov 8): Claude Code 57% → 88%. Source code: github.com/GoogleChrome/modern-web-guidance-src
- Tags: #TopSkillsDaily #AIAgent #OpenSource #Chrome #ClaudeCode

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2121777738277343463) (@ITopSkills, with 54-second English video)
- Douyin / YouTube: published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-15) and keep growing — check the repository page for live numbers.*
