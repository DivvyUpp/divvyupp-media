# Gate 3 calibration against real results (2026-11-30)

Srini asked whether the grader predicts how Reels actually do. It does not.

## Method
- 15 posted Reels. Metrics: Windsor Instagram pull (cached 2026-11-30 morning); s10-person ~28 h old, paycheck-stops ~22 h.
- Grader: `gpt_review.py` (Gate 3, `gpt-6.2-sol`, 10 stills + transcript + caption), two runs each, mean.
- Correlation: Spearman rank, the 13 Reels with reach >= 90. Positive = grader agrees with reality.

## Results
| Reel | Grade | Reach | Skip | Watch ÷ length | Sends /1k |
|---|---|---|---|---|---|
| 2026-11-29-s10-person | 59.0 | 1,387 | 0.36 | 0.48 | 13.7 |
| 2026-11-28-s10-v2 | 71.0 | 621 | 0.81 | 0.17 | 0.0 |
| 2026-11-26-s10-joint | 68.5 | 131 | 0.56 | 0.22 | 7.6 |
| 2026-11-27-s10-answer | 65.5 | 131 | 0.56 | 0.33 | 7.6 |
| 2026-11-30-paycheck-stops | 76.5 | 130 | 0.48 | 0.29 | 0.0 |
| 2026-11-27-savings-tiers | 70.5 | 126 | 0.56 | 0.28 | 0.0 |
| 2026-11-26-s11-fights | 60.0 | 111 | 0.47 | 0.17 | 0.0 |
| 2026-11-27-savings-tiers-30 | 64.5 | 109 | 0.56 | 0.32 | 0.0 |
| 2026-11-28-paycheck-jar | 57.0 | 107 | 0.64 | 0.55 | 0.0 |
| 2026-11-28-s15-chores | 58.0 | 105 | 0.57 | 0.26 | 0.0 |
| 2026-11-26-s8-short | 69.0 | 104 | 0.72 | 0.19 | 0.0 |
| 2026-11-29-s17-ostrich | 51.0 | 101 | 0.48 | 0.26 | 0.0 |
| 2026-11-28-s16-tuesday | 66.0 | 91 | 0.70 | 0.27 | 11.0 |
| 2026-11-28-real-numbers-01 | 57.0 | 55 | 0.75 | 0.27 | 0.0 |
| 2026-11-29-founder-day-zero | 52.0 | 50 | 0.79 | 0.19 | 0.0 |

| Score line | vs reach | vs low skip | vs watch ratio |
|---|---|---|---|
| **Total** | +0.35 | **−0.29** | −0.26 |
| scroll_stopping | +0.04 | −0.05 | −0.19 |
| retention | +0.08 | −0.06 | +0.08 |
| payoff | +0.20 | −0.16 | +0.36 |
| saveability | +0.30 | +0.05 | **+0.68** |
| shareability | +0.30 | −0.02 | +0.10 |

## Findings
1. **The total does not predict skip or watch time.** It is slightly backwards on both.
2. **The one clean A/B we have is inverted.** s10-v2 and s10-person share the same body; only the hook differs.
   Real skip: 81% vs 36%. Grader: 71 vs 59. It scored s10-person's opening 1/5 for scroll-stopping
   ("looks like a routine budgeting tip").
3. **Shareability has no spread.** 11 of 13 Reels got 4/5. It cannot separate the one Reel people sent (19 shares)
   from the ones nobody sent. Paycheck-stops got 4 and 0 shares.
4. **Saveability is the only line that tracks anything** (watch ratio +0.68).
5. **A hook-only ranking grader also fails** (`hook_rank_2026-11-30.json`: all 13 first-2-second frames + first
   words, ranked 6 times in shuffled order; Spearman vs skip −0.05). It prefers a number and stakes
   (paycheck-stops ranked 1st) and put s10-person 10th of 13.
6. Caveat: n = 13 with one breakout. These are directions, not proof. But the gate has had its test
   (Card D: "if it loses, the gate score alone doesn't predict reach; recalibrate") and it lost.

## What s10-person did that the grader can't see (hypotheses, n = 1)
- **A scene the viewer lives in, not a question or a number.** "She pays the rent. He pays the groceries." Viewers
  recognise their own arrangement in 2 seconds. The group-result opener on the same body ("Couples given a joint
  account stayed just as happy") was skipped by 81%.
- **The send is about "us", and the sender looks good.** A partner can send it without blaming anyone.
  Paycheck-stops' send says "I might lose my income" (the sender's-look rule, added 2026-11-29).

## Audience (Srini's screenshots, s10-person)
Non-followers 99.8%. Age 13–17 13.6%, 18–24 48.7%, 25–34 32.4%, **35–44 2.8%**. Women 73.1%.
Countries: US 37.1%, India 13.3%, Canada 10%, Australia 6.7%, Philippines 6.4% (**about 63% outside the US**).
