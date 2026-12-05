# ManyChat flows and message copy

Status: **draft, waiting for Srini's approval.** Nothing here is live until Srini approves the copy and switches
the automation on in ManyChat himself (`SETUP-SRINI.md`). When a flow goes live, set its keyword's `live` to
`true` in `keywords.json` in the same commit.

Copy rules (from `PLAYBOOK.md`):
- Free beta: "free while we're in beta". No guarantee, refund or subscription talk.
- No study figure stated as a DivvyUpp result. No invented testimonials. Founder figure only as "about $1,000 a
  month", and only if needed.
- DivvyUpp reads the bank and never moves or holds money. Never imply otherwise.
- End line where a flow ends on the product: "Know what's safe to spend — before you spend it."
- Every DM is under 1,000 bytes (Instagram's limit).
- Ask for a follow. Never make the beta link depend on it.

## Links

Every link in a DM carries `utm_source=instagram_dm` and the keyword as the campaign:

| Flow | Link |
|---|---|
| CALL | `https://divvyupp.com/?utm_source=instagram_dm&utm_medium=dm&utm_campaign=call` |
| PLAN | `https://divvyupp.com/?utm_source=instagram_dm&utm_medium=dm&utm_campaign=plan` |
| Inbound DM | `https://divvyupp.com/?utm_source=instagram_dm&utm_medium=dm&utm_campaign=inbound` |

Use a ManyChat **button** for each link (not a pasted URL), so ManyChat counts the clicks.

## Flow 1: CALL (The Money Line call-ins)

Trigger: a comment that contains **CALL** (any case) on any Reel. ManyChat setting: "Comments → specific
keywords", all posts and Reels, so future episodes work with no change.

**Public reply under the comment** (ManyChat rotates them, so they don't look like a bot):
1. "Line's open 📞 Check your DMs (look in Requests if you don't follow us yet)."
2. "Got your call 📞 DM sent. Follow @getdivvyupp so you catch the next episode."
3. "You're through 📞 Sent you a DM."

**DM 1 (the one private reply)**
> Thanks for calling The Money Line 📞
>
> Want your money question on a future episode? We change names and round the numbers, and we always ask before
> we use anything.
>
> Tap below to call in.

Button: **Call in**

**DM 2 (after they tap)**
> Send your question in one message. For example: "We take home about $X a month and want to know if we can
> afford Y."
>
> Rough numbers are fine. Please don't send account numbers or anything you want to keep private.

ManyChat block: **User Input** (free text), saved to a custom field `money_question`. It stays in ManyChat. It is
never copied into this repo.

**DM 3 (after they answer)**
> Got it, thank you. Srini, who built DivvyUpp, reads every question. If we pick yours, we'll reply here and ask
> first.
>
> While you wait: DivvyUpp shows what's safe to spend today, after your bills and your savings. It reads your bank,
> it never moves your money. It's free while we're in beta.
>
> Know what's safe to spend — before you spend it.

Button: **Try DivvyUpp free** → CALL link.
Then: "Follow @getdivvyupp so you see the episode when it's out."

If they tap the button in DM 1 but never answer DM 2: after 23 hours, send DM 3 alone (once). Nothing after that.

Picking a question for an episode: Srini replies by hand in the Instagram inbox. Instagram's Human Agent rule
allows a human reply up to 7 days after their last message, so decide within 7 days. Get a clear "yes, use it"
in the DM before any script uses their question, and still change every name and number in the script.

## Flow 2: PLAN (how DivvyUpp works)

Trigger: a comment that contains **PLAN** on any Reel.

**Public reply under the comment** (rotate):
1. "Sent 📩 Check your DMs (Requests, if you don't follow us yet)."
2. "On its way to your DMs 📩 Follow @getdivvyupp for one money breakdown a day."
3. "DM sent 📩"

**DM 1 (the one private reply)**
> Here's how DivvyUpp works, in three lines 👇

Button: **Show me**

**DM 2 (after they tap)**
> 1. Your fixed bills stay fixed.
> 2. You choose what to save, and it comes first.
> 3. What's left becomes a number for today. Overspend, and the rest of the week adjusts.
>
> No spreadsheets: it sorts your transactions for you. It reads your bank and never moves your money. Free while
> we're in beta.
>
> Know what's safe to spend — before you spend it.

Button: **Try it free** → PLAN link.
Then: "Follow @getdivvyupp for one money breakdown a day."

If they don't tap **Show me**: no follow-up. The 24 h window never opened, and one private reply is all Instagram
allows.

## Flow 3: Inbound DM or story reply (no keyword)

Trigger: ManyChat **Default Reply**, set to fire at most once per person per 24 h, and never when a keyword flow
is running.

> Hi, thanks for writing 👋 Srini, who built DivvyUpp, reads every message and replies by hand, usually within a
> day.
>
> If you came for DivvyUpp: it shows what's safe to spend today, after your bills and your savings. Free while
> we're in beta.

Button: **Try DivvyUpp free** → Inbound link.

Then Srini answers the actual message by hand.

## Things a flow must never do
- Send to anyone who did not comment, DM or reply to a story.
- Send more than one follow-up.
- Hold the link back until they follow.
- Ask for income proof, account numbers, logins or anything an attacker would want.
