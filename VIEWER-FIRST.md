# Viewer-first content standard (Srini, 2026-11-29)

Every Reel must earn the attention of a complete stranger who has no relationship with DivvyUpp, Srini or the
product. We are not producing content to communicate information. We are creating an experience that gives the
viewer something. The viewer is the beneficiary; DivvyUpp benefits as a consequence.

Source: a @schoolofcontentofficial Reel ("Why 99% of content gets 500 views or less") whose closing rule is: if a
complete stranger watched this, would they want to share or save it? Srini and ChatGPT turned that rule into the
gates below. The weights and thresholds are our own starting guesses, not validated predictors: calibrate them
against our data (see "Calibration").

This file is binding for the Research and Create runs. Where it and an older rule disagree, this file wins.

## The Stranger Test (four questions)

1. **Why would I stop?** Something immediately relevant, surprising or intriguing in the first 2 seconds.
2. **Why would I keep watching?** An unresolved question, a developing story or an expected payoff.
3. **Why would I save this?** Something useful enough to come back to.
4. **Why would I send this, and to whom?** It reminds me of a specific person, says something I feel, or explains
   something I struggle to put into words.

A Reel passes only with a convincing, **specific** answer to 1 and 2 and to at least one of 3 or 4. "It's
educational", "it's relatable", "it's engaging" and "the animation is good" are not answers.

## Information vs experience

The money facts don't change; the viewer's experience does. The animation should help the viewer **discover** the
answer, not illustrate what the narrator already said. Examples (illustrative wording, not approved scripts):

| Information | Experience |
|---|---|
| Credit card interest is expensive. | You paid $500 toward your card last month. Watch how much of it actually reduced the debt. |
| You should build an emergency fund. | Your paycheck stops tomorrow. How many days can you last? |
| Small expenses add up. | Let's find out where $1,000 disappeared from a checking account. |
| High earners struggle with money too. | You make $150K a year. So why does payday still feel like a rescue? |
| Look at safe to spend, not your balance. | Two people, same paycheck. By the 20th one of them is short. Watch where it went. |

## The experience spine (Srini, 2026-11-29)

Every discovery Reel is an experience the viewer goes through, in four beats. Name each beat with its second.

1. **Commit:** the viewer takes a position in the first 3 seconds: a guess, a choice, "that's me".
2. **Tension:** something is at stake and builds: money running out, a gap growing, two people splitting apart.
3. **Reveal:** an answer that differs from what most viewers would guess, shown, not just said.
4. **Mirror:** the viewer applies it to themselves tonight: their own number, their own check, their own move.

A Reel that only informs (no commit, no reveal) fails, however good the information.

## The share brief (Srini, 2026-11-29)

People send a Reel because it says something for them, not because it is good. Before scripting, every idea has a
share brief:

- **Recipient:** one specific person ("my co-parent who splits daycare with me"), not "friends".
- **The DM:** the exact words the sender would type with it ("We'd last about a month. We should do this.").
- **The motive:** what sending it says about the sender: they look smart, they are helping, "this is so us", or it
  settles an argument.

### The ending emotion and the sender's look (Srini, 2026-11-29)

People share content that leaves them feeling a high-energy emotion and makes them look good for sending it. Sad
content is shared less: it is a low-energy emotion. Positive content is shared more than negative content (Berger &
Milkman, "What Makes Online Content Viral?", *Journal of Marketing Research* 49(2), 2012; Berger, *Contagious*,
2013, on social currency and practical value). Every share brief therefore names two more things:

- **The ending emotion:** what the viewer feels in the last 3 seconds. Aim for awe or surprise ("I had no idea"),
  amusement, relief, or useful anxiety that the video resolves with a move ("that could be me, and here's the fix").
- **The sender's look:** what sending it says about the sender: smart ("look what I found"), helpful ("this will
  help you"), funny, or "this is so us" in a warm way.

Two hard rules:

1. **A sad ending fails.** If the viewer is left feeling sorry for someone, or hopeless, rewrite the ending into a
   move the viewer can make, or drop the idea.
2. **A confession is not a motive.** If sending the video mainly exposes the sender ("we're 19 days from broke"),
   shareability scores 2/5 at most. Rewrite it so that the sender is passing on a discovery or a fix.

(First case: the 2026-11-29 paycheck-stops Reel passed all three gates with a sad ending and a confessional DM;
backlog #26 is the rewrite.)

If nobody can write a natural DM, the idea fails Gate 1. "Interesting video" or "thought of you" is not a DM.

## Audience judges (Srini, 2026-11-29)

Gates 2 and 3 run five separate judges, one per persona from our audience. Each sees only the content and this
file's reviewer sections, never the other judges' answers.

1. **Two-income couple** who earn well together and still argue about where the money went.
2. **High earner who "should have more saved"** at their income and age.
3. **Single-income family** with one good salary that doesn't leave much saved.
4. **Parent** juggling childcare and household bills.
5. **Early-career professional** earning more than $100K a year within a few years of starting.

Each judge scores the scorecard and writes the DM it would send (or "nobody"). **Since 2026-11-30 (Srini) the judges
advise; they do not decide.** Their scores did not predict our real results (`research/gate-tests/calibration-2026-11-30.md`).
Gates 2 and 3 pass or fail on the experience grader (`research/experience-grader/gate.py`), which was tested on 333
labelled Shorts. The judges' notes (where they'd scroll away, what they understood at 2 s) aim the rewrite.

## Scorecard (0-5 per line)

| Dimension | Weight | Question |
|---|---|---|
| Audience relevance | 15 | Does this address a real problem for our audience? |
| Scroll-stopping power | 15 | Would a stranger stop within the first 2 seconds? |
| Retention incentive | 15 | Is there a compelling reason to keep watching after second 3? |
| Payoff | 20 | Does the ending genuinely reward the viewer? |
| Saveability | 10 | Is it worth coming back to? |
| Shareability | 15 | Is there a specific person someone would send it to, with a natural DM that makes the sender look smart, helpful or funny? A generic or confessional DM scores 2 at most. |
| Originality | 5 | Is there a fresh insight or angle? |
| Visual experience | 5 | Do the visuals help the viewer discover the answer? |

**Score = sum of weight x (points / 5), out of 100.** Score each line with one sentence of evidence from the
actual script or video (the exact line, the exact second). A score without evidence counts as 0.

**Old publish bar (advice only since 2026-11-30): 80/100, AND at least 4/5 on scroll-stopping power, retention incentive and payoff, AND at least 4/5
on saveability or shareability.**

## Two kinds of Reel

- **Discovery Reels** (Study Reels, exploration slot, everything for the feed): must pass the full bar above.
- **Trust Reels** (Founder series, anything meant mainly for profile visitors): must still pass questions 1 and 2,
  but "save or send" may be replaced by "would a profile visitor now understand why DivvyUpp exists and trust it?"
  Mark the card `reel_type: trust`. Judge trust Reels by profile visits and follows, not views.

## The three gates

| Gate | When | Who scores | Input | Pass |
|---|---|---|---|---|
| 1. Idea | Research step 6 (adding a bet) and Create step 4 (picking it) | the run itself | the bet in one paragraph | Stranger Test answers 1, 2 and 3-or-4 are specific; relevance 4+; a share brief with a natural DM, a high-energy ending emotion (never sad) and a sender's look |
| 2. Script | Create step 5.3 | `gate.py script` (experience grader, rubric v2, two reads); the five judges advise | the opening text and every spoken word | experience score 40+ (33-39 borderline: Srini decides); one rewrite, then drop |
| 3. Final | Create step 6, after render, before queueing | `gate.py render` (experience grader + cover image); a fresh subagent checks house rules and numbers | the spoken words and the cover | combined score 50+ (43-49 borderline), no broken frame, every number matches the study row |

Reject weak concepts before scripting, weak scripts before rendering, and weak finished Reels before queueing.
A Reel that fails a gate gets one rewrite; if it fails again, drop it and say so in the note to Srini. **Fewer
Reels that pass beat three that don't.** Never lower a score to make a Reel pass.

## Rules for the independent reviewer (gates 2 and 3)

Give the reviewer this file's "Stranger Test", "Scorecard" and "Non-negotiable rules" sections and the content.
Do **not** give it the card, the research, the bet's reasoning, the creator's self-score or the playbook. Tell it:

> You are a skeptical, distracted stranger scrolling Instagram. You owe this video nothing. Do not reward effort,
> technical polish, research or the intended message; judge only what you actually experience. Name the exact second
> you would scroll away, how strong the payoff is, and the specific person you would send it to (or say "nobody").
> Name any premise the video sets up but never explains, and any part of the story left unfinished.
> Name the second of each spine beat (commit, tension, reveal, mirror), or say it is missing.
> Write the exact message you would send with this video, and to whom, or write "nobody".
> Name the emotion you feel in the last 3 seconds, and what sending this would say about you. If you would feel
> sad, or sending it would mostly expose your own situation, say so.
> Score every line of the scorecard with one sentence of evidence.

Record the reviewer's full answer and score on the card.

## Non-negotiable rules

- A strong hook without a strong payoff is a failure.
- Research-backed information is not, on its own, compelling content.
- Animation must improve the viewer's experience, not cover for a weak idea.
- Curiosity must be rewarded, not exploited: the video delivers what the hook promised.
- The video gives value on its own, without any interest in DivvyUpp.
- Every claim is accurate and supported (the evidence rules in `PLAYBOOK.md` still apply).
- Every discovery Reel has a credible reason to be saved or sent.
- Never confuse production effort with value to the viewer.
- **Complete the story (Srini, 2026-11-29).** Every premise the video sets up is explained inside the story: if
  her paycheck stops, say why ("She was laid off on Friday"). The viewer is never left asking "why did that
  happen?". A story Reel has a setup, a turn and an end: who, what happened and why, what it cost, how it ended.
  Don't dodge the explanation by turning the story into a what-if question. An unexplained premise caps payoff at
  3/5. (First case: the 2026-11-30 paycheck-stops Reel says "her paycheck stops tomorrow" and never says why.)

## Calibration

Every card records the share brief, the gate 3 median score, each line's points, each judge's DM and Srini's send
mark ("I'd send this" or not). The 72-hour postmortem (Create step 3) puts the score
next to the result (sends per 1,000 reached first, then saves, 3-second hold, average watch over length, profile
visits). After ~14 scored Reels, the Monday review checks whether the score predicts sends and watch time, and
proposes new weights or a new bar to Srini under "Proposed changes". Until then a high score does not mean a Reel
will travel; it only means it was worth posting.

The goal is not more Reels. It is more value per second of the viewer's attention: a daily money insight someone
feels they have to pass on, not a daily money tip.
