# Steps only Srini can take

These need Srini's own login, his acceptance of terms, or a change to the @getdivvyupp account. Claude stops
here. Total time: about 45 minutes, most of it building the three flows.

## Tonight, before 10pm ET: The Money Line ep. 1 says "Comment CALL"

The episode is approved and posts in the 10pm slot. If ManyChat is not live by then, the CALL comments still
work by hand: Instagram allows one private reply per comment for **7 days**.
- In the Instagram app, open the comment, and use **Reply privately / Send message** if it is offered. If not,
  reply in public ("Check your DMs 📞") and DM the person from their profile.
- Paste DM 1 from `flows.md` (Flow 1). When they answer, continue with DM 2 and DM 3 by hand.
- Once ManyChat is live, it handles new CALL comments. It does not reach back to earlier ones.

## 1. Approve the copy (5 min)
Read `flows.md`. Say "approved" or send edits. Nothing goes live before this.

## 2. Create the ManyChat account (5 min)
1. Go to manychat.com → **Get Started** → **Instagram**.
2. Log in with the @getdivvyupp Instagram account (or the Facebook account that manages it).
3. Accept ManyChat's terms. That is your decision; I can't accept them for you.
4. Choose the **Free** plan. Don't enter a card.
5. On the plan screen, check two numbers and tell me: the **active contacts per month** on Free, and the **Pro
   price**. Public sources disagree (25 contacts; Pro $29 or $39).

## 3. Let ManyChat read and send DMs (2 min)
In the Instagram app, as @getdivvyupp:
**Settings and activity → Messages and story replies → Message controls → Connected tools → Allow access to
messages: ON.** Without it, ManyChat cannot send anything.

## 4. Build Flow 1, CALL (15 min)
1. ManyChat → **Automation → New Automation → Start from scratch**.
2. Trigger: **Instagram → User comments on your Post or Reel** → **Any post or Reel** → keyword **CALL**
   ("contains").
3. Turn on **Reply to comments publicly** and paste the three public replies from `flows.md`.
4. Message 1: DM 1 text, with a button **Call in**.
5. After the button: DM 2 text, then a **User Input** block, reply type text, save to a new custom field
   `money_question`.
6. After the input: DM 3 text, a **button** "Try DivvyUpp free" with the CALL link from `flows.md` (paste the full
   link with the `utm_` part), then the follow line.
7. Add a **Smart Delay** of 23 hours on the "no answer" path, then DM 3 once.
8. Name it "CALL", **Set Live**.

## 5. Test it (5 min)
From a personal Instagram account that does not follow @getdivvyupp, comment **CALL** on any @getdivvyupp Reel.
Check: the public reply appears; DM 1 lands in Requests; the button works; the link opens divvyupp.com with
`utm_source=instagram_dm` in the address bar. Delete the test comment afterwards.

Then tell me "CALL is live". I set `"live": true` for CALL in `keywords.json`, so Create can use it.

## 6. Build Flow 2 (PLAN) and Flow 3 (Default Reply) (15 min)
Same steps as Flow 1 with the copy in `flows.md`. Flow 3 is **Automation → Default Reply**, set to "once per 24
hours". Test each one and tell me which are live.

## 7. Every Monday: copy the counts (5 min)
ManyChat → **Automation** → open each flow → note: comments that triggered it, messages sent, button taps on the
first button, clicks on the link button. Send me the four numbers per flow, or add a row per flow to
`engage/dm-stats.csv` (`week` like `2026-W49`, keyword `CALL`, `PLAN` or `INBOUND`). **Numbers only, never
names.** The Monday funnel workflow then updates `engage/scorecard.csv`.

## Later
- Move to ManyChat Pro only when a month passes the free contact limit. ManyChat keeps sending and bills overage,
  so watch the plan screen.
- New keywords: tell me the idea; I add it to `flows.md` and `keywords.json` (not live), you build and test it.
