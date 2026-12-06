// Artifact-format Reel kit (Srini, 2026-12-01), taken from C01 Fair Split after its review rounds. Use it for every
// artifact Reel so the house look stays fixed:
//   - house amber page, white panels with soft shadows, black and orange only (no peach fills);
//   - the house word-timed Headline (words sharpen as spoken, highlight bubbles), used exactly as published;
//   - lines break at sentence ends and commas, never leaving fewer than 3 words for the next line;
//   - one row style: small grey label, orange value at weight 600, light grey working at 500, thin dividers;
//   - panels 835 px wide (x 70-905) and nothing below y 1660 (Instagram safe zone; scripts/zone_check.py);
//   - scene changes never show two panels at once; numbers appear as their word is spoken.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {C, CL, ease, fontFamily} from './kit';
import {Person} from './S10Person';
import {Box, sp, T, Word, GRID, timing} from './reelkit';

export const WHITE = '#FFFFFF', ROW = '#F6F2ED', GREY = C.grey, DIV = '#EEE7DF', SOFT = '#B9B0A6', DARK_SUB = '#CFC6BC',
  DARK_LINE = 'rgba(255,255,255,0.16)';
export const SHADOW = '0 14px 34px rgba(60,30,10,0.13), 0 2px 6px rgba(60,30,10,0.06)';
export const CW = GRID.rSafe - GRID.l;
export const bounce = {damping: 10, stiffness: 200, mass: 0.6};
export const soft = {damping: 15, stiffness: 140, mass: 0.8};
export type Mood = 'happy' | 'neutral' | 'sad' | 'worried' | 'confused' | 'frustrated';

// ---------------- words, lines, timing ----------------
// spans: [first word, last word, shown as] so money reads as figures in the headline ("seven thousand." -> "$7,000.")
export const makeWords = (raw: Word[], spans: [number, number, string][]): Word[] => {
  const out: Word[] = [];
  for (let i = 0; i < raw.length; i++) {
    const s0 = spans.find(([a]) => a === i);
    if (s0) { out.push({w: s0[2], s: raw[i].s, e: raw[s0[1]].e}); i = s0[1]; continue; }
    out.push(raw[i]);
  }
  return out;
};
export const makeLines = (W: Word[]): [number, number][] => {
  const g: [number, number][] = []; let a = 0;
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (/[.?!]$/.test(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1, end = /[.?!]$/.test(w.w), comma = /,$/.test(w.w);
    if (i === W.length - 1 || end || (comma && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
};
export const makeHL = (W: Word[], keys: string[]) => { const k = new Set(keys); return new Set(W.map((w, i) => (k.has(w.w) ? i : -1)).filter(i => i >= 0)); };
export const clock = (raw: Word[]) => {
  const {at, end} = timing(raw);
  return {at, end, ln: (i: number) => at(i) - 3};   // a number goes on screen as its word is spoken
};
export const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

// ---------------- page pieces ----------------
// keep: the scene hands over in place (no fade) because the next scene shows the same card at the same spot;
// cut: the scene arrives in place for the same reason.
export const Scene: React.FC<{from: number; to: number; children: React.ReactNode; first?: boolean; last?: boolean; keep?: boolean; cut?: boolean}> = ({from, to, children, first, last, keep, cut}) => {
  const f = useCurrentFrame();
  if (cut && f >= from && f <= to + 2) {
    const o = last ? 0 : interpolate(f, [to - 4, to + 2], [0, 1], {...CL, easing: Easing.in(Easing.cubic)});
    return <AbsoluteFill style={{opacity: 1 - o}}>{children}</AbsoluteFill>;
  }
  if (keep && f >= to && f <= to + 2) return null;
  if (f < from + 2 || f > to + 2) return first && f < to ? <AbsoluteFill>{children}</AbsoluteFill> : null;
  const i = first ? 1 : interpolate(f, [from + 2, from + 9], [0, 1], {...CL, easing: ease});
  const o = last || keep ? 0 : interpolate(f, [to - 4, to + 2], [0, 1], {...CL, easing: Easing.in(Easing.cubic)});
  return <AbsoluteFill style={{opacity: i * (1 - o), transform: `translateY(${(1 - i) * 60 - o * 60}px)`}}>{children}</AbsoluteFill>;
};
export const Tag: React.FC<{p: number; t: string; orange?: boolean; size?: number}> = ({p, t, orange, size = 36}) => (
  <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: size, whiteSpace: 'nowrap', borderRadius: 999, padding: '12px 28px',
    background: orange ? C.orange : C.ink, color: WHITE, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`}}>{t}</span>
);
export const Center: React.FC<{y: number; children: React.ReactNode}> = ({y, children}) => (
  <div style={{position: 'absolute', left: GRID.l, width: CW, top: y, display: 'flex', justifyContent: 'center'}}>{children}</div>
);
export const At: React.FC<{y: number; p?: number; children: React.ReactNode}> = ({y, p = 1, children}) => (
  <div style={{position: 'absolute', left: GRID.l, width: CW, top: y, opacity: Math.min(p * 1.5, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>{children}</div>
);
export const Pair: React.FC<{y: number; h: number; him: Mood; her: Mood; from?: number; changedAt?: number}> = ({y, h, him, her, from = 0, changedAt}) => (
  <>
    <div style={{position: 'absolute', left: 540 - 40 - h * 600 / 810, top: y}}><Person who="him" mood={him} h={h} from={from} changedAt={changedAt}/></div>
    <div style={{position: 'absolute', left: 540 + 40, top: y}}><Person who="her" mood={her} h={h} from={from ? from + 4 : 0} changedAt={changedAt}/></div>
  </>
);
export const One: React.FC<{who: 'him' | 'her'; mood: Mood; y: number; h: number; x?: number; from?: number; changedAt?: number}> = ({who, mood, y, h, x, from = 0, changedAt}) => (
  <div style={{position: 'absolute', left: x ?? 540 - h * 600 / 810 / 2, top: y}}><Person who={who} mood={mood} h={h} from={from} changedAt={changedAt}/></div>
);
// Two-person opening (rehook, Srini 2026-12-01): the hits open on two people and one everyday line. The pair starts
// big in the middle (m = 0) and moves down to make room for the scene's card (m = 1).
export const Duo: React.FC<{m?: number; him: Mood; her: Mood; changedAt?: number; y0?: number; h0?: number; y1?: number; h1?: number}> =
  ({m = 0, him, her, changedAt, y0 = 860, h0 = 470, y1 = 1280, h1 = 350}) => (
  <Pair y={y0 + (y1 - y0) * m} h={h0 + (h1 - h0) * m} him={him} her={her} changedAt={changedAt}/>
);
// A spoken line in a bubble above one of the two: his on the left (ink), hers on the right (white).
export const Say: React.FC<{p: number; who: 'him' | 'her'; text: string; y: number; o?: number; size?: number; orange?: boolean}> = ({p, who, text, y, o = 1, size = 44, orange}) => {
  const left = who === 'him';
  return (
    <div style={{position: 'absolute', top: y, left: GRID.l, width: CW, display: 'flex', justifyContent: left ? 'flex-start' : 'flex-end', opacity: Math.min(p * 1.6, 1) * o,
      transform: `translateY(${(1 - Math.min(p, 1)) * 40}px) scale(${0.85 + 0.15 * Math.min(p, 1.05)})`, transformOrigin: left ? 'left bottom' : 'right bottom'}}>
      <div style={{maxWidth: 700, fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.2, letterSpacing: -0.5, padding: '22px 32px', borderRadius: 34,
        borderBottomLeftRadius: left ? 8 : 34, borderBottomRightRadius: left ? 34 : 8, background: orange ? C.orange : left ? C.ink : WHITE, color: orange || left ? WHITE : C.ink,
        boxShadow: SHADOW}}>{text}</div>
    </div>
  );
};
export const TopLabel: React.FC<{t: string; out?: number}> = ({t, out = 99999}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [out - 4, out + 4], [1, 0], CL);
  return <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2, opacity: o}}>{t}</div>;
};

// ---------------- the formula card ----------------
export type RowSpec = {label: string; value: string; sub?: string};
const PillTag: React.FC<{t: string; o?: number}> = ({t, o = 1}) => (
  <span style={{display: 'inline-block', marginLeft: 12, fontSize: 24, fontWeight: 700, color: WHITE, background: C.orange, borderRadius: 999, padding: '3px 14px',
    verticalAlign: 'middle', opacity: o, transform: `scale(${0.8 + 0.2 * o})`}}>{t}</span>
);
export const Row: React.FC<{n: number; r: RowSpec; p: number; hot?: boolean; first?: boolean; s?: number; tight?: boolean; tag?: string; tagO?: number; hint?: string; hintO?: number; ph?: string}> =
  ({n, r, p, hot, first, s = 1, tight, tag, tagO = 1, hint, hintO = 0, ph = 'Step'}) => (
  <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 22, padding: tight ? '12px 0' : '18px 0', minHeight: tight ? 88 : 120, boxSizing: 'border-box',
    borderTop: first ? 'none' : `2px solid ${DIV}`, opacity: s, transform: `translateX(${(1 - s) * 50}px)`}}>
    {hot && <div style={{position: 'absolute', left: -26, top: 10, bottom: 10, width: 6, borderRadius: 3, background: C.orange}}/>}
    <div style={{width: 52, height: 52, borderRadius: 26, flexShrink: 0, background: p > 0.5 ? (hot ? C.orange : C.ink) : WHITE, color: p > 0.5 ? WHITE : SOFT,
      border: p > 0.5 ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 26, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div style={{flex: 1, minWidth: 0}}>
      {p > 0 ? <>
        <div style={{fontSize: tight ? 27 : 30, fontWeight: 700, color: GREY, letterSpacing: 0.2}}>{r.label}{tag && tagO > 0 && <PillTag t={tag} o={Math.min(tagO, 1)}/>}</div>
        {p >= 1 && <div style={{fontSize: tight ? 38 : 46, fontWeight: 600, color: C.orange, letterSpacing: -0.8, lineHeight: 1.12}}>{r.value}</div>}
        {p >= 1 && r.sub && <div style={{fontSize: tight ? 28 : 30, fontWeight: 500, color: GREY, marginTop: 2}}>{r.sub}</div>}
      </> : <div style={{fontSize: tight ? 32 : 38, fontWeight: 600, color: SOFT}}>{ph} {n}{hint && hintO > 0 && <span style={{color: C.orange, opacity: Math.min(hintO, 1)}}> · {hint}</span>}</div>}
    </div>
  </div>
);
export const Formula: React.FC<{title: string; rows: RowSpec[]; fills: number[]; slots?: number[]; hot?: number; tight?: boolean; side?: string;
  tags?: (string | undefined)[]; tagO?: number[]; hints?: (string | undefined)[]; hintO?: number[]; ph?: string; children?: React.ReactNode}> =
  ({title, rows, fills, slots, hot = -1, tight, side, tags = [], tagO = [], hints = [], hintO = [], ph, children}) => (
  <Box w={CW} style={{padding: tight ? '22px 28px 20px' : '30px 30px 24px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6}}>
      <div style={{fontSize: tight ? 44 : 52, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>{title}</div>
      {side && <div style={{fontSize: 28, fontWeight: 600, color: GREY}}>{side}</div>}
    </div>
    {rows.map((r, i) => <Row key={r.label} n={i + 1} r={r} p={Math.min(fills[i] ?? 0, 1)} hot={hot === i} first={i === 0} s={Math.min(slots?.[i] ?? 1, 1)} tight={tight}
      tag={tags[i]} tagO={tagO[i] ?? 1} hint={hints[i]} hintO={hintO[i] ?? 0} ph={ph}/>)}
    {children}
  </Box>
);
// the black strip at the foot of a card (the plan, or "check tonight")
export const Strip: React.FC<{title: string; cells?: [string, string][]; p?: number; firstOrange?: boolean}> = ({title, cells, p = 1, firstOrange = true}) => (
  <div style={{marginTop: 10, padding: '14px 20px 16px', borderRadius: 20, background: C.ink, color: WHITE, opacity: Math.min(p * 1.6, 1)}}>
    <div style={{fontSize: 32, fontWeight: 600, lineHeight: 1.25}}>{title}</div>
    {cells && <div style={{display: 'flex', marginTop: 10, borderTop: `2px solid ${DARK_LINE}`, paddingTop: 10}}>
      {cells.map(([a, sub], i) => (
        <div key={i} style={{flex: 1, paddingLeft: i ? 16 : 0, borderLeft: i ? `2px solid ${DARK_LINE}` : 'none', marginLeft: i ? 16 : 0}}>
          <div style={{fontSize: 34, fontWeight: 700, color: i === 0 && firstOrange ? C.orange : WHITE, letterSpacing: -0.5, lineHeight: 1.15}}>{a}</div>
          <div style={{fontSize: 28, fontWeight: 500, color: DARK_SUB}}>{sub}</div>
        </div>))}
    </div>}
  </div>
);

// ---------------- evidence: a white panel with labelled bars ----------------
export type Bar = {label: string; text: string; v: number; p: number; hot?: boolean};
export const BarsCard: React.FC<{head: string; sub?: string; bars: Bar[]; max: number; foot?: string; footP?: number}> = ({head, sub, bars, max, foot, footP = 0}) => (
  <Box w={CW} style={{padding: '30px 30px 30px'}}>
    <div style={{fontSize: 42, fontWeight: 800, letterSpacing: -0.8, color: C.ink, lineHeight: 1.15}}>{head}</div>
    {sub && <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 4}}>{sub}</div>}
    <div style={{height: 2, background: DIV, margin: '20px 0 8px'}}/>
    {bars.map((b, i) => (
      <div key={b.label} style={{marginTop: i ? 24 : 10}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16}}>
          <span style={{flex: 1, fontSize: 32, fontWeight: 600, color: GREY, lineHeight: 1.2}}>{b.label}</span>
          <span style={{whiteSpace: 'nowrap', fontSize: 52, fontWeight: 700, letterSpacing: -1, color: b.hot ? C.orange : C.ink, opacity: Math.min(b.p * 1.6, 1)}}>{b.text}</span>
        </div>
        <div style={{height: 36, marginTop: 8, borderRadius: 12, background: ROW, overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${(b.v / max) * 100 * Math.min(b.p, 1)}%`, borderRadius: 10, background: b.hot ? C.orange : C.ink}}/>
        </div>
      </div>))}
    {foot && <div style={{marginTop: 24, padding: '16px 20px', borderRadius: 18, background: C.ink, color: WHITE, fontSize: 34, fontWeight: 700, opacity: Math.min(footP * 1.6, 1),
      transform: `scale(${0.92 + 0.08 * Math.min(footP, 1)})`, transformOrigin: 'left center'}}>{foot}</div>}
  </Box>
);
// a plain white panel with a small grey line, a big value and an optional sub line
export const Stat: React.FC<{label: string; value: string; sub?: string; orange?: boolean; big?: number}> = ({label, value, sub, orange, big = 64}) => (
  <div style={{flex: 1, background: WHITE, borderRadius: 26, padding: '22px 28px', boxShadow: SHADOW}}>
    <div style={{fontSize: 30, fontWeight: 600, color: GREY, lineHeight: 1.2}}>{label}</div>
    <div style={{fontSize: big, fontWeight: 700, letterSpacing: -1.5, color: orange ? C.orange : C.ink, lineHeight: 1.1}}>{value}</div>
    {sub && <div style={{fontSize: 30, fontWeight: 500, color: GREY}}>{sub}</div>}
  </div>
);
export const Note: React.FC<{title: string; sub?: string; p: number}> = ({title, sub, p}) => (
  <div style={{background: WHITE, borderRadius: 22, padding: '14px 22px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 24}px)`}}>
    <div style={{fontSize: 30, fontWeight: 700, color: C.ink}}>{title}</div>
    {sub && <div style={{fontSize: 26, fontWeight: 500, color: GREY}}>{sub}</div>}
  </div>
);
// gentle drift so a panel is never perfectly still (polish pass 2: "pretty static")
export const Float: React.FC<{amp?: number; period?: number; phase?: number; children: React.ReactNode}> = ({amp = 6, period = 70, phase = 0, children}) => {
  const f = useCurrentFrame();
  return <div style={{transform: `translateY(${Math.sin((f + phase) / period * 2 * Math.PI) * amp}px)`}}>{children}</div>;
};
export {sp, T, useCurrentFrame, interpolate, CL, ease, C, fontFamily, GRID};
export type {Word};
