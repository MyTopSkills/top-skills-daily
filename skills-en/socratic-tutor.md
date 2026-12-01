# Ep. 20 · socratic-tutor (2026-11-12)

**Repository:** https://github.com/janestreet/agent_skills
**Category:** Official Collections & Specials
**Date:** 2026-11-12

**Summary:** The first AI agent skill open-sourced by quantitative trading giant Jane Street — it turns any large model into a strict Socratic tutor: diagnose first, then question you one problem at a time along a 0–5 skill map until you truly master the subject.

## Why this pick

- **Stars (measured live on the GitHub repo page, 2026-11-12 00:56 UTC): 5,860 stars, 406 forks, and 31 watchers**; license MIT; created 2026-11-03, with only 2 commits and 1 skill so far.
- **Rising extremely fast — and accelerating:** EarlySignal first spotted it on 2026-11-09 at 1,300 stars; explainx verified 2,124 stars on 2026-11-10; mlllm reported about 2,400 stars on 2026-11-11; by 2026-11-12 the repo page showed 5,860 stars — **about 3,400 new stars in the last day alone**, from 0 to 5,860 stars in 9 days.
- **Unusual enough:** this is Jane Street's (a quantitative trading firm known for OCaml and a rigorous training culture) first public AI agent skill — and it isn't a trading tool, it's an **education skill**, a Socratic tutor. Dealroom reported on 2026-11-09: "Not a trading bot — a strict Socratic tutor."
- **The community is pushing it too:** explainx, mlllm, Dealroom, and EarlySignal covered it in a burst on Nov 9–11; Hacker News has 2 related discussion threads. The heat comes mostly from the contrast: "a 100-line SKILL.md turns a general-purpose model into a tutor".
- **Why this one instead of the week's other hot picks:** the week's other fast climbers — addyosmani/agent-skills (+788 stars in a day on Nov 11, 115,717 stars total) — is a February 2026 repo and an engineering-process skill collection; this Jane Street one is a **brand-new release within the week** (created Nov 3), which fits the "new + hot first" rule, and its theme (AI as a teacher) doesn't repeat any of the previous 19 episodes.

## What it does

socratic-tutor solves a core problem: **AI loves giving you the answer directly, and learners forget it the moment they've read it**. Jane Street's fix is to write its own intern-training Socratic method into a skill and have the agent teach by it — questions first, lectures second:

- **Confirm intent before class (Guard):** the skill is only for sustained teaching sessions, not one-off Q&A. If the user just asks "explain what X is", answer normally and don't start the teaching loop; if the intent is unclear, ask first: "Do you want a quick answer, or should I really teach you properly?"
- **Diagnose before teaching (Session start):** break the topic into 4–10 concrete sub-skills (for a big topic, build a two-level tree and attack the first branch first); probe each sub-skill's starting point with 3–5 questions from easy to hard, and teach nothing before the diagnosis is done; then show the initial skill map and let the user pick where to start.
- **A 0–5 skill map:** each sub-skill is scored 0 (don't know it) to 5 (can teach it to others / handle edge cases), with progress re-rendered as an ASCII diagram after every level-up; levels are "earned, not given" — a level-up requires proof in 2 or more independent checks, at least one of them unprompted recall.
- **The teaching loop:** ask one question at a time, then stop immediately and wait for the answer — no hints, no example answers; questions are designed to force reasoning, prediction, error-finding, and transfer; a wrong answer gets no answer back, only narrower follow-up questions that expose the contradiction in your reasoning, and only after 2–3 failures does it explain directly — then immediately re-tests from a different angle; a right answer sometimes gets argued against ("Are you sure? What about case X?"), forcing you to defend the correct answer.
- **Strict grading (Evaluation rules):** vague or partially correct answers don't count — keep asking until you're sure the learner really understands; don't credit the learner with insights they didn't state; regularly slip in unannounced spaced reviews, and a failed review means downgrading and relearning; level 5 requires handling edge cases or adversarial questions and explaining clearly enough to teach someone else; no flattery — "Not quite — if Y is true, why would X happen?" beats "Amazing!".
- **Graduation and commands:** the course only ends when every sub-skill reaches its target level (default 4/5, or 5/5 when full mastery is requested), followed by one final mixed assessment covering everything (at least one question per sub-skill + one integrated question); only after passing does it show the final skill map and a summary of weak spots. The user can use commands at any time: `show progress` (view the skill map), `harder` / `easier` (adjust difficulty), `just tell me` (get the answer to the current question directly), `save state` (export a resumable learning state to paste back later), and `resume from:` (continue from a saved state).

## Typical use cases

1. **Learning to code:** "teach me Python" — diagnose what you already know first, then walk you through loops, functions, and exception handling one question at a time; wrong answers get follow-up questions, not answers, and you only level up once you can write code on your own.
2. **Learning math / exam prep:** cramming with practice questions before an exam, the skill map shows at a glance which sub-skill is still stuck at level 2, spaced reviews target exactly the weak spots, and the final exam simulates the real test.
3. **Learning a language:** practice grammar and expression with Socratic questions — even a right answer gets challenged with "are you sure?", forcing real understanding instead of memorized answers.
4. **Onboarding new team members:** break internal knowledge (e.g. the company codebase's conventions) into a sub-skill map, let new hires follow it, use `save state` to pause and resume anytime, and managers can see how far they've progressed from the skill map.
5. **Any topic you want to truly learn, not just understand:** trigger words are `teach me` / `tutor me` / `quiz me` / `drill me` / `help me master` — not suited to one-off "explain what X is" questions.

## Architecture

The repo README itself has no architecture or flow diagram (the README has only two sections: a skills list + how to use), so this report includes no repo architecture diagram. The skill's own architecture is the Agent Skills spec's **three-layer progressive disclosure**, plus one strict teaching state machine:

- **L1 metadata layer:** YAML frontmatter at the top of `socratic-tutor/SKILL.md` (`name: socratic-tutor` + `description`, including trigger words teach me / tutor me / quiz me / drill me / help me master) — the agent uses this summary for discovery and routing; it also declares "not for one-off explain-X questions".
- **L2 core instruction layer:** the SKILL.md body, six sections: Guard (confirm intent) → Session start (split sub-skills + diagnose) → Skill map (levels 0–5 + ASCII rendering rules) → Teaching loop (one question at a time, follow up on mistakes, argue against correct answers) → Evaluation rules (strict grading + spaced review + no flattery) → Mastery and completion (final assessment).
- **L3 user command layer:** `show progress` / `harder` / `easier` / `just tell me` / `save state` / `resume from:`, commands available anytime inside the session, with state exportable and restorable across sessions.
- **The skill map is the only "diagram":** the ASCII skill map inside SKILL.md is the real rendering format (see the example card below) — the agent outputs it in this format after every level-up:

```
Topic: <topic>                          overall: ######.... 58%
-----------------------------------------------------------------
subskill A            [########..]  4/5  * independent
subskill B            [######....]  3/5  <- current focus
subskill C            [##........]  1/5
-----------------------------------------------------------------
```

```
User says "teach me X"
      │  Guard: confirm this is sustained teaching (not a one-off question)
      ▼
  Split into 4–10 sub-skills → 3–5 diagnostic questions to find the level → show the initial skill map
      │  Teaching loop: one question at a time → wrong answer gets follow-ups / right answer gets argued against
      │  Spaced review: unannounced re-tests of old sub-skills, failure means downgrade
      │  Level-ups need 2+ independent checks (at least one unprompted recall)
      ▼
  All sub-skills reach their target level → final mixed assessment → graduate on passing
```

## Install & usage

```bash
# If you have a coding agent that supports the SKILL.md format (e.g. Claude Code):
# copy the socratic-tutor folder into the agent's skills directory, then say:
git clone https://github.com/janestreet/agent_skills
cp -r agent_skills/socratic-tutor ~/.claude/skills/   # Claude Code as an example
# Then tell the agent: teach me X
```

```text
# If you have no agent, only an ordinary chatbot:
# paste the body of socratic-tutor/SKILL.md into the conversation (or a custom / system prompt),
# then add what you want to learn, e.g.: teach me Python
```

- **Trigger words:** `teach me` / `tutor me` / `quiz me` / `drill me` / `help me master`; one-off questions (explain X / what is X) don't trigger the teaching loop.
- **Note:** the repo currently has only 1 skill (socratic-tutor); the README says more will follow; the skill itself is pure text instructions and depends on no model or platform.

---

## Source & links

- Repo: https://github.com/janestreet/agent_skills
- Skill file: https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md
- Deep dive (explainx, 2026-11-10): https://explainx.ai/blog/janestreet-agent-skills-socratic-tutor-github-2026
- Report (mlllm, 2026-11-10): https://www.mlllm.io/articles/3786-jane-street-opens-agent-skills-repository-socratic-tutor-skill-turns-llms-into-strict-tutors/
- Report (Dealroom, 2026-11-09): https://dealroom.co/news/170804-jane-street-s-first-public-ai-skill-is-a-strict-socratic-tutor-not-a-tra/
- License: MIT (measured on the repo page, 2026-11-12)
- Language: the skill itself is pure Markdown (SKILL.md, 102 lines / 5.12 KB); no packages to install

## Douyin copy

- 标题：量化巨头改行当家教？9 天涨 5,860 星
- 正文：Jane Street 开源的 socratic-tutor 技能，把任意大模型变成严格私教：先诊断摸底、再画 0–5 级技能图，一次只问一题、答错不给答案。源码：github.com/janestreet/agent_skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #JaneStreet #苏格拉底

## YouTube copy

- Title: Jane Street's Socratic Tutor — 5,860 Stars in 9 Days? | Top Skills Daily Ep. 20
- Description: Jane Street's socratic-tutor turns any LLM into a strict personal tutor: a diagnostic, a 0–5 skill map, one question at a time, spaced review, and a final exam. Copy one folder to install. Source code: github.com/janestreet/agent_skills
- Tags: #TopSkillsDaily #AIAgent #OpenSource #JaneStreet #Socratic

## Video & publishing

- X: [View post](https://x.com/ITopSkills/status/2121440774059655236) (@ITopSkills, with a 54-second English video)
- Douyin / YouTube: Published manually by the author (video files are not distributed with the repo)

*Content adapted from the daily recommendation report published before 2026-12-01; star counts and other popularity data are measured on the recommendation date (2026-11-12) and keep growing — check the repository page for live numbers.*
