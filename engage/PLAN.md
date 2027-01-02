# Engagement funnel: from Reel engagement to followers and beta users

Owner: Srini. Written 2026-11-30, after the s10-person Reel ("She pays the rent. He pays the groceries.")
reached about 1,400 people and got 30 likes, 19 shares, 5 saves and 1 follow, and nobody followed up.

Files in this folder:

| File | What it is |
|---|---|
| `PLAN.md` | This plan: what Instagram allows, the funnel, what we measure |
| `flows.md` | The ManyChat flows and the exact message copy |
| `keywords.json` | The comment keywords. Create may use a keyword in a caption only when it is `live` |
| `SETUP-SRINI.md` | The steps only Srini can take (sign-up, connect, terms, plan) |
| `dm-stats.csv` | ManyChat counts, copied by hand each Monday. Counts only, never names |
| `scorecard.csv` | Weekly join of all funnel numbers, written by `scripts/engage_scorecard.py` |

**This repo is public.** Nothing in this folder may hold a handle, a name, a message someone sent us, or a
screenshot of a DM. Those stay inside ManyChat and Instagram.

## 1. What Instagram allows (checked 2026-11-30)

| Person did this | Can the account message them automatically? | Source |
|---|---|---|
| Commented on a Reel | **Yes, one private reply**, within 7 days of the comment. More messages only after they reply, then inside 24 h of each reply | Meta, [Private Replies](https://developers.facebook.com/documentation/instagram-platform/private-replies) |
| Sent us a DM | **Yes**, inside 24 h of their last message. A human can answer up to 7 days later with the Human Agent tag | Meta, [Messaging API](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/messaging-api) |
| Replied to our story / mentioned us in a story | **Yes** (it arrives as a message) | ManyChat, [Story Reply trigger](https://help.manychat.com/hc/en-us/articles/13556930006428-Instagram-Story-Reply-Trigger), [Story Mention trigger](https://help.manychat.com/hc/en-us/articles/14281309502108-Instagram-Story-Mention-Reply-Trigger) |
| Liked a Reel | **No.** No webhook, no list of likers in the API | No like trigger in Meta's [webhooks](https://developers.facebook.com/documentation/instagram-platform/webhooks) or ManyChat's trigger list |
| Shared / sent a Reel | **No.** Shares are a count only; we never learn who shared | Same |
| Saved a Reel | **No.** Count only | Same |
| Followed us | **No automatic trigger.** Srini can DM a new follower by hand from the app (it lands in their Requests) | Same |

What this means: the only person we can reach automatically is someone who **writes to us**: a comment, a DM or a
story reply. Likes, shares and saves can't be acted on. So the system works by **turning passive engagement into a
comment**, with a "Comment WORD" line in the caption.

Other facts that shape the design:
- A private reply lands in the Inbox if they follow us, in **Requests** if they don't
  ([Meta](https://developers.facebook.com/documentation/instagram-platform/private-replies)). Requests are easy to
  miss, so the public comment reply says "check your DMs (Requests folder)".
- A DM is at most 1,000 bytes of text (Meta Messaging API). Every message in `flows.md` is under that.
- No follower minimum to use the Messaging API (Meta), or to connect ManyChat (none stated on any page we read).
  It needs an Instagram **professional** account, which @getdivvyupp is.
- Because only one private reply is allowed, the first DM ends with a **button**. A tap on it is a message from
  them, which opens the 24 h window for the rest of the flow. This is how ManyChat's comment flows work.

## 2. Tool choice: ManyChat Free, with Meta's own tool as the fallback

| Tool | Free tier (as published, 2026) | Comment → DM | Follow check | Link-click count | Notes |
|---|---|---|---|---|---|
| **ManyChat** | **25 active contacts / month**, Instagram included. Pro is $29 or $39/month for 2,500 contacts (sources disagree) | Yes | Yes ("Follows your account" condition), Pro may be needed | **Yes, per button** | Repriced to active contacts in March 2026 ([ManyChat pricing](https://manychat.com/pricing), [ChatBot.com](https://www.chatbot.com/blog/manychat-pricing/)) |
| Meta Business Suite (built in) | Free | Yes, up to 5 exact keywords, desktop setup | No | No | ([Planoly](https://www.planoly.com/blog/free-instagram-comment-to-dm-meta-business-suite)) |
| LinkDM | 1,000 DMs / month free; Pro $19 | Yes (public comment reply is Pro) | Not stated | Not stated | ([LinkDM pricing](https://www.linkdm.com/pricing)) |
| InstantDM | 500 DM automations / month free, 3 keywords per automation; paid from $9.99/month | Yes | Not stated | Not stated | ([InstantDM pricing](https://instantdm.com/pricing)) |

**Recommendation: ManyChat Free.** At our volume (tens of comments a week at most), 25 contacts a month is enough
to start, and ManyChat is the only option that counts **link clicks per button**, which is the middle of our
funnel. Move to Pro only when a month passes 25 contacts. If Srini does not want another account, Meta Business
Suite's free "Comment to message" works for the first DM, but we lose click counts and the multi-step flow.

What I could not verify: ManyChat's own pricing and help pages refuse automated reads, so the free tier figures
come from ManyChat's pricing page as quoted in search results and from a third-party guide. Srini should check the
plan screen in his account when he signs up. Community posts report that the "Follows your account" check
sometimes misfires, so the flows **ask** for a follow but **never gate** the beta link on it.

## 3. The funnel

```
Reel caption: "Comment PLAN ..."           (Create writes it; only keywords marked live)
   │  someone comments PLAN
   ▼
Public reply under the comment              (ManyChat, rotating short lines, asks for a follow)
   │
   ▼
Private reply DM 1 + button                 (one message allowed; the button opens the 24 h window)
   │  they tap the button
   ▼
DM 2: the thing promised + beta link        (utm_source=instagram_dm, so the app counts it separately)
   │  they tap the link
   ▼
divvyupp.com → Get started → sign up → bank linked   (the app's funnel export, source "instagram_dm")
```

Flows (details and copy in `flows.md`):

| Flow | Trigger | What they get |
|---|---|---|
| **CALL** | Comment CALL on a Money Line episode (ep. 1 posts 2026-11-30, 10pm ET) | A one-line way to send their money question for a future episode, then the beta offer |
| **PLAN** | Comment PLAN on any Reel with a product angle | A short "how the daily number works" note, then the beta link |
| **Inbound DM / story reply** | Any DM or story reply with no keyword | A welcome, the beta link, and a promise that Srini reads every message |

A Reel uses **at most one** keyword. The rules Create follows are in `runs/create.md` ("Comment CTA").

## 4. What we measure and where it is stored

| Step | Number | Comes from | Stored in |
|---|---|---|---|
| Reel engagement | comments per Reel | Windsor `media_comments_count` (Metrics run) | `metrics/<date>.json` → `comments` |
| Keyword comments | comments that matched a keyword | ManyChat automation stats | `engage/dm-stats.csv` → `comments_matched` |
| DMs sent | private replies sent | ManyChat | `dm-stats.csv` → `dms_sent` |
| DM opened | button taps (window opened) | ManyChat | `dm-stats.csv` → `dm_opened` |
| Link clicks | taps on the beta link button | ManyChat | `dm-stats.csv` → `link_clicks` |
| Landed / Get started / signed up / bank linked | people who arrived from a DM link | app funnel export, source `instagram_dm` | `funnel/<week>.json` → `instagram_dm` |
| Follows | follower change per week | Windsor `followers_count` | `followers.csv` |

`scripts/engage_scorecard.py` joins these into `engage/scorecard.csv`, one row per ISO week. The weekly funnel
workflow runs it every Monday after the export. Read it as conversion rates: keyword comments ÷ reel comments,
DMs opened ÷ DMs sent, link clicks ÷ DMs opened, sign-ups ÷ link clicks.

**Total Instagram traffic is now `instagram` + `instagram_dm`.** DM links carry `utm_source=instagram_dm`. The app
keeps an unknown utm_source as its own source, so these visits are no longer counted under `instagram`. Anyone
reading the bridge layer in `PLAYBOOK.md` adds the two.

Counts from ManyChat are copied by hand (Srini, or a browser run he approves) each Monday, because ManyChat's API
needs Pro. One row per week per keyword, counts only.

## 5. What we do not do
- No paid boosts (Srini, 2026-11-30: organic only).
- No message is sent, and no automation goes live, without Srini's yes. ManyChat sends the messages once Srini
  has approved the copy in `flows.md` and switched the automation on himself.
- No bulk DMs to people who did not write to us. No buying or scraping lists.
- No guarantee, refund or subscription talk; no study figure stated as a DivvyUpp result.
- No follow gate on the beta link.
