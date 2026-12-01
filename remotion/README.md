# DivvyUpp Reels in Remotion (the house style)

Since 2026-11-29 every DivvyUpp Reel is built here, in the style of the Founder series "Day Zero" Reel and the three
Reels of 2026-11-29 (Srini: "I don't want to see the old style reels"). The Python diagram/story renderers in
`pipeline/` are retired for new Reels; only `pipeline/mix_reel.py` (voice + music) is still used.

Reference builds (copy the closest one):

| File | Reel | Use it for |
|---|---|---|
| `src/S10Person.tsx` | S10 "She pays the rent" (couples, study chart that draws itself, chat, phone, share sheet) | a study with a contrast between two groups |
| `src/S17Ostrich.tsx` | S17 "the ostrich effect" (one person, balance cards, crowd, bars, calendar) | a study about one person's habit |
| `src/TwoPlans.tsx` | two-plans (split screen, day strip, money moving between cards) | an illustrative two-person story with numbers |

Shared pieces: `src/kit.tsx` (font, colours, `Background`, `Card`, `Label`) and the exports of `src/S10Person.tsx`
(`Scene`, `Pill`, `Person`, `Couple`, `Notice`). Characters: `public/couple/{him,her}_{mood}.png` (Style C). Sound
effects: `public/{pop,whoosh,thud}.wav`. Font: `public/fonts` (Plus Jakarta Sans 700/800, bundled; no download).

## Build one Reel

All commands from the repo root unless noted.

1. **Script spec** `hooks/<id>.json`: `voice`, `speed` (1.15), and `scenes[].text` (the spoken words; v3 tags like
   `[curious]` allowed). Only these fields matter now; the old `elements` are not used.
2. **Voice + music:** `python3 pipeline/mix_reel.py hooks/<id>.json <short>` writes `remotion/public/<short>.wav` and
   `remotion/src/words_<short>.json` and prints every word with its index and start time. It uses the pacing rule
   (real pauses: 0.34 s after `.?!`, 0.16 s after `,:;`, measured from the audio) and the ducked upbeat bed.
3. **Composition** `remotion/src/<Name>.tsx`: copy the closest reference, import `./words_<short>.json`, then anchor
   every beat to a word index with `at(i)`. Set `GROUPS` (headline lines, one sentence or clause each) and `HL`
   (2-4 key words per line get the highlight box, not every word). Write a `<Name>Cover` too. Register both in
   `src/Root.tsx`.
4. **Check:** `cd remotion && npx tsc -p . && npx remotion still src/index.ts <Name> out/a.png --frame=<f>` for a frame
   at every beat (`f = round(start_seconds * 30) + a few`). Look at every still. Fix overlaps, empty areas and
   anything unreadable before rendering.
5. **Render:** `npx remotion render src/index.ts <Name> ../reels/<id>.mp4 --concurrency=4`, then the cover:
   `npx remotion still src/index.ts <Name>Cover out/cover.png --frame=0` and convert it to `../reels/<id>_cover.jpg`
   (`ffmpeg -i out/cover.png -q:v 2 ../reels/<id>_cover.jpg`).

## House rules (each one came from Srini's review on 2026-11-29)

- **Something new on screen every 0.5-1 s, above all in the first 3 s.** Characters pop in (spring), cards drop in,
  coins fly, items pop out, a slow camera push-in. The first screen must never start empty and "fill out gradually".
- **Word-timed headline at the top** (frosted band, y 300-575): words blur in as they are spoken, key words get the
  orange highlight box. This replaces karaoke captions and the Anton title.
- **Real UI, not boxes:** bank-app notifications, balance cards, phone account lists, calendars, chat bubbles, a
  share sheet for the send line. Charts draw themselves and are drawn **to true scale**; the number carries the size
  (never exaggerate a bar).
- **State the contrast plainly in the words and on screen** ("got less happy" vs "stayed happy over the same two
  years"; "balance" vs "safe to spend"). One word, one meaning: reuse the same term from hook to close.
- **Style C characters** with moods that follow the story; a mood change gets a small bounce.
- **Polish:** callouts are clean cards or pills (no rubber stamps, no hands emoji); a pill on a white background
  needs dark text (white-on-white bug, 2026-11-29); no green (orange = spending/problem, near-black = kept/safe);
  no equations on screen; "illustrative example" label when the story is made up.
- **Headline (required, Srini 2026-12-01):** every Reel uses `Headline` from `reelkit.tsx` exactly as the published Reels
  do: words sharpen one at a time as spoken, highlight bubbles on key words. Never a static line.
- **Safe zones:** keep content inside y 255-1660 and out of x > 905 for y > 1150 (Instagram's UI).
- **Polish (Srini's review of the gate-test Reels, 2026-11-29); `src/reelkit.tsx` builds these in:**
  - **No emoji anywhere** (no house, icon or hand emoji): draw shapes in brand colours (see `House` in
    `HouseLadder.tsx`), and show a tap as a ripple (`Tap`), not a pointing hand.
  - **One card style:** a white card, a grey caps label and the key number in ink or orange text (`Stat`, `Box`). No
    tinted boxes with an orange border; the only orange box is the headline highlight.
  - **Everything sits on one grid:** left edge 70, right edge 1010 (905 below y 1150), two columns. Pills (`Chip`) sit
    in tidy rows, left-aligned, never scattered at random positions.
  - **Every money change is visible:** show each deduction as its own line (date, what, −amount, what's left), and
    let the balance tick down with the "−$X" next to it (`Ledger` in `PaycheckStops.tsx`). Nothing may flash by too fast to read.
  - **Text fits its card:** shorten or wrap labels; nothing overflows a border, including the share card.
  - **No empty beats:** a card appears together with its first row of content, and the top row is never empty
    during a scene change.
- **Designed cover**, not a frame from the video: the hook plus the result in one image, inside y 300-1600 so the 3:4
  profile-grid crop keeps it.
- **Send ending:** a share sheet with the named recipient, a cursor tap on "Send" on the last word, then the citation
  (studies) small at the bottom.

## Setup

`bash pipeline/setup.sh` installs the Node packages (`remotion/node_modules`) and a headless browser. In the cloud
sandbox Remotion can't download its own browser (remotion.media is unreachable), so `remotion.config.ts` uses the
preinstalled Playwright `chrome-headless-shell` in `/opt/pw-browsers` automatically; no flag is needed (tested
2026-11-29: stills, a render with audio and the bundled font all pass). Override with
`REMOTION_BROWSER_EXECUTABLE=<path>`. If Remotion still can't render, stop and tell Srini: never fall back to the old
Python renderers.
