// Shared Reel parts (house style, Srini 2026-11-29). Polish rules these parts enforce:
// - one card style: white card, label in grey caps, key number in ink or orange text; no tinted, orange-bordered boxes
// - everything sits on one grid: left edge 70, right edge 1010 (905 below y 1150, Instagram's UI), two columns 70-530 / 560-1010
// - no emoji anywhere: drawn shapes only; the tap is a ripple, not a hand
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame} from 'remotion';
import {C, CL, ease, fontFamily} from './kit';

export const FPS = 30;
export const T = (s: number) => Math.round(s * FPS);
export type Word = {w: string; s: number; e: number};
export const sp = (f: number, start: number, cfg = {damping: 14, stiffness: 160, mass: 0.7}) => spring({frame: f - start, fps: FPS, config: cfg});
export const timing = (W: Word[]) => ({at: (i: number) => T(W[i].s), end: T(W[W.length - 1].e + 1.6)});
export const usd = (n: number) => `${n < 0 ? '−' : ''}$${Math.abs(Math.round(n)).toLocaleString('en-US')}`;

export const GRID = {l: 70, r: 1010, rSafe: 905, colW: 460, col2: 550};

export const Headline: React.FC<{W: Word[]; groups: [number, number][]; hl: Set<number>; size?: number}> = ({W, groups, hl, size = 68}) => {
  const f = useCurrentFrame();
  const at = (i: number) => T(W[i].s);
  const gi = groups.findIndex(([a], j) => f >= (j === 0 ? 0 : at(a) - 3) && (j === groups.length - 1 || f < at(groups[j + 1][0]) - 3));
  if (gi < 0) return null;
  const [a, b] = groups[gi];
  const end = gi < groups.length - 1 ? at(groups[gi + 1][0]) - 3 : 99999;
  const out = interpolate(f, [end - 5, end], [0, 1], CL);
  return (
    <div style={{position: 'absolute', top: 300, left: 60, right: 60, display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
      gap: '6px 18px', opacity: 1 - out, filter: `blur(${out * 10}px)`, transform: `translateY(${-out * 30}px)`}}>
      {W.slice(a, b + 1).map((w, k) => {
        const i = a + k; const p = gi === 0 ? 1 : sp(f, at(i) - 3, {damping: 200, stiffness: 300, mass: 0.5});
        const h = interpolate(f, [at(i), at(i) + 7], [0, 1], {...CL, easing: ease});
        return (
          <span key={i} style={{position: 'relative', fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.15, color: C.ink, isolation: 'isolate',
            opacity: 0.15 + 0.85 * p, filter: `blur(${(1 - p) * 12}px)`, transform: `translateY(${(1 - p) * 26}px) scale(${0.92 + 0.08 * p})`,
            display: 'inline-block', padding: '0 6px'}}>
            {hl.has(i) && <span style={{position: 'absolute', inset: '4px -4px', borderRadius: 14, background: C.tint, border: `3px solid ${C.orange}`,
              transformOrigin: 'left center', transform: `scaleX(${h})`, zIndex: -1}}/>}
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

export const Frost: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, backdropFilter: 'blur(16px)',
      background: 'linear-gradient(180deg, rgba(249,245,239,0.9) 0%, rgba(249,245,239,0.9) 80%, rgba(0,0,0,0) 100%)',
      WebkitMaskImage: 'linear-gradient(180deg, #000 82%, transparent 100%)', maskImage: 'linear-gradient(180deg, #000 82%, transparent 100%)'}}/>
  </AbsoluteFill>
);

const shadow = '0 14px 34px rgba(60,30,10,0.13), 0 2px 6px rgba(60,30,10,0.06)';
export const Box: React.FC<{w: number; h?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({w, h, children, style}) => (
  <div style={{width: w, height: h, background: '#fff', borderRadius: 26, boxShadow: shadow, padding: '24px 28px', boxSizing: 'border-box',
    fontFamily, color: C.ink, overflow: 'hidden', ...style}}>{children}</div>
);
export const Cap: React.FC<{t: string; c?: string}> = ({t, c = C.grey}) => (
  <div style={{fontSize: 28, fontWeight: 800, letterSpacing: 1.6, color: c, textTransform: 'uppercase'}}>{t}</div>
);

// a stat card: caps label, big number, one sub line; `accent` paints the number orange and adds a thin left bar
export const Stat: React.FC<{label: string; value: string; sub?: string; w: number; accent?: boolean; size?: number; children?: React.ReactNode}> =
  ({label, value, sub, w, accent, size = 92, children}) => (
  <Box w={w} style={{position: 'relative', paddingLeft: accent ? 40 : 28}}>
    {accent && <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 10, background: C.orange}}/>}
    <Cap t={label} c={accent ? C.orange : C.grey}/>
    <div style={{fontSize: size, fontWeight: 800, letterSpacing: -3, lineHeight: 1.08, marginTop: 6, color: accent ? C.orange : C.ink, whiteSpace: 'nowrap'}}>{value}</div>
    {sub && <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 2}}>{sub}</div>}
    {children}
  </Box>
);

// pops in with a spring, rises from below
export const Pop: React.FC<{p: number; x: number; y: number; children: React.ReactNode; dy?: number}> = ({p, x, y, children, dy = 70}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * dy}px) scale(${0.85 + 0.15 * Math.min(p, 1.05)})`,
    transformOrigin: 'left top', filter: `blur(${Math.max(0, 1 - p) * 8}px)`}}>{children}</div>
);

// one pill style: ink with white text, or white with ink text; positioned by its left edge
export const Chip: React.FC<{p: number; t: string; x: number; y: number; dark?: boolean; size?: number; orange?: boolean}> = ({p, t, x, y, dark, size = 30, orange}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'left center'}}>
    <span style={{display: 'inline-block', fontFamily, fontWeight: 800, fontSize: size, whiteSpace: 'nowrap', borderRadius: 999, padding: '10px 24px',
      background: orange ? C.orange : dark ? C.ink : '#fff', color: orange || dark ? '#fff' : C.ink, boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>{t}</span>
  </div>
);

// a tap: a ring that shrinks onto the point, then a ripple
export const Tap: React.FC<{x: number; y: number; at: number}> = ({x, y, at}) => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [at - 12, at], [0, 1], {...CL, easing: ease});
  const rip = interpolate(f, [at, at + 14], [0, 1], CL);
  if (f < at - 12 || f > at + 16) return null;
  return (<>
    <div style={{position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, background: 'rgba(21,16,15,0.28)',
      border: '4px solid rgba(255,255,255,0.9)', transform: `scale(${1.6 - 0.6 * inP})`, opacity: f < at + 4 ? inP : 1 - rip}}/>
    <div style={{position: 'absolute', left: x - 40, top: y - 40, width: 80, height: 80, borderRadius: 40, border: `4px solid ${C.ink}`,
      transform: `scale(${1 + 1.2 * rip})`, opacity: f >= at ? 0.6 * (1 - rip) : 0}}/>
  </>);
};

// share sheet: slides up at `start`, Send is tapped at `tap`. Text wraps inside the card; nothing is allowed to overflow.
export const ShareSheet: React.FC<{start: number; tap: number; title: string; sub: string; thumbTop: string; thumbBottom: string;
  who: string; whoSub: string; initials: string; w?: number}> = ({start, tap, title, sub, thumbTop, thumbBottom, who, whoSub, initials, w = 940}) => {
  const f = useCurrentFrame();
  const sheet = sp(f, start, {damping: 15, stiffness: 140, mass: 0.8});
  const press = interpolate(f, [tap - 2, tap, tap + 5], [0, 1, 0], CL);
  const sent = f >= tap + 3;
  return (
    <div style={{position: 'absolute', left: GRID.l, top: 660, opacity: Math.min(sheet * 1.4, 1), transform: `translateY(${(1 - sheet) * 220}px)`}}>
      <Box w={w} style={{padding: '30px 32px'}}>
        <Cap t="Share"/>
        <div style={{display: 'flex', gap: 24, alignItems: 'center', marginTop: 20}}>
          <div style={{width: 130, height: 172, flexShrink: 0, borderRadius: 18, background: C.cream, border: `3px solid ${C.line}`, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', fontWeight: 800, gap: 4}}><div style={{fontSize: 30, color: C.grey}}>{thumbTop}</div><div style={{fontSize: 34, color: C.orange}}>{thumbBottom}</div></div>
          <div style={{minWidth: 0}}><div style={{fontSize: 38, fontWeight: 800, letterSpacing: -0.5, lineHeight: 1.15}}>{title}</div>
            <div style={{fontSize: 30, fontWeight: 700, color: C.grey, marginTop: 8}}>{sub}</div></div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 30, padding: '18px 20px', borderRadius: 22, background: '#F6F2ED'}}>
          <div style={{width: 68, height: 68, flexShrink: 0, borderRadius: 34, background: C.ink, color: '#fff', fontSize: 26, fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{initials}</div>
          <div style={{flex: 1, minWidth: 0}}><div style={{fontSize: 30, fontWeight: 800, lineHeight: 1.15}}>{who}</div>
            <div style={{fontSize: 28, fontWeight: 700, color: C.grey}}>{whoSub}</div></div>
          <div style={{flexShrink: 0, background: sent ? C.ink : C.orange, color: '#fff', fontSize: 30, fontWeight: 800, borderRadius: 999, padding: '16px 34px',
            transform: `scale(${1 - 0.08 * press})`}}>{sent ? 'Sent' : 'Send'}</div>
        </div>
      </Box>
      <Tap x={838 - (940 - w)} y={328} at={tap}/>
    </div>
  );
};

// headline groups from the words: one sentence per line group, split at a comma (or hard) when longer than `max` words
export const autoGroups = (W: Word[], max = 8): [number, number][] => {
  const out: [number, number][] = []; let a = 0;
  W.forEach((w, i) => {
    const end = /[.?!]["”]?$/.test(w.w) || i === W.length - 1;
    const comma = /[,:;]["”]?$/.test(w.w) && i - a + 1 >= 4;
    if (end || comma || i - a + 1 >= max) { out.push([a, i]); a = i + 1; }
  });
  return out;
};

// a chat bubble: dark for the person on screen, white for the other side
export const Bubble: React.FC<{p: number; text: string; dark?: boolean; w?: number; size?: number}> = ({p, text, dark, w = 560, size = 40}) => (
  <div style={{opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 50}px) scale(${0.8 + 0.2 * Math.min(p, 1.05)})`, transformOrigin: dark ? 'left bottom' : 'right bottom'}}>
    <div style={{maxWidth: w, display: 'inline-block', fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.2, letterSpacing: -0.5, padding: '22px 30px',
      borderRadius: 34, borderBottomLeftRadius: dark ? 8 : 34, borderBottomRightRadius: dark ? 34 : 8, background: dark ? C.ink : '#fff', color: dark ? '#fff' : C.ink,
      boxShadow: '0 10px 26px rgba(60,30,10,0.13)'}}>{text}</div>
  </div>
);

// a horizontal bar drawn to true scale: `value` of `max` fills `width`
export const BarRow: React.FC<{p: number; label: string; value: number; max: number; text: string; width?: number; hot?: boolean}> = ({p, label, value, max, text, width = 560, hot}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: Math.min(p * 2, 1)}}>
    <div style={{width: 250, fontSize: 28, fontWeight: 800, color: hot ? C.ink : C.grey, lineHeight: 1.15}}>{label}</div>
    <div style={{width, height: 58, position: 'relative'}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 58, borderRadius: 14, background: hot ? C.orange : C.ink, width: Math.max(14, width * value / max) * Math.min(p, 1)}}/>
    </div>
    <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -1, color: hot ? C.orange : C.ink, whiteSpace: 'nowrap', opacity: Math.min(p * 2, 1)}}>{text}</div>
  </div>
);
