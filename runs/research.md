**PAUSED (Srini, 2026-12-31): stop now and do nothing, quietly. See "PAUSED" at the top of `PLAYBOOK.md`.**

# Research run (pass 1 daily at 05:57 ET; passes 2 and 3 at 11:27 and 16:27 ET)

Your job is to look outward. Find better and better ways to make short-form content that works, and turn them into
bets the Create run can test. You feed the loop; you do not make or post videos.

Do not anchor on any one creator, framework or tool. A method earns its place in `learnings.md` only by winning in
our own data. Until then it is a candidate bet in `backlog.md`.

## Steps
**Pre-flight (Srini, 2026-11-30), first thing in every pass:** `python3 scripts/preflight.py --out
runlog/<today>/preflight-research-p<N>.json`. If it exits 1 (the grader model, ElevenLabs or the YouTube key is down),
stop: write the run log, push, and send Srini a push notification naming what failed. Never carry on with a
substitute (no old judges for a verdict, no other voice, no guessed numbers). If `blocked_sources` is not empty,
carry on, and put one line at the top of the note: "Blocked paper sites: <hosts>. Allow them in the cloud
environment's network settings."

1. Read `PLAYBOOK.md` (goal, loop, noise rules), `learnings.md`, `backlog.md`, the last 7 files in `research/`
   (so you don't repeat yourself), and the last 3 files in `hypotheses/` (what just won or lost).
2. **Pick today's question** from the current bottleneck. Work down the funnel: if 3-second hold is the problem,
   research openings; if people watch but don't visit, research calls to action and profile/bio; if they visit but
   don't sign up, flag it for Srini (landing page, not content). Write the question in one sentence.
3. **Search widely.** Rotate source types across the week so no single voice dominates:
   - platform guidance (Instagram @creators, Meta / Instagram help and blog posts on Reels ranking, Trial Reels);
   - creators who teach short-form (hooks, scripting, editing, formats) — any of them, not a fixed list;
   - formats working in other niches that could carry a personal-finance message;
   - finance creators' formats (study the format, never copy their content);
   - tools that open new formats (AI video such as Runway, AI voice, editing) — what they can do, cost, limits, terms;
   - data: studies or platform numbers on watch time, skip rate, shares;
   - **studies for Study Reels (Srini, 2026-11-24), every run:** pitch up to 5 new ideas into
     `research/study-bank.md` with status **pitched**. Each needs a primary source (journal paper, NBER/working
     paper, J-PAL/regulator report): who was studied and how many, what they did, the measured result worded no
     stronger than the source, the caveat (lab vs field, one company, observational), and one concrete move a viewer
     can copy today, and **the pair** (Contrast-pair format, PLAYBOOK; Srini, 2026-11-30): two people the viewer knows
     who make the two different choices the study compares, in one line ("She pays the rent. He pays the
     groceries."). A study that can't be told as such a pair fails Gate 1. **Guess test at Gate 1 (Srini, 2026-11-30;
     never overridden):** give a fresh subagent only the pair and the planned opening line (no study name, no
     result) and ask it to guess the ending. If it names the result's direction or twist, the row is gate1-fail
     "guessable" (PLAYBOOK Contrast-pair rule 9); write its guess on the row. **What passes (pass 6, 2026-12-01: 2 of 31):** reversals of a famous claim the reader also believes (the $75K happiness plateau) and "the effect everyone expects was absent" results. Readers know the nudge literature and guess "defaults/anchoring/comparison/visibility/windfalls get spent" results. Search four areas each pass (spending; couples and family; debt, saving and investing; income, happiness and overturned advice); see `research/2026-12-01-counterintuitive-pass.md`. Prefer surprising results with a fun or
     concrete move; skip advice everyone already knows.
     **Gate 1 decides, not Srini (Srini, 2026-11-30):** run Gate 1 (`VIEWER-FIRST.md`: the Stranger Test and the
     share brief) on each new pitch, and on every older row still **pitched** or **blocked-source** (oldest first, up
     to 10 a pass). Set the status to **gate1-pass** or **gate1-fail**, with one line why. **If you can't open the
     source to check its numbers because the host is blocked or down, the status is `blocked-source (<host>)`, never
     gate1-fail:** a blocked site says nothing about the idea. Later passes retry those rows first. Search-result
     excerpts of the paper's own abstract count as the source; a blog's retelling does not. Rows marked gate1-fail
     on 2026-11-30 because a source couldn't be opened are set back to blocked-source. Rows Srini marked **declined** or **hold**
     stay as they are. Do not ask Srini to mark rows.
   - **Gump (Srini signed up 2026-11-28; MCP connector "Gump", if the routine has it):** its library of 50K+ view
     TikTok/Instagram videos. Free tools only unless Srini OKs spending: `search_library` / `top_hooks` /
     `analyze_niche` on the day's question, then `get_video_analysis` on up to 3 relevant outliers to fill the
     creative-teardown fields (hook said/on screen/visual, beats with timestamps, why it worked). Mark Gump's per-beat
     "intrigue" as a Gump estimate, never as retention data; it gives no creator baseline, so check the 3x-own-median
     bar separately. Analyses may come back in French: translate. If the Gump tools are missing, say so in the brief
     and carry on. Never use `adapt_script`, `analyze_account` or anything that spends credits or Super Searches.
     See `research/2026-11-28-gump-eval.md`.
   - **the audience's own words (Srini, 2026-11-23):** how people who earn well but have nothing to show for it
     describe that pain, in comments under finance Reels/Shorts and in public forums (e.g. Reddit personal-finance
     threads). Add phrases to `research/pain-language.md` (phrase, where, link, date, how many times seen).
     Never copy usernames or anything identifying; phrases only. A **pain moment** (a specific scene, e.g. checking
     the balance before payday) is tested against the same proof bar as a format before Create may build on it.
4. **Grade the evidence** for each finding: A = platform data or a controlled test with numbers; B = a creator's
   claim with their own numbers; C = opinion. Paraphrase in your own words; at most one short quote per source.
   **Proof bar for a format or tactic (set by Srini 2026-11-20): an idea is not a bet until it has data.** A format
   counts as proven when we can show **at least 3 unrelated accounts** posting it **in the last 90 days**, each post
   beating that account's own typical views by **3x or more** (compare against 5–10 of its recent posts; write the
   numbers down: post views, account median, ratio, date, link). Our own numbers count too: a Reel, TikTok or YouTube Short of
   Srini's with 100+ views on any one platform (read them from `combined` / `tiktok` / `youtube` in the latest
   `metrics/<date>.json`; name the platform with the number). An idea without this is listed under "Ideas needing proof", not ranked as a bet.
   `research/watchlist.csv` (readable version: `research/watchlist.md`, with the **entry bar** every account must meet)
   holds three lists (Srini, 2026-11-20): niche, fintech_brand and format_teacher. Add accounts only if they meet the
   bar, and log any you check and leave out. Vet with `python3 scripts/vet_channels.py --names ...` (search costs
   100 of the 10,000 daily API units; lookups by handle are nearly free). **niche**: personal-finance, household-money and
   fintech accounts, used for the passes below. **format_teacher**: people who test and teach what works on
   Instagram and short-form generally (Chris Chung, Instagram @creators and others). They keep us out of a
   finance-only silo: a format they teach or show working is a candidate idea, which then goes through the Kill pass
   (3+ accounts at 3x+, in any niche) before it's ranked. Their own claims are graded B or C, never A.
   Two passes every run, over the niche accounts in `research/watchlist.csv` (add relevant personal-finance, household
   money and fintech accounts as you find them; record each one's typical views and where the number came from):
   **Mine**: read the accounts' outlier posts, group them into formats, and keep formats with 3+ accounts at 3x+.
   **Kill**: test each unproven idea in `backlog.md` against the same data; fewer than 3 accounts means it stays
   "needs proof", and say whether that's because the format failed or because the data wasn't there.
   Proven = 3 accounts at 3x+ within 90 days on short-form; supported = 3 accounts at 3x+ within 12 months on any
   format (proposed tiers, 2026-11-20, pending Srini). Data sources: **YouTube Data API** (Srini chose it 2026-11-20) for each watchlist
   channel's Shorts (views, publish date), key from env `YOUTUBE_API_KEY`, never committed; run
   `python3 scripts/fetch_shorts.py` (writes `research/shorts-<date>.csv`: each Short's views, likes, channel median,
   multiple and outlier flag; fix any handle it reports as not found in `research/watchlist.csv`); host `www.googleapis.com`
   must be allowed. If the key or host is missing, say so in the brief and fall back to OutlierKit pages. Shorts are
   a proxy for Reels (audiences may differ), so Shorts-only evidence is graded B until one of our Reels confirms it.
   Prefer formats where the payoff is held until the end and differs by viewer (e.g. a number per age or income
   bracket), since they hold watch time and get sent to the friend it fits.
   **Exploration lane (Srini, 2026-11-28):** the proof bar decides what ranks as a *bet*; it does not stop one
   exploration Reel a day (PLAYBOOK "Exploration slot"). Each run may list up to 2 exploration ideas, marked
   "explore", each with the one thing it tests and why it might work. Never rank them above proven bets.
   **Creative teardown (2026-11-28), for 3 outliers and 2 ordinary posts from the same accounts where viewable:** the
   first frame (what is on screen), the first spoken line, seconds until the first reveal, what changes on screen,
   the narrative device (comparison, ranking, experiment, prediction, dialogue), likely recipient, and length. Write
   "not viewable" rather than guessing from the title. Copy the mechanism, never the creator's script or look.
5. **Write `research/<YYYY-MM-DD>.md`**: the question, 3–6 findings (each with link, grade, one line on how it
   applies to DivvyUpp), and what you could not access.
6. **Add 1–3 bets to `backlog.md`** in hypothesis-card shape (see `PLAYBOOK.md`), each citing today's brief.
   **Gate 1 (`VIEWER-FIRST.md`):** each bet's row answers the Stranger Test in one line each (why stop, why keep
   watching, why save or who to send it to), written as the viewer's experience, not as information, plus a share
   brief (recipient, the exact DM, the motive, the ending emotion and the sender's look; `VIEWER-FIRST.md`). A bet with a vague answer or no natural DM is not
   added. Score
   each: impact (1–5, on the current bottleneck) × confidence (A=3, B=2, C=1) × ease (1–3). Re-sort the backlog by
   score. Remove bets that `learnings.md` already settles. Keep the backlog at 25 items or fewer.
7. If a finding argues for changing the script checklist or the loop itself, add it under "Proposed changes" in
   the brief. Do not edit `PLAYBOOK.md` or `learnings.md` yourself.
8. Commit and push `research/` and `backlog.md` to main.
9. Write your run log record (`runlog/<today>/research.json`, see "Run log" in `PLAYBOOK.md`) and push it with the rest; write it even if you stop early.

## Repeat passes (Srini, 2026-11-30: research to create runs 3 times a day)
The 05:57 run is pass 1. A second routine runs passes 2 and 3 at about 11:27 and 16:27 ET, each one a Research pass
then a Create pass in one session. If `research/<today>.md` already exists, you are a later pass (N = 1 + the number
of today's research briefs):
1. Read today's earlier brief(s) first. Pick a different question, or the open question an earlier pass left. Do not
   search sources already cited today again.
2. Write `research/<today>-p<N>.md` in the same shape. Study-bank pitches: up to 5 per pass, none that repeats a row
   already in `research/study-bank.md`.
3. Add bets to `backlog.md` only if they pass Gate 1, as in pass 1.
4. If `research/shorts-<today>.csv` exists, reuse it; do not run `fetch_shorts.py` again (it spends API units).
5. Append a new attempt to `runlog/<today>/research.json` with `"pass": N`. Never overwrite an earlier attempt.

## Never
- Never sign up for, buy, install or connect any tool. Propose it in the brief with cost and terms.
- Never post, message anyone, or contact a creator.
- Never present a C-grade claim as fact.
- Send Srini nothing unless you are blocked; the Create run carries a one-line summary of your brief.
