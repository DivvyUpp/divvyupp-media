# Experience grader (v2, locked 2026-11-30)

**What it predicts:** whether a Reel is an experience people pass on, measured on public data as "breaks out vs its
own channel's normal" (views ÷ channel median). Shares aren't public on YouTube, so this is the proxy; our own Reels
add real sends as they post.

## The bank
- `bank_index.json`: 336 YouTube money Shorts from 24 channels (from `research/shorts-2026-11-29.csv`). Per channel:
  5 breakouts (median 3.5x), 4 middle (1.0x), 5 flops (0.4x), all at least 8 days old. 16 channels are **dev**
  (used to choose the rubric and weights), 8 are **test** (held out, scored once).
- Transcripts are **not committed** (third-party content, public repo). `build_bank.py` refetches them
  (`youtube-transcript-api`, in a venv). The local copy lives in `~/divvyupp-video-bank/` on Srini's Mac.
- Instagram winners from Gump (4 so far; transcripts cost 1 Gump credit each) and our own posted Reels are scored too.

## The grader
`grader.py` (rubric `v2`) has one judge (`gpt-6.2-sol`) read the opening text and every spoken word, then answer
concrete items: story, turn, reaction, stakes, conflict, tell_someone, instruction, sender_look, the DM.
`score.py` turns it into a 0–100 **experience score**: the six story items count for, instruction counts against.
Weights were locked on dev before the test run.

## Back-test (same-channel breakout vs flop pairs; 0.50 = chance)
| | Dev (16 channels, 400 pairs) | **Held-out test (8 channels, 190 pairs)** |
|---|---|---|
| Old Gate 3 weighting (payoff heaviest) | 0.56 | – |
| v1 best single item (reveal) | 0.71 | – |
| **v2 experience score** | 0.75 | **0.73** (95% range 0.58–0.87) |

Mean score by tier on test: breakout 38, middle 31, flop 27. Single items on dev: turn 0.72, tell_someone 0.68,
story 0.68, stakes 0.67, reaction 0.66, conflict 0.65; **instruction 0.37 (more telling = fewer breakouts)**;
payoff (v1) 0.42. A model judging titles alone was at chance (`../gate-tests/calibration-2026-11-30.md`).

## On our own Reels and Instagram
- Our 15 posted Reels score 16–51 (most below the public flop mean of 27). vs low skip: +0.30 (old gate −0.29);
  vs sends: +0.04. n = 13, one breakout: not enough to judge yet.
- Instagram winners: Rachel Cruze call-in 89, Ramit couple session 83, NerdWallet red flags 37, a 5.4M "four bank
  accounts" advice clip 11 (a celebrity speaker; the grader can't see that).
- **Logged before results (2026-11-30):** Money Line ep. 1 = 87, two-plans = 31, house-ladder = 29. The grader
  predicts Money Line beats both on sends and watch ratio at 72 h.

## Limits
- Text only: it can't see faces, celebrity, visuals or audio energy, and it can't separate two hooks on the same body
  (s10-v2 and s10-person both score ~22). Hooks are settled by A/B pairs (PLAYBOOK).
- YouTube breakout is a proxy for Instagram sends. Our own Reels replace the proxy as they accumulate.

## v2 + one image (2026-11-30, same day)
`grader_vis.py` adds the Short's cover image (YouTube thumbnail URL, passed to the model, nothing downloaded) and one
item, `visual_hook` ("would the first frame alone stop a scroller?"). Combined score = experience score + 4 ×
visual_hook (weight set on dev).

| | Dev | **Held-out test** |
|---|---|---|
| Text only (v2) | 0.75 | 0.73 |
| Text + image, experience score | 0.75 | 0.77 |
| visual_hook alone | 0.71 | 0.63 |
| **Combined** | 0.78 | **0.78** (95% range 0.66–0.88) |

One image adds about 5 points on held-out channels. Full frames (first frame + a few through the video) need the
video file; see "Next: an Instagram bank".

## Next: an Instagram bank (proposed, needs Srini)
Instagram's Business Discovery API (official) returns other professional accounts' Reels with `view_count`, likes,
comments, permalink and usually `media_url`. With it: ~50 recent Reels per creator for 30–50 money/couples creators,
labelled views ÷ that creator's median (hits AND flops), transcribed and framed from `media_url`, then deleted. Needs
a Meta app token for @getdivvyupp (Srini) and his OK to fetch the public video files for analysis only.

**Decision (Srini, 2026-11-30): no Instagram bank for now.** Business Discovery returned `(#10) Application does not
have permission for this action` with a valid Facebook Login token (EAA…, all scopes, app admin, Development mode,
v24.0 and v27.0). It needs Advanced Access, which requires registering the business as a Meta **Tech Provider**
(irreversible) plus App Review. Declined, as was paid scraping (against Instagram's terms). The grader stays on the
YouTube bank; our own posted Reels (real sends) are the Instagram test set, checked weekly in the Monday review.

## Gate bars (Srini, 2026-11-30: the grader is now Gates 2 and 3)
`gate.py` runs rubric v2 twice and averages. Pass rates on the whole labelled bank (dev + test, 333 Shorts):

| Script score at least | Breakouts pass | Middle pass | Flops pass |
|---|---|---|---|
| 33 (borderline) | 57% | 45% | 25% |
| **40 (pass)** | **46%** | 35% | **18%** |
| 50 | 34% | 22% | 13% |

| Combined (score + 4 x visual_hook) at least | Breakouts pass | Middle pass | Flops pass |
|---|---|---|---|
| 43 (borderline) | 58% | 43% | 24% |
| 45 | 55% | 43% | 19% |
| **50 (pass)** | **45%** | 36% | **18%** |
| 60 | 35% | 26% | 11% |

So a pass is about 2.5 times as likely for a breakout as for a flop. It is not a promise: most passing Reels still
won't break out. Known miss on our own Reels: s10-person, our one breakout so far, scored 22.9 (a fail). Watch the
Monday check (Create step 1.4); if our own results disagree as n grows, propose new bars to Srini.
