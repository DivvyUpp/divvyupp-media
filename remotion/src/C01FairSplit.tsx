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
import {Box, Frost, sp, timing, T, Word, GRID, autoGroups} from './reelkit';
import wordsJson from './words_c01.json';

const RAW = wordsJson as Word[];
// Money shown as figures in the headline. [first word, last word, shown as]; checked against words_c01.json (v5 mix).
const SPANS: [number, number, string][] = [[2, 2, '50/50'], [41, 42, '$7,000.'], [46, 47, '$3,500.'], [50, 51, '$6,000.'], [56, 57, '$4,000.'],
  [60, 61, '$500.'], [65, 68, '$10,500.'], [72, 73, '$7,000'], [75, 75, '2/3'], [78, 79, '$3,500'], [81, 81, '1/3.'], [87, 87, '2/3'], [89, 90, '$6,000'],
  [92, 93, '$4,000.'], [94, 94, '1/3'], [96, 97, '$2,000.'], [100, 101, '$3,000'], [103, 104, '$1,500.'], [116, 117, '$5,000,'], [131, 132, '$1,500'],
  [138, 138, '$750,'], [148, 149, '$2,250.'], [152, 153, '$1,000,'], [155, 156, '$1,000'], [163, 163, '$250']];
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
const S2 = at(14) - 6, S3 = at(38) - 6, S4 = at(62) - 6, S5 = at(105) - 6, S6 = at(123) - 6, S7 = at(143) - 6;
const GROUPS = autoGroups(W);
// Lines appear whole, so anything a line states goes on screen when that line appears, not when the word is spoken.
const ln = (i: number) => {
  const t = RAW[i].s, k = W.findIndex(w => w.s <= t + 1e-6 && t <= w.e + 1e-6);
  const g = GROUPS.find(([a, b]) => a <= k && k <= b);
  return g ? T(W[g[0]].s) - 2 : at(i);
};
const KEY = new Set(['50/50', 'unfair', 'four-step', 'fairly,', 'twice', 'income', '$7,000.', '$3,500.', '$6,000.', '$4,000.', '$500.', '$10,500.',
  '2/3', '1/3.', '1/3', '$6,000', '$2,000.', '$3,000', '$1,500.', '$5,000,', 'family?', 'sacrifice.', '$1,500', 'half.', '$750,', '$2,250.', '$1,000,', '$1,000', '$250', 'fun', 'sacrifices.']);
const WHITE = '#FFFFFF', ROW = '#F6F2ED', GREY = C.grey;
const SHADOW = '0 14px 34px rgba(60,30,10,0.13), 0 2px 6px rgba(60,30,10,0.06)';
const bounce = {damping: 10, stiffness: 200, mass: 0.6};
const soft = {damping: 15, stiffness: 140, mass: 0.8};
// Instagram safe zone (PLAYBOOK checklist 10): below y 1150 nothing right of x 905, nothing below y 1660. Cards are
// 835 wide (x 70-905) so the like/comment/share rail never covers a number.
const CW = GRID.rSafe - GRID.l;
const PILL_Y = 1480;   // measured: the rule card (shown with the pill) ends at y 1444; the pill ends near 1546, well above the 1660 caption line
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
type Mood = 'happy' | 'neutral' | 'sad' | 'worried' | 'confused';

// ---------------- house page (amber background, white panels with soft shadows); words appear whole and sharp ----------------
// The spoken line appears whole and sharp; each key word turns orange as it is said.
const Line: React.FC = () => {
  const f = useCurrentFrame();
  const a0 = (i: number) => T(W[i].s);
  const gi = GROUPS.findIndex(([a], j) => f >= (j === 0 ? 0 : a0(a) - 2) && (j === GROUPS.length - 1 || f < a0(GROUPS[j + 1][0]) - 2));
  if (gi < 0) return null;
  const [a, b] = GROUPS[gi];
  const start = gi === 0 ? -99 : a0(a) - 2;
  const pin = interpolate(f, [start, start + 4], [0, 1], CL);
  return (
    <div style={{position: 'absolute', top: 300, left: 60, right: 60, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '4px 18px',
      opacity: pin, transform: `translateY(${(1 - pin) * 14}px)`}}>
      {W.slice(a, b + 1).map((w, k) => {
        const i = a + k; const on = KEY.has(w.w) && f >= a0(i);
        return <span key={i} style={{fontFamily, fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1, color: on ? C.orange : C.ink}}>{w.w}</span>;
      })}
    </div>
  );
};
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
const ROWS: [string, string, string?][] = [
  ['Combine take-home pay', '$10,500'],
  ['Income shares', 'He 2/3 · She 1/3', '$7,000 of $10,500 · $3,500 of $10,500'],
  ['Split the bills', 'He $4,000 · She $2,000', '2/3 of $6,000 · 1/3 of $6,000'],
  ['Share the sacrifice', 'He adds $750 to her money', 'half of the $1,500 she gave up · example rule'],
];
const Formula: React.FC<{fills: number[]; slots?: number[]; q4?: number; hot?: number; result?: number; compact?: boolean}> = ({fills, slots = [1, 1, 1, 1], q4 = 0, hot = -1, result = 0, compact}) => {
  const tight = result > 0 || !!compact;   // the finished card adds the monthly plan, so its rows sit a little closer
  return (
  <Box w={CW} style={{padding: tight ? '20px 26px 20px' : '26px 28px 24px'}}>
    <div style={{fontSize: tight ? 44 : 48, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>The Fair Split Formula</div>
    {ROWS.map(([k, v, sub], i) => {
      const p = Math.min(fills[i] ?? 0, 1), s = Math.min(slots[i] ?? 1, 1);
      return (
        <div key={k} style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: tight ? 8 : 12, padding: tight ? '7px 18px' : '12px 18px', borderRadius: 20, minHeight: tight ? 84 : 108,
          boxSizing: 'border-box', background: ROW, border: `3px solid ${hot === i ? C.orange : 'transparent'}`, opacity: s, transform: `translateX(${(1 - s) * 60}px)`}}>
          <div style={{width: 58, height: 58, borderRadius: 29, flexShrink: 0, background: p > 0.5 ? C.ink : WHITE, color: p > 0.5 ? WHITE : GREY,
            border: `3px solid ${p > 0.5 ? C.ink : C.muted}`, fontSize: 30, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
          <div style={{flex: 1, minWidth: 0}}>
            {p > 0 ? <>
              <div style={{fontSize: tight ? 30 : 33, fontWeight: 800, color: C.ink}}>{k}</div>
              {p >= 1 && <div style={{fontSize: tight ? 38 : 42, fontWeight: 800, color: C.orange, letterSpacing: -1, marginTop: 0}}>{v}</div>}
              {sub && <div style={{fontSize: 28, fontWeight: 800, color: GREY, marginTop: 0}}>{sub}</div>}
            </> : <div style={{fontSize: 36, fontWeight: 800, color: '#B5B5B5'}}>Step {i + 1}</div>}
          </div>
          {i === 3 && q4 > 0 && p === 0 && <div style={{width: 64, height: 64, borderRadius: 32, background: C.orange, color: WHITE, fontSize: 40, fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${q4})`}}>?</div>}
        </div>
      );
    })}
    {result > 0 && <div style={{marginTop: 10, padding: '12px 20px 14px', borderRadius: 20, background: C.ink, color: WHITE, opacity: Math.min(result * 1.6, 1)}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span style={{fontSize: 36, fontWeight: 800}}>Each keeps</span><span style={{fontSize: 50, fontWeight: 800, color: C.orange, letterSpacing: -1.5}}>$2,250</span>
      </div>
      <div style={{fontSize: 28, fontWeight: 800, color: '#D9D1C8', marginTop: -2}}>after bills · He $3,000 − $750 · She $1,500 + $750</div>
      <div style={{display: 'flex', gap: 10, marginTop: 8}}>
        {([['Saves', '$1,000', 'shared goal'], ['Living costs', '$1,000', 'groceries, gas'], ['Fun money', '$250', 'no questions']] as [string, string, string][]).map(([a, v, sub]) => (
          <div key={a} style={{flex: 1, background: 'rgba(255,255,255,0.1)', borderRadius: 16, padding: '8px 12px'}}>
            <div style={{fontSize: 28, fontWeight: 800, color: '#D9D1C8'}}>{a}</div>
            <div style={{fontSize: 42, fontWeight: 800, color: WHITE, letterSpacing: -1}}>{v}</div>
            <div style={{fontSize: 28, fontWeight: 800, color: '#D9D1C8'}}>{sub}</div>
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
  <Box w={CW} style={{padding: '22px 26px 22px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
      <div style={{fontSize: 46, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>The Fair Split Formula</div>
      <div style={{fontSize: 28, fontWeight: 800, color: GREY}}>your numbers</div>
    </div>
    {RULES.map(([k, v, sub], i) => (
      <div key={k} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 10, padding: '10px 18px', borderRadius: 20, background: ROW, minHeight: 92, boxSizing: 'border-box'}}>
        <div style={{width: 56, height: 56, borderRadius: 28, flexShrink: 0, background: C.ink, color: WHITE, fontSize: 30, fontWeight: 800,
          display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{fontSize: 30, fontWeight: 800, color: C.ink}}>{k}</div>
          <div style={{fontSize: 36, fontWeight: 800, color: C.orange, letterSpacing: -0.6, lineHeight: 1.15}}>{v}</div>
          {sub && <div style={{fontSize: 28, fontWeight: 800, color: GREY}}>{sub}</div>}
        </div>
      </div>))}
    <div style={{marginTop: 12, padding: '14px 20px 16px', borderRadius: 20, background: C.ink, color: WHITE}}>
      <div style={{fontSize: 34, fontWeight: 800}}>With what's left, each of you:</div>
      <div style={{display: 'flex', gap: 10, marginTop: 10}}>
        {([['1', 'Save first', 'toward a shared goal'], ['2', 'Living costs', 'groceries, gas'], ['3', 'Fun money', 'no questions asked']] as [string, string, string][]).map(([n, a, sub]) => (
          <div key={a} style={{flex: 1, background: 'rgba(255,255,255,0.1)', borderRadius: 16, padding: '10px 12px'}}>
            <div style={{fontSize: 36, fontWeight: 800, color: n === '1' ? C.orange : WHITE, letterSpacing: -0.5}}>{a}</div>
            <div style={{fontSize: 28, fontWeight: 800, color: '#D9D1C8'}}>{sub}</div>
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
      <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>{who}</div>
      <div style={{fontSize: 74, fontWeight: 800, letterSpacing: -2, color: C.ink}}>$3,000</div>
    </div>
  </div>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const cut = interpolate(f, [8, 22], [0, 1], {...CL, easing: ease});
  const apart = interpolate(f, [22, 40], [0, 1], {...CL, easing: ease});
  const tag = sp(f, at(2), bounce), fair = sp(f, at(7), bounce);
  const float = Math.sin(f / 14) * 6;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, width: CW}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontSize: 36, fontWeight: 800, color: C.ink}}>Shared bills a month: <span style={{color: C.orange}}>$6,000</span><div style={{fontSize: 28, color: GREY}}>rent, utilities, insurance</div></div>
          <Tag p={tag} t="50/50" size={34}/>
        </div>
        <div style={{position: 'relative', height: 190, marginTop: 22, transform: `translateY(${float * apart}px)`}}>
          <Half side={-1} who="He pays" apart={apart}/>
          <Half side={1} who="She pays" apart={apart}/>
          <div style={{position: 'absolute', left: CW / 2 - 2, top: -10, width: 4, height: 210 * cut, background: C.orange, borderRadius: 2, opacity: 1 - apart}}/>
        </div>
      </div>
      <Pair y={1080} h={440} him="happy" her={f >= at(7) ? 'sad' : 'neutral'} changedAt={at(7)}/>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1560, display: 'flex', justifyContent: 'center'}}><Tag p={fair} t="Fair?" orange size={46}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: promise (the 4-step card, empty) and open loop (step 4 is a question) ----------------
const Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft);
  const slots = [0, 1, 2, 3].map(i => sp(f, at(16) + i * 4, soft));
  const q4 = sp(f, at(31), bounce);
  const pulse = 1 + 0.08 * Math.max(0, Math.sin((f - at(31)) / 5)) * (f >= at(31) ? 1 : 0);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - Math.min(card, 1)) * 120}px)`}}>
        <Formula fills={[0, 0, 0, 0]} slots={slots} q4={Math.min(q4, 1) * pulse}/>
      </div>
      <Pair y={1440} h={340} him="neutral" her="confused" from={S2 + 4}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: take-home, bills split evenly, what's left ----------------
const Column: React.FC<{who: string; pay: number; left: number; pIn: number; pBill: number; pLeft: number; alarm?: boolean}> = ({who, pay, left, pIn, pBill, pLeft, alarm}) => {
  const H = 380, scale = H / 7000, billH = 3000 * scale * pBill;
  return (
    <div style={{width: 375, opacity: Math.min(pIn * 1.5, 1), transform: `translateY(${(1 - Math.min(pIn, 1)) * 60}px)`}}>
      <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>{who} takes home</div>
      <div style={{fontSize: 54, fontWeight: 800, letterSpacing: -1.5}}>{usd(pay)}</div>
      <div style={{position: 'relative', height: H, marginTop: 12, display: 'flex', alignItems: 'flex-end'}}>
        <div style={{position: 'relative', width: 120, height: pay * scale, borderRadius: 18, background: ROW, overflow: 'hidden', flexShrink: 0}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: billH, background: C.muted}}/>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: Math.max(0, pay * scale - billH), background: alarm ? C.orange : C.ink}}/>
        </div>
        <div style={{marginLeft: 18, paddingBottom: 6}}>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY, opacity: pBill, whiteSpace: 'nowrap'}}>−$3,000 bills</div>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY, marginTop: 10, opacity: Math.min(pLeft * 1.6, 1)}}>keeps</div>
          <div style={{fontSize: 60, fontWeight: 800, letterSpacing: -2, color: alarm ? C.orange : C.ink, opacity: Math.min(pLeft * 1.6, 1),
            transform: `scale(${0.8 + 0.2 * Math.min(pLeft, 1.05)})`, transformOrigin: 'left center'}}>{usd(left)}</div>
        </div>
      </div>
    </div>
  );
};
const Numbers: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, ln(38), soft), b = sp(f, ln(43), soft);
  const bills = interpolate(f, [ln(48), ln(48) + 12], [0, 1], {...CL, easing: ease});
  const lh = sp(f, ln(56), bounce), ls = sp(f, ln(60), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}>
        <Box w={CW} style={{padding: '26px 28px 22px'}}>
          <div style={{fontSize: 34, fontWeight: 800}}>Bills <span style={{color: C.orange}}>$6,000</span>, split evenly <span style={{fontSize: 28, color: GREY}}>· rent, utilities, insurance</span></div>
          <div style={{display: 'flex', gap: 30, marginTop: 18}}>
            <Column who="He" pay={7000} left={4000} pIn={a} pBill={bills} pLeft={lh}/>
            <Column who="She" pay={3500} left={500} pIn={b} pBill={bills} pLeft={ls} alarm/>
          </div>
        </Box>
      </div>
      <Pair y={1440} h={340} him={f >= ln(56) ? 'happy' : 'neutral'} her={f >= ln(60) ? 'sad' : 'neutral'} from={S3 + 4} changedAt={ln(60)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: steps 1-3 fill the card; what each keeps ----------------
const Keeps: React.FC<{p: number; he: number; she: number}> = ({p, he, she}) => (
  <div style={{display: 'flex', gap: 20, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>
    {([['He keeps', he], ['She keeps', she]] as [string, number][]).map(([a, v]) => (
      <div key={a} style={{flex: 1, background: WHITE, borderRadius: 24, padding: '14px 24px', boxShadow: SHADOW}}>
        <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>{a}</div>
        <div style={{fontSize: 56, fontWeight: 800, letterSpacing: -1.5, color: C.ink}}>{usd(v)}</div>
      </div>))}
  </div>
);
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const show = (k: number) => (f >= k ? 1 : 0);
  const hot = f >= at(98) ? -1 : f >= at(82) ? 2 : f >= at(69) ? 1 : f >= at(62) ? 0 : -1;
  const keeps = sp(f, ln(98), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 640}}><Formula fills={[show(ln(65)), show(ln(75)), show(ln(92)), 0]} q4={1} hot={hot}/></div>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1440}}><Keeps p={keeps} he={3000} she={1500}/></div>
      <Pair y={1640} h={240} him="neutral" her={f >= at(103) ? 'happy' : 'neutral'} from={S4 + 4} changedAt={at(103)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: rehook: she turned down a job across town paying $5,000 to stay close to family ----------------
const Job: React.FC<{p: number; t: string; v: string; sub: string; dim?: boolean; children?: React.ReactNode}> = ({p, t, v, sub, dim, children}) => (
  <div style={{position: 'relative', flex: 1, background: WHITE, borderRadius: 26, padding: '20px 24px', boxShadow: SHADOW, opacity: Math.min(p * 1.5, 1) * (dim ? 0.6 : 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 50}px)`}}>
    <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>{t}</div>
    <div style={{fontSize: 66, fontWeight: 800, letterSpacing: -2, color: C.ink, marginTop: 4}}>{v}</div>
    <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>{sub}</div>
    {children}
  </div>
);
const Rehook: React.FC = () => {
  const f = useCurrentFrame();
  const job = sp(f, at(112), soft), pay = sp(f, ln(116), bounce), no = sp(f, at(117) + 6, bounce), fam = sp(f, at(119), bounce), now = sp(f, S5 + 4, soft);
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
  const gap = sp(f, ln(131), bounce), half = interpolate(f, [ln(135), ln(135) + 14], [0, 1], {...CL, easing: ease}), move = sp(f, ln(138), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 640}}><Formula fills={[1, 1, 1, f >= ln(138) ? 1 : f >= ln(125) ? 0.6 : 0]} q4={1} hot={3} compact/></div>
      <div style={{position: 'absolute', left: GRID.l, top: 1345, width: CW}}>
        <div style={{background: WHITE, borderRadius: 26, padding: '18px 26px', boxShadow: SHADOW, opacity: Math.min(gap * 1.6, 1)}}>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>$5,000 − $3,500</div>
          <div style={{fontSize: 52, fontWeight: 800, color: C.ink, letterSpacing: -1.5}}>$1,500 a month given up</div>
          <div style={{position: 'relative', height: 26, marginTop: 14, borderRadius: 13, background: ROW, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${50 * half}%`, background: C.orange}}/>
            <div style={{position: 'absolute', left: 'calc(50% - 2px)', top: 0, bottom: 0, width: 4, background: C.ink, opacity: half}}/>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, opacity: Math.min(move * 1.6, 1)}}>
            <span style={{fontSize: 36, fontWeight: 800, color: C.orange}}>He covers half: $750</span>
            <span style={{fontSize: 28, fontWeight: 800, color: GREY, alignSelf: 'flex-end'}}>example rule</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: each keeps $2,250; the finished formula, held for a screenshot ----------------
const Final: React.FC = () => {
  const f = useCurrentFrame();
  // the amounts switch in one step when the line "Now each of them keeps $2,250" appears (it shows whole): no count-up
  const k = f >= ln(148) ? 1 : 0;
  const flip = sp(f, ln(148), bounce);
  const result = f >= ln(150) + 1 ? sp(f, ln(150) + 1, bounce) : 0, tryIt = sp(f, ln(167) + 6, bounce);
  const keepsOut = interpolate(f, [ln(150) - 6, ln(150)], [1, 0], CL);
  // as 'Try this together' starts, the worked example gives way to the rule people apply to their own numbers; held to the end
  const exOut = interpolate(f, [ln(167) - 4, ln(167) + 2], [0, 1], CL);   // the example leaves first...
  const rule = interpolate(f, [ln(167) + 2, ln(167) + 10], [0, 1], {...CL, easing: ease});   // ...then the rule arrives: never both
  return (
    <AbsoluteFill>
      {exOut < 1 && <div style={{position: 'absolute', left: GRID.l, top: 640, opacity: 1 - exOut}}><Formula fills={[1, 1, 1, 1]} result={result}/></div>}
      {rule > 0 && <div style={{position: 'absolute', left: GRID.l, top: 640, opacity: rule, transform: `translateY(${(1 - rule) * 24}px)`}}><RuleCard/></div>}
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1440, opacity: keepsOut, transform: `scale(${k ? 1 + 0.04 * Math.sin(Math.min(flip, 1) * Math.PI) : 1})`}}><Keeps p={1} he={3000 - 750 * k} she={1500 + 750 * k}/></div>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: PILL_Y, display: 'flex', justifyContent: 'center'}}><Tag p={tryIt} t="Send this to your partner" size={34}/></div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['whoosh', 12, 0.35], ['pop', at(2), 0.3], ['thud', at(7), 0.4],
  ['whoosh', S2, 0.45], ['pop', at(16), 0.25], ['pop', at(31), 0.4],
  ['whoosh', S3, 0.45], ['pop', at(38), 0.3], ['pop', at(43), 0.3], ['thud', at(48), 0.35], ['pop', at(56), 0.3], ['thud', at(60), 0.5],
  ['whoosh', S4, 0.45], ['pop', at(65), 0.35], ['pop', at(75), 0.35], ['pop', at(92), 0.35], ['pop', at(98), 0.3],
  ['whoosh', S5, 0.45], ['pop', at(112), 0.3], ['thud', at(117) + 6, 0.4], ['pop', at(119), 0.3],
  ['whoosh', S6, 0.45], ['pop', at(125), 0.4], ['pop', at(131), 0.35], ['pop', at(138), 0.4],
  ['whoosh', S7, 0.4], ['thud', ln(148), 0.45], ['pop', ln(150), 0.4], ['pop', ln(167), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

// The 'illustrative numbers' label belongs to the worked example; it leaves when the card becomes the general rule.
const TopLabel: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [ln(167) - 4, ln(167) + 4], [1, 0], CL);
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
    <Line/>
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
