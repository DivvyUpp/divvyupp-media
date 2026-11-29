// Study Reel S17, "the ostrich effect" (2026-11-29-s17-ostrich), rebuilt in the Founder-series Remotion house style
// (Srini, 2026-11-29). Same script and figures as the study bank row: Sicherman, Loewenstein, Seppi & Utkus, Review of
// Financial Studies 2016; Vanguard data, 1.1 million investors, logins fell 9.5% after market declines.
import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, Easing, Sequence} from 'remotion';
import {Background, Card, Label, C, CL, ease, fontFamily} from './kit';
import {Scene, Pill, Person, Notice} from './S10Person';
import wordsJson from './words_s17o.json';

const FPS = 30;
const T = (s: number) => Math.round(s * FPS);
const W = wordsJson as {w: string; s: number; e: number}[];
const at = (i: number) => T(W[i].s);
const sp = (f: number, start: number, cfg = {damping: 14, stiffness: 160, mass: 0.7}) => spring({frame: f - start, fps: FPS, config: cfg});
export const END_S17O = T(W[W.length - 1].e + 1.6);
const S2 = at(11) - 6, S3 = at(30) - 6, S4 = at(45) - 6, S5 = at(59) - 6;

const GROUPS: [number, number][] = [[0, 10], [11, 13], [14, 23], [24, 29], [30, 39], [40, 44], [45, 54], [55, 58], [59, 69]];
const HL = new Set([9, 10, 13, 18, 19, 22, 28, 29, 39, 43, 44, 48, 49, 55, 58, 65, 66]);
const Headline: React.FC = () => {
  const f = useCurrentFrame();
  const gi = GROUPS.findIndex(([a], j) => f >= (j === 0 ? 0 : at(a) - 3) && (j === GROUPS.length - 1 || f < at(GROUPS[j + 1][0]) - 3));
  if (gi < 0) return null;
  const [a, b] = GROUPS[gi];
  const end = gi < GROUPS.length - 1 ? at(GROUPS[gi + 1][0]) - 3 : 99999;
  const out = interpolate(f, [end - 5, end], [0, 1], CL);
  return (
    <div style={{position: 'absolute', top: 300, left: 60, right: 60, display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
      gap: '6px 18px', opacity: 1 - out, filter: `blur(${out * 10}px)`, transform: `translateY(${-out * 30}px)`}}>
      {W.slice(a, b + 1).map((w, k) => {
        const i = a + k; const p = gi === 0 ? 1 : sp(f, at(i) - 3, {damping: 200, stiffness: 300, mass: 0.5});
        const h = interpolate(f, [at(i), at(i) + 7], [0, 1], {...CL, easing: ease});
        const hl = HL.has(i);
        return (
          <span key={i} style={{position: 'relative', fontFamily, fontWeight: 800, fontSize: 70, lineHeight: 1.15, color: C.ink, isolation: 'isolate',
            opacity: 0.15 + 0.85 * p, filter: `blur(${(1 - p) * 12}px)`, transform: `translateY(${(1 - p) * 26}px) scale(${0.92 + 0.08 * p})`,
            display: 'inline-block', padding: '0 6px'}}>
            {hl && <span style={{position: 'absolute', inset: '4px -4px', borderRadius: 14, background: C.tint, border: `3px solid ${C.orange}`,
              transformOrigin: 'left center', transform: `scaleX(${h})`, zIndex: -1}}/>}
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

// a tiny balance sparkline that draws itself; dir 1 = up, -1 = down
const Spark: React.FC<{u: number; dir: number; col: string; w?: number; h?: number}> = ({u, dir, col, w = 300, h = 110}) => {
  const pts = Array.from({length: 31}, (_, k) => k / 30).filter(x => x <= u)
    .map(x => `${x * w},${h / 2 - dir * (x - 0.5) * h * 0.9 + 6 * Math.sin(x * 15)}`).join(' ');
  return <svg width={w} height={h} style={{overflow: 'visible'}}>{u > 0 && <polyline points={pts} fill="none" stroke={col} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"/>}</svg>;
};

// a banking-app balance card
const Balance: React.FC<{p: number; u: number; dir: number; label: string; tone: string; width?: number}> = ({p, u, dir, label, tone, width = 460}) => (
  <div style={{opacity: Math.min(p * 1.5, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 120}px) scale(${0.85 + 0.15 * p})`, filter: `blur(${Math.max(0, 1 - p) * 8}px)`}}>
    <Card w={width} h={300} style={{padding: 28, position: 'relative'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <Label t="Checking"/><span style={{fontSize: 26, fontWeight: 800, color: tone}}>{label}</span></div>
      <div style={{height: 22, width: 230, borderRadius: 11, background: C.line, marginTop: 20}}/>
      <div style={{position: 'absolute', left: 28, bottom: 26}}><Spark u={u} dir={dir} col={tone} w={width - 70}/></div>
    </Card>
  </div>
);

// ---------------- scene 1: the hook ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const cam = interpolate(f, [0, S2], [1, 1.07], CL);
  const card = sp(f, at(2) - 4, {damping: 12, stiffness: 160, mass: 0.7});
  const line = interpolate(f, [at(3), at(7)], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const bubble = sp(f, at(5) - 2, {damping: 11, stiffness: 200, mass: 0.6});
  const eye = sp(f, at(7), {damping: 9, stiffness: 240, mass: 0.5});
  const good = sp(f, at(9), {damping: 9, stiffness: 220, mass: 0.6});
  const notif = sp(f, 6, {damping: 12, stiffness: 170, mass: 0.6});
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 70%'}}>
      <div style={{position: 'absolute', left: 120, top: 640}}><Notice p={notif} icon="💰" title="Payday deposit" sub="just now" tone={C.tint}/></div>
      <div style={{position: 'absolute', left: 500, top: 810}}><Balance p={card} u={line} dir={1} label="▲ up" tone={C.orange}/></div>
      <div style={{position: 'absolute', left: 470, top: 1140, transform: `scale(${0.6 + 0.4 * Math.min(bubble, 1.05)})`, transformOrigin: 'left bottom', opacity: Math.min(bubble * 1.6, 1)}}>
        <div style={{background: '#fff', borderRadius: 28, padding: '18px 28px', fontSize: 36, fontWeight: 800, boxShadow: '0 12px 30px rgba(60,30,10,0.16)'}}>Payday! Let me look.</div></div>
      <div style={{position: 'absolute', left: 140, top: 1110}}><Person who="him" mood="happy" h={440} from={1}/></div>
      <div style={{position: 'absolute', left: 390, top: 1060, fontSize: 70, opacity: Math.min(eye * 1.6, 1), transform: `scale(${eye}) rotate(${(1 - Math.min(eye, 1)) * -30}deg)`}}>👀</div>
      <div style={{position: 'absolute', left: 760, top: 1300}}><Pill p={good} text="✓ good news" bg={C.ink} size={34}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the study ----------------
const N = 96;
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const Study: React.FC = () => {
  const f = useCurrentFrame();
  // "He's not alone": one figure, then a crowd ripples out from the middle
  const crowd = interpolate(f, [at(12), at(13) + 14], [0, 1], {...CL, easing: ease});
  const toCharts = interpolate(f, [at(14) - 4, at(14) + 10], [0, 1], {...CL, easing: ease});
  const count = interpolate(f, [at(17), at(19) + 4], [0, 1.1], {...CL, easing: ease});
  const mkt = sp(f, at(14), {damping: 15, stiffness: 140, mass: 0.8});
  const drop = interpolate(f, [at(15), at(16) + 10], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const bars = sp(f, at(20) - 2, {damping: 15, stiffness: 140, mass: 0.8});
  const shrink = interpolate(f, [at(21), at(22) + 8], [0, 1], {...CL, easing: ease});
  const pct = sp(f, at(22), {damping: 10, stiffness: 180, mass: 0.6});
  const ostrich = sp(f, at(28) - 2, {damping: 11, stiffness: 170, mass: 0.7});
  const toOstrich = interpolate(f, [at(24) - 2, at(24) + 10], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      {/* the crowd */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - toCharts, filter: `blur(${toCharts * 10}px)`, transform: `scale(${1 - 0.1 * toCharts})`}}>
        {Array.from({length: N}, (_, i) => {
          const col = i % 12, row = Math.floor(i / 12); const x = 120 + col * 76, y = 720 + row * 92;
          const d = Math.hypot(col - 5.5, row - 3.5) / 7; const p = i === 41 ? 1 : interpolate(crowd, [d * 0.8, d * 0.8 + 0.2], [0, 1], CL);
          return <svg key={i} width={58} height={58} viewBox="0 0 40 40" style={{position: 'absolute', left: x, top: y, opacity: p, transform: `scale(${0.4 + 0.6 * p})`}}>
            <circle cx="20" cy="13" r="8" fill={i === 41 ? C.orange : C.muted}/><path d="M5 38c0-9 7-15 15-15s15 6 15 15z" fill={i === 41 ? C.orange : C.muted}/></svg>;
        })}
      </div>
      {/* market drop + logins */}
      <div style={{position: 'absolute', inset: 0, opacity: toCharts * (1 - toOstrich), transform: `translateY(${-toOstrich * 120}px)`, filter: `blur(${toOstrich * 10}px)`}}>
        <div style={{position: 'absolute', left: 90, top: 640, opacity: Math.min(mkt * 1.4, 1), transform: `translateY(${(1 - mkt) * 120}px)`}}>
          <Card w={420} h={300} style={{padding: 26, position: 'relative'}}>
            <Label t="Markets"/>
            <div style={{fontSize: 44, fontWeight: 800, color: C.orange, marginTop: 8, opacity: drop}}>▼ dropped</div>
            <div style={{position: 'absolute', left: 26, bottom: 26}}><Spark u={drop} dir={-1} col={C.orange} w={360} h={120}/></div>
          </Card>
        </div>
        <div style={{position: 'absolute', left: 540, top: 640, opacity: Math.min(sp(f, at(17)) * 1.4, 1)}}>
          <Card w={450} h={300} style={{padding: 26, textAlign: 'center'}}>
            <Label t="Vanguard data"/>
            <div style={{fontSize: 96, fontWeight: 800, letterSpacing: -3, marginTop: 14, filter: `blur(${Math.max(0, 1.1 - count) * 10}px)`}}>{count.toFixed(1)}M</div>
            <div style={{fontSize: 30, fontWeight: 800, color: C.grey}}>investors</div>
          </Card>
        </div>
        <div style={{position: 'absolute', left: 90, top: 990, opacity: Math.min(bars * 1.4, 1), transform: `translateY(${(1 - bars) * 140}px)`}}>
          <Card w={900} h={430} style={{padding: 30, position: 'relative'}}>
            <Label t="Account logins"/>
            {[['market up', 1, C.ink], ['after a drop', 1 - 0.095 * shrink, C.orange]].map(([l, v, col], k) => (
              <div key={l as string} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: k === 0 ? 40 : 34}}>
                <div style={{width: 210, fontSize: 30, fontWeight: 800, color: C.grey}}>{l}</div>
                <div style={{flex: 1, height: 70, borderRadius: 18, background: '#F3EEE8'}}>
                  <div style={{width: `${(v as number) * 100}%`, height: 70, borderRadius: 18, background: col as string}}/></div>
              </div>))}
            <div style={{position: 'absolute', right: 40, bottom: 26, fontSize: 92, fontWeight: 800, color: C.orange, letterSpacing: -3,
              opacity: Math.min(pct * 1.5, 1), transform: `scale(${1.6 - 0.6 * Math.min(pct, 1)})`, filter: `blur(${Math.max(0, 1 - pct) * 12}px)`}}>−9.5%</div>
          </Card>
        </div>
      </div>
      {/* the ostrich effect */}
      <div style={{position: 'absolute', left: 540, top: 1000, transform: `translate(-50%, -50%) translateY(${(1 - Math.min(ostrich, 1)) * 60}px) scale(${0.8 + 0.2 * ostrich})`,
        opacity: Math.min(ostrich * 1.6, 1) * toOstrich}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30, background: '#fff', borderRadius: 34, padding: '34px 50px 34px 34px', whiteSpace: 'nowrap',
          boxShadow: '0 28px 70px rgba(60,30,10,0.24)'}}>
          <div style={{width: 130, height: 130, borderRadius: 65, background: C.tint, fontSize: 80, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>🙈</div>
          <div><div style={{fontSize: 30, fontWeight: 800, color: C.orange, letterSpacing: 2}}>RESEARCHERS CALL IT</div>
            <div style={{fontSize: 74, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05}}>The ostrich effect</div></div>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 26}}><Pill p={sp(f, at(29))} text="1.1M investors · Vanguard data" bg="#fff" color={C.grey} size={28}/></div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: why ----------------
const Why: React.FC = () => {
  const f = useCurrentFrame();
  const g = sp(f, S3 + 2), gl = interpolate(f, [at(31), at(35)], [0, 1], {...CL, easing: ease});
  const look = sp(f, at(38), {damping: 9, stiffness: 240, mass: 0.5});
  const b = sp(f, at(40) - 2), bl = interpolate(f, [at(40), at(41) + 8], [0, 1], {...CL, easing: ease});
  const away = interpolate(f, [at(42), at(44) + 6], [0, 1], {...CL, easing: ease});
  const awayPill = sp(f, at(44), {damping: 9, stiffness: 240, mass: 0.5});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 60, top: 640}}><Balance p={g} u={gl} dir={1} label="▲ good week" tone={C.ink} width={460}/></div>
      <div style={{position: 'absolute', left: 560, top: 640, filter: `blur(${away * 9}px)`, opacity: 1 - 0.45 * away}}><Balance p={b} u={bl} dir={-1} label="▼ bad week" tone={C.orange} width={460}/></div>
      <div style={{position: 'absolute', left: 120, top: 1040}}><Person who="him" mood="happy" h={330} from={S3 + 6}/></div>
      <div style={{position: 'absolute', left: 340, top: 1010}}><Pill p={look} text="👀 look" bg={C.ink} size={32}/></div>
      {f >= at(40) - 2 && <div style={{position: 'absolute', left: 640, top: 1040, transform: `scaleX(${away > 0.5 ? -1 : 1})`}}>
        <Person who="him" mood={away > 0.3 ? 'worried' : 'neutral'} h={330} from={at(40)} changedAt={at(42) + 4}/></div>}
      <div style={{position: 'absolute', left: 700, top: 1010}}><Pill p={awayPill} text="🙈 look away" bg={C.orange} size={32}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: a weekly money check ----------------
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const WEEKS: [string, string][] = [['▲', C.ink], ['▼', C.orange], ['▲', C.ink], ['▼', C.orange]];
const Calendar: React.FC = () => {
  const f = useCurrentFrame();
  const cal = sp(f, S4 + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const ticket = sp(f, at(48) - 2, {damping: 11, stiffness: 170, mass: 0.7});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 110, top: 640, opacity: Math.min(cal * 1.4, 1), transform: `translateY(${(1 - cal) * 200}px)`}}>
        <Card w={860} h={760} style={{padding: 34, position: 'relative'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{fontSize: 48, fontWeight: 800, letterSpacing: -1}}>December</div><Label t="Calendar"/></div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 10, marginTop: 26}}>
            {DAYS.map((d, i) => <div key={i} style={{textAlign: 'center', fontSize: 26, fontWeight: 800, color: C.grey}}>{d}</div>)}
            {WEEKS.flatMap(([mk, mc], w) => DAYS.map((_, d) => {
              const sun = d === 6;
              const p = sun ? (w === 0 ? sp(f, at(49), {damping: 10, stiffness: 200, mass: 0.6}) : sp(f, at(53) + (w - 1) * 5, {damping: 10, stiffness: 200, mass: 0.6})) : 0;
              const mark = d === 3 ? sp(f, at(55) + w * 4, {damping: 10, stiffness: 220, mass: 0.5}) : 0;
              return <div key={`${w}${d}`} style={{height: 118, borderRadius: 18, background: sun && p > 0.05 ? C.orange : '#F6F2ED', position: 'relative',
                display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sun ? 0.9 + 0.1 * Math.min(p, 1.1) : 1})`}}>
                <span style={{position: 'absolute', top: 8, left: 12, fontSize: 20, fontWeight: 700, color: sun && p > 0.05 ? '#FFE3D6' : C.grey}}>{w * 7 + d + 1}</span>
                {sun && <span style={{fontSize: 22, fontWeight: 800, color: '#fff', opacity: p, marginTop: 14, textAlign: 'center', lineHeight: 1.05}}>Money<br/>check</span>}
                {d === 3 && <span style={{fontSize: 34, fontWeight: 800, color: mc, opacity: mark, transform: `scale(${mark})`}}>{mk}</span>}
              </div>;
            }))}
          </div>
        </Card>
        <div style={{position: 'absolute', left: 430, top: -40, transform: `translate(-50%, 0) translateY(${(1 - Math.min(ticket, 1)) * -80}px) scale(${0.8 + 0.2 * ticket})`, opacity: Math.min(ticket * 1.6, 1) * (1 - interpolate(f, [at(53), at(53) + 8], [0, 1], CL))}}>
          <Pill p={1} text="+ Money check · every Sunday" bg={C.ink} size={32}/></div>
      </div>
      <div style={{position: 'absolute', top: 1440, width: '100%', display: 'flex', justifyContent: 'center'}}>
        <Pill p={sp(f, at(57))} text="good week or bad: check anyway" bg="#fff" color={C.ink} size={30}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: send it ----------------
const Send: React.FC = () => {
  const f = useCurrentFrame();
  const sheet = sp(f, S5 + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const tap = at(69) + 2;
  const press = interpolate(f, [tap - 3, tap, tap + 5], [0, 1, 0], CL);
  const sent = sp(f, tap + 4, {damping: 10, stiffness: 200, mass: 0.6});
  const cur = interpolate(f, [at(66), tap], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 640, opacity: Math.min(sheet * 1.4, 1), transform: `translateY(${(1 - sheet) * 260}px)`}}>
        <Card w={840} h={470} style={{padding: 34}}>
          <Label t="Share"/>
          <div style={{display: 'flex', gap: 26, alignItems: 'center', marginTop: 22}}>
            <div style={{width: 150, height: 200, borderRadius: 20, background: C.cream, border: `3px solid ${C.line}`, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: 80}}>🙈</div>
            <div><div style={{fontSize: 38, fontWeight: 800, letterSpacing: -0.5}}>The ostrich effect</div>
              <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 6}}>one money check a week</div></div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 36, padding: '20px 24px', borderRadius: 24, background: '#F6F2ED'}}>
            <div style={{width: 72, height: 72, borderRadius: 36, background: C.tint, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>🙈</div>
            <div style={{flex: 1}}><div style={{fontSize: 34, fontWeight: 800}}>That friend</div>
              <div style={{fontSize: 22, fontWeight: 700, color: C.grey}}>hasn't opened their banking app</div></div>
            <div style={{background: sent > 0.3 ? C.ink : C.orange, color: '#fff', fontSize: 32, fontWeight: 800, borderRadius: 999, padding: '16px 38px',
              transform: `scale(${1 - 0.08 * press})`}}>{sent > 0.3 ? 'Sent ✓' : 'Send'}</div>
          </div>
        </Card>
        <div style={{position: 'absolute', left: 680 + 120 * (1 - cur), top: 350 + 220 * (1 - cur), opacity: cur > 0 ? 1 : 0, fontSize: 64,
          transform: `scale(${1 - 0.15 * press})`}}>👆</div>
      </div>
      <div style={{position: 'absolute', left: 540 - 155, top: 1170}}><Person who="him" mood="happy" h={300} from={S5 + 8}/></div>
      <div style={{position: 'absolute', top: 1500, width: '100%', textAlign: 'center', fontFamily, opacity: sp(f, at(61))}}>
        <div style={{fontSize: 28, fontWeight: 800, color: C.grey}}>Sicherman, Loewenstein, Seppi & Utkus</div>
        <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 4}}>Review of Financial Studies, 2016</div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 1, 0.3], ['pop', 6, 0.3], ['whoosh', at(2) - 4, 0.3], ['pop', at(5) - 2, 0.35], ['pop', at(7), 0.3], ['thud', at(9), 0.45],
  ['whoosh', S2, 0.45], ...[0, 1, 2, 3, 4].map(i => ['pop', at(12) + i * 3, 0.15]), ['whoosh', at(14) - 4, 0.35], ['thud', at(16), 0.4],
  ['pop', at(17), 0.3], ['pop', at(20) - 2, 0.3], ['thud', at(22), 0.6], ['whoosh', at(24) - 2, 0.35], ['thud', at(28), 0.6],
  ['whoosh', S3, 0.45], ['pop', at(38), 0.35], ['pop', at(40) - 2, 0.3], ['whoosh', at(42), 0.3], ['thud', at(44), 0.45],
  ['whoosh', S4, 0.45], ['pop', at(48) - 2, 0.35], ['thud', at(49), 0.5], ...[1, 2, 3].map(i => ['pop', at(53) + (i - 1) * 5, 0.25]),
  ...[0, 1, 2, 3].map(i => ['pop', at(55) + i * 4, 0.18]),
  ['whoosh', S5, 0.45], ['pop', at(69) + 2, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S17Ostrich: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Study/></Scene>
    <Scene from={S3} to={S4}><Why/></Scene>
    <Scene from={S4} to={S5}><Calendar/></Scene>
    <Scene from={S5} to={END_S17O} last><Send/></Scene>
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, backdropFilter: 'blur(16px)',
        background: 'linear-gradient(180deg, rgba(249,245,239,0.9) 0%, rgba(249,245,239,0.9) 80%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage: 'linear-gradient(180deg, #000 82%, transparent 100%)', maskImage: 'linear-gradient(180deg, #000 82%, transparent 100%)'}}/>
    </AbsoluteFill>
    <Headline/>
    <Audio src={staticFile('s17o.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: kept inside y 300-1600 for the 3:4 grid crop ----------------
const Mk: React.FC<{t: string}> = ({t}) => (
  <span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
    <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>{t}</span>
);
export const S17Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 78, lineHeight: 1.2, letterSpacing: -1.5, color: C.ink}}>
      He only checks his account when it's <Mk t="good news."/>
    </div>
    <div style={{position: 'absolute', left: 90, top: 620}}><Balance p={1} u={1} dir={1} label="▲ up" tone={C.orange} width={470}/></div>
    <div style={{position: 'absolute', left: 600, top: 640, fontSize: 70}}>👀</div>
    <div style={{position: 'absolute', left: 640, top: 760}}><Pill p={1} text="✓ good news" bg={C.ink} size={34}/></div>
    <div style={{position: 'absolute', left: 540, top: 1080, transform: 'translate(-50%, 0)'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 28, background: '#fff', borderRadius: 34, padding: '28px 44px 28px 28px', whiteSpace: 'nowrap',
        boxShadow: '0 28px 70px rgba(60,30,10,0.22)'}}>
        <div style={{width: 120, height: 120, borderRadius: 60, background: C.tint, fontSize: 74, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>🙈</div>
        <div><div style={{fontSize: 28, fontWeight: 800, color: C.orange, letterSpacing: 2}}>BAD NEWS? LOOK AWAY.</div>
          <div style={{fontSize: 70, fontWeight: 800, letterSpacing: -2, lineHeight: 1.05}}>The ostrich effect</div></div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 540 - 160, top: 1290}}><Person who="him" mood="happy" h={300}/></div>
  </AbsoluteFill>
);
