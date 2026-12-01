// Artifact-format Reel C01 (2026-12-01-c01-fair-split): content-playbook concept 01 "Why splitting 50/50 might be unfair".
// v2 (Srini, 2026-12-01): white background, black and orange only; words appear whole and sharp (no blurred preview);
// a moving opening; a bigger, easier formula card; and step 4 now answers the rehook with a number.
// Calculation-backed, illustrative couple: take-home $7,000 and $3,500, shared bills $6,000. Even split leaves $4,000 /
// $500. Proportional: shares 67% / 33%, bills $4,000 / $2,000, leaving $3,000 / $1,500. She turned down a job across
// town paying $5,000 take-home to stay close to family: $1,500 a month given up; he covers half ($750, an example rule),
// so each keeps $2,250.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame, Sequence} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Person} from './S10Person';
import {Box, Frost, Headline, sp, timing, T, Word, GRID, autoGroups} from './reelkit';
import {Float} from './artifactkit';
import wordsJson from './words_c01.json';

const RAW = wordsJson as Word[];
// Money shown as figures in the headline. [first word, last word, shown as]; checked against words_c01.json (v7 mix).
const SPANS: [number, number, string][] = [[10, 10, '50/50.'], [50, 51, '$7,000.'], [55, 56, '$3,500.'], [59, 60, '$6,000.'], [65, 66, '$4,000.'],
  [69, 70, '$500.'], [74, 77, '$10,500.'], [81, 82, '$7,000'], [84, 84, '2/3'], [87, 88, '$3,500'], [90, 90, '1/3.'], [96, 96, '2/3'], [98, 99, '$6,000'],
  [101, 102, '$4,000.'], [103, 103, '1/3'], [105, 106, '$2,000.'], [109, 110, '$3,000'], [112, 113, '$1,500.'], [125, 126, '$5,000,'], [147, 148, '$1,500'],
  [154, 154, '$750,'], [171, 172, '$2,250.'], [175, 176, '$1,000,'], [178, 179, '$1,000'], [186, 186, '$250']];
const W: Word[] = (() => {
  const out: Word[] = [];
  for (let i = 0; i < RAW.length; i++) {
    const s0 = SPANS.find(([a]) => a === i);
    if (s0) { out.push({w: s0[2], s: RAW[i].s, e: RAW[s0[1]].e}); i = s0[1]; continue; }
    out.push(RAW[i]);
  }
  return out;
})();
const {at, end} = timing(RAW);
export const END_C01 = end + 60;   // hold the finished formula 2 extra seconds for a screenshot
const S2 = at(18) - 6, S3 = at(47) - 6, S4 = at(71) - 6, S5 = at(114) - 6, S6 = at(132) - 6, S7 = at(166) - 6;
// Spoken lines break at sentence ends and commas (polish pass: no lone "and" at the end of a line), at most 8 words.
const GROUPS: [number, number][] = (() => {
  // A line ends at . ? ! (a colon stays inside the line), at a comma once it has 3+ words, or at 8 words, but never
  // leaving fewer than 3 words of the sentence for the next line.
  const g: [number, number][] = []; let a = 0;
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (/[.?!]$/.test(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1, end = /[.?!]$/.test(w.w), comma = /,$/.test(w.w);
    if (i === W.length - 1 || end || (comma && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
void autoGroups;
// Words appear one at a time as spoken (house headline), so a number goes on the card as its word is said.
const ln = (i: number) => at(i) - 3;
const KEY = new Set(['50/50.', 'short.', 'fixes.', 'fair:', 'different.', '50/50', 'unfair', 'four-step', 'fairly,', 'twice', 'income', '$7,000.', '$3,500.', '$6,000.', '$4,000.', '$500.', '$10,500.',
  '2/3', '1/3.', '1/3', '$6,000', '$2,000.', '$3,000', '$1,500.', '$5,000,', 'family?', 'sacrifice.', '$1,500', 'half.', '$750,', '$2,250.', '$1,000,', '$1,000', '$250', 'fun', 'sacrifices.']);
const HL = new Set(W.map((w, i) => (KEY.has(w.w) ? i : -1)).filter(i => i >= 0));
const WHITE = '#FFFFFF', ROW = '#F6F2ED', GREY = C.grey;
const SHADOW = '0 14px 34px rgba(60,30,10,0.13), 0 2px 6px rgba(60,30,10,0.06)';
const bounce = {damping: 10, stiffness: 200, mass: 0.6};
const soft = {damping: 15, stiffness: 140, mass: 0.8};
// Instagram safe zone (PLAYBOOK checklist 10): below y 1150 nothing right of x 905, nothing below y 1660. Cards are
// 835 wide (x 70-905) so the like/comment/share rail never covers a number.
const CW = GRID.rSafe - GRID.l;
// The final scene's card shows all four rows (step 4 with its working), so it is taller than in the steps scene;
// the $2,250 boxes sit under it (measured, Srini 2026-12-01: they overlapped the card).
const KEEPS_FINAL_Y = 1320;   // the card ends at y 1295 here
const PILL_Y = 1372;   // measured (polish pass): the rule card ends at y 1342; the pill sits 30 px below it, well above the 1660 caption line
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
type Mood = 'happy' | 'neutral' | 'sad' | 'worried' | 'confused';

// ---------------- house page (amber background, white panels with soft shadows); words appear whole and sharp ----------------
const Scene: React.FC<{from: number; to: number; children: React.ReactNode; first?: boolean; last?: boolean}> = ({from, to, children, first, last}) => {
  const f = useCurrentFrame();
  if (f < from + 2 || f > to + 2) return first && f < to ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  // the outgoing scene leaves (to-4 .. to+2) as the next one arrives (from+2 .. from+9): no two cards at once, no blank gap
  const i = first ? 1 : interpolate(f, [from + 2, from + 9], [0, 1], {...CL, easing: ease});
  const o = last ? 0 : interpolate(f, [to - 4, to + 2], [0, 1], {...CL, easing: Easing.in(Easing.cubic)});
  return <AbsoluteFill style={{opacity: i * (1 - o), transform: `translateY(${(1 - i) * 60 - o * 60}px)`}}>{children}</AbsoluteFill>;
};
const Tag: React.FC<{p: number; t: string; orange?: boolean; size?: number}> = ({p, t, orange, size = 38}) => (
  <span style={{display: 'inline-block', fontFamily, fontWeight: 800, fontSize: size, whiteSpace: 'nowrap', borderRadius: 999, padding: '12px 28px',
    background: orange ? C.orange : C.ink, color: WHITE, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`}}>{t}</span>
);
const Pair: React.FC<{y: number; h: number; him: Mood; her: Mood; from?: number; changedAt?: number}> = ({y, h, him, her, from = 0, changedAt}) => (
  <>
    <div style={{position: 'absolute', left: 540 - 40 - h * 600 / 810, top: y}}><Person who="him" mood={him} h={h} from={from} changedAt={changedAt}/></div>
    <div style={{position: 'absolute', left: 540 + 40, top: y}}><Person who="her" mood={her} h={h} from={from ? from + 4 : 0} changedAt={changedAt}/></div>
  </>
);

// ---------------- the artifact: The Fair Split Formula ----------------
// Polish pass (Srini, 2026-12-01: "the table ends up looking really crowded"): one quiet hierarchy, a small grey
// label, the value in orange at a lighter weight (600), the working in light grey (500), thin dividers instead of
// filled row boxes, a slim orange edge for the row being explained.
const DIV = '#EEE7DF', SOFT = '#B9B0A6', DARK_SUB = '#CFC6BC', DARK_LINE = 'rgba(255,255,255,0.16)';
const ROWS: [string, string, string?][] = [
  ['Combine take-home pay', '$10,500'],
  ['Income shares', 'He 2/3 · She 1/3', '$7,000 of $10,500 · $3,500 of $10,500'],
  ['Split the bills', 'He $4,000 · She $2,000', '2/3 of $6,000 · 1/3 of $6,000'],
  ['Share the sacrifice', 'He adds $750 to her money', 'half of the $1,500 she gave up · example rule'],
];
const FairTag: React.FC<{o?: number}> = ({o = 1}) => (
  <span style={{display: 'inline-block', marginLeft: 12, fontSize: 24, fontWeight: 700, color: WHITE, background: C.orange, borderRadius: 999, padding: '3px 14px',
    verticalAlign: 'middle', opacity: o, transform: `scale(${0.8 + 0.2 * o})`}}>makes it fair</span>
);
const Row: React.FC<{n: number; label: string; value?: string; sub?: string; p: number; hot?: boolean; first?: boolean; q?: number; s?: number; tight?: boolean; fair?: number; hint?: number}> =
  ({n, label, value, sub, p, hot, first, q = 0, s = 1, tight, fair = 0, hint = 0}) => (
  <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 20, padding: tight ? '11px 0' : '15px 0', minHeight: tight ? 78 : 96, boxSizing: 'border-box',
    borderTop: first ? 'none' : `2px solid ${DIV}`, opacity: s, transform: `translateX(${(1 - s) * 50}px)`}}>
    {hot && <div style={{position: 'absolute', left: -26, top: 10, bottom: 10, width: 6, borderRadius: 3, background: C.orange}}/>}
    <div style={{width: 46, height: 46, borderRadius: 23, flexShrink: 0, background: p > 0.5 ? (hot ? C.orange : C.ink) : WHITE, color: p > 0.5 ? WHITE : SOFT,
      border: p > 0.5 ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div style={{flex: 1, minWidth: 0}}>
      {p > 0 ? <>
        <div style={{fontSize: 26, fontWeight: 700, color: GREY, letterSpacing: 0.2}}>{label}{fair > 0 && <FairTag o={Math.min(fair, 1)}/>}</div>
        {p >= 1 && value && <div style={{fontSize: tight ? 36 : 40, fontWeight: 600, color: C.orange, letterSpacing: -0.6, lineHeight: 1.15}}>{value}</div>}
        {p >= 1 && sub && <div style={{fontSize: 26, fontWeight: 500, color: GREY, marginTop: 2}}>{sub}</div>}
      </> : <div style={{fontSize: 32, fontWeight: 600, color: SOFT}}>Step {n}{hint > 0 && <span style={{color: C.orange, opacity: Math.min(hint, 1)}}> · the step that makes it fair</span>}</div>}
    </div>
    {q > 0 && <div style={{width: 54, height: 54, borderRadius: 27, background: C.orange, color: WHITE, fontSize: 34, fontWeight: 700,
      display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${q})`}}>?</div>}
  </div>
);
const Formula: React.FC<{fills: number[]; slots?: number[]; q4?: number; hot?: number; result?: number; compact?: boolean; fair4?: number; hint4?: number}> = ({fills, slots = [1, 1, 1, 1], q4 = 0, hot = -1, result = 0, compact, fair4 = 0, hint4 = 0}) => {
  const tight = result > 0 || !!compact;   // the finished card adds the monthly plan, so its rows sit a little closer
  return (
  <Box w={CW} style={{padding: tight ? '20px 26px 18px' : '26px 26px 20px'}}>
    <div style={{fontSize: tight ? 42 : 46, fontWeight: 800, color: C.ink, letterSpacing: -1.2, marginBottom: 4}}>The Fair Split Formula</div>
    {ROWS.map(([k, v, sub], i) => {
      const p = Math.min(fills[i] ?? 0, 1);
      return <Row key={k} n={i + 1} label={k} value={v} sub={sub} p={p} hot={hot === i} first={i === 0} s={Math.min(slots[i] ?? 1, 1)} tight={tight}
        q={i === 3 && p === 0 ? q4 : 0} fair={i === 3 ? fair4 : 0} hint={i === 3 ? hint4 : 0}/>;
    })}
    {result > 0 && <div style={{marginTop: 10, padding: '14px 20px 14px', borderRadius: 20, background: C.ink, color: WHITE, opacity: Math.min(result * 1.6, 1)}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <span style={{fontSize: 32, fontWeight: 600}}>Each keeps</span><span style={{fontSize: 46, fontWeight: 700, color: C.orange, letterSpacing: -1.2}}>$2,250</span>
      </div>
      <div style={{fontSize: 26, fontWeight: 500, color: DARK_SUB}}>after bills · He $3,000 − $750 · She $1,500 + $750</div>
      <div style={{display: 'flex', marginTop: 10, borderTop: `2px solid ${DARK_LINE}`, paddingTop: 10}}>
        {([['Saves', '$1,000', 'shared goal'], ['Living costs', '$1,000', 'groceries, gas'], ['Fun money', '$250', 'no questions']] as [string, string, string][]).map(([a, v, sub], i) => (
          <div key={a} style={{flex: 1, paddingLeft: i ? 16 : 0, borderLeft: i ? `2px solid ${DARK_LINE}` : 'none', marginLeft: i ? 16 : 0}}>
            <div style={{fontSize: 26, fontWeight: 600, color: DARK_SUB}}>{a}</div>
            <div style={{fontSize: 40, fontWeight: 700, color: WHITE, letterSpacing: -1}}>{v}</div>
            <div style={{fontSize: 26, fontWeight: 500, color: DARK_SUB}}>{sub}</div>
          </div>))}
      </div>
    </div>}
  </Box>
  );
};

// ---------------- the card people keep: the same formula as a rule for their own numbers (Srini, 2026-12-01) ----------------
const RULES: [string, string, string?][] = [
  ['Combine', 'Add up both take-home pays'],
  ['Income shares', 'Your take-home ÷ the combined total'],
  ['Split the bills', 'Your share × the shared bills'],
  ['Share the sacrifice', 'Account for what one of you gave up', 'a career move, a raise, unpaid work at home'],
];
const RuleCard: React.FC = () => (
  <Box w={CW} style={{padding: '24px 26px 20px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4}}>
      <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>The Fair Split Formula</div>
      <div style={{fontSize: 26, fontWeight: 600, color: GREY}}>your numbers</div>
    </div>
    {RULES.map(([k, v, sub], i) => <Row key={k} n={i + 1} label={k} value={v} sub={sub} p={1} first={i === 0} tight fair={i === 3 ? 1 : 0}/>)}
    <div style={{marginTop: 10, padding: '16px 20px 16px', borderRadius: 20, background: C.ink, color: WHITE}}>
      <div style={{fontSize: 30, fontWeight: 600}}>With what's left, each of you:</div>
      <div style={{display: 'flex', marginTop: 10, borderTop: `2px solid ${DARK_LINE}`, paddingTop: 10}}>
        {([['Save first', 'shared goal'], ['Living costs', 'groceries, gas'], ['Fun money', 'no questions']] as [string, string][]).map(([a, sub], i) => (
          <div key={a} style={{flex: 1, paddingLeft: i ? 16 : 0, borderLeft: i ? `2px solid ${DARK_LINE}` : 'none', marginLeft: i ? 16 : 0}}>
            <div style={{fontSize: 34, fontWeight: 700, color: i === 0 ? C.orange : WHITE, letterSpacing: -0.5}}>{a}</div>
            <div style={{fontSize: 26, fontWeight: 500, color: DARK_SUB}}>{sub}</div>
          </div>))}
      </div>
    </div>
  </Box>
);

// ---------------- scene 1: the 50/50 bill splits in two and the halves slide apart ----------------
const Half: React.FC<{side: -1 | 1; who: string; apart: number}> = ({side, who, apart}) => (
  <div style={{position: 'absolute', top: 0, [side < 0 ? 'left' : 'right']: 0, width: CW / 2 - 12, transform: `translateX(${side * apart * 14}px) rotate(${side * apart * 2.5}deg)`,
    transformOrigin: side < 0 ? 'right bottom' : 'left bottom'}}>
    <div style={{background: WHITE, borderRadius: 26, padding: '22px 28px', boxShadow: SHADOW}}>
      <div style={{fontSize: 28, fontWeight: 600, color: GREY}}>{who}</div>
      <div style={{fontSize: 72, fontWeight: 700, letterSpacing: -2, color: C.ink}}>$3,000</div>
    </div>
  </div>
);
// opening (rehook, Srini 2026-12-01): two people first, as in the Reels that reached 1,000+. He earns twice as much,
// every bill goes 50/50, and she is the one who is always short. The numbers come in scene 3.
const Chip: React.FC<{p: number; t: string; x: number; dark?: boolean}> = ({p, t, x, dark}) => (
  <div style={{position: 'absolute', top: 760, left: x - 150, width: 300, display: 'flex', justifyContent: 'center'}}>
    <span style={{fontFamily, fontWeight: 800, fontSize: 38, borderRadius: 999, padding: '12px 28px', background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink,
      boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.8 + 0.2 * Math.min(p, 1.05)})`}}>{t}</span>
  </div>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, ln(1), bounce), b = sp(f, ln(4), bounce), split = sp(f, ln(7), bounce), short = sp(f, ln(16), bounce);
  const hw = 470 * 600 / 810;
  return (
    <AbsoluteFill>
      <Chip p={a} t="Earns 2×" x={540 - 40 - hw / 2} dark/>
      <Chip p={b} t="Earns 1×" x={540 + 40 + hw / 2}/>
      <Float amp={5} period={80}><Pair y={860} h={470} him="happy" her={f >= ln(11) ? 'sad' : 'neutral'} changedAt={ln(11)}/></Float>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1380, display: 'flex', justifyContent: 'center'}}><Tag p={split} t="Every bill: 50/50" size={40}/></div>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1480, display: 'flex', justifyContent: 'flex-end'}}><Tag p={short} t="Always short" orange size={40}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: promise (the 4-step card, empty) and open loop (step 4 is a question) ----------------
const Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft);
  const slots = [0, 1, 2, 3].map(i => sp(f, at(20) + i * 4, soft));
  // 'That's what step four fixes.' points at step 4 (Srini, 2026-12-01): the empty slot lights up and says why it matters
  const hint = sp(f, ln(42), soft), hot4 = f >= ln(42);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - Math.min(card, 1)) * 120}px)`}}>
        <Formula fills={[0, 0, 0, 0]} slots={slots} hint4={hint} hot={hot4 ? 3 : -1}/>
      </div>
      <Pair y={1440} h={340} him="neutral" her="confused" from={S2 + 4}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: take-home, bills split evenly, what's left ----------------
// Polish pass: a two-line header, one horizontal bar per person (bills, then what's kept), and "keeps" set apart.
const BAR = CW - 52;
const Person$: React.FC<{who: string; pay: number; left: number; pIn: number; pBill: number; pLeft: number; alarm?: boolean}> = ({who, pay, left, pIn, pBill, pLeft, alarm}) => {
  const full = BAR * pay / 7000, bill = BAR * 3000 / 7000;
  return (
    <div style={{opacity: Math.min(pIn * 1.5, 1), transform: `translateY(${(1 - Math.min(pIn, 1)) * 40}px)`}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
        <div><div style={{fontSize: 26, fontWeight: 600, color: GREY}}>{who} takes home</div>
          <div style={{fontSize: 44, fontWeight: 700, letterSpacing: -1, color: C.ink}}>{usd(pay)}</div></div>
        <div style={{textAlign: 'right', opacity: Math.min(pLeft * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(pLeft, 1.05)})`, transformOrigin: 'right bottom'}}>
          <div style={{fontSize: 26, fontWeight: 600, color: GREY}}>keeps</div>
          <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: alarm ? C.orange : C.ink}}>{usd(left)}</div></div>
      </div>
      <div style={{position: 'relative', height: 44, marginTop: 10, width: full * Math.min(pIn * 1.2, 1), borderRadius: 14, background: alarm ? C.orange : C.ink, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: bill * pBill, background: C.muted, display: 'flex', alignItems: 'center', paddingLeft: 14,
          boxSizing: 'border-box', fontSize: 26, fontWeight: 600, color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden'}}>{pBill > 0.6 ? '$3,000 bills' : ''}</div>
      </div>
    </div>
  );
};
const Numbers: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, ln(47), soft), b = sp(f, ln(52), soft);
  const bills = interpolate(f, [ln(57), ln(57) + 12], [0, 1], {...CL, easing: ease});
  const lh = sp(f, ln(65), bounce), ls = sp(f, ln(69), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}>
        <Box w={CW} style={{padding: '24px 26px 26px'}}>
          <div style={{fontSize: 36, fontWeight: 800, letterSpacing: -0.5}}>Bills: <span style={{color: C.orange}}>$6,000</span> a month, split evenly</div>
          <div style={{fontSize: 26, fontWeight: 500, color: GREY}}>rent, utilities, insurance · $3,000 each</div>
          <div style={{height: 2, background: DIV, margin: '18px 0 18px'}}/>
          <Person$ who="He" pay={7000} left={4000} pIn={a} pBill={bills} pLeft={lh}/>
          <div style={{height: 26}}/>
          <Person$ who="She" pay={3500} left={500} pIn={b} pBill={bills} pLeft={ls} alarm/>
        </Box>
      </div>
      <Pair y={1330} h={340} him={f >= ln(65) ? 'happy' : 'neutral'} her={f >= ln(69) ? 'sad' : 'neutral'} from={S3 + 4} changedAt={ln(69)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: steps 1-3 fill the card; what each keeps ----------------
const Keeps: React.FC<{p: number; he: number; she: number}> = ({p, he, she}) => (
  <div style={{display: 'flex', gap: 20, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>
    {([['He keeps', he], ['She keeps', she]] as [string, number][]).map(([a, v]) => (
      <div key={a} style={{flex: 1, background: WHITE, borderRadius: 24, padding: '14px 24px', boxShadow: SHADOW}}>
        <div style={{fontSize: 26, fontWeight: 600, color: GREY}}>{a}</div>
        <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: C.ink}}>{usd(v)}</div>
      </div>))}
  </div>
);
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const show = (k: number) => (f >= k ? 1 : 0);
  const hot = f >= at(107) ? -1 : f >= at(91) ? 2 : f >= at(78) ? 1 : f >= at(71) ? 0 : -1;
  const keeps = sp(f, ln(107), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 640}}><Formula fills={[show(ln(74)), show(ln(84)), show(ln(101)), 0]} hot={hot} hint4={1}/></div>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1266}}><Keeps p={keeps} he={3000} she={1500}/></div>
      <Pair y={1430} h={300} him="neutral" her={f >= at(112) ? 'happy' : 'neutral'} from={S4 + 4} changedAt={at(112)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: rehook: she turned down a job across town paying $5,000 to stay close to family ----------------
const Job: React.FC<{p: number; t: string; v: string; sub: string; dim?: boolean; children?: React.ReactNode}> = ({p, t, v, sub, dim, children}) => (
  <div style={{position: 'relative', flex: 1, background: WHITE, borderRadius: 26, padding: '20px 24px', boxShadow: SHADOW, opacity: Math.min(p * 1.5, 1) * (dim ? 0.6 : 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 50}px)`}}>
    <div style={{fontSize: 26, fontWeight: 600, color: GREY}}>{t}</div>
    <div style={{fontSize: 64, fontWeight: 700, letterSpacing: -2, color: C.ink, marginTop: 2}}>{v}</div>
    <div style={{fontSize: 26, fontWeight: 500, color: GREY}}>{sub}</div>
    {children}
  </div>
);
const Rehook: React.FC = () => {
  const f = useCurrentFrame();
  const job = sp(f, at(121), soft), pay = sp(f, ln(125), bounce), no = sp(f, at(126) + 6, bounce), fam = sp(f, at(128), bounce), now = sp(f, S5 + 4, soft);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 660, width: CW, display: 'flex', gap: 24}}>
        <Job p={job} t="Job across town" v={pay > 0.05 ? '$5,000' : '$ ?'} sub="take-home a month" dim={no > 0.5}/>
        <Job p={now} t="Her job now" v="$3,500" sub="take-home a month"/>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 960, width: CW, display: 'flex', gap: 24}}>
        <div style={{flex: 1, display: 'flex', justifyContent: 'center'}}><Tag p={no} t="Turned down" size={34}/></div>
        <div style={{flex: 1, display: 'flex', justifyContent: 'center'}}><Tag p={fam} t="Close to family" orange size={34}/></div>
      </div>
      <div style={{position: 'absolute', left: 600, top: 1150}}><Person who="her" mood="confused" h={540} from={S5 + 2}/></div>
      <div style={{position: 'absolute', left: 130, top: 1250}}><Person who="him" mood="neutral" h={440} from={S5 + 6}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: step 4: she gave up $1,500 a month; he covers half, $750 to her money ----------------
const Share: React.FC = () => {
  const f = useCurrentFrame();
  const gap = sp(f, ln(147), bounce), half = interpolate(f, [ln(151), ln(151) + 14], [0, 1], {...CL, easing: ease}), move = sp(f, ln(154), bounce), yours = sp(f, ln(159), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 640}}><Formula fills={[1, 1, 1, f >= ln(154) ? 1 : f >= ln(132) ? 0.6 : 0]} hot={3} compact fair4={sp(f, ln(135), bounce)}/></div>
      <div style={{position: 'absolute', left: GRID.l, top: 1262, width: CW}}>
        <div style={{background: WHITE, borderRadius: 26, padding: '18px 26px', boxShadow: SHADOW, opacity: Math.min(gap * 1.6, 1)}}>
          <div style={{fontSize: 26, fontWeight: 500, color: GREY}}>$5,000 − $3,500</div>
          <div style={{fontSize: 46, fontWeight: 700, color: C.ink, letterSpacing: -1.2}}>$1,500 a month given up</div>
          <div style={{position: 'relative', height: 26, marginTop: 14, borderRadius: 13, background: ROW, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${50 * half}%`, background: C.orange}}/>
            <div style={{position: 'absolute', left: 'calc(50% - 2px)', top: 0, bottom: 0, width: 4, background: C.ink, opacity: half}}/>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, opacity: Math.min(move * 1.6, 1)}}>
            <span style={{fontSize: 34, fontWeight: 600, color: C.orange}}>He covers half: $750</span>
            <span style={{fontSize: 26, fontWeight: 500, color: GREY, alignSelf: 'flex-end'}}>example rule</span>
          </div>
        </div>
        <div style={{marginTop: 18, background: WHITE, borderRadius: 22, padding: '14px 22px', boxShadow: SHADOW, opacity: Math.min(yours * 1.6, 1),
          transform: `translateY(${(1 - Math.min(yours, 1)) * 24}px)`}}>
          <div style={{fontSize: 30, fontWeight: 700, color: C.ink}}>Yours will look different.</div>
          <div style={{fontSize: 26, fontWeight: 500, color: GREY}}>A career move, a raise, unpaid work at home. Talk it through.</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: each keeps $2,250; the finished formula, held for a screenshot ----------------
const Final: React.FC = () => {
  const f = useCurrentFrame();
  // the amounts switch in one step when the line "Now each of them keeps $2,250" appears (it shows whole): no count-up
  const k = f >= ln(171) ? 1 : 0;
  const flip = sp(f, ln(171), bounce);
  const result = f >= ln(173) + 1 ? sp(f, ln(173) + 1, bounce) : 0, tryIt = sp(f, ln(190) + 6, bounce);
  const keepsOut = interpolate(f, [ln(173) - 6, ln(173)], [1, 0], CL);
  // as 'Try this together' starts, the worked example gives way to the rule people apply to their own numbers; held to the end
  const exOut = interpolate(f, [ln(190) - 4, ln(190) + 2], [0, 1], CL);   // the example leaves first...
  const rule = interpolate(f, [ln(190) + 2, ln(190) + 10], [0, 1], {...CL, easing: ease});   // ...then the rule arrives: never both
  return (
    <AbsoluteFill>
      {exOut < 1 && <div style={{position: 'absolute', left: GRID.l, top: 640, opacity: 1 - exOut}}><Formula fills={[1, 1, 1, 1]} result={result} fair4={1}/></div>}
      {rule > 0 && <div style={{position: 'absolute', left: GRID.l, top: 640, opacity: rule, transform: `translateY(${(1 - rule) * 24}px)`}}><RuleCard/></div>}
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: KEEPS_FINAL_Y, opacity: keepsOut, transform: `scale(${k ? 1 + 0.04 * Math.sin(Math.min(flip, 1) * Math.PI) : 1})`}}><Keeps p={1} he={3000 - 750 * k} she={1500 + 750 * k}/></div>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: PILL_Y, display: 'flex', justifyContent: 'center'}}><Tag p={tryIt} t="Send this to your partner" size={34}/></div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', ln(1), 0.3], ['pop', ln(4), 0.3], ['thud', ln(7), 0.4], ['pop', ln(16), 0.35],
  ['whoosh', S2, 0.45], ['pop', at(20), 0.25], ['pop', at(35), 0.4],
  ['whoosh', S3, 0.45], ['pop', at(47), 0.3], ['pop', at(52), 0.3], ['thud', at(57), 0.35], ['pop', at(65), 0.3], ['thud', at(69), 0.5],
  ['whoosh', S4, 0.45], ['pop', at(74), 0.35], ['pop', at(84), 0.35], ['pop', at(101), 0.35], ['pop', at(107), 0.3],
  ['whoosh', S5, 0.45], ['pop', at(121), 0.3], ['thud', at(126) + 6, 0.4], ['pop', at(128), 0.3],
  ['whoosh', S6, 0.45], ['pop', at(141), 0.4], ['pop', at(147), 0.35], ['pop', at(154), 0.4],
  ['whoosh', S7, 0.4], ['thud', ln(171), 0.45], ['pop', ln(173), 0.4], ['pop', ln(190), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

// The 'illustrative numbers' label belongs to the worked example; it leaves when the card becomes the general rule.
const TopLabel: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [ln(190) - 4, ln(190) + 4], [1, 0], CL);
  return <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2, opacity: o}}>ILLUSTRATIVE NUMBERS · TAKE-HOME PAY</div>;
};

export const C01FairSplit: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Promise/></Scene>
    <Scene from={S3} to={S4}><Numbers/></Scene>
    <Scene from={S4} to={S5}><Steps/></Scene>
    <Scene from={S5} to={S6}><Rehook/></Scene>
    <Scene from={S6} to={S7}><Share/></Scene>
    <Scene from={S7} to={END_C01} last><Final/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <TopLabel/>
    <Audio src={staticFile('c01.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: the 50/50 split and what each one keeps ----------------
export const C01FairSplitCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 80, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Is splitting <span style={{color: C.orange}}>50/50</span></div>
      <div>unfair in your marriage?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 560}}>
      <Box w={940} style={{padding: '24px 30px'}}>
        <div style={{fontSize: 34, fontWeight: 800}}>Bills <span style={{color: C.orange}}>$6,000</span>, split 50/50</div>
        <div style={{display: 'flex', gap: 22, marginTop: 14}}>
          {[['He keeps', '$4,000', C.ink], ['She keeps', '$500', C.orange]].map(([a, b, col]) => (
            <div key={a} style={{flex: 1, padding: '16px 22px', borderRadius: 20, background: ROW}}>
              <div style={{fontSize: 32, fontWeight: 800, color: GREY}}>{a}</div>
              <div style={{fontSize: 84, fontWeight: 800, letterSpacing: -2.5, color: col}}>{b}</div>
            </div>))}
        </div>
      </Box>
    </div>
    <div style={{position: 'absolute', left: 60, top: 1030}}><Person who="him" mood="happy" h={640}/></div>
    <div style={{position: 'absolute', left: 560, top: 1030}}><Person who="her" mood="sad" h={640}/></div>
  </AbsoluteFill>
);
