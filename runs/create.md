**PAUSED (Srini, 2026-12-31): stop now and do nothing, quietly. See "PAUSED" at the top of `PLAYBOOK.md`.**

# Create run (pass 1 daily at 06:27 ET; passes 2 and 3 at about 11:27 and 16:27 ET)

Learn from what posted, then make today's Reel around one clear bet. Never post in this run.

## Repeat passes (Srini, 2026-11-30)
Passes 2 and 3 run right after a Research pass, so more ideas reach the gates each day. A Create run is a later pass
if `runlog/<today>/create.json` already has an attempt; N = 1 + the number of attempts.
- Skip step 1 (weekly review), step 2.3 (funnel request) and step 3 (postmortems). Pass 1 did them. Still `git pull`
  and read the newest metrics.
- Do steps 4 to 7 as written, with these changes:
  - Read every research brief of today (`research/<today>.md`, `research/<today>-p<N>.md`).
  - A bet or study row that failed a gate in an earlier pass today is not tried again today, except ideas judged
    only by the old five-judge Gate 2 (before 2026-11-30 ~15:00 ET): they get one try under `gate.py`.
  - Reel ids must not clash with earlier passes. Add the cards to the same `hypotheses/<today>.md` under a
    "Pass N" heading.
  - **Queue cap:** if `queue.json` already holds 6 or more unposted entries with status `approved`, or with status
    `pending_review` and a `post_date` in the last 2 days, build nothing. Log "queue full" and finish. Older
    `pending_review` entries don't count: Srini never picked them, so they are not waiting for a slot.
  - Approval deadline in the note to Srini: the next Post slot (slots at about 9am, noon, 3pm, 6pm and 9pm ET since
    2026-11-30). Later approvals go out in the next free slot.
- Append a new attempt to `runlog/<today>/create.json` with `"pass": N`. Never overwrite an earlier attempt.

## 0. Set up
**Pre-flight (Srini, 2026-11-30), first thing in every pass:** `python3 scripts/preflight.py --out
runlog/<today>/preflight-create-p<N>.json`. If it exits 1 (the grader model, ElevenLabs or the YouTube key is down),
stop: write the run log, push, and send Srini a push notification naming what failed. Never carry on with a
substitute (no old judges for a verdict, no other voice, no guessed numbers). If `blocked_sources` is not empty,
carry on, and put one line at the top of the note: "Blocked paper sites: <hosts>. Allow them in the cloud
environment's network settings."

`bash pipeline/setup.sh` (once per machine; it also installs `remotion/node_modules` and Remotion's headless browser). `TZ=America/New_York date +%F` gives today. Read `PLAYBOOK.md`,
`learnings.md`, `backlog.md` and the last 3 files in `hypotheses/`. Read today's `research/<today>.md` only to quote
one line of it to Srini (if the Research run has not written it, say so and carry on); ideas never come from it.

## 1. Monday only: weekly review (do this first)
1. Read the weekly funnel: the GitHub Action `Funnel weekly fetch` writes last Monday–Sunday (ET) to
   `funnel/<ISO-year>-W<ISO-week>.json` at about 5:37am ET. If it is missing, trigger `funnel-weekly.yml` on `main`
   by hand (`workflow_dispatch`), wait and pull. If that fails too, say **"funnel data unavailable"** and why, and
   guess no numbers.
2. Score the week: Reel views → Instagram visits → Get started → sign-ups → bank linked, plus followers gained.
   Compare with last week's row in `targets.json` (ahead / on track within ±20% / behind). Never edit
   `targets.json` without Srini's explicit agreement.
3. Promote any pattern that won twice into `learnings.md` (and, if it changes the template, propose it to Srini).
   Retire any that lost twice. Prune `backlog.md`.
4. **Experience grader check (Srini, 2026-11-30):** from `research/experience-grader/scores_own_and_prospective.json`
   (`own_posted`, Reels with 100+ reached at 72 h), report the Spearman correlation of the experience score with
   sends/1k and with skip, and n. Once n >= 50, also re-run the YouTube-trained weights as a test on our own Reels and
   say whether they hold. Never re-tune the weights on our own Reels without Srini's OK (keep them as the test set).
5. Update the Growth Tracker dashboard (https://claude.ai/artifact/8vyZDG1RR62SbamqpwaXzA): attach DivvyUpp/divvyupp
   with push access, `git fetch origin outreach-log`, check out outreach-log, and follow `docs/dashboard/README.md`
   exactly (weekly.csv last week's row, reels.csv a row per posted Reel, actions.csv any loop change). Commit and push
   to outreach-log only (never main), then upload the changed CSVs with upload_asset (slug
   40393e71-2526-4648-9859-26f12f001b13) and update each dataset's source url and updated.at with db_get + db_write
   as the README says. Never invent numbers. If the artifact tools aren't available, say so.

## 2. Read the data
The Create run has no Windsor connector. The Metrics pull run (`runs/metrics.md`, 05:53 ET) pulls the Instagram
numbers with Windsor and commits them before this run starts.
1. `git pull` and read `metrics/<today>.json`. It holds every Reel posted in the last 8 days (views, reach, skip
   rate, avg watch, shares, saves, likes), today's `followers_count` and yesterday's `views_non_followers`. The
   pull has already written `read_d1` / `read_72h` into `experiment-log.csv` and today's row in `followers.csv`.
   If `metrics/<today>.json` is missing, say **"Instagram numbers unavailable: the metrics pull didn't land"** at
   the top of the note to Srini, mark every postmortem due today **inconclusive (no data)**, never guess a number,
   and carry on with steps 4–7.
2. Work out the scorecard in `PLAYBOOK.md` for each Reel read today, **leading with sends per 1,000 reached** (the
   primary metric), then avg watch ÷ length, likes per 100 reached and saves per 1,000. A postmortem verdict is
   about sends per 1,000 first; views are context only.
2a. **Cross-platform view (Srini, 2026-11-26).** The same file has `tiktok`, `youtube` and `combined` (written by the
   Metrics pull from Postproxy). In the note to Srini, add one line per Reel from `combined`: Instagram / TikTok /
   YouTube views and the total, plus TikTok followers and YouTube subscribers. In each postmortem, add the Reel's
   TikTok avg watch ÷ length and full-watch rate and its YouTube views as a second read on the same bet; the verdict
   still leads with Instagram sends per 1,000 until the Instagram vs TikTok comparison (PLAYBOOK, ~14 paired Reels)
   says otherwise. TikTok's view count can lag its watch-time numbers by hours: when views is 0 but `total_watch_s`
   is not, say "TikTok views not counted yet" instead of reading it as zero. If `tiktok` / `youtube` are missing,
   say "TikTok/YouTube numbers unavailable" and carry on with Instagram.
3. Request yesterday's funnel: trigger `funnel-weekly.yml` with `from` = `to` = yesterday, wait, pull, and read
   `funnel/custom-<yesterday>_<yesterday>.json` (`instagram.days[]`: `ig_visits`, `get_started_clicked`, `signed_up`,
   `bank_linked`). Write them on the rows posted that day. If it fails, say "funnel unavailable" and carry on.

## 3. Postmortem
For each Reel with a fresh `read_72h` (and, as an early signal only, yesterday's `read_d1`):
1. Compare with its card's prediction. Verdict: **supported**, **refuted** or **inconclusive** (noise rules apply).
2. Put the card's `gate3_score`, its **experience score** (`research/experience-grader/`), its judge DMs and Srini's send mark next to the result (`VIEWER-FIRST.md`
   "Calibration"): did they predict sends per 1,000 reached and watch time? Then ask why, in one or two lines. Was it the bet, the script, or the execution (voice, visuals, length)?
   Use watch time against video length to say where viewers left.
3. Write the postmortem at the bottom of that Reel's `hypotheses/<date>.md`, and fill `verdict` and `learning` in
   `experiment-log.csv`.
Append each Reel with 100+ reached to `research/experience-grader/scores_own_and_prospective.json` (`own_posted`:
   score, reach, skip, sends/1k), so our own results replace the YouTube proxy over time.
4. Update `learnings.md` only as the noise rules allow. Note which goal layer moved, not just views.

## 4. Pick today's bets (rapid-test phase: up to 3 Reels a day)
Today's Reels come from `backlog.md` and nowhere else. **Read `VIEWER-FIRST.md` first; it is binding.** Re-run
Gate 1 on each bet as you will build it (the Stranger Test, specific answers, `reel_type` discovery or trust, and the
share brief: recipient, the exact DM, the motive, the ending emotion and the sender's look; a sad ending or a
confessional DM fails); a bet
that fails is skipped today, with one line why in the note to Srini. Take bets from the top: **proven** first, then
**supported**; never one marked needs proof or blocked. One Reel per bet, up to 3. Where a bet's row cites a
research brief, read that part of the brief for its numbers and sources. An idea that is in a brief but not yet in
the backlog isn't ready: leave it. If fewer than 3 bets qualify, make fewer and say why. Each Reel has its own card in
`hypotheses/<today>.md`; the variable is the format, the control is the median of our last 5 Reels. **Every Reel follows the
Contrast-pair format (PLAYBOOK; Srini, 2026-11-30):** a two-person contrast opening that hides who wins (frame 0 shows the
stakes, never the answer), the beat template, a payoff people must send (PLAYBOOK item 7), a pair the viewer can send it to, a rehook by 5 s and near the middle that the ending pays off, and 25–30 s. A bet
that can't be told as two people making two different choices is skipped today, with one line why.
**Until ~1,000 followers, build at least 2 of the day's Reels as Study Reels** (PLAYBOOK "Study Reel format"),
each from a `research/study-bank.md` row with status **gate1-pass** or **approved**: a row with no `built` date yet
(oldest first; Create does not wait for Srini, PLAYBOOK "The gates pick the ideas"), or a **follow-up** on a built row whose Reel was at least "promising" (PLAYBOOK "Topic families"), with a
different treatment and `parent_id` set. Build to the **V2 Study Reel standard** (PLAYBOOK). One slot a day may be the
**exploration slot** (PLAYBOOK).
**The experience grader IS Gates 2 and 3 (Srini, 2026-11-30, replaces the five-judge scorecard as pass/fail):**
`python3 research/experience-grader/gate.py script "<on-screen text at 0 s>" <words.txt> --out <file>` at Gate 2 and
`... gate.py render "<on-screen text at 0 s>" <words.txt> reels/<id>_cover.jpg --out <file>` at Gate 3. Exit 0 pass,
2 borderline, 3 fail, 1 error (an error stops the pass: say so and push; never fall back to the old judges for the
verdict). Save each `--out` file under `research/gate-tests/` and put the score, verdict and DM on the card. The
grader rewards what makes people send a video: a specific person something happens to, a turn they didn't expect,
stakes, a reaction, conflict; it marks you down for telling the viewer what to do. So write a study as a scene (a
person, the moment, the reveal, someone's reaction), not as an explanation, and use the output's `weakest` items to
aim the one rewrite.
**Hook A/B (Srini, 2026-11-30):** one slot a day may be a hook variant B of an earlier Reel (PLAYBOOK "Hook A/B
pairs as main posts"): same body, new first ~3 s and cover, posted 20+ h after A. Prefer bodies that got sends but a
high skip rate. A variant B does not need a new study row.
The gates decide what gets built (PLAYBOOK "The gates pick the ideas"); Srini reviews the finished Reels. A
**borderline** idea (below a gate bar by 5 points or less after its one rewrite, or judges split 2-3 on whether
they would send it) is not built: list it in the note to Srini under "Borderline: your call", with its score, the
best judge DM and one line on what failed. If that is the only news from the pass, still send the push
notification ("1 borderline idea needs your call"). If he says "build it", build it in the next pass. Use the row's numbers,
caveat and move exactly; never round a number up. The full caveat goes in the caption; an essential qualifier goes
on screen as a short evidence label (PLAYBOOK V2 item 5, 2026-11-28); Study Reels use the Remotion word-timed headline and Style C characters by default (`remotion/README.md`). Set the row's `built` date. Name the recipient
on the card before scripting, put the send prompt on screen, and keep the product out of the video. If no **gate1-pass** or
approved row is left, say so in the note to Srini and build no Study Reel in this pass. The persona
reviewers each answer "Who would you send this to, and why?"; a script where either can't name someone is rewritten.

## 5. Script workshop
**Artifact format first (Srini, 2026-12-01).** Pick the next unbuilt concept from `content-playbook.md` (its
recommended order: 01, 25, 16, 05, 21, 20, 12, 19, 24, 18), build it as written, and follow PLAYBOOK "Artifact format":
timing guide about 40-43 s, spoken promise, artifact card built up step by step and held for a screenshot, guess test
recorded but not a gate. Steps 5.1-5.2 below (hook candidates, two-person contrast, 25-30 s) apply only to
Contrast-pair Reels.
1. For each Reel, write **6–8 hook candidates** that follow the format's pattern, then a **hook review**: two
   subagents, each in a different viewer persona from the target audience, see only the lines and mark each STOP or
   SCROLL with the question it raises. Keep a hook only if both stop. What stops viewers so far: a moment they're in,
   or something they can check against themselves tonight (`research/hook-review-2026-11-20.md`). Score each against the script checklist in `PLAYBOOK.md`. Drop any
   that repeat the last 5 Reels.
   Every candidate is a two-person contrast in one sentence (Contrast-pair item 1); any other shape is dropped.
   Then build the **V2 opening** (PLAYBOOK checklist item 11): one sentence and one visual that make sense muted, the
   first reveal by 5 s, worded from `research/pain-language.md` where it has a fitting phrase. Each persona reviewer
   also answers: what is this about at 2 s, what changed on screen by 5 s, and who would I send it to? Any "don't
   know" is a fail: rewrite the opening.
2. Write the **best 2 as full scripts**, 25–30 s. Mark the two rehook lines (by 5 s and near the middle) and the
   ending line that pays them off; if the ending doesn't deliver what the rehook promised, rewrite.
3. **Gate 2:** run `gate.py script` on both scripts (above). Below the bar, rewrite once aimed at `weakest`, then
   drop; borderline after the rewrite goes to Srini. Then a **cold review** (advice only, not pass/fail): the five
   audience judges as separate subagents ("Audience judges" in `VIEWER-FIRST.md`), each seeing only the script, the
   `--check` stills and the reviewer sections of `VIEWER-FIRST.md`. Ask each, as a scrolling viewer in the target audience: what did you understand at 2 seconds,
   where would you scroll away, would you share it, and why, and what they saw change on screen by 5 s. Revise. Pick one. Record the 10 hooks, the scores, the
   review and the changes in `hypotheses/<today>.md`.
4. No trial variants until 200 followers (Trial Reels need it).

## 6. Render (Remotion only; Srini, 2026-11-29)
Every Reel is built in Remotion in the house style. **Follow `remotion/README.md` step by step**; the three Reels of
2026-11-29 (`remotion/src/S10Person.tsx`, `S17Ostrich.tsx`, `TwoPlans.tsx`) are the bar and the starting point.
Never use the old Python renderers (`make_diagram_reel.py`, `make_story_reel.py` and the rest) for a Reel, and never
fall back to them: if Remotion can't install or render, stop, say exactly what failed in the note to Srini, and queue
nothing. No Runway in this run (Srini, 2026-11-21): use only images in the repo (`remotion/public/couple/`).
1. Write `hooks/<id>.json` (voice, speed 1.15, `scenes[].text`), then
   `python3 pipeline/mix_reel.py hooks/<id>.json <short>`; it prints each word's index and time.
2. Copy the closest reference composition to `remotion/src/<Name>.tsx`, anchor every beat to a word with `at(i)`,
   write `<Name>Cover`, register both in `remotion/src/Root.tsx`.
3. `npx tsc -p .`, then a still at every beat; look at every still against the house rules in the README (something
   new every 0.5-1 s, first screen never empty, true-scale charts, no white-on-white pills, safe zones, consistent
   terms). Fix, then render `reels/<id>.mp4` and the designed cover `reels/<id>_cover.jpg`.
3a. **Voice check (Srini, 2026-12-01: "weird audio glitches in the mid"):** speed the voice only with the hook's
   `speed` (house voice: 1.2 at most; 1.32 sounded chopped); never run `atempo` on the mixed track afterwards: it time-stretches the
   music bed and makes it warble. Then transcribe `remotion/public/<short>.wav` (OpenAI `whisper-1`, word timestamps)
   and diff it against the script; a garbled or missing word (C01's first take turned "twenty-two fifty" into
   "6,000") means a new take, not a render. `mix_reel.py` prints `edits ... cuts near sound: [...]`: the list must be empty (every
   pause cut or insert sits in strictly silent audio; 2026-12-01 rebuild after Srini heard "shares" chopped).
3b. **Safe-zone check (Srini, 2026-12-01: "the table looks like it's gonna extend into the Chrome"):** run
   `python3 scripts/zone_check.py reels/<id>.mp4 --every 0.5 --out runlog/<today>/<id>-zones.png` (needs Pillow). It
   fails if any panel sits in Instagram's covered zones (PLAYBOOK checklist 10: top 255 px, below y 1660, right rail
   x >= 905 from y 1150, 55 px sides). Build panels 835 px wide (x 70-905) when they reach below y 1150. Look at the
   sheet too: the script only sees white panels, not text on the background.
4. **Gate 3, before queueing:** run `gate.py render` on the finished Reel (spoken words + cover). Below the bar: fix
   (usually the cover and the first frame) and re-render once, then drop; borderline goes to Srini. A fresh subagent
   also checks every still against the house rules, every number against the study row, and the Contrast-pair rules
   (two-person opening whose frame 0 shows the stakes but not who wins, a pair the viewer can send it to, both
   rehooks paid off by the ending, a send line that is a suggestion and never an insult, 25–30 s). It also runs the
   **guess test**: a second fresh subagent that has never seen the script sees only the opening line and frame 0,
   guesses the ending, and a right guess fails the Reel. Run the same test on the final opening line before making
   the voice. Never overridden, by anyone (PLAYBOOK Contrast-pair rule 9).
   And it picks which payoff it would rather send, this one or the couples Reel's (`hooks/2026-11-29-s10-person.json`);
   losing is a fail. A wrong number, a broken frame or a missed Contrast-pair rule fails the Reel whatever its score. Record the gate output on the card (`gate3_score` = the
   combined score); put the score in the note
   to Srini next to each Reel, with the best judge DM and the share brief's DM, and ask him to mark each Reel
   "I'd send this" or "I wouldn't" (record his mark on the card).
5. The cold review (step 5.3) sees these stills. Commit the composition, the words file and the voice track
   (`remotion/src/`, `remotion/public/<short>.wav`) with the video, so Srini's edits can start from them. Save each
video as `reels/<id>.mp4`: the dashboard shows it there for Srini to review (the repo is public; Srini accepted on
2026-11-21 that Reels waiting for review are visible).

## Comment CTA (2026-11-30, `engage/PLAN.md`)
A comment is the only engagement we can answer with a DM; likes, shares and saves can't be messaged. So a caption
may ask for one keyword comment that starts a ManyChat flow.
- Use only a keyword whose entry in `engage/keywords.json` has `"live": true`, on the kind of Reel its `use_on`
  names, with its `caption_line` (light rewording is fine; the keyword stays exactly as listed, upper case).
  If no keyword fits or none is live, write no comment CTA: never promise a DM that nothing will send.
- At most one keyword per caption. It sits just before the hashtags, after the share line if there is one. The
  primary metric is still sends per 1,000 reached: never trade the share line for the keyword.
- Record it as `"cta_keyword": "<KEYWORD>"` on the queue entry; leave the field out when there is none.
- TikTok and YouTube have no flow: drop the keyword line from `tiktok_caption`.
- A new keyword needs a flow in `engage/flows.md` and Srini switching it on in ManyChat first. Propose it in your
  message to Srini; don't add it to `keywords.json` as live yourself.

## 7. Queue and send
1. Add queue entries with `"status": "pending_review"`, `"post_date": today`, `"kind": "main"`, `"file"`, `"hook"`,
   a caption each, a `"tiktok_caption"` (same text without the "Link in the comments" line: name the study inline instead, since TikTok
   gets no first comment; under 2,000 characters), and `"hypothesis": "hypotheses/<today>.md"` (and `"cta_keyword"` when the caption has a comment CTA, see "Comment CTA" below). Commit and push `reels/`, `hooks/`, `remotion/`, `queue.json` and
   today's run log record to main straight away, so the Reels show on the dashboard
   (https://divvyupp.github.io/divvyupp-media/dashboard/) before you message Srini.
2. Send Srini a push notification (PushNotification): "<n> Reels ready for review" with the review page link
   https://divvyupp.github.io/divvyupp-media/dashboard/review.html. Do this every time, even if the run's own
   notification also fires. If the tool isn't available, say so at the top of your message.
3. Send Srini the videos (SendUserFile) and one short note:
   - research: one line from today's brief;
   - postmortem: one line per Reel judged today (verdict and why);
   - today's card (bet, variable, prediction);
   - captions; ask him to approve, edit or reject each **by 11:30am ET** (he reviews from about 9am; the Post slots are about 9am, noon, 3pm, 6pm and 9pm, and anything approved later goes out in the next free slot).
   Put the dashboard link at the top. On Mondays, put the weekly scorecard first.
4. When he replies: apply edits (re-render and resend anything that changed), set approved entries to
   `"approved"`, set rejected ones to `"rejected"` and delete their video from `reels/`, then commit and push `hooks/`,
   `reels/`, `queue.json`,
   `experiment-log.csv`, `learnings.md`, `backlog.md` and `hypotheses/` to main. Confirm one Pages link loads.

## 8. Run log
Write your run log record (`runlog/<today>/create.json`, see "Run log" in `PLAYBOOK.md`) and push it with the rest; write it even if you stop early. Write it when you send the videos (each Reel with
`status: pending_review` and its hook), and update that same attempt when Srini answers (approved / rejected).
Include `file` for each Reel, since the videos are in the repo from the start.

If something blocks you (render, voice, push), tell Srini exactly what and stop.
