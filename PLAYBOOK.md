# DivvyUpp Reels loop: playbook for scheduled runs

This repo is the memory of the daily content loop. Scheduled Claude runs read this file first, then their own run file
in `runs/` (`runs/research.md`, `runs/create.md`, `runs/post.md`). If a routine's prompt and these files disagree,
these files win: the loop is changed by editing the repo, not the routine.
Videos are served publicly by GitHub Pages at `https://divvyupp.github.io/divvyupp-media/<path>`.

## PAUSED: Instagram Reels (Srini, 2026-12-31)
Srini is recording videos himself for YouTube and will come back to Instagram later. **Until Srini says to resume, the
Research, Create and Post runs stop here:** no pre-flight, no research, no building, no posting, no run log, no commit, no
notification. This wins over everything below and over `runs/*.md`. The Metrics pull, the weekly funnel and the Watchlist
run are not part of the pause. **To resume** (only when Srini says so): delete this section and the PAUSED line at the
top of `runs/research.md`, `runs/create.md` and `runs/post.md`.
Waiting for his return, neither approved: S308 r2 (`queue.json`, pending_review) and S413 (card `hypotheses/2026-12-31.md`).

## Ground rules (never break these)
- **Never tell viewers to pay minimums (Srini, 2026-11-30).** Debt moves say where the EXTRA money goes ("all the extra
  to the highest rate, clear it first, then the next"), never "pay the minimum on every card", which sounds like
  advice to pay little.
- **Viewer first (Srini, 2026-11-29): every Reel passes the Stranger Test and the three gates in `VIEWER-FIRST.md`**
  (idea, script, final). Since 2026-11-30 Gates 2 and 3 pass or fail on the experience grader
  (`research/experience-grader/gate.py`: script 40+, render 50+), not on the five judges' scorecard.
  A Reel that fails twice is dropped, not queued. Fewer Reels that pass beat more that don't.
- **Nothing is posted anywhere (Instagram, YouTube, TikTok) unless its queue entry has `"status": "approved"`**, set only after Srini
  watched the actual video and said yes in chat. Videos awaiting review are sent to him as files and are
  **not pushed to this public repo** until approved.
- **All posting goes through Postproxy (Srini, 2026-11-27): Instagram, TikTok and YouTube**, with one command,
  `python3 scripts/post_reel.py <id>` (`runs/post.md` step 3). Instagram = Postproxy profile `6lUEBB` (account
  `17841422626862357`, @getdivvyupp), Reel, `share_to_feed` on. Windsor is no longer used to post; it still supplies
  the Instagram numbers in the Metrics pull.
- **Cross-posting (Srini, 2026-11-26):** every approved main Reel that posts to Instagram goes in the same
  Post slot to TikTok and YouTube Shorts (one Postproxy request, `scripts/post_postproxy.py`, run by
  `scripts/post_reel.py` only once Instagram is live; `runs/post.md` 3). Only that Reel: no backfill or catch-up on any platform; older Reels go to TikTok or
  YouTube only when Srini asks for that specific Reel. A Reel missing from any of the three is a `partial` run that
  Srini hears about. Approval covers all three platforms; nothing unapproved goes anywhere. Instagram vs TikTok is
  compared per Reel at 72 h on the same scorecard; read it after ~14 paired Reels.
- **TikTok paused (2026-11-29, Srini asked to get TikTok back on track).** All 10 API-posted TikToks got 0 views; the last
  6 got 0 seconds watched in total, with no violations ("No outstanding issues"), every post set to Everyone and the
  account public. Likely cause: a brand-new account posting a burst through an app, including near-identical re-cuts
  (S10 three times, S8 and the tier list twice). Until Srini says otherwise the Post run sends main Reels to Instagram
  and YouTube only (`ENABLED["tiktok"] = False` in `scripts/post_postproxy.py`; a missing TikTok is not a `partial`
  run). Plan: Srini warms the account by hand for 3-4 days (photo, bio, follow 20-30 niche creators, watch/like/
  comment), then posts ONE video natively in the TikTok app (trending sound at low volume, short caption, no link) to
  test native vs API. **TikTok only ever gets distinct videos: never a re-cut of one it already has.**
- @getdivvyupp is the single main account for all DivvyUpp content (the personal @srinithinks account is retired).
- Cadence (Srini, 2026-11-20, rapid-test phase): **up to 5 Reels a day** (3 from 2026-11-21; 5 from 2026-11-30), one per slot at
  about 9am, noon, 3pm, 6pm and 9pm ET, one Reel per proven format per day so every format gets a daily read. The Post run posts one approved Reel
  per slot, oldest first. Trial Reels stay off until 200 followers. If the scorecard shows extra posts hurting
  reach per Reel, propose cutting back. If anything fails, stop and tell Srini; do not retry a publish blindly (check the entry's Postproxy post ids with
  `GET /api/posts/<id>` before anything else, so nothing posts twice). Trial Reels follow the same
  approval rule as any post: only entries Srini approved.
- **Every Reel is built in Remotion (Srini, 2026-11-29): the house style of the Founder series "Day Zero" Reel and
  the three Reels of 2026-11-29** (S10 person-led, S17 ostrich, two-plans). How to build one and the house rules:
  `remotion/README.md`. Never ship a Reel from the old Python renderers (`make_diagram_reel.py`,
  `make_story_reel.py` and the rest); if Remotion can't render, stop and tell Srini. Where older sections below
  name karaoke captions, Anton titles or spec `elements`, the Remotion version replaces them; the storytelling
  rules (V2 standard, openings, evidence labels) still apply.
- Brand: warm off-white background, orange #E04A1A, near-black #15100F, Plus Jakarta Sans.
  **Display font (Srini, 2026-11-28; old Python renderers only, not used in Remotion Reels): Anton**, in CAPITALS, for the hook line, key headline words and big numbers only
  (`"w": "d"` in specs; `F("d", size)` in code; free OFL font, installed by `pipeline/setup.sh`). Everything else
  (captions, labels, chips, citations) stays Plus Jakarta Sans. No green: orange = spending/problem, near-black = kept/safe.
- Voice (agreed with Srini 2026-11-16): ElevenLabs, model `eleven_v3`, **Jessica** (`cgSgspJ2msm6clMCkdW9`) for presenter C,
  spec value `"character_voice": "elevenlabs:cgSgspJ2msm6clMCkdW9:eleven_v3"`. Direct the delivery with v3 audio tags
  ([playful], [sighs], [reassuring], [happy]...). Kokoro `af_heart` sounded flat and is retired for Reels.
  The API key comes from env `ELEVENLABS_API_KEY` (or `~/.secrets/elevenlabs_key`); never commit it. If the key is
  missing, ask Srini (SendUserMessage + PushNotification) to paste the key in the session, save it to
  `~/.secrets/elevenlabs_key` (chmod 600, outside the repo) and carry on. If `api.elevenlabs.io` is blocked, stop and
  tell Srini to add it under Settings → Capabilities → Allowed websites. Never fall back to Kokoro.
- **Free beta, no guarantee (Srini, 2026-11-23).** DivvyUpp is in free beta, so no caption, voiceover or on-screen text
  mentions the 90-day guarantee, refunds or a subscription. Caption line: "DivvyUpp is free while we're in beta. Get
  started at divvyupp.com". The old guarantee Reels (Nov 15-19) stay up as they are; their captions were changed in
  `queue.json` (old text kept as `caption_before_beta`) and Srini edits them by hand in Instagram.
  **Exception (Srini, 2026-11-28): Founder series Reels** may describe the outcome pricing, worded only as that
  section allows ("after the beta", savings goal only). All other formats keep this rule.
- No competitor names, no maths equations on screen, no invented testimonials. The founder figure is
  "about $1,000 a month" saved; don't inflate it.

- **This repo is public** (GitHub Pages serves the videos Instagram posts from). Never commit personal data (names,
  emails, anyone's money details), keys or tokens. Business numbers, briefs and unposted Reels are visible to anyone
  who looks; Srini accepted that on 2026-11-21. Revisit going private when sign-up numbers become confidential or user
  data could land here; the videos would then need another public host.

## The offer and message (what every Reel sells)
Fixed bills stay fixed. What's left is flexible money. DivvyUpp has you save first (you choose the amount),
then gives a daily and weekly guide for the rest that adjusts when you overspend, before you spend, not after.
No budgeting homework: it sorts transactions into fixed or flexible automatically. Free while in beta (no guarantee
or refund talk until paid plans launch). Audience (Srini,
2026-11-23): defined by the **pain, not the demographic**: people who earn decently and have nothing to show for it,
who want to save more and know what they can safely spend. Single, coupled or raising kids, one income or two.
Srini is a dad and husband on one income; don't assume two incomes or marriage in scripts.

**Messaging rule (Srini, 2026-11-23).** Every Reel talks to **one person in one painful moment, in their own words**,
then follows the V2 opening (script checklist item 11). *Which* moments, words and formats we use is decided
by research, not by a fixed list: a pain moment is used only when Research has shown it resonates (the proof bar in
`runs/research.md`, or our own data), and the viewer's words come from `research/pain-language.md`. Candidate
moments waiting for proof sit in `backlog.md` under "Pain moments needing proof".

**Instagram bio (Srini, 2026-11-23, set by Srini in the app):** "You make good money. So where does it all go? Save
first, then spend what's safe today, guilt-free. Built by one of you 👇" with divvyupp.com below it. The last line
of a Reel may echo its promise.

**End line = the landing page's promise (Srini, 2026-11-24; updated 2026-12-07).** Someone who taps through from a Reel
should land on the same promise they just heard. The site headline is now "You decide how much to save. We keep you on
track." (Srini and divvyupp.com, 2026-12-07 evening; it replaced "We figure out how to get you there." from earlier that
day), so a Reel's closing line or end card is **"You decide how much to save. We keep you on track."** (word for word
as the site). The brand tagline (Srini,
2026-12-07) is **"Spend smart every day. Hit your savings goal every month."**: use it as the payoff line just before
the close. "Save first" is the mechanism: say it inside the Reel, never in a way that implies DivvyUpp moves or holds
money (it's read-only). Study Reels have no product line at all; this applies to formats that end on DivvyUpp. If the
site headline changes, change this line to match. (Old close, retired 2026-12-07: "Know what you can safely spend —
before you spend it.")

## Founder series (Srini, 2026-11-28; master story 2026-11-29)
A founder-led series in Srini's own voice. It runs alongside the other formats; it does not replace them. It is exempt
from the "pain moment needs research proof" rule, because its story is Srini's, but every fact in it must come from
the master story and founder facts below.

**The underdog is real, never manufactured (Srini, 2026-11-29):** an accomplished technology leader stepping into
unfamiliar territory, starting from zero, making an unconventional bet. Never play him down as a beginner and never
read out a resume; the gap between his track record and starting at four followers IS the story.

**Three storylines that run in parallel (every Reel picks one; none tells the whole story):**
1. Personal: learning to keep more of the money you earn.
2. Entrepreneurial: another shot at building a company, this time as a solo founder working with AI.
3. Business experiment: revenue tied to customer outcomes instead of a subscription for access.

**The quest (the question the whole series follows):** *Can a budgeting company make money by helping people keep
theirs?* Measured as: can DivvyUpp get **100 people to hit their monthly savings goal**. Progress is shown only as a
total from the app's recorded savings-goal outcomes, never anyone's amounts, names or accounts.

**The three statements** (reuse them word for word across Reels):
1. Pain: "Making money and keeping money are two very different skills."
2. Philosophy: "Save first. Spend what's left. Not the other way around."
3. Business experiment: "If you don't succeed, I don't get paid."

**Master founder story (Srini, 2026-11-29).** Every Founder series Reel draws from some part of this; none tells all
of it. Two lines are already adjusted to the pricing rules below (marked †).

> I've spent the last 25 years building technology and solving problems.
>
> Back in 2016, I took a shot at entrepreneurship. We built a collaborative video platform, raised money and grew it to
> thousands of users. This was before TikTok took over the world. At one point, I was sitting in the office of an
> early Musical.ly investor when the company was acquired for around a billion dollars. They went on to become a
> global phenomenon. We couldn't figure out how to scale.
>
> I eventually moved back into the corporate world, leading engineering teams that built technology reaching over
> 100 million people. More recently, I've been exploring how AI can fundamentally change what individuals and teams
> are capable of building.
>
> But throughout all of this, there was a problem in my own life that I hadn't quite figured out. I was making good
> money. I just wasn't keeping enough of it. I realized that earning money and building wealth require two very
> different skills. Making more money doesn't necessarily fix the problem if you don't have a system to manage what
> you earn.
>
> So I started building one for myself. The idea was simple. Take care of your obligations, put your savings first,
> and know exactly how much you can safely spend. Not by looking at your finances at the end of the month, but by
> making better decisions every single day.
>
> That's how DivvyUpp started. Not as a business idea, but as a personal experiment. I've spent months building it
> with AI, alongside my full-time job. I use it every day with my own money. And it's working for me: I save about
> $1,000 a month with it, even in months I still overspend.
>
> Now I want to find out whether it can work for other people. But there's something I want to do differently this
> time. Most budgeting apps charge you for access to their tools. Whether those tools actually help you save money is
> ultimately your problem. I want to change that relationship.
>
> My bet is that I can build a business where customers only pay when the product helps them reach their monthly
> savings goal.† After the beta, if it works for you, you pay $9.99. If it doesn't, you pay nothing.† Because I don't
> want to build another budgeting app that people subscribe to, occasionally open, and eventually abandon. I want to
> build something that earns its place in people's lives every single month.
>
> So here I am, taking another shot at entrepreneurship. 25 years of technology experience. A full-time job. No
> marketing background. Four Instagram followers. My first milestone? Help 100 people take control of their spending
> and reach their monthly savings goals.
>
> Can I turn a personal experiment into a sustainable business that succeeds only when its customers do? I don't
> know yet. But I'm going to build it in public, share the numbers, talk about what works and what doesn't, and see
> how far I can take it.
>
> This is Day Zero.

† Srini's draft said "achieve their monthly savings goals and stay within their spending limits" and "If it works for
you, you pay $9.99". Changed to the savings goal only and "after the beta", per the pricing rules below. "It's
working for me" gained the $1,000 a month line (Srini, 2026-11-29) so it agrees with the Real Numbers story, where he
still overspends.

**Founder facts (stated by Srini, 2026-11-28 and 2026-11-29; use only these, never inflate them):**
- About 25 years building technology. A full-time job alongside DivvyUpp. No marketing background.
- Startup about ten years ago (2016): a collaborative video app, venture-backed. You started a video and friends added
  their clips to it; no other platform did that then. It grew to thousands of users, then the market moved to
  Musical.ly (lip-sync), which became TikTok, and it couldn't grow further. Say "ten years ago" in voice (show 2016 on
  screen) and "thousands of users"; never 100,000. Never frame it as a failure in a pitch Reel (Srini,
  2026-11-29). Never claim another company copied the format. It later pivoted
  to everyday trivia questions with a few million answers; that count is Srini's estimate, not for use without a source. Say "thousands of users", never a precise count (Srini, 2026-11-29). Say "a video app, before TikTok", never "a version of TikTok". He was in the office of an early
  Musical.ly investor around the time Musical.ly was acquired for around a billion dollars; say "around a billion",
  never a precise figure.
- Led teams whose apps and mobile SDKs reach over 100 million users, and whose products enabled over $100 million in
  revenue.
- Explores how AI changes what individuals and teams can build; built DivvyUpp with AI over months.
- Made good money and still struggled to keep it; built DivvyUpp for himself; uses it every day with his own money and
  saves about $1,000 a month with it.
- Instagram: 4 followers on Day 0 (28 Nov 2026, followers.csv). Always show the current count from followers.csv.
- Never name his employer, past or present.
- **Not cleared yet:** Srini's past credit card debt. Ask Srini for the figure and his OK in chat for that Reel (it is not stored here: this repo is public),
  and never imply DivvyUpp paid it off.
- One credential per Reel. Reveal the background gradually; never read out a resume.

**Pricing wording (the only allowed forms while the beta runs):**
- "After the beta, if you miss your savings goal, that month is free." / "If you don't succeed, I don't get paid."
  with "after the beta" in the voiceover, on screen or in the caption of the same Reel.
- The outcome is the **savings goal only**. Never add "or overspend" or any second condition (Srini, 2026-11-28).
- Never "you only pay if it works" without the savings-goal condition, and never a price without it.
- Founder series Reels don't say the price (Srini, 2026-11-29): "After the beta, you pay only in a month you hit your
  savings goal. Miss it, and you pay nothing." The website carries the price. Never "once we launch".

**Messaging principle (Srini, 2026-11-29; applies to ALL DivvyUpp content): Savings is the outcome. Safe-to-spend is
the mechanism. DivvyUpp is the system.** Market the outcome; explain the mechanism only in separate educational
content. Never present "hit your savings goal AND stay within your spending limit" as two conditions: DivvyUpp
measures *effective* savings, which already counts overspending (a $1,000 goal, $1,000 moved to savings, then $300
overspent = $700 effective savings). The savings goal is the only success criterion.

**Episode 0, "Day Zero" (v4, Srini 2026-11-29; about 78 s; ElevenLabs voice, his still photo in a round frame;
Remotion project `remotion/`, composition `Day0V4`). No dollar figures: not his savings amount, not the price (the site
carries the price; the contrast "they charge every month / you pay only in a goal month" does the work). The 2016
startup is a credential ("my first startup, around collaborative video and trivia"), never framed as a failure, and it
sets up "this is my second, and this one is personal". "Zero marketing background, four followers" is its own light,
self-deprecating beat.**
"I've led teams that have built technology used by over 100 million people. But for years, I couldn't keep the money I
earned. Good salary. No system. I'm Srini. So I built one for myself. No budgeting, no spreadsheets: it sorts every expense into
fixed or flexible on its own. You save first, and it tells you exactly what you can safely spend, every day. That's
DivvyUpp. I use it with my own money, and now I save every single month. Ten years ago, I built my first startup,
around collaborative video and trivia. This is my second. And this one is personal. Now I want to find out if it works
for other people. The beta is completely free. But here's where it gets interesting. Most budgeting apps charge you
every month, whether you save a dollar or not. I think that's backwards. After the beta, you pay only in a month you
hit your savings goal. Miss it, and you pay nothing. I don't want your money unless I'm helping you keep it. Now, full
disclosure. I have zero marketing background. And my Instagram has exactly four followers. (Music stops; a cricket hops
across, chirping.) Thank you, all four of you.
But I'm on a mission: help 100 people hit their savings goal, and build a stronger foundation for their financial
future. Can I build a business that only succeeds when its customers do? I don't know yet. I'll build it in public,
numbers included. This is Day Zero. Follow along, and I'll show you every number."
One spoken ask only, with a reason ("Follow along, and I'll show you every number."); the beta link goes in the
caption ("Free beta: link in bio"), never a second spoken ask. His name: a "Srini · Founder, DivvyUpp" tag under the photo from frame 1, and spoken once at the turn ("I'm Srini. So I
built one"), never as the opening line. The hook must read in full on frame 1. The fuller startup story belongs to episode 2.

**Episode list (one idea per Reel; the storyline in brackets):**
| Ep | Hook |
|---|---|
| 0 | Day Zero: can I build a business that only succeeds when you do? (all three, briefly) |
| 1 | I was making good money. I just wasn't keeping enough of it. (personal) |
| 2 | In 2016 I sat in a Musical.ly investor's office as it sold for around a billion. My own video app couldn't scale. (entrepreneurial) |
| 3 | Earning money and building wealth are two different skills. (personal) |
| 4 | Most budgeting apps charge for access. I want to charge only when it works. (experiment; "after the beta" on screen) |
| 5 | The one number I check before spending money every day. (personal) |
| 6 | Building a real company with AI, alongside a full-time job. (entrepreneurial; the viewer's money stays the main story) |
| 7 | Week one of the experiment: the real numbers. (experiment) |
| - | How I made good money and still ended up in credit card debt. (personal; debt figure only once cleared, see above) |

The "Real Numbers" December budget story (Srini's own overspending and his $400 December test) is one storyline
inside this series. Episodes that film anyone else need their consent and show totals only.

## Story Reels and presenter characters (agreed with Srini 2026-11-15)
A story Reel tells the whole loop, not just a hook: pain → save first (approved body, part 1) → the daily/weekly
guide for the rest that adjusts when you overspend → payoff (bills paid, savings kept, guilt-free spending) →
guarantee + CTA (body, part 2). Render with `python3 pipeline/make_story_reel.py hooks/<id>.json` (spec format in
that file; `--check` writes one still per scene). Keep it under 90s (Srini prefers clarity over a 60s cap).
Current template (approved 2026-11-16), copy `hooks/2026-11-19-a.json`:
- hook → **four-numbers `plan` scene** (income and fixed bills checked against bank history, savings you pick,
  safe-to-spend; replaces the old "flips the order" body section, `skip_flip: true`) → guide with **two `spends`**
  → payoff → `"ending": "rendered"` (guarantee + CTA in the same voice, new guarantee wording; the CTA line is
  "You decide how much to save. We keep you on track. Try it at Divvyup dot com." (changed 2026-12-07 to match the new site headline) (in voice scripts always write the name "Divvyup": the voice spells out "divvyupp" as U-P-P; Srini chose this spelling 2026-11-20. On screen the brand is "DivvyUpp" and the web address is all lowercase, "divvyupp.com" (Srini, 2026-11-20).), which Srini prefers to the bare URL).
- Optional data-backed `stat` card in the hook (guess vs actual, or a %), only from a real, checked source shown
  on screen (e.g. C+R Research 2022: subscriptions guessed $86 vs actual $219; PYMNTS/LendingClub Sept 2023: 44% of
  >$100K earners live paycheck to paycheck). Never invent a statistic.
- Delivery tags must fit the moment: no [sighs] on things people are happy to buy (kids' gear, a party).
- Guide lines are full, clear sentences, e.g. "Then your car needs a repair. That's a hundred and sixty dollars, so
  you're ninety over for today. DivvyUpp spreads that across the rest of your week, and tomorrow adjusts to
  forty-seven." Never clipped ("Tomorrow: forty-seven"). Moderate examples: tomorrow drops by about half, not to
  near zero. Use everyday spends (grocery run, online order, kid's birthday party, car repair); no brand names.
- Each Reel needs its own example, numbers and payoff line; don't repeat the previous days' storyline.
- Founder story (stated by Srini, true, he can show the activity): he makes good money but had nothing to show for it
  at month end, built DivvyUpp to fix his own problem, and now saves about $1,000 a month with it.
- Mascot (agreed with Srini 2026-11-16): the **raccoon**, named **Dollar Bill** (written out as "Dollar Bill", never "$Bill"; agreed 2026-11-19), soft-3D plush style (`"character": "raccoon_soft3d"` from
  `pipeline/animals.py`), voiced by **Valf** (`"character_voice": "elevenlabs:loY1uopAz31XyhAEhNSa:eleven_v3"`): upbeat,
  snarky, animated, never deadpan. Our own character: never imitate a film character or actor. The snark is aimed at
  spending habits, never at the viewer; he still lets you enjoy things. Lock his voice with `"voice_prefix"`: the take opens with the reference demo's first lines ("Whoa, whoa, whoa. I've seen your bank history! ... On a TUESDAY? ... I know exactly where money disappears to."), which are then cut off, so v3 settles into the approved character (Srini confirmed 2026-11-19 this matches; picking takes by pitch alone did not). Reference audio: `pipeline/assets/voices/raccoon_reference.wav`. Approved take for new Reels: the `hooks/2026-11-21-rules-v6.json` take (Srini, 2026-11-20). Reuse approved takes whenever the lines are unchanged; for new lines, render 3-4 takes and let Srini pick by ear. The automatic closest-to-reference score once picked a take he called 'British and slow', so never rely on it alone. Never clone a library voice. Keep his scripts ~20% shorter than the human
  presenters' (energetic delivery runs long). Reference spec: `hooks/raccoon-demo.json`. How many raccoon Reels per
  week is still to be agreed with Srini; propose a split and compare skip rate and watch time against the humans.
- ElevenLabs Reels are voiced in one take that becomes the uncut soundtrack; scenes change in its natural pauses.
- Presenters and voices: C (female) = Jessica `cgSgspJ2msm6clMCkdW9`; E (male) = Eric `cjVigY5qzO86Huf0OWal`
  (`"character_voice": "elevenlabs:cjVigY5qzO86Huf0OWal:eleven_v3"`). Week of 2026-11-16: C on Mon-Thu, E on Fri-Sat.
Rules for every presenter character, current or new:
- Drawn in `pipeline/characters.py` as SVG in the same flat editorial style as presenters A–E: head and
  shoulders, real proportions (short neck, broad shoulders), soft shading, believable outfit for the audience
  (mid-30s to early-40s working parent). Presenter **C** is the current pick; reuse it before inventing a new one.
- **Only the face moves.** No hands or arm gestures (tried, looked bad). Small idle bob and natural blinks only.
- **Lip-sync from phoneme timings**, never from loudness. Mouth shapes are the soft visemes in
  `characters.py` (lip-coloured edge, at most a sliver of teeth). Never a wide toothy grin: it read as angry.
- Mood: worried in the pain hook (corners slightly down, brows up in the middle), neutral in the guide,
  happy in the payoff.
- Voice: Kokoro `af_heart` for both presenter and narrator.
- A presenter is not the founder and not a customer: she speaks to the viewer ("you"). The founder result is
  stated as the founder's ("our founder saves about $1,000 a month"). No name tags.
- Light background music (`pipeline/music.py`, synthesised, no licensing) sits under the voice and ducks
  while anyone speaks.
- When adding a character, show Srini a lineup still (resting and talking) before rendering any video.

## The goal: paying subscribers (agreed with Srini 2026-11-20)
Views and followers are a means to an end. They show the content resonates and fill the top of the funnel. The real
goal is people who go to divvyupp.com and sign up: **free beta users now, paying subscribers later**.

| Layer | What we count | Where it comes from |
|---|---|---|
| Goal (now) | Free beta sign-ups, then bank linked (active household) | funnel export: `signed_up`, `bank_linked` |
| Goal (later) | Paying subscribers | funnel export, once billing is live |
| Bridge | Instagram visits to divvyupp.com, Get started clicks | funnel export: `instagram.days[]` |
| Top of funnel | Views per Reel, 3-second hold, watch time, shares, saves, followers | Windsor |

Engagement milestones (agreed 2026-11-20): **200 followers (current) → first Reel past 1,000 views → 1,000 views every
Reel and one past 10,000 → 100,000 followers.** Every hypothesis card names which layer it moves. A bet that wins views
but sends no one to the site is only half a win: say so in the postmortem.

### Current milestone: 200 followers (set by Srini 2026-11-20)
Why 200: it is the reported Trial Reels minimum for a professional account (research/2026-11-20.md), and followers
mean strangers liked enough to come back. We get there through the three signals Instagram names for Reels (Adam
Mosseri, Jan 2025): **watch time, likes per reach, sends per reach** (sends count most with non-followers).
Every bet names which of the three it is built to move.

**Primary metric: sends per 1,000 reached (Srini, 2026-11-24).** Adam Mosseri (Silicon Valley Girl podcast, Nov
2026): "Sends per impression, definitely. That's a huge one for unconnected reach": of every 1,000 people who saw
the Reel, how many sent it to a friend. Watch time and like rate matter more for followers; views are "a relatively
shallow measure". Almost everyone who sees our Reels is a non-follower, so every postmortem, scorecard and dashboard
leads with sends per 1,000 reached. Views are context only. Scorecard per Reel at 72h, from Windsor, in this order:

| Signal | Windsor field(s) | Read as |
|---|---|---|
| **Sends (primary)** | `media_shares` ÷ `media_reach` × 1000 | **sends per 1,000 reached** (Windsor's `shares`; Instagram counts DM sends here) |
| Watch time | `media_reel_avg_watch_time` (ms), skip rate | avg watch ÷ video length, and skip % |
| Likes | `media_like_count` ÷ `media_reach` | likes per 100 reached |
| Saves | `media_saved` ÷ `media_reach` × 1000 | saves per 1,000 reached |
| Follows | `followers_count`, read daily into `followers.csv` | change per day; per-Reel follows aren't reported |

Compare each Reel with our own median, never outside benchmarks; under 100 reached the read is inconclusive.
"Some posts are built to hold your followers, some are built to be forwarded. They look different" (Marina
Mogilko): until ~1,000 followers, every Reel is built to be forwarded (see "Send Reel format").

### The gates pick the ideas; Srini reviews the Reels (Srini, 2026-11-30; replaces "Srini judges send-worthiness" of 2026-11-24)
Srini is out of idea selection, so the loop can run many times a day. Research sources study ideas by the rules and
runs Gate 1 on each (`research/study-bank.md` status **gate1-pass** / **gate1-fail**). Create builds from
**gate1-pass** rows, and Gates 2 and 3 decide what reaches the queue. Srini reviews the finished Reels on the review
page and approves, edits or rejects each one; nothing posts without that. Only **borderline** ideas (5 points or
less below a gate bar after the rewrite, or judges split) go to him before building, as "Borderline: your call".
His earlier verdicts still guide the judges: surprising, data-backed, with a fun or concrete move = send; generic
advice everyone knows, or a fact with no clear "so what do I do", = no. Hot takes without a study behind them don't
pass. Rows he marked **declined** or **hold** stay out.

### Artifact format (Srini, 2026-12-01; the default for new Reels; supersedes the Contrast-pair format where they differ)
Build from `content-playbook.md`: 25 concepts, each a hook, a spoken promise, an open loop, progressive value, a final
rehook, a concrete artifact (formula, checklist, conversation card, stress test, decision framework) and a share
trigger. Gate 3 adds the playbook's quality score v2 (85/100 and all five mandatory gates) via a fresh subagent.
Srini's decisions, 2026-12-01:
1. **Build the concepts as written. Don't pre-optimize** before they are tested.
2. **Length: follow the playbook's timing guide** (about 40-43 s, adapted to the story). The Contrast-pair 25-30 s
   rule does not apply to this format. Test it, then decide from retention data.
3. **The payoff must stand on its own:** an artifact worth saving or sending, useful without the Reel. New or
   counterintuitive is a plus, not a must. The blind guess test (Contrast-pair rule 9) is **not a gate** for this
   format; record a guess as information only.
4. **Two-person openings only where they fit the pillar** (couples and family). Pillars such as "your first $100K"
   or "six figures, still broke" speak to one person.
6. **The house word-timed headline is required in every Reel (Srini, 2026-12-01: "that's a rule").** The spoken
   line sits at the top and its words appear one at a time as they are said, with the house highlight bubble on the
   key words (`Headline` in `remotion/src/reelkit.tsx`). Use it exactly as the published Reels do (upcoming words
   shown faintly, each word sharpening as it is said); never replace it with static or whole-line text (C01 regressed
   this once). Card numbers appear as their word is spoken. Srini's "no blur" note (2026-12-01) was about the table,
   not this headline.
5. Still binding: claims carry their own sample (Contrast-pair rule 10); calculations are re-checked before
   building; examples are labelled illustrative; the artifact never depends on downloading DivvyUpp.

### Contrast-pair format (Srini, 2026-11-30; binding for every Reel; supersedes V2 and the other format rules where they differ)
Why: of our 35 Reels, only two passed 1,000 views: "She pays the rent. He pays the groceries." (1,725) and "He looks
at his balance. She looks at her safe-to-spend." (1,360). Both skipped under 36%; every other Reel skipped 45% or
more and stalled at 225 views or fewer. The same joint-account study with text-led openings got 131, 131 and 683.
Shares decide the next wave: the couples Reel got 20 (easy to send to a partner), the balance Reel 1 to 3. Data:
`hypotheses/2026-11-30.md`. Read skip rate first in every postmortem; under 36% is the bar.
1. **Two-person contrast opening that hides the ending (Srini, 2026-11-30).** One sentence names two people in the
   same money or the same moment and asks a question the viewer will likely guess wrong ("Same rent. Same payday.
   He makes more. On the first, one of them can't pay."). Frame 0 shows both people and the stakes, readable with
   the sound off, but never who wins. A single person or a text-led opening fails.
2. **A pair the viewer knows**: partners, roommates, siblings, friends, coworkers, so the viewer has someone to send
   it to. The send line names that person.
3. **Rehook (Srini, 2026-11-30).** Viewers leave in seconds 2 to 12. By second 5, one spoken line opens a question
   that only the ending answers ("but the part that decides it comes last"); near the middle, a second line renews
   it. The ending pays off exactly what the rehook promised. A rehook the ending doesn't deliver fails the Reel; no
   fake urgency.
4. **25 to 30 s, every Reel.** Result first, no setup block, and the last frame loops back into the first.
5. **Adult US money cues in frame 0** (rent, paycheck, card bill, daycare) so Instagram tests it with 25 to 44 year
   olds. Few numbers on screen.
6. **No named series** and no "He vs She" label (Srini, 2026-11-30).
7. **A payoff people must send (Srini, 2026-11-30).** The couples Reel got 20 shares; the balance Reel got 1 to 3.
   - **The send helps the sender:** a suggestion ("let's try this"), a "this is us", or something useful for the
     person. Never "you're doing it wrong": "send this to the friend who says they're fine" is an insult, and few
     people send it.
   - **The ending surprises.** Guess test: a reader who sees only the opening guesses the ending. A right guess fails.
   - **Big, specific stakes**, ideally between the two people (she covers him, again), not a small dollar gap.
   - **Proof behind it** (a study, or a number the viewer can check tonight), so the sender doesn't sound preachy.
   - **Both people can act on it together**, so the send starts it.
   Target: 10 shares per 1,000 reached (couples Reel 13.7; balance Reel about 1 to 2.5).
8. **The payoff ends in something concrete (Srini, 2026-11-30).** A number, a cutoff or a yes/no the viewer can act on
   tonight ("pick one number together: under it, no questions; over it, ask first"). "Measure the gap" is not a move.
   If the study gives no threshold, never invent one and present it as the study's: give a clearly labelled tip
   ("our tip, not the study"). Read the paper itself before building; a press summary is not the source.
9. **The guess test is never overridden (Srini, 2026-11-30).** A right guess drops the Reel or the study. Nobody
   overrides it, Srini included, and a guessable result is never rescued by rewording the hook to hide it.
   - **Who guesses:** a fresh subagent that has never seen the script, the result or the study name. It gets only
     the opening line (and frame 0 once one exists) plus "it is about a real study and ends with a suggestion".
   - **What counts as right:** the guess names the reveal's direction or twist ("card payers bid more", "it's the
     gap, not either person"). It need not get the number. Medium or high confidence on a right guess is a fail;
     a right guess at low confidence is a fail too.
   - **When it runs:** at Gate 1 on the pair and the planned opening (Research), again on the final opening line
     before the voice is made (Create), and at Gate 3 on the opening line plus frame 0. Record each guess and
     verdict on the study row or the card.
10. **Every claim carries its own sample (S42 lesson, 2026-11-30).** A spoken or on-screen number is the sample
   behind that exact claim, not the paper's total (S42 said "1,209 married people" for a result from 851). The hook
   never asks a question the paper says it can't answer: read its limits and future-research section first.

**Beat template (25 to 30 s, about 70 words; example: "Same rent. Same payday.", illustrative)**

| Time | Beat | Example spoken line | Job |
|---|---|---|---|
| 0-5 s | Opening | "Same rent. Same payday. He makes more. On the first, one of them can't pay." | Two people, same stakes, a question most viewers guess wrong. Frame 0: both people, both paychecks, "$250 short" with a "?". |
| 5-7 s | Rehook 1 | "And it's not who you think." | The obvious answer is wrong: stay. |
| 7-13 s | Middle | "Payday. He sees two thousand and feels fine. Dinner out. New jacket. She moves her rent half first. Eleven hundred, gone." | The two choices side by side, something new every 1 to 2 s. |
| 13-15 s | Rehook 2 | "One of these ends in a fight." | Raise the stakes through the middle, where viewers leave. |
| 15-21 s | Payoff | "She pays. He's two-fifty short. She covers him. Again." | The twist plus the stakes between the two people. |
| 21-25 s | The move | "It's not what you make. It's what you move first." | One thing to do, in one line. |
| 25-27 s | Send line, loop | "Send this to whoever you split rent with." | The send is a suggestion. The last frame cuts back to frame 0. |

In a Study Reel the payoff is the study's result with a short evidence label, and the move is the study's move.

### V2 Study Reel standard (Srini approved 2026-11-28; supersedes the older Study Reel rules below where they differ)
Why: every Reel stalls in Instagram's first test batch (~120–150 views), and the retention curves
(`research/2026-11-27-retention.md`) drop exactly where the screen goes empty or static (the "tip #N" bridge, the
citation card, a flat chart). The tier list, the only Reel with something new on screen every 1.5–3 s, had no cliff.
Reference build: `hooks/2026-11-28-s10-v2.json` (S10 rebuilt: result first, two lines split by 4.6 s, 20 s).
1. **First frame makes sense with the sound off:** the question or the result is big on screen from frame 0
   (`"instant": true`), never a blank or a title card.
2. **First reveal by 5 s.** Open on the result or the decision, not on setup. No "research-backed money tip #N"
   screen, no warm-up line.
3. **Show the contrast as a state change, big:** a line splitting (`diverge`), a balance dropping, bars growing, a
   cart filling. Both sides visible and labelled at the ends. Something meaningful changes every ~2–3 s; decoration
   doesn't count.
4. **Proof after the payoff:** who was studied goes in a short evidence label next to the result
   ("randomized · 230 couples · 2 years", "UK lab study"). Researcher names and journal at the end, small, with a readable
   **"Full study in the caption"** chip under them (Srini, 2026-11-28; the caption names the study and Instagram's
   first comment carries the link).
5. **Evidence label replaces the no-caveat rule.** When dropping a qualifier would change what the result means
   (one bank, lab study, correlational, a population), it goes on screen as a ≤6-word label. Never a spoken caveat
   paragraph. The full caveat stays in the caption.
6. **Readable on a phone:** nothing under ~30 px; people take 20–35% of the frame when they matter; no empty
   lower 40% unless captions sit there.
7. **23–30 s, no recap.** The move, then the send line, then stop.
8. Dialogue (`bubble`) is allowed for the "why" or as a cold open; illustrative lines are never presented as study
   quotes.

**Topic families (Srini, 2026-11-28):** a study that has already been built may be built again as a follow-up with a
genuinely different treatment (different hook family or visual), logged with `parent_id` and `topic_family` in
`experiment-log.csv`. Not a re-caption of the same video.
**Exploration slot (Srini, 2026-11-28):** one Reel a day may test an original hook, visual or format that has not met
the 3-accounts proof bar. It still needs approved facts (or a clearly labelled illustrative example) and Srini's yes
on the video. Mark it `lane: explore`. If quality slips, drop the exploration slot first.

### Study Reel format (the default Send Reel; Srini, 2026-11-24)
A real study, its real number, and a move you can copy, the way evidence-based fitness channels cite papers.
20–40 s:
1. **The hook is the move plus the result** ("Naming your savings goal raised savings 16%. 'Remember to save'
   did nothing."). Never a bare instruction without the payoff.
2. **The study:** who was studied, how many, what they did. Researcher names and journal on screen.
3. **The result:** the exact number from the bank, worded no stronger than the source. No spoken caveat; an essential
   qualifier goes on screen as a short evidence label (V2 item 5, 2026-11-28; replaces the 2026-11-26 no-caveat rule).
4. **The move:** the one concrete thing to do today, from the bank.
5. **Send prompt** naming who to send it to, on screen at the payoff and as the last line. No product pitch.

**Opening order for Study Reels (Srini, 2026-11-25; supersedes item 1 above, applied in S4 v2, S7 v2, S8 v2):**
- **Screen 1 = the hook: a question to the viewer about their own habit**, big on screen and the same words in the
  voice ("Are you only making the minimum payment on your card?"). It must relate to them. Any visual there must look
  like the real thing people would recognise (a real-looking card statement, app screen, bill), never a generic box.
- **Superseded 2026-11-28 by V2 (no "tip #N" screen; the result comes right after the hook):** ~~Screen 2 = "research-backed money tip #N" + the RESULT they want, never the fix or the mechanism** ("In a UK
  experiment, one change nearly doubled what people paid off"). If a viewer could act on screen 2 alone, it gives
  the payoff away: rewrite it. This holds even when screen 2 is the cover frame (Srini, 2026-11-26: S10 v2 named the
  joint account there and had to be redone): the cover teases the result ("couples who made this one change stayed
  happier"), and its caption is one whole thought (`cap_split: "sentence"`) so the still reads on its own.
- **Default look for every Study Reel (Srini, 2026-11-26, first used in S10 v3; since 2026-11-29 the Remotion
  word-timed headline replaces the karaoke captions, see `remotion/README.md`):** `"cap_style": "karaoke"` captions
  (spoken words in a dark box, current word on an orange pill) and the Style C characters (`couple` element,
  sprites from `pipeline/couple_sprites.js`) whose faces follow the story: confused/worried on the problem, happy on
  the win, frustrated/sad for "the others". Use the same characters for individuals too (`"show": "him"` or `"her"`)
  when the study is about one person, not a couple. Hook text on screen 1 big (about 80 px) and quick to scan.
- **Show both sides of the result (Srini, 2026-11-26).** When the voice contrasts winners with "the others", show a
  second couple (or person) with the unhappy/frustrated face next to the happy one, on screen 2 and on the result.
- Then why it happens → the study → the result → **the fix at the end** → send prompt.
- **Flow check before any render (Srini, 2026-11-25):** read the whole script top to bottom as a stranger. Each
  scene's first line must follow from the line before it: name the thing again ("The minimum payment printed on
  your statement..."), never "that number" / "it" pointing back past another scene. Signpost each turn ("Here's the
  problem." "In the experiment..."), and tie the result back to screen 2's promise ("...from that one change").

### Send Reel format (default until ~1,000 followers; Srini, 2026-11-24)
The only job of a Send Reel is to make a viewer think of one specific person and send it to them. Why people pass
things on (Jonah Berger's research, *Contagious*): it makes the sharer look smart or caring (social currency), it's
useful (practical value), and it sparks a high-arousal feeling such as surprise or amused outrage, not sadness.
Shape, 20–35 s:
1. **Call-out (0–2 s):** a specific behaviour, in the viewer's own words, that they recognise in themselves or in
   someone they'd send it to ("'I'll save whatever's left.' Nothing is ever left.").
2. **Contrarian truth (2–8 s):** the non-obvious claim that flips what they believe. It must be true, come from
   `research/study-bank.md` with status **gate1-pass** or **approved**; never invent a fact or a number.
3. **Proof (8–20 s):** one concrete thing they can check: a cited study, an official statistic, or simple math shown
   on screen.
4. **The fix (20–28 s):** one practical line they can do today.
5. **Send prompt:** on screen at the moment of recognition AND as the last line, naming the recipient ("Send this
   to the friend who always says 'I deserve it'"). No "follow for more".
6. **No product pitch inside the video.** People don't send ads. DivvyUpp lives in the logo, the caption and the bio.
Send gate (all must be yes, or rewrite): Who exactly would you send this to, and why? Does sending it make the
sender look smart or caring rather than mean? Is there one surprising, verified claim? One fix? Under 35 s?
Call-outs punch at the habit, never at a group of people or their income, and never shame the viewer.

## The daily loop (replaces the weekly batch, agreed 2026-11-20)
Scheduled runs (times changed 2026-11-21 so Create's Reels are ready when Srini wakes up): Each reads this file, then its own run file.

| Time (ET) | Run | File | Job |
|---|---|---|---|
| Sun 05:00 | Watchlist | `runs/watchlist.md` | Re-check every watchlist account against the entry bar; find and add new ones. Done before Sunday's Research. |
| Mon 05:37 | Weekly funnel (GitHub Action) | `.github/workflows/funnel-weekly.yml` | Last Mon–Sun funnel to `funnel/<year>-W<week>.json`, for Monday's weekly review and the blog report. |
| 05:53 | Metrics pull | `runs/metrics.md` | Pull Instagram numbers with Windsor into `metrics/<date>.json`, `experiment-log.csv` and `followers.csv`. Data only. |
| 05:57 | Research | `runs/research.md` | Look outward. Find better ways to make content that works, from any creator, tool or format. Feed `backlog.md`. Not tied to any one framework. |
| 06:27 | Create | `runs/create.md` | Postmortem on recent Reels → update `learnings.md` → pick bets → workshop the scripts → render → send to Srini. On Mondays it starts with the weekly review. |
| 8:57, 11:57, 14:57, 17:57, 20:57 | Post | `runs/post.md` | Post one approved Reel per slot, oldest first. |

Srini approves each day's videos in chat, ideally by 11:30am ET (he reviews from about 9am). No approval, no post.

### Files that hold the loop's memory
- `learnings.md`: the rulebook. Each rule cites the Reels that support it. Rules can be overturned by new data.
- `backlog.md`: ranked bets waiting to be tested. Research adds to it; Create takes from the top.
- `research/<date>.md`: each day's research brief, with sources.
- `hypotheses/<date>.md`: each day's hypothesis card, script workshop and later its postmortem.
- `experiment-log.csv`: one row per posted Reel (main or trial), with the bet, prediction and verdict.
- `metrics/<date>.json`: each morning's Windsor pull (written by the Metrics pull run, read by Create).
- `funnel/`: weekly exports (Monday) plus one-day exports `funnel/custom-<d>_<d>.json` the Create run requests.

### Hypothesis card (one per main Reel; trial variants share the card)
```
Goal layer:    top of funnel | bridge | sign-ups   (and which milestone)
Bet:           If we <change>, then <metric> will <move>, because <reason>.
Evidence:      our data (Reel ids) or an outside source (link) for the reason
Variable:      the ONE thing changed
Control:       the Reel id it is compared with (the current best on that metric)
Prediction:    a number, e.g. "3-second hold >= 30% (skip <= 70%) at 72h"
If it wins:    what we do next
If it loses:   what we do next
```

### Noise rules
- Fewer than 100 views at the 72h read: **inconclusive**. Log it, change no rule.
- One variable per main Reel. If two things changed, the verdict is inconclusive.
- A rule enters `learnings.md` after two supporting Reels, and leaves it after two contradicting ones.
- Evidence maturity (2026-11-28): **exploratory** (<100 reached), **promising** (100+ reached, better than our median),
  **repeatable** (several comparable Reels, ~1,000 reached pooled, same direction), **established** (only then a rule).
  Compare Reels at the same post age (`age_h`). Average watch time can't say where people left; only a retention curve can.
- Reach jumped for every Reel posted from 2026-11-26, whatever the topic: account-level distribution changed at the
  same time as the switch to Study Reels, so don't credit the format alone.
- Attribution to the site is by day, not by Reel (older Reels also drive visits). Say so when reading sign-ups.
- Windsor limits: per-Reel follows and profile visits are not reported for Reels; daily new-follower counts need 100+
  followers. Record `followers_count` every day instead and read the change.

### Script checklist (owned by the loop, not fixed)
Start from this list. Research may propose changes; Create applies a change only when `learnings.md` supports it.
1. The first frame and first line deliver the point or the tension. No warm-up.
2. A stranger knows who it is for within 2 seconds.
3. On-screen text matches the spoken hook in second one.
4. The story turns at least once ("but", "so"); it is not a flat list.
5. Length fits the bet. Srini's standing preference is clarity over a hard 60s cap, with 90s as the ceiling;
   a shorter cut is a bet to test, not a rule, until `learnings.md` says otherwise.
6. Read aloud, it has rhythm. Stress words are marked for the voice.
7. It does not repeat the previous 5 Reels' example, numbers or payoff.
8. Every figure is real and checked. Guarantee wording as agreed. No competitor names.
10. **Instagram safe zone (Srini, 2026-11-20).** Measured on Srini's iPhone (2026-11-20): no text, number or block in
   the top 255 px (raised after the first live post: the Reels/Friends header reaches ~230 px), the bottom 260 px (from y=1660), the right rail (x>=905 from y=1150 down), or 55 px at each side (cropped
   on tall phones). Backgrounds and people may run
   there. Check with `make_split_reel.py --check --zones` (red = covered) before sending a Reel for review.
11. **V2 opening (Srini, 2026-11-28; replaces the four-layer gate of 2026-11-23, which overloaded the first seconds).**
   One sentence and one visual that make sense muted; the first reveal (result, answer or contrast) by 5 s; see
   "V2 Study Reel standard". The cold review must say what the viewer understood at 2 s and what they saw change by 5 s.
9. **Hook and payoff (Srini, 2026-11-20).** Write down four things before the script: the hook (0–2 s, one specific
   question, same words on screen and in the voice), what the viewer stays for (that question in one line), a
   rehook at about 40% using a retention device (result first; not A or B but C; common belief then contradict
   it; "but here's the better way"; "but this won't work unless"),
   and the payoff in the last 5–8 s that answers exactly the hook's question. No bait. Srini's calls on hooks
   (2026-11-20; taste and two-reviewer tests, not yet our data): a contrast beats a plain moment (same income, very
   different savings); give income per month; never give the answer away in the hook; skip topics few people care
   about or that need explaining. The reviewers stopped for a moment they're in (a balance on a date) or something
   they can check tonight, and scrolled past big totals, "the average couple" and teasers that hide what "this" is. The cold review must say what
   question it was waiting on and whether the payoff answered it.

### Trial Reels
Postproxy's Instagram Reel takes `trial_strategy: "MANUAL"` (`scripts/post_reel.py` sends it for trial entries; Postproxy also offers `"SS_PERFORMANCE"`, which
shares it with followers automatically if it performs well). Trial Reels go to non-followers only. Use them to test
2–3 hook variants of the day's script at once. Default to `MANUAL`; Srini decides whether a winner goes to followers.
Queue entries for trials have `"kind": "trial"`; the main Reel has `"kind": "main"` (missing `kind` means main).
Not yet verified end to end: the first trial post must be checked in the Instagram app (it should not appear on the
grid) and reported to Srini.

### Hook A/B pairs as main posts (until Trial Reels unlock; Srini, 2026-11-30)
Trial Reels are still locked: Instagram requires a professional account with **200 followers** (re-checked
2026-11-30; `research/gate-tests/calibration-2026-11-30.md`). Until then, hook tests run as normal posts. Our profile
gets almost no visits, so a second version doesn't clutter anything that matters.
Why: the only clean A/B we have (s10-v2 vs s10-person, same body, new opening line) moved skip from 81% to 36%, and the
grader called it the other way round. Real data picks hooks; the gate does not.
- **At most one pair a day.** Variant B changes only the first ~3 s (hook line, first frame, cover) and keeps the
  body byte-identical. Anything else changed makes it a new Reel, not a variant.
- **Post B at least 20 h after A**, never in the same slot on the same day, with a different cover, so Instagram
  doesn't treat it as a duplicate.
- **Best candidates:** a body people sent but most skipped (s16-tuesday: 11 sends/1k, 70% skip; s10-answer and
  s10-joint: 7.6 sends/1k, 56% skip). Re-open it on a scene the viewer lives in (the s10-person form).
- Queue fields: `ab_group` (shared id), `ab_variant` (`A`/`B`), `parent_id` = A. Both share one hypothesis card.
- **Verdict at 24 h and 72 h**, each variant on 100+ reached: a skip gap of 10+ points, or sends/1k 2x, is a result;
  anything smaller is noise. Log both rows in `experiment-log.csv` with the same `ab_group`.
- When the account reaches 200 followers, switch to Trial Reels (section above) and stop posting B as a main.

### Blog loop
The blog stays weekly because search moves in weeks. Each article or improvement the blog run approves gets a short
card in `docs/seo/hypotheses.md` on the outreach-log branch of DivvyUpp/divvyupp: target query, bet, prediction,
review date 4 weeks out. The weekly blog run reviews the cards that are due.

## Run log (the dashboard reads it; added 2026-11-21)
Every run writes one record so Srini can see the whole day on one page:
https://divvyupp.github.io/divvyupp-media/dashboard/ (pick a date). The page only reads `runlog/`.

- File: `runlog/<YYYY-MM-DD>/<run>.json`, with today's ET date and `<run>` one of `metrics`, `research`, `create`,
  `post`, `watchlist`, `funnel`. One file per run per day; a second run the same day (a re-run, or the next Post
  slot) **appends** to `attempts`, never rewrites earlier attempts.
- Shape:
  ```json
  {"run": "research", "date": "2026-11-21", "attempts": [{
    "started_at": "2026-11-21T05:57:10-05:00", "finished_at": "2026-11-21T06:03:40-05:00",
    "status": "ok", "trigger": "scheduled",
    "summary": "One or two plain sentences: what this run did and what it found.",
    "blocker": "Only when status is blocked or failed: what stopped it and what would fix it.",
    "outputs": [{"label": "Research brief", "path": "research/2026-11-21.md"}],
    "reels": [{"id": "2026-11-21-a", "hook": "First line of the hook", "status": "pending_review",
               "file": "reels/2026-11-21-a.mp4", "permalink": "https://www.instagram.com/reel/..."}]
  }]}
  ```
  `status`: `ok`, `partial` (finished with a gap, e.g. a fallback data source), `blocked` (stopped and waiting on
  Srini), `failed` (an error). `trigger`: `scheduled` or `manual`. Times are ET with offset. `outputs` are repo
  paths. `reels` only for Create (every Reel sent for review, updated to `approved`/`rejected` when Srini answers)
  and Post (what posted, with `permalink`). `file` only once the video is in the repo. Leave out fields that don't
  apply. Never put personal data, keys or tokens in a record.
- Pushing: push to main. If the session only lets you push to your own `claude/...` branch, push there: the
  "Merge run branches into main" GitHub Action merges any branch with a `runlog/` record into main within a minute
  (it stops on a conflict, which then needs merging by hand). Don't open a pull request for run work.
- Write the record as the last step, commit it with the run's other files and push. **Write it even when blocked
  or failed**, then push it on its own. If the push itself fails, say so to Srini: the dashboard will show the run as
  "no record".

## Real Numbers series (founder's own money; Srini, 2026-11-28)
A recurring series where Srini shows his OWN DivvyUpp screenshots: what he planned, what he spent, what he's changing,
and the real result later. Ep 01 (posted 2026-11-27, `hooks/2026-11-28-real-numbers-01.json`): "I built a budgeting app.
Still blew my budget, 3 months in a row." The founder voice speaks as "I" with an "EPISODE 0N" chip; Eric's voice
until Srini records his own. Render with `python3 pipeline/make_realnumbers_reel.py hooks/<id>.json` (diagram look,
karaoke captions, the "him" character, plus `phone` / `stat` / `mchip` / `plan` elements and the upbeat bed in
`pipeline/music_upbeat.py`; options in the script's docstring). Aim for about 30 s.
- **Raw screenshots never enter the repo.** Keep them in `private/real-numbers/` (git-ignored) and blur income,
  fixed-expense amounts and bank balances with `blur` boxes. Category amounts and monthly totals may show (Srini's
  call). Only the rendered video is committed, and only after Srini approves it, because this repo is public.
- Every figure comes from a screenshot. A month that isn't over is labelled "so far" on screen and "month to date" in
  the caption. Say only what the numbers prove (ep 01: "+$3,000 saved / -$2,884 overspent", not "wiped out").
- Big numbers carry the story; screenshots are the proof beside them. End on the follow prompt for the next episode,
  with divvyupp.com small underneath. This series is the exception to "no follow for more".

## How-it-works explainer (landing page)
`python3 pipeline/make_explainer.py hooks/how-it-works-raccoon.json` renders the 1080p landscape explainer: Dollar Bill
on the left, app screens redrawn in the current brand (`pipeline/screens.py`, never the old blue screens) in a phone on
the right, captions, one uncut voice take. Approved 2026-11-19: `reels/how-it-works-dollar-bill.mp4`. No founder name;
CTA is the free beta ("go to divvyupp dot com and tap Get Started, free during the beta, no card required").
