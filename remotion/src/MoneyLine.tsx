// The Money Line, episode 1 (format test, Srini 2026-11-29): an animated call-in show. Two recurring host caricatures
// (Graham, jaded and British; Bree, upbeat and hunting for the fix) lip-synced by Runway from one voice track each
// (public/ml1_graham.mp4, public/ml1_bree.mp4, silent while others talk, same length as the episode). The caller is a
// voice only (a phone-line strip with live captions). Audio: public/ml1.wav from pipeline/mix_dialogue.py.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, Img} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Box, Cap, FPS, T, sp, usd} from './reelkit';
import RAW from './words_ml1.json';

type DW = {w: string; s: number; e: number; who: 'graham' | 'bree' | 'jess'; line: number};
const W = RAW as DW[];
const LINES: DW[][] = [];
W.forEach(w => { (LINES[w.line] = LINES[w.line] || []).push(w); });
const at = (line: number, k = 0) => T(LINES[line][k].s);
const lineEnd = (line: number) => T(LINES[line][LINES[line].length - 1].e);
export const END_ML1 = T(W[W.length - 1].e + 1.6);

// short shouts the full-length lip-sync missed were re-synced as 2 s patches (measured mouth motion, 2026-11-29)
// lines re-lip-synced as isolated clips (Srini preferred them on all six Graham windows, 2026-11-30); Bree's 28.9 s shout too
const PATCHES: {who: string; from: number; len: number; src: string; trim: number}[] = [
  {who: 'bree', from: T(27.9), len: T(2.0), src: 'ml1p2_bree.mp4', trim: 0},
  {who: 'graham', from: T(7.3), len: T(1.9), src: 'ml1gp_graham.mp4', trim: T(0.0)},
  {who: 'graham', from: T(9.7), len: T(3.2), src: 'ml1gp_graham.mp4', trim: T(2.9)},
  {who: 'graham', from: T(18.0), len: T(7.0), src: 'ml1gp_graham.mp4', trim: T(7.1)},
  {who: 'graham', from: T(26.3), len: T(10.2), src: 'ml1gp_graham.mp4', trim: T(15.1)},
  {who: 'graham', from: T(43.4), len: T(2.3), src: 'ml1gp_graham.mp4', trim: T(26.3)},
  {who: 'graham', from: T(56.7), len: T(1.64), src: 'ml1gp_graham.mp4', trim: T(29.6)}];
const TAILF = T(58.34); // from Graham's rewritten verdict (Srini, 2026-11-30) to the end: public/ml1end_<who>.mp4
const NAME = {graham: 'GRAHAM', bree: 'BREE', jess: 'CALLER · JESS'};
const HOOK_UNTIL = at(2) - 4;

// the line being spoken (or the last one) at frame f
const current = (f: number) => {
  let li = 0;
  for (let i = 0; i < LINES.length; i++) if (f >= at(i) - 3) li = i;
  return li;
};
const speaking = (f: number, who: string) => LINES.some((L, i) => L[0].who === who && f >= at(i) - 2 && f <= lineEnd(i) + 4);

// caption chunks: split a line at sentence ends, and keep each chunk to 9 words
const chunks = (L: DW[]) => {
  const out: DW[][] = []; let cur: DW[] = [];
  L.forEach((w, k) => { cur.push(w); if (/[.?!]$/.test(w.w) || cur.length >= 9 || k === L.length - 1) { out.push(cur); cur = []; } });
  return out;
};

const Caption: React.FC<{who: 'host' | 'jess'; size: number; color: string; dim: string}> = ({who, size, color, dim}) => {
  const f = useCurrentFrame();
  const li = current(f); const L = LINES[li];
  const isJess = L[0].who === 'jess';
  if ((who === 'jess') !== isJess) return null;
  if (f > lineEnd(li) + 20) return null;
  const ch = chunks(L).find(c => f <= T(c[c.length - 1].e) + 6) || chunks(L)[chunks(L).length - 1];
  return (
    <div style={{display: 'flex', flexWrap: 'wrap', gap: '4px 14px'}}>
      {ch.map((w, k) => {
        const on = f >= T(w.s) - 1;
        return <span key={k} style={{fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.15, color: on ? color : dim,
          transition: 'none'}}>{w.w}</span>;
      })}
    </div>
  );
};

const HostTile: React.FC<{who: 'graham' | 'bree'; x: number}> = ({who, x}) => {
  const f = useCurrentFrame();
  const on = speaking(f, who);
  const k = interpolate(f, [0, 8], [0, 1], CL);
  const pulse = on ? 1 : 0;
  const shake = who === 'graham' && f >= at(8, 0) && f < at(8, 3) ? Math.sin(f * 2.1) * 7 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: 580, width: 455, height: 455, borderRadius: 30, overflow: 'hidden',
      boxShadow: on ? `0 0 0 7px ${C.orange}, 0 24px 50px rgba(60,30,10,0.28)` : '0 18px 40px rgba(60,30,10,0.18)',
      transform: `scale(${0.98 + 0.03 * pulse}) translateY(${(1 - k) * 40}px) translateX(${shake}px)`, opacity: k}}>
      {(() => { const pt = PATCHES.find(q => q.who === who && f >= q.from && f < q.from + q.len);
        return pt ? <Sequence from={pt.from}><OffthreadVideo src={staticFile(pt.src)} trimBefore={pt.trim} muted style={{width: '100%', height: '100%', objectFit: 'cover',
        filter: on ? 'none' : 'brightness(0.82) saturate(0.85)'}}/></Sequence> : null; })()}
      {PATCHES.some(q => q.who === who && f >= q.from && f < q.from + q.len) ? null : f < TAILF ? <OffthreadVideo src={staticFile(`ml1_${who}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover',
        filter: on ? 'none' : 'brightness(0.82) saturate(0.85)'}}/> :
        <Sequence from={TAILF}><OffthreadVideo src={staticFile(`ml1end_${who}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover',
        filter: on ? 'none' : 'brightness(0.82) saturate(0.85)'}}/></Sequence>}
      <div style={{position: 'absolute', left: 18, bottom: 18, background: on ? C.orange : 'rgba(21,16,15,0.78)', color: '#fff',
        fontFamily, fontWeight: 800, fontSize: 24, letterSpacing: 1.5, padding: '8px 16px', borderRadius: 999}}>{NAME[who]}</div>
    </div>
  );
};

const Phone: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path fill="#fff" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>
);

const CallerStrip: React.FC = () => {
  const f = useCurrentFrame();
  const on = speaking(f, 'jess');
  const k = sp(f, at(1) - 10);
  return (
    <div style={{position: 'absolute', left: 70, top: 1056, width: 940, height: 104, borderRadius: 26, background: C.ink, display: 'flex',
      alignItems: 'center', gap: 20, padding: '0 22px', boxSizing: 'border-box', opacity: k, transform: `translateY(${(1 - k) * 30}px)`}}>
      <div style={{width: 64, height: 64, borderRadius: 32, background: on ? C.orange : '#3a302d', display: 'flex', alignItems: 'center',
        justifyContent: 'center', flexShrink: 0}}><Phone size={34}/></div>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontFamily, fontWeight: 800, fontSize: 18, letterSpacing: 1.6, color: on ? C.orange : '#9c918b'}}>CALLER · JESS · LINE 1</div>
        <div style={{marginTop: 2, height: 46, overflow: 'hidden'}}>
          {on ? <Caption who="jess" size={34} color="#fff" dim="#6f6460"/> :
            <div style={{display: 'flex', gap: 5, alignItems: 'center', height: 40}}>
              {Array.from({length: 34}).map((_, i) => <div key={i} style={{width: 6, height: 6, borderRadius: 3, background: '#4a3f3b'}}/>)}
            </div>}
        </div>
      </div>
      {on && <div style={{display: 'flex', gap: 5, alignItems: 'center', height: 60}}>
        {Array.from({length: 6}).map((_, i) => <div key={i} style={{width: 7, borderRadius: 4, background: C.orange,
          height: 14 + 34 * Math.abs(Math.sin(f / 3.1 + i * 1.3))}}/>)}
      </div>}
    </div>
  );
};

// ---------- the panel under the caller strip (x 70-905, y 1188-1640) ----------
const PANEL = {x: 70, y: 1188, w: 835, h: 452};
const Row: React.FC<{t: string; v: string; at: number; orange?: boolean; bold?: boolean; line?: boolean}> = ({t, v, at: a, orange, bold, line}) => {
  const f = useCurrentFrame(); const p = sp(f, a);
  if (f < a) return <div style={{height: 39}}/>;
  return (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', height: 39, opacity: p,
      transform: `translateX(${(1 - p) * 40}px)`, borderTop: line ? `2px solid ${C.line}` : 'none', paddingTop: line ? 4 : 0,
      fontFamily, fontSize: bold ? 31 : 28, fontWeight: bold ? 800 : 700, color: orange ? C.orange : C.ink}}>
      <span>{t}</span><span style={{fontVariantNumeric: 'tabular-nums'}}>{v}</span>
    </div>
  );
};

const Ledger: React.FC = () => {
  const f = useCurrentFrame();
  const show = interpolate(f, [0, 8], [0, 1], {...CL, easing: ease});
  const out = interpolate(f, [at(13) - 8, at(13)], [0, 1], CL);
  if (out >= 1) return null;
  return (
    <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, opacity: show * (1 - out), transform: `translateY(${(1 - show) * 40}px)`}}>
      <Box w={PANEL.w} h={PANEL.h} style={{padding: '16px 28px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2}}>
          <Cap t="Jess's month"/>
          <div style={{fontFamily, fontWeight: 800, fontSize: 30}}>Take-home {usd(12000)}</div>
        </div>
        <Row t="Household income: $210K a year" v="" at={0}/>
        <Row t="Mortgage + tax ($800K house)" v={usd(-4850)} at={at(7, 1)}/>
        <Row t="Daycare" v={usd(-1800)} at={at(7, 7)}/>
        <Row t="Two car payments" v={usd(-1100)} at={at(7, 9)}/>
        <Row t="Student loans" v={usd(-700)} at={at(7, 12)}/>
        <Row t="Utilities + insurance" v={usd(-650)} at={at(8, 0)}/>
        <Row t="Fixed bills" v={usd(9100)} at={at(8, 3)} bold line/>
        <Row t="+ a second daycare" v={usd(-1800)} at={at(12, 1)} orange/>
        <Row t="Left for food + everything" v={usd(1100)} at={at(12, 7)} bold orange line/>
      </Box>
    </div>
  );
};

// the overlap: two daycare bars on one timeline, Dec -> Sept -> Sept
const Overlap: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(13); const show = sp(f, a);
  const out = interpolate(f, [at(19) - 8, at(19)], [0, 1], CL);
  if (f < a - 2 || out >= 1) return null;
  const X0 = 30, X1 = 300, X2 = 640, X3 = 780; // now, Sept, next Sept, after
  const grow = (s: number) => interpolate(f, [s, s + 18], [0, 1], {...CL, easing: ease});
  const ov = grow(at(13, 20));
  const car = sp(f, at(15, 2)); const short = sp(f, at(15, 11)); const tot = sp(f, at(15, 17)); const save = sp(f, at(15, 19));
  return (
    <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, opacity: show * (1 - out), transform: `translateY(${(1 - show) * 40}px)`}}>
      <Box w={PANEL.w} h={PANEL.h} style={{padding: '18px 28px', position: 'relative'}}>
        <Cap t="Two daycares overlap"/>
        <div style={{position: 'relative', height: 186, marginTop: 2, fontFamily}}>
          {/* save-first window */}
          <div style={{position: 'absolute', left: X0, top: 0, width: (X1 - X0) * save, height: 170, background: C.tint, borderRadius: 12}}/>
          {save > 0.05 && <div style={{position: 'absolute', left: X0 + 10, top: 6, fontSize: 22, fontWeight: 800, color: C.orange, opacity: save}}>SAVE FIRST · 9 MONTHS</div>}
          {/* overlap window */}
          <div style={{position: 'absolute', left: X1, top: 0, width: (X2 - X1) * ov, height: 170, background: '#FBEFE8', border: ov > 0 ? `3px solid ${C.orange}` : 'none', borderRadius: 12, boxSizing: 'border-box'}}/>
          {ov > 0.6 && <div style={{position: 'absolute', left: X1 + 12, top: 6, fontSize: 22, fontWeight: 800, color: C.orange}}>OVERLAP · 12 MONTHS</div>}
          {/* bars */}
          <div style={{position: 'absolute', left: X0, top: 50, width: (X2 - X0) * grow(a + 4), height: 40, background: C.ink, borderRadius: 10,
            color: '#fff', fontSize: 21, fontWeight: 800, display: 'flex', alignItems: 'center', paddingLeft: 12, boxSizing: 'border-box', overflow: 'hidden', whiteSpace: 'nowrap'}}>Daycare 1 · oldest, ends at kindergarten</div>
          <div style={{position: 'absolute', left: X1, top: 104, width: (X3 - X1) * grow(a + 12), height: 40, background: C.orange, borderRadius: 10,
            color: '#fff', fontSize: 21, fontWeight: 800, display: 'flex', alignItems: 'center', paddingLeft: 12, boxSizing: 'border-box', overflow: 'hidden', whiteSpace: 'nowrap'}}>Daycare 2 · baby</div>
          {/* axis */}
          {[[X0, 'Now'], [X1, 'Sept'], [X2, 'Next Sept']].map(([x, t], i) => (
            <div key={i} style={{position: 'absolute', left: x as number, top: 168, fontSize: 19, fontWeight: 700, color: C.grey, whiteSpace: 'nowrap'}}>{t}</div>
          ))}
        </div>
        <div style={{display: 'flex', gap: 10, marginTop: 8, fontFamily, fontSize: 24, fontWeight: 700, flexWrap: 'wrap'}}>
          <div style={{opacity: car, transform: `scale(${0.9 + 0.1 * car})`, background: C.cream, borderRadius: 999, padding: '7px 16px'}}>Car paid off in March: +$550</div>
          <div style={{opacity: short, transform: `scale(${0.9 + 0.1 * short})`, background: C.cream, borderRadius: 999, padding: '7px 16px'}}>$1,650 left vs usual $2,200 for food + everything</div>
        </div>
        <div style={{marginTop: 8, fontFamily, fontWeight: 800, fontSize: 40, letterSpacing: -1, opacity: tot, color: C.ink}}>
          $550 short × 12 = <span style={{color: C.orange}}>$6,600</span>
        </div>
        <div style={{marginTop: 2, fontFamily, fontWeight: 700, fontSize: 23, color: C.grey, opacity: save, lineHeight: 1.25}}>
          Saving $700/mo now, $1,250 from April: ~$9,000 by Sept
        </div>
      </Box>
    </div>
  );
};

const Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(19); const show = sp(f, a);
  const out = interpolate(f, [at(20) - 8, at(20)], [0, 1], CL);
  if (f < a - 2 || out >= 1) return null;
  const l1 = sp(f, at(19, 2)), l2 = sp(f, at(19, 7)), l3 = sp(f, at(19, 12)), l4 = sp(f, at(19, 19));
  return (
    <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, opacity: show * (1 - out)}}>
      <Box w={PANEL.w} h={PANEL.h} style={{padding: '28px 34px'}}>
        <Cap t="Graham's verdict"/>
        <div style={{fontFamily, fontWeight: 800, fontSize: 48, lineHeight: 1.18, letterSpacing: -1, marginTop: 14}}>
          <div style={{opacity: l1, color: C.grey, textDecoration: 'line-through', textDecorationThickness: 4}}>Not a daycare problem.</div>
          <div style={{opacity: l2}}>You can't afford the <span style={{color: C.orange}}>house</span>.</div>
          <div style={{opacity: l3, fontSize: 38, color: C.grey, marginTop: 10}}>The plan gets you through the year.</div>
          <div style={{opacity: l4, fontSize: 38, marginTop: 4}}>The <span style={{color: C.orange}}>house</span> is the real fix.</div>
        </div>
      </Box>
    </div>
  );
};

const Test: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(20); const show = sp(f, a);
  const out = interpolate(f, [at(21) - 6, at(21)], [0, 1], CL);
  if (f < a - 2 || out >= 1) return null;
  const steps: [string, number][] = [['Take-home minus every fixed bill', at(20, 3)], ['Count the months the new cost overlaps', at(20, 8)], ['Save the gap first', at(20, 12)]];
  return (
    <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, opacity: show * (1 - out), transform: `translateY(${(1 - show) * 40}px)`}}>
      <Box w={PANEL.w} h={PANEL.h} style={{padding: '26px 32px'}}>
        <Cap t="The overlap test" c={C.orange}/>
        {steps.map(([t, s], i) => {
          const p = sp(f, s);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 26, opacity: f < s ? 0.18 : p, fontFamily}}>
              <div style={{width: 64, height: 64, borderRadius: 32, background: f < s ? C.muted : C.orange, color: '#fff', fontSize: 34, fontWeight: 800,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
              <div style={{fontSize: 38, fontWeight: 800, lineHeight: 1.15}}>{t}</div>
            </div>
          );
        })}
      </Box>
    </div>
  );
};

// comedic punctuation: a speech bubble pops from WHOEVER said the line (inside their tile, or above the caller strip
// for Jess), so a shout of "GRAHAM!" visibly comes from Bree. Holds ~1.3 s.
const REACT: [number, number, string, boolean][] = [
  [5, 0, 'GRAHAM!', true], [9, 3, "We don't eat bananas!", false], [11, 0, 'GRAHAM!', true],
  [12, 21, 'Hostage situation.', true], [14, 2, '12 months of beans.', false],
  [17, 1, "You won't.", false], [18, 1, 'THEY WILL!', true], [19, 29, 'Next caller.', false],
  [22, 0, "Please don't call back.", false], [23, 0, 'GRAHAM!', true],
];
const SPOT = {graham: {x: 92, y: 600, tail: 'left'}, bree: {x: 577, y: 600, tail: 'left'}, jess: {x: 150, y: 960, tail: 'down'}} as const;
const Reactions: React.FC = () => {
  const f = useCurrentFrame();
  return <>{REACT.map(([li, k, t, hot], i) => {
    const a = at(li, k); if (f < a || f > a + 40) return null;
    const who = LINES[li][0].who; const pos = SPOT[who];
    const p = sp(f, a, {damping: 9, stiffness: 220, mass: 0.6}); const out = interpolate(f, [a + 32, a + 40], [0, 1], CL);
    const bg = hot ? C.orange : C.ink; const rot = who === 'bree' ? 3 : -3;
    return (
      <div key={i} style={{position: 'absolute', left: pos.x, top: pos.y, zIndex: 5, opacity: 1 - out,
        transform: `rotate(${rot}deg) scale(${0.4 + 0.6 * p})`, transformOrigin: pos.tail === 'down' ? '30px 100%' : '20px 100%'}}>
        <div style={{background: bg, color: '#fff', fontFamily, fontWeight: 800, fontSize: 38, padding: '12px 24px', borderRadius: 22,
          boxShadow: '0 12px 30px rgba(0,0,0,0.3)', whiteSpace: 'nowrap', position: 'relative'}}>
          {t}
          <div style={{position: 'absolute', left: 26, bottom: -16, width: 0, height: 0, borderLeft: '14px solid transparent',
            borderRight: '14px solid transparent', borderTop: `18px solid ${bg}`}}/>
        </div>
      </div>
    );
  })}</>;
};

const SignOff: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(21); if (f < a - 2) return null;
  const p = sp(f, a); const q = sp(f, at(21, 3)); const c = sp(f, at(22, 0));
  return (
    <div style={{position: 'absolute', left: PANEL.x, top: PANEL.y, opacity: p, transform: `scale(${0.94 + 0.06 * p})`}}>
      <div style={{width: PANEL.w, height: PANEL.h, borderRadius: 26, background: C.ink, color: '#fff', fontFamily, padding: '34px 38px',
        boxSizing: 'border-box', boxShadow: '0 18px 40px rgba(60,30,10,0.3)'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, fontWeight: 800, fontSize: 30, letterSpacing: 2}}>
          <div style={{width: 18, height: 18, borderRadius: 9, background: C.orange}}/>THE MONEY LINE
        </div>
        <div style={{fontWeight: 800, fontSize: 70, lineHeight: 1.05, letterSpacing: -2, marginTop: 22, opacity: q}}>
          Thanks for<br/>calling<span style={{color: C.orange}}>.</span>
        </div>
        <div style={{fontWeight: 700, fontSize: 32, color: '#c9bfb9', marginTop: 26, opacity: c, lineHeight: 1.3}}>
          Want your money on the show?<br/>Comment <span style={{color: '#fff', fontWeight: 800}}>CALL</span>.
        </div>
      </div>
    </div>
  );
};

const Bug: React.FC = () => (
  <div style={{position: 'absolute', left: 70, top: 262, display: 'flex', alignItems: 'center', gap: 14, fontFamily}}>
    <div style={{background: C.ink, color: '#fff', borderRadius: 999, padding: '10px 20px', fontWeight: 800, fontSize: 26, letterSpacing: 1.5,
      display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: 14, height: 14, borderRadius: 7, background: C.orange}}/>THE MONEY LINE
    </div>
    <div style={{fontWeight: 800, fontSize: 22, color: C.grey, letterSpacing: 1.4}}>EP. 1 · ILLUSTRATIVE EXAMPLE</div>
  </div>
);

const Top: React.FC = () => {
  const f = useCurrentFrame();
  const hookOut = interpolate(f, [HOOK_UNTIL - 6, HOOK_UNTIL], [0, 1], CL);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 338, height: 222}}>
      {hookOut < 1 && <div style={{position: 'absolute', inset: 0, opacity: 1 - hookOut, fontFamily, fontWeight: 800, fontSize: 64, lineHeight: 1.1, letterSpacing: -1.5}}>
        They make <span style={{color: C.orange}}>$210K</span>.<br/>Can they afford a <span style={{color: C.orange}}>second kid</span>?
      </div>}
      {f >= HOOK_UNTIL && (() => {
        const li = current(f); const who = LINES[li][0].who;
        if (who === 'jess') return null;
        return (
          <div style={{position: 'absolute', inset: 0}}>
            <div style={{fontFamily, fontWeight: 800, fontSize: 22, letterSpacing: 1.6, color: C.orange, marginBottom: 6}}>{NAME[who]}</div>
            <Caption who="host" size={54} color={C.ink} dim="#CFC6BD"/>
          </div>
        );
      })()}
    </div>
  );
};

export const MoneyLine: React.FC = () => (
  <AbsoluteFill>
    <Background/>
    <Bug/>
    <Top/>
    <HostTile who="graham" x={70}/>
    <HostTile who="bree" x={555}/>
    <Reactions/>
    <CallerStrip/>
    <Ledger/>
    <Overlap/>
    <Verdict/>
    <Test/>
    <SignOff/>
    <Audio src={staticFile('ml1.wav')}/>
  </AbsoluteFill>
);

// designed cover: hook + the two hosts + the result, inside y 300-1600
export const MoneyLineCover: React.FC = () => (
  <AbsoluteFill>
    <Background/>
    <Bug/>
    <div style={{position: 'absolute', left: 70, right: 70, top: 360, fontFamily, fontWeight: 800, fontSize: 84, lineHeight: 1.06, letterSpacing: -2.5}}>
      They make <span style={{color: C.orange}}>$210K</span>.<br/>Can they afford a <span style={{color: C.orange}}>second kid</span>?
    </div>
    {(['graham', 'bree'] as const).map((w, i) => (
      <div key={w} style={{position: 'absolute', left: 70 + i * 485, top: 690, width: 455, height: 455, borderRadius: 30, overflow: 'hidden',
        boxShadow: '0 18px 40px rgba(60,30,10,0.2)'}}>
        <Img src={staticFile(`ml1_${w}.png`)} style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
        <div style={{position: 'absolute', left: 18, bottom: 18, background: 'rgba(21,16,15,0.78)', color: '#fff', fontFamily, fontWeight: 800,
          fontSize: 24, letterSpacing: 1.5, padding: '8px 16px', borderRadius: 999}}>{NAME[w]}</div>
      </div>
    ))}
    <div style={{position: 'absolute', left: 70, top: 1190}}>
      <Box w={835} style={{padding: '24px 30px'}}>
        <Cap t="After a second daycare"/>
        <div style={{fontFamily, fontWeight: 800, fontSize: 64, letterSpacing: -2, color: C.orange, marginTop: 6}}>$1,100 left</div>
        <div style={{fontFamily, fontWeight: 700, fontSize: 30, color: C.grey}}>for food and everything else, for four</div>
      </Box>
    </div>
  </AbsoluteFill>
);

export const _FPS = FPS;
