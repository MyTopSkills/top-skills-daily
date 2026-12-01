# Ep. 4 · imozuru (2026-10-27)

**Repository:** https://github.com/MaryCache/imozuru
**Category:** Search, Data & Reverse Engineering
**Date:** 2026-10-27

**Summary:** A Claude Code research skill that "refuses summaries": instead of handing you an answer, it follows the citation chain all the way to the primary sources and verifies every excerpt character by character with a program, so you read the originals and judge for yourself.

## Why this pick

- **A new version just came out yesterday**: the latest release is **2.1.0, released 2026-10-26** (verified on the repository page; 2.0.0 was 10-25 and 1.0.0 earlier — all 3 releases squeezed into the last few days, iterating extremely fast).
- **On this week's GitHub Trending**: a third-party review (explainx.ai, data as of 2026-10-24) records that it has **gained 1,173 stars since October 13** and made that week's GitHub trending on the strength of it; live check of the repository page on 2026-10-27 shows **1.3k stars and 60 forks**, consistent with that growth curve.
- **A different direction from previous issues**: 10-24 was a security-audit skill, 10-25 a visual-explanation skill, 10-26 a codebase knowledge graph; today is a completely different direction — a **research-methodology skill**, and a rare example of "writing intelligence-studies theory into skill rules".
- **The other hot candidate considered the same day**: mksglu/context-mode (context-window optimization, 32.4k stars) was also trending at the same time, but its latest release was still 2026-06-30 — less "new" than imozuru — so imozuru was picked today.

## What it does

imozuru targets two chronic problems with LLM research: first, summaries strip away the details a reader needs to judge for themselves; second, if you don't know a field's jargon, you can never search for the right keywords. Its approach is "weave the web first, follow the vines, and hand over only verbatim excerpts":

1. **Write the question + stake the claims**: Claude first drafts a research question and 3–6 claims that must be backed by sources, at least one of which must carry a qualifier from your original wording, and more than half of which should be "unanswerable without reading the original text" — so the goal can't be set too loosely.
2. **Draw a map of the field**: two web-search subagents with different approaches collect the field's terminology, key people, and knowledge hubs in parallel, writing them into `map.md`. Two searchers exist to hedge against the "AI walks down one path and never looks back" tendency (the README cites a 2026 HypoSearch observation).
3. **Follow the vines (imozuru-shiki, 芋蔓式, "potato-vine style")**: trace references, papers that cite them, and authors along the chain. For papers, it walks the OpenAlex API citation chain (script `chain.py`, no API key needed); for fields without papers (painting techniques, audio mixing, etc.), it follows in-article links and "I learned this from so-and-so's post" style clues.
4. **Store only originals, never summaries**: source texts are stored in `sources/`; 404 dead links and login walls are discarded after verification. This is a deliberate design: the README cites Kuhlthau (1991) — summarizing in detail during the early, confused stage of research causes "premature closure" that interferes with the search itself.
5. **Verify excerpts character by character**: before generating the excerpt pages, the script `report.py` mechanically checks that every excerpt appears **verbatim** in the cited line of the original text — off by one character and the page is not generated. This is a hard constraint against the known failure mode of LLM research "rewriting / fabricating quotations".
6. **Outputs**: `map.md` (field map), `log.md` (what was searched each round, what came out, why some leads were abandoned), `sources/` (original texts), `extracts.json`, excerpt pages by claim in `report.html`, and a dashboard page.
7. **Source grading labels**: every saved source gets a label, and you decide how much to trust it — Paper (peer-reviewed / conference papers, arXiv preprints), First-hand (first-person accounts), Observation (notes on someone else's work / methods), Roundup (articles that collect and retell), Official (official docs for a tool or product).
8. **Watch mode**: turn on RSS collection for the hubs you dug up (Qiita / Zenn tags, note, YouTube, blogs, arXiv, etc.) with `/imozuru watch <topic>`.
9. **Two explicit stopping rules**: first, all claims have found their footing in original texts (borrowing the HALT idea from Roh and Han 2026); second, saturation — stop when over 70% of the sources the two searchers list are already on the map (borrowing Kastner 2007's use of overlap between two independent searches to estimate the total; the README admits the 70% figure is provisional, set during trial use).

**Limitations (as stated)**: the instructions, script prompts, and excerpt-page labels are currently in **Japanese**, and have only been verified for Japanese requests — the English README helps with installation but cannot guarantee English research quality; because it runs sub-agents and does heavy fetching, token spend is far above a normal conversation; if the plugin auto-updates, new code runs on your machine without human review; your question content leaves the machine as search terms — **do not use it for research involving confidential or personal information**; it does not bypass paywalls; the 70% saturation threshold is provisional, source labels are scored by the model, and key literature may still be missed — treat the output as "a well-organized starting point for reading", not as conclusions.

## Typical use cases

1. **Entering a completely unfamiliar field**: for example, suddenly needing to understand a new technology direction or the backstory of a policy change — first let it weave a map of terms / people / hubs, then follow the vines, instead of asking "tell me about it" and being led astray.
2. **Writing something that needs citations and can't invent sources**: when every key claim in a paper, report, or long post needs a verbatim line number to back it, use its character-verified excerpt pages to reconcile them.
3. **Tracing where a popular claim actually comes from**: for conclusions, figures, and famous quotes circulating online, do "source tracing" — see what the original source actually said and whether retellings distorted it.
4. **Researching craft and experience-based knowledge**: for painting techniques, audio mixing, and other knowledge that lives in blogs and videos rather than papers, use its link tracing + source labels to separate first-hand experience from retellings.
5. **Following a topic long-term**: turn on watch mode for the hubs you've already dug up, collect new posts via RSS, and effectively give a research topic its own automatic clipping service.

## Architecture

The repo README includes a ready-made flow diagram (see the image below); overall it is a closed loop of "two searchers + citation chain + verbatim verification":

```
Your one question
        │
        ▼
┌─ 1. Stake the claims ──────────────────────────────┐
│  Draft the research question + 3–6 claims that must │
│  be backed by sources (at least 1 with a qualifier  │
│  from the original wording; over half require reading│
│  the original text)                                  │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 2. Draw a field map (map.md) ─────────────────────┐
│  Two web-search subagents with different approaches │
│  run in parallel: terminology / key people /        │
│  knowledge hubs                                      │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 3. Follow the vines ──────────────────────────────┐
│  Papers: OpenAlex citation chain (chain.py, no key) │
│  Non-papers: in-article links / author-clue tracing │
│  Original texts stored in sources/; dead links and │
│  login walls discarded                               │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 4. Stopping decision ─────────────────────────────┐
│  All claims have found footing in original texts    │
│  (HALT), or sources on the map exceed 70%           │
│  (saturation)                                        │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 5. Verbatim verification + output ────────────────┐
│  report.py: excerpts must match original lines      │
│  character by character, or nothing is generated     │
│  Output: report.html excerpt pages + dashboard +    │
│  log.md                                              │
└──────────────────────────────────────────────────────┘
        ▲ Optional: watch mode (RSS) keeps collecting new posts
```

The key architectural idea is "**write the methodology as executable rules**": the stopping conditions, the dual searchers, and the verbatim verification are not verbal suggestions but hard flows and script checks inside the skill; the repo also includes a theory document explaining, rule by rule, which part of which paper each rule comes from. The price is that nothing is ever summarized — what it hands you is original text with line numbers, not a read-through.

**Flow diagram (the "スキルのフロー" section of the repo README, verified direct link)**:

![imozuru skill flowchart: 6 steps from question to verbatim-verified excerpts](https://github.com/MaryCache/imozuru/raw/main/assets/figures/flow.webp)

> Caption: the flowchart in the repo README, showing the complete path from writing the question, drawing the map, and following citations to producing verbatim-verified excerpts. There is also a dashboard screenshot (not an architecture diagram): https://github.com/MaryCache/imozuru/raw/main/assets/screenshots/dashboard.webp

## Install & usage

```bash
# Option 1: Claude Code plugin (recommended)
/plugin marketplace add MaryCache/imozuru
/plugin install imozuru@imozuru

# Option 2: skills CLI
npx skills add MaryCache/imozuru

# Option 3: manually copy skills/imozuru/ to ~/.claude/skills/imozuru/
```

Then tell Claude Code:

```
/imozuru <your research topic>        # Start a round of research
/imozuru watch <topic>           # Turn on RSS collection for the hubs you dug up
```

To try just the excerpt-page generator first (without running the full flow):

```bash
python3 skills/imozuru/scripts/report.py examples/demo
```

**Prerequisites**: Python 3.10+ standard library is enough, no API key needed (OpenAlex is key-free). Optional tools improve results: `pdftotext` (PDF text), `pdftoppm` + `tesseract` (scanned PDFs; Japanese scans need the `jpn` / `jpn_vert` language data), `yt-dlp` (YouTube subtitles), `ax` (HTML to Markdown); when a tool is missing, the relevant source explicitly reports FAIL instead of silently degrading.

**Security note**: the plugin has no version number by default — every commit to main counts as a new version; if auto-update is on, it is equivalent to letting unreviewed new code run on your machine. If that matters to you, turn off auto-update on the `/plugin` marketplace page or update manually with `claude plugin marketplace update imozuru`.

---

*Data verified on 2026-10-27; star / fork counts, the latest release (2.1.0, 2026-10-26), license, and language were checked live on the repository page and in a browser that day; the +1,173 stars since 10-13 and the trending information are as shown on the third-party review page (explainx.ai, data as of 2026-10-24), cited only as popularity context.*

*Additional verification (live browser re-check completed 2026-10-27): the comparison candidate mksglu/context-mode's main language is TypeScript 68.8%, its latest commit is a 2026-10-27 CI update (not a feature release), its latest release is still v1.0.169 from 2026-06-30, and its README "Privacy & Architecture" section is pure text with no architecture diagram — none of this changes today's decision to pick imozuru.*

## Video & publishing

- X: Not posted to X
- Douyin / YouTube: published manually by the author (video files are not distributed with the repository)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-10-27) and keep growing — check the repository page for live numbers.*
