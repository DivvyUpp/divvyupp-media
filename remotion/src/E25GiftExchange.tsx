// Reel E25 (2026-12-10-e25-gift-exchange): explore #25 (backlog row 25). C02's frame (income gap, a fun optional cost
// someone else proposes with a minimizing line, options ranked worst to best, our ranking) told with two SISTERS and the
// family gift exchange. Artifact format, ~38 s.
// Illustrative numbers (re-checked): $50 a person x 11 people to buy for = $550. Illustrative take-home per workday:
// Claire $550, Nina $185 (Claire earns about 3x: 550/185 = 2.97), so Claire earns $550 in exactly one day and Nina needs
// three (2 days = $370 < $550 <= 3 days = $555).
// 3) Buy for everyone, say nothing: Nina spends $550. 2) Skip it: $0, gets called cheap.
// 1) One text: draw names (one gift each); everyone privately texts Claire their max; the lowest max is the cap.
//    Private maxes (illustrative) $100, $75, $60, $40 -> cap $40. Nina spends $40 instead of $550 and never says why.
// The ranking is our opinion. The sisters live on ONE layer outside the scenes, so two pairs never overlap during a cut
// (X25's fresh-check fault at 6.5 s). Claire uses the house "maya" sprite (orange top), Nina the house "her" sprite.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, Tap} from './reelkit';
import wordsJson from './words_e25.json';
import {makeWords, makeHL, clock, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT, SHADOW, DARK_SUB, ROW, usd,
  bounce, sp, useCurrentFrame, interpolate, CL, ease, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_e25.json
const W = makeWords(RAW, [[3, 3, '$50'], [14, 14, '11'], [19, 19, '$550.'], [80, 81, '$40.'], [84, 84, '$40,']]);
// lines break at sentence ends (a sentence may end inside a closing quote) and long clauses; the opening quote is one line
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!:]["”]?$/.test(w), commaQ = (w: string) => /,["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i < 5) return;                         // the whole opening quote ('"Gift exchange! Only $50 a person!"') is one line
    if (i === W.length - 1 || (endQ(w.w) && n >= 2) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['$50', '11', '$550.', 'day.', 'three.', 'worst', 'best.', 'afford', 'nothing.', 'cheap.', 'single', 'names.', 'privately.', 'cap."',
  'it!"', '$40.', 'why.', 'sister']);
const {at, ln} = clock(RAW);
const S2 = at(10) - 6, S3 = at(20) - 6, S4 = at(29) - 6, S5 = at(62) - 8, S6 = at(82) - 6, S7 = at(89) - 8;
const TAP = at(97) + 2;
export const END_E25 = TAP + 26;
const mood = (f: number, steps: [number, Mood][]) => { let m = steps[0][1]; for (const [t, v] of steps) if (f >= t) m = v; return m; };
const lastChange = (f: number, steps: [number, Mood][]) => { let c = -99; for (const [t] of steps) if (f >= t && t > 0) c = t; return c; };

// ---------------- the two sisters (one persistent layer) ----------------
const H = 360, SW = H * 600 / 810, SY = 1262;
const CLAIRE: [number, Mood][] = [[0, 'happy'], [ln(56), 'frustrated'], [ln(57), 'neutral'], [ln(77), 'happy']];
const NINA: [number, Mood][] = [[0, 'neutral'], [ln(19), 'worried'], [ln(49), 'sad'], [ln(57), 'neutral'], [ln(80), 'happy']];
const Sister: React.FC<{who: 'maya' | 'her'; steps: [number, Mood][]; x: number; delay: number}> = ({who, steps, x, delay}) => {
  const f = useCurrentFrame();
  const m = mood(f, steps), c = lastChange(f, steps), b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.07 : 0;
  const bob = Math.sin((f + delay * 9) / 46 * Math.PI) * 4;
  return <div style={{position: 'absolute', left: x, top: SY + bob}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string; orange?: boolean; p?: number}> = ({x, t, orange, p = 1}) => (
  <div style={{position: 'absolute', top: 1572, left: x - 260, width: 520, display: 'flex', justifyContent: 'center'}}><Tag p={p} t={t} orange={orange} size={32}/></div>
);
const CX = 300 - SW / 2, NX = 700 - SW / 2;
const Sisters: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [S7, S7 + 8], [1, 0], CL);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{opacity: o, transform: `translateY(${(1 - o) * 80}px)`}}>
      <Sister who="maya" steps={CLAIRE} x={CX} delay={0}/>
      <Sister who="her" steps={NINA} x={NX} delay={3}/>
      <NameTag x={CX + SW / 2} t="Claire"/>
      <NameTag x={NX + SW / 2} t={f < S3 ? 'Nina · 11 to buy for' : 'Nina'} orange/>
    </AbsoluteFill>
  );
};

// ---------------- the family chat ----------------
const ChatHead: React.FC<{t?: string}> = ({t = 'Family gift exchange · group chat'}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 14, borderBottom: `2px solid ${DIV}`, marginBottom: 16}}>
    <div style={{width: 18, height: 18, borderRadius: 9, background: C.orange}}/>
    <div style={{fontSize: 32, fontWeight: 700, color: GREY}}>{t}</div>
  </div>
);
const Msg: React.FC<{who: string; text: React.ReactNode; p: number; mine?: boolean; size?: number; small?: boolean}> = ({who, text, p, mine, size = 44, small}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', marginTop: small ? 10 : 0, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.85 + 0.15 * Math.min(p, 1.05)})`, transformOrigin: mine ? 'right bottom' : 'left bottom'}}>
    <div style={{fontSize: 30, fontWeight: 700, color: GREY, margin: '0 10px 6px'}}>{who}</div>
    <div style={{maxWidth: 720, fontSize: size, fontWeight: 800, lineHeight: 1.22, letterSpacing: -0.5, padding: small ? '14px 26px' : '20px 30px', borderRadius: 32,
      borderBottomLeftRadius: mine ? 32 : 8, borderBottomRightRadius: mine ? 8 : 32, background: mine ? ROW : C.ink, color: mine ? C.ink : WHITE}}>{text}</div>
  </div>
);

// ---------------- scene 1: Claire's text, and the family piles in ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <At y={640}><Box w={CW} style={{padding: '22px 26px 26px'}}>
      <ChatHead/>
      <Msg who="Claire" text="“Gift exchange! Only $50 a person!”" p={1}/>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY, margin: '8px 10px 0', opacity: Math.min(sp(f, 12, bounce) * 1.6, 1)}}>Seen by 11</div>
      <div style={{display: 'flex', justifyContent: 'flex-end', gap: 14, marginTop: 4}}>
        <Msg who="Mom" text="“Yay!!”" p={sp(f, ln(4), bounce)} mine small size={38}/>
        <Msg who="Uncle Ray" text="“I'm in”" p={sp(f, ln(7), bounce)} mine small size={38}/>
      </div>
    </Box></At>
  );
};

// ---------------- scene 2: Nina's list (11 names pop in; the total counts up to $550) ----------------
const NAMES = ['Mom', 'Dad', 'Claire', 'Jake', 'Priya', 'Grandma', 'Uncle Ray', 'Aunt Lin', 'Leo', 'Ava', 'Sam'];
const List: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = S2 + 4, t1 = ln(19) - 2, step = (t1 - t0) / 10;
  const shown = NAMES.filter((_, i) => f >= t0 + i * step).length;
  const done = f >= ln(19);
  return (
    <At y={640}><Box w={CW} style={{padding: '24px 26px 26px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 42, fontWeight: 800, letterSpacing: -0.8, color: C.ink}}>Nina's gift list</div>
        <div style={{fontSize: 32, fontWeight: 600, color: GREY}}>$50 a person</div>
      </div>
      <div style={{height: 2, background: DIV, margin: '14px 0 18px'}}/>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: '12px 12px', minHeight: 236, alignContent: 'flex-start'}}>
        {NAMES.map((n, i) => {
          const p = sp(f, t0 + i * step, bounce);
          return f >= t0 + i * step ? <div key={n} style={{fontSize: 32, fontWeight: 700, color: C.ink, background: ROW, borderRadius: 999, padding: '10px 22px',
            opacity: Math.min(p * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`}}>{n}</div> : null;
        })}
      </div>
      <div style={{height: 2, background: DIV, margin: '16px 0 12px'}}/>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{fontSize: 36, fontWeight: 700, color: GREY}}>{shown} {shown === 1 ? 'gift' : 'gifts'}</div>
        <div style={{fontSize: 80, fontWeight: 800, letterSpacing: -2, color: done ? C.orange : C.ink,
          transform: `scale(${done ? 1 + 0.12 * Math.max(0, 1 - (f - ln(19)) / 8) : 1})`, transformOrigin: 'right center'}}>{usd(shown * 50)}</div>
      </div>
    </Box></At>
  );
};

// ---------------- scene 3: what $550 costs each sister, in days of pay (true scale: 1 vs 3) ----------------
const Days: React.FC<{who: string; n: number; start: number; label: string; orange?: boolean}> = ({who, n, start, label, orange}) => {
  const f = useCurrentFrame();
  return (
    <div style={{marginTop: 8}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 36, fontWeight: 700, color: C.ink}}>{who}</div>
        <div style={{fontSize: 46, fontWeight: 700, letterSpacing: -1, color: orange ? C.orange : C.ink, opacity: Math.min(sp(f, start + (n - 1) * 6, bounce) * 1.6, 1)}}>{label}</div>
      </div>
      <div style={{display: 'flex', gap: 10, marginTop: 10}}>
        {Array.from({length: n}).map((_, i) => {
          const p = sp(f, start + i * 6, bounce);
          return <div key={i} style={{width: 240, height: 56, borderRadius: 14, background: orange ? C.orange : C.ink, opacity: Math.min(p * 1.6, 1),
            transform: `scaleX(${Math.min(p, 1.04)})`, transformOrigin: 'left center', color: WHITE, fontSize: 30, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center'}}>day {i + 1}</div>;
        })}
      </div>
    </div>
  );
};
const Gap: React.FC = () => (
  <At y={640}><Box w={CW} style={{padding: '24px 26px 26px'}}>
    <div style={{fontSize: 42, fontWeight: 800, letterSpacing: -0.8, color: C.ink}}>$550 in days of pay</div>
    <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 6}}>Claire earns about 3x what Nina does</div>
    <div style={{height: 2, background: DIV, margin: '14px 0 14px'}}/>
    <Days who="Claire" n={1} start={ln(21)} label="1 day"/>
    <div style={{height: 22}}/>
    <Days who="Nina" n={3} start={ln(26)} label="3 days" orange/>
    <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 20}}>Take-home a workday: Claire $550 · Nina $185</div>
  </Box></At>
);

// ---------------- scenes 4-5: the ranking card (worst to best), filled as it is spoken ----------------
type Rank = {n: number; label: string; sub: string; ph: string};
const RANKS: Rank[] = [
  {n: 1, label: 'Draw names: one gift each', sub: 'Text the organizer your max, privately. Lowest max is the cap · Nina spends $40', ph: "Best · Nina never says “I can't afford it”"},
  {n: 2, label: 'Skip it', sub: '$0, and gets called cheap', ph: '?'},
  {n: 3, label: 'Buy for everyone, say nothing', sub: 'Nina spends $550', ph: 'Worst · ?'},
];
const Ranking: React.FC<{on: number[]; hot?: number; hints?: number}> = ({on, hot = -1, hints = 1}) => {
  const f = useCurrentFrame();
  return (
    <Box w={CW} style={{padding: '24px 26px 14px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4}}>
        <div style={{fontSize: 42, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>The family gift exchange</div>
        <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>3 ways</div>
      </div>
      {RANKS.map((r, i) => {
        const p = on[i] ?? 0, isHot = hot === i, o = Math.min(p * 1.6, 1);
        return (
          <div key={r.n} style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 20, padding: '14px 0', minHeight: 112, boxSizing: 'border-box',
            borderTop: i ? `2px solid ${DIV}` : 'none'}}>
            {isHot && <div style={{position: 'absolute', left: -26, top: 10, bottom: 10, width: 6, borderRadius: 3, background: C.orange}}/>}
            <div style={{width: 56, height: 56, borderRadius: 28, flexShrink: 0, background: p > 0 ? (r.n === 1 ? C.orange : C.ink) : WHITE, color: p > 0 ? WHITE : SOFT,
              border: p > 0 ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 32, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: `scale(${p > 0 ? 0.8 + 0.2 * Math.min(p, 1.1) : 1})`}}>{r.n}</div>
            <div style={{flex: 1, minWidth: 0}}>
              {p > 0 ? <div style={{opacity: o, transform: `translateX(${(1 - Math.min(p, 1)) * 40}px)`}}>
                <div style={{fontSize: 38, fontWeight: 700, color: C.ink, letterSpacing: -0.6, lineHeight: 1.15}}>{r.label}</div>
                <div style={{fontSize: 32, fontWeight: 600, color: r.n === 1 ? C.orange : GREY, lineHeight: 1.2, marginTop: 4}}>{r.sub}</div>
              </div> : <div style={{fontSize: 34, fontWeight: 600, color: r.n === 1 && hints ? C.orange : SOFT, opacity: r.n === 1 ? Math.min(hints, 1) : 1, lineHeight: 1.2}}>{r.ph}</div>}
            </div>
          </div>
        );
      })}
      {f >= 0 && <div style={{fontSize: 30, fontWeight: 700, color: GREY, textAlign: 'right', marginTop: 2, letterSpacing: 0.6}}>OUR RANKING, NOT A STUDY</div>}
    </Box>
  );
};
const Rank3: React.FC = () => {
  const f = useCurrentFrame();
  const r3 = f >= ln(44) ? sp(f, ln(44), bounce) : 0, r2 = f >= ln(50) ? sp(f, ln(50), bounce) : 0;
  const hint = f >= ln(36) ? sp(f, ln(36), bounce) : 0;
  const typing = f >= ln(57) ? sp(f, ln(57), bounce) : 0;
  const dots = Math.floor(f / 6) % 3;
  return (
    <AbsoluteFill>
      <At y={640}><Ranking on={[0, r2, r3]} hot={f >= ln(57) ? 0 : f >= ln(50) ? 1 : f >= ln(44) ? 2 : 0} hints={hint}/></At>
      {typing > 0 && <At y={1172} p={typing}><div style={{display: 'flex', justifyContent: 'flex-end'}}>
        <div style={{background: C.ink, color: WHITE, borderRadius: 999, padding: '12px 28px', fontSize: 32, fontWeight: 800, boxShadow: SHADOW}}>
          Nina is typing{'.'.repeat(dots + 1)}</div></div></At>}
    </AbsoluteFill>
  );
};

// ---------------- scene 6: the one text, Claire's reply, the private maxes, the cap ----------------
const MAXES = [100, 75, 60, 40];
const Text: React.FC = () => {
  const f = useCurrentFrame();
  const l1 = f >= ln(62), l2 = f >= ln(65), l3 = f >= ln(71);
  const love = f >= ln(77) ? sp(f, ln(77), bounce) : 0;
  const tm = ln(79), cap = f >= ln(80);
  return (
    <At y={630}><Box w={CW} style={{padding: '18px 26px 20px'}}>
      <ChatHead/>
      <Msg who="Nina" mine p={sp(f, ln(62), bounce)} size={38} text={<>
        <span>{l1 ? "Let's draw names." : ''}</span>
        {l2 && <span style={{opacity: Math.min(sp(f, ln(65), bounce) * 1.6, 1)}}> Everyone texts Claire their max, privately.</span>}
        {l3 && <span style={{opacity: Math.min(sp(f, ln(71), bounce) * 1.6, 1)}}> <span style={{color: C.orange}}>Lowest max is the cap.</span></span>}
      </>}/>
      {love > 0 && <Msg who="Claire" text="“Love it!”" p={love} size={40} small/>}
      {f >= tm - 2 && <div style={{marginTop: 12, padding: '12px 18px', borderRadius: 20, background: ROW, opacity: Math.min(sp(f, tm - 2, bounce) * 1.6, 1)}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Private replies · only Claire sees them</div>
          <div style={{fontSize: 38, fontWeight: 800, color: C.orange, opacity: cap ? Math.min(sp(f, ln(80), bounce) * 1.6, 1) : 0}}>Cap: $40</div></div>
        <div style={{display: 'flex', gap: 12, marginTop: 10, alignItems: 'center'}}>
          {MAXES.map((m, i) => {
            const p = sp(f, tm + i * 5, bounce), low = m === 40 && cap;
            return <div key={m} style={{fontSize: 36, fontWeight: 800, padding: '8px 22px', borderRadius: 999, background: low ? C.orange : WHITE, color: low ? WHITE : C.ink,
              opacity: Math.min(p * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`}}>{usd(m)}</div>;
          })}
          <div style={{fontSize: 30, fontWeight: 700, color: GREY, opacity: Math.min(sp(f, tm + 20, bounce) * 1.6, 1)}}>+7</div>
        </div>
      </div>}
    </Box></At>
  );
};

// ---------------- scene 7: what Nina spends, one scale ($550 = the full bar) ----------------
const Spend: React.FC<{label: string; v: number; p: number; hot?: boolean}> = ({label, v, p, hot}) => (
  <div style={{marginTop: 14}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
      <div style={{fontSize: 34, fontWeight: 700, color: GREY}}>{label}</div>
      <div style={{fontSize: 56, fontWeight: 700, letterSpacing: -1.5, color: hot ? C.orange : C.ink, opacity: Math.min(p * 1.6, 1)}}>{usd(v)}</div>
    </div>
    <div style={{height: 48, marginTop: 8, borderRadius: 14, background: ROW, overflow: 'hidden'}}>
      <div style={{height: '100%', width: `${(v / 550) * 100 * Math.min(p, 1)}%`, minWidth: p > 0.05 ? 14 : 0, borderRadius: 12, background: hot ? C.orange : C.ink}}/>
    </div>
  </div>
);
const Result: React.FC = () => {
  const f = useCurrentFrame();
  const why = f >= ln(86) ? sp(f, ln(86), bounce) : 0;
  return (
    <AbsoluteFill>
      <At y={640}><Box w={CW} style={{padding: '24px 26px 28px'}}>
        <div style={{fontSize: 42, fontWeight: 800, letterSpacing: -0.8, color: C.ink}}>What Nina spends</div>
        <div style={{height: 2, background: DIV, margin: '14px 0 4px'}}/>
        <Spend label="Buy for all 11" v={550} p={1}/>
        <Spend label="Draw names, $40 cap" v={40} p={interpolate(f, [ln(83), ln(83) + 12], [0, 1], {...CL, easing: ease})} hot/>
      </Box></At>
      <Center y={1150}><Tag p={why} t="She never says why" size={34}/></Center>
    </AbsoluteFill>
  );
};

// ---------------- scene 8: the finished card (screenshot) + the send ----------------
const SendRow: React.FC = () => {
  const f = useCurrentFrame();
  const p = sp(f, S7 + 10, {damping: 15, stiffness: 140, mass: 0.8});
  const sent = f >= TAP + 3, press = interpolate(f, [TAP - 2, TAP, TAP + 5], [0, 1, 0], CL);
  return (
    <div style={{position: 'absolute', left: GRID.l, top: 1290, width: CW, opacity: Math.min(p * 1.4, 1), transform: `translateY(${(1 - p) * 160}px)`}}>
      <Box w={CW} style={{padding: '22px 26px'}}>
        <div style={{fontSize: 28, fontWeight: 800, letterSpacing: 1.6, color: GREY}}>SHARE</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 14, padding: '16px 18px', borderRadius: 22, background: ROW}}>
          <div style={{width: 68, height: 68, flexShrink: 0, borderRadius: 34, background: C.orange, color: WHITE, fontSize: 28, fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center'}}>S</div>
          <div style={{flex: 1, minWidth: 0}}><div style={{fontSize: 34, fontWeight: 800, lineHeight: 1.15}}>Sis</div>
            <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>before names are drawn</div></div>
          <div style={{flexShrink: 0, background: sent ? C.ink : C.orange, color: WHITE, fontSize: 32, fontWeight: 800, borderRadius: 999, padding: '16px 34px',
            transform: `scale(${1 - 0.08 * press})`}}>{sent ? 'Sent' : 'Send'}</div>
        </div>
      </Box>
      <Tap x={CW - 90} y={150} at={TAP}/>
    </div>
  );
};
const End: React.FC = () => (
  <AbsoluteFill>
    <At y={640}><Ranking on={[1, 1, 1]} hot={0}/></At>
    <SendRow/>
  </AbsoluteFill>
);

const Label: React.FC = () => (
  <div style={{position: 'absolute', left: GRID.l, top: 580, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
);

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(4), 0.3], ['pop', ln(7), 0.3],
  ['whoosh', S2, 0.45], ['pop', ln(13), 0.25], ['pop', ln(16), 0.25], ['thud', ln(19), 0.45],
  ['whoosh', S3, 0.45], ['pop', ln(21), 0.3], ['pop', ln(26), 0.3], ['pop', ln(26) + 6, 0.3], ['pop', ln(26) + 12, 0.3],
  ['whoosh', S4, 0.45], ['pop', ln(36), 0.3], ['pop', ln(44), 0.3], ['thud', ln(49), 0.4], ['pop', ln(50), 0.3], ['thud', ln(56), 0.4], ['pop', ln(57), 0.3],
  ['whoosh', S5, 0.45], ['pop', ln(65), 0.25], ['pop', ln(71), 0.3], ['pop', ln(77), 0.35], ['pop', ln(79), 0.25], ['pop', ln(80), 0.4],
  ['whoosh', S6, 0.45], ['pop', ln(83), 0.3], ['pop', ln(86), 0.3],
  ['whoosh', S7, 0.4], ['pop', TAP, 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const E25GiftExchange: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><List/></Scene>
    <Scene from={S3} to={S4} cut><Gap/></Scene>
    <Scene from={S4} to={S5} cut><Rank3/></Scene>
    <Scene from={S5} to={S6} cut><Text/></Scene>
    <Scene from={S6} to={S7} cut><Result/></Scene>
    <Scene from={S7} to={END_E25} last cut><End/></Scene>
    <Sisters/>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Audio src={staticFile('e25.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: the hook, the stakes and the finished ranking ----------------
export const E25Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>“Only <span style={{color: C.orange}}>$50</span> a person!”</div><div style={{fontSize: 52, marginTop: 10}}>Nina has 11 people to buy for.</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 488 + 70, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
    <At y={610}><Ranking on={[1, 1, 1]} hot={0}/></At>
    <Img src={staticFile('couple/maya_happy.png')} style={{position: 'absolute', left: CX, top: 1200, height: H, width: SW}}/>
    <Img src={staticFile('couple/her_worried.png')} style={{position: 'absolute', left: NX, top: 1200, height: H, width: SW}}/>
    <div style={{position: 'absolute', top: 1510, left: CX + SW / 2 - 200, width: 400, display: 'flex', justifyContent: 'center'}}><Tag p={1} t="Claire" size={32}/></div>
    <div style={{position: 'absolute', top: 1510, left: NX + SW / 2 - 200, width: 400, display: 'flex', justifyContent: 'center'}}><Tag p={1} t="Nina" orange size={32}/></div>
  </AbsoluteFill>
);
void DARK_SUB;
