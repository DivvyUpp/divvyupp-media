// Exploration Reel "two plans" (2026-11-29-two-plans), rebuilt in the Founder-series Remotion house style (Srini,
// 2026-11-29). Illustrative example, labelled on screen; same numbers as the spec: $2,000 on the 5th, rent $1,400 due
// the 20th, he spends $800 by then (short $200), she sets rent aside first: $600 for 15 days, $40 a day. No equations.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, Easing, Sequence} from 'remotion';
import {Background, Card, Label, C, CL, ease, fontFamily} from './kit';
import {Scene, Pill, Person} from './S10Person';
import wordsJson from './words_tp.json';

const FPS = 30;
const T = (s: number) => Math.round(s * FPS);
const W = wordsJson as {w: string; s: number; e: number}[];
const at = (i: number) => T(W[i].s);
const sp = (f: number, start: number, cfg = {damping: 14, stiffness: 160, mass: 0.7}) => spring({frame: f - start, fps: FPS, config: cfg});
export const END_TP = T(W[W.length - 1].e + 1.6);
const S2 = at(20) - 6, S3 = at(43) - 6, S4 = at(67) - 6, S5 = at(79) - 6;
const money = (n: number) => `$${(Math.round(n / 10) * 10).toLocaleString('en-US')}`;

const GROUPS: [number, number][] = [[0, 4], [5, 10], [11, 19], [20, 23], [24, 35], [36, 42], [43, 48], [49, 59], [60, 66], [67, 72], [73, 78], [79, 88], [89, 101]];
const HL = new Set([4, 9, 13, 19, 21, 23, 29, 30, 31, 35, 42, 47, 48, 51, 52, 53, 56, 57, 62, 64, 65, 66, 69, 74, 75, 76, 78, 80, 83, 86, 87, 88, 101]);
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

// a phone-style account card: label, big figure, small sub line
export const Acct: React.FC<{p: number; label: string; value: string; sub: string; tone?: string; w?: number; hot?: boolean; blur?: number}> =
  ({p, label, value, sub, tone = C.ink, w = 420, hot, blur = 0}) => (
  <div style={{opacity: Math.min(p * 1.5, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 120}px) scale(${0.85 + 0.15 * p})`, filter: `blur(${Math.max(0, 1 - p) * 8 + blur}px)`}}>
    <Card w={w} h={230} style={{padding: '24px 28px', border: hot ? `4px solid ${C.orange}` : '4px solid transparent', background: hot ? '#FFF7F2' : '#fff'}}>
      <Label t={label}/>
      <div style={{fontSize: 96, fontWeight: 800, letterSpacing: -3, color: tone, lineHeight: 1.05, marginTop: 8}}>{value}</div>
      <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 4}}>{sub}</div>
    </Card>
  </div>
);
const Tag: React.FC<{p: number; t: string; x: number; y: number; bg?: string; size?: number}> = ({p, t, x, y, bg = C.ink, size = 30}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translateX(-50%)'}}><Pill p={p} text={t} bg={bg} color={bg === '#fff' ? C.ink : '#fff'} size={size}/></div>
);
const Him: React.FC<{mood: 'happy' | 'neutral' | 'worried' | 'frustrated'; from?: number; changedAt?: number; h?: number; x?: number}> = ({mood, from = 0, changedAt, h = 320, x = 290}) => (
  <div style={{position: 'absolute', left: x - h * 0.37, top: 1580 - h}}><Person who="him" mood={mood} h={h} from={from} changedAt={changedAt}/></div>
);
const Her: React.FC<{mood: 'happy' | 'neutral' | 'worried'; from?: number; changedAt?: number; h?: number; x?: number}> = ({mood, from = 0, changedAt, h = 320, x = 790}) => (
  <div style={{position: 'absolute', left: x - h * 0.37, top: 1580 - h}}><Person who="her" mood={mood} h={h} from={from} changedAt={changedAt}/></div>
);

// ---------------- scene 1: the hook ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const cam = interpolate(f, [0, S2], [1, 1.06], CL);
  const his = sp(f, 4, {damping: 12, stiffness: 160, mass: 0.7});
  const bal = interpolate(f, [6, at(4) + 10], [0, 2000], {...CL, easing: ease});
  const hers = sp(f, at(9) - 2, {damping: 12, stiffness: 160, mass: 0.7});
  const div = interpolate(f, [at(5) - 6, at(5) + 10], [0, 1], {...CL, easing: ease});
  const day = sp(f, at(11), {damping: 11, stiffness: 180, mass: 0.6});
  const q1 = sp(f, at(14), {damping: 9, stiffness: 240, mass: 0.5}), q2 = sp(f, at(15) + 2, {damping: 9, stiffness: 240, mass: 0.5});
  const short = sp(f, at(19), {damping: 9, stiffness: 220, mass: 0.6});
  const ex = sp(f, at(1));
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 70%'}}>
      <div style={{position: 'absolute', left: 538, top: 640, width: 4, height: 940 * div, background: `repeating-linear-gradient(${C.muted} 0 18px, transparent 18px 32px)`}}/>
      <div style={{position: 'absolute', left: 70, top: 660}}><Acct p={his} label="His balance" value={money(bal)} sub="looks like plenty" w={420}/></div>
      <div style={{position: 'absolute', left: 590, top: 660}}><Acct p={hers} label="Her safe to spend" value="$40" sub="today" tone={C.orange} w={420} hot/></div>
      <Tag p={day} t="📅 By Dec 20" x={540} y={950} bg={C.ink} size={32}/>
      <Tag p={q1} t="?" x={290} y={1040} bg={C.orange} size={44}/>
      <Tag p={q2} t="?" x={790} y={1040} bg={C.orange} size={44}/>
      <Tag p={short} t="one of them is short" x={540} y={1150} bg="#fff" size={30}/>
      <Him mood="neutral" from={1}/>
      <Her mood="neutral" from={at(5) - 4}/>
      <Tag p={ex} t="illustrative example" x={540} y={1600} bg="#fff" size={22}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: his plan ----------------
const BUYS = ['Dinner out', 'Takeout', 'New jacket', 'Concert', 'Takeout again'];
const HisPlan: React.FC = () => {
  const f = useCurrentFrame();
  const pay1 = sp(f, S2 + 4), pay2 = sp(f, at(21) - 2);
  const rent1 = sp(f, at(22)), rent2 = sp(f, at(23));
  const toHim = interpolate(f, [at(24) - 6, at(24) + 8], [0, 1], {...CL, easing: ease});
  const cal = sp(f, at(24) + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const bal = sp(f, at(27), {damping: 12, stiffness: 160, mass: 0.7});
  const fine = sp(f, at(34), {damping: 9, stiffness: 220, mass: 0.6});
  const drain = interpolate(f, [at(37), at(42) + 6], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const dayN = Math.round(5 + 15 * interpolate(f, [at(37), at(42) + 6], [0, 1], CL));
  const rentBill = sp(f, at(37), {damping: 11, stiffness: 170, mass: 0.7});
  return (
    <AbsoluteFill>
      {/* same paycheck, same rent */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - toHim, filter: `blur(${toHim * 10}px)`, transform: `translateY(${-toHim * 120}px)`}}>
        <div style={{position: 'absolute', left: 538, top: 640, width: 4, height: 940, background: `repeating-linear-gradient(${C.muted} 0 18px, transparent 18px 32px)`}}/>
        {[[pay1, rent1, 70], [pay2, rent2, 590]].map(([pp, rp, x], k) => (
          <div key={k} style={{position: 'absolute', left: x as number, top: 660}}>
            <Acct p={pp as number} label="Paycheck · Dec 5" value="$2,000" sub="same pay" w={420}/>
            <div style={{marginTop: 20, opacity: Math.min((rp as number) * 1.5, 1), transform: `translateY(${(1 - Math.min(rp as number, 1)) * 60}px)`}}>
              <Card w={420} h={120} style={{padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 16}}>
                <div style={{fontSize: 46}}>🏠</div><div><div style={{fontSize: 32, fontWeight: 800}}>Rent $1,400</div>
                  <div style={{fontSize: 22, fontWeight: 700, color: C.grey}}>due Dec 20</div></div></Card></div>
          </div>))}
        <Him mood="neutral"/><Her mood="neutral"/>
      </div>
      {/* his month */}
      <div style={{position: 'absolute', inset: 0, opacity: toHim}}>
        <div style={{position: 'absolute', left: 70, top: 650, opacity: Math.min(cal * 1.4, 1), transform: `translateY(${(1 - cal) * 80}px)`}}>
          <Card w={940} h={130} style={{padding: '20px 28px', display: 'flex', alignItems: 'center', gap: 12}}>
            {Array.from({length: 16}, (_, i) => i + 5).map(d => (
              <div key={d} style={{flex: 1, height: 84, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800,
                background: d === 20 ? C.orange : d <= dayN ? C.ink : '#F3EEE8', color: d === 20 || d <= dayN ? '#fff' : C.grey}}>{d}</div>))}
          </Card>
        </div>
        <div style={{position: 'absolute', left: 70, top: 820}}><Acct p={bal} label="His balance" value={money(2000 - 800 * drain)} sub={drain > 0.02 ? 'spending as he goes' : 'Dec 5: looks like plenty'} w={500}/></div>
        <div style={{position: 'absolute', left: 620, top: 830, opacity: Math.min(rentBill * 1.5, 1), transform: `translateY(${(1 - Math.min(rentBill, 1)) * 80}px) rotate(${(1 - Math.min(rentBill, 1)) * 8}deg)`}}>
          <Card w={390} h={210} style={{padding: '22px 26px'}}>
            <Label t="Coming up" c={C.orange}/><div style={{fontSize: 44, fontWeight: 800, marginTop: 8}}>Rent $1,400</div>
            <div style={{fontSize: 26, fontWeight: 700, color: C.grey}}>comes out Dec 20</div></Card></div>
        {BUYS.map((b, i) => { const p = sp(f, at(37) + 6 + i * 7, {damping: 10, stiffness: 220, mass: 0.5}); const gone = interpolate(f, [at(37) + 6 + i * 7 + 14, at(37) + 6 + i * 7 + 22], [0, 1], CL);
          return <div key={b} style={{position: 'absolute', left: 90 + (i % 3) * 170, top: 1080 + (i % 2) * 70, opacity: Math.min(p * 2, 1) * (1 - gone),
            transform: `translateY(${-gone * 120}px) scale(${p})`}}><Pill p={1} text={`− ${b}`} bg={C.orange} size={32}/></div>; })}
        <div style={{position: 'absolute', left: 430, top: 1250, transform: `scale(${0.6 + 0.4 * Math.min(fine, 1.05)})`, transformOrigin: 'left bottom', opacity: Math.min(fine * 1.6, 1)}}>
          <div style={{background: '#fff', borderRadius: 28, padding: '18px 30px', fontSize: 40, fontWeight: 800, boxShadow: '0 12px 30px rgba(60,30,10,0.16)'}}>I'm fine.</div></div>
        <Him mood="happy" changedAt={at(34)}/>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: her plan ----------------
const HerPlan: React.FC = () => {
  const f = useCurrentFrame();
  const bal = sp(f, S3 + 4, {damping: 12, stiffness: 160, mass: 0.7});
  const move = interpolate(f, [at(44), at(48) + 6], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const pot = sp(f, at(44) - 2, {damping: 12, stiffness: 160, mass: 0.7});
  const days = (i: number) => sp(f, at(54) + i * 2, {damping: 10, stiffness: 240, mass: 0.5});
  const per = sp(f, at(64), {damping: 9, stiffness: 200, mass: 0.6});
  const forty = (i: number) => sp(f, at(64) + 4 + i, {damping: 10, stiffness: 240, mass: 0.5});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 70, top: 650}}><Acct p={bal} label="Her balance · Dec 5" value={money(2000 - 1400 * move)} sub={move > 0.5 ? 'left for the 15 days' : 'paycheck in'} w={470} tone={C.ink}/></div>
      <div style={{position: 'absolute', left: 590, top: 650}}><Acct p={pot} label="Rent · set aside" value={money(1400 * move)} sub="for Dec 20" w={420} hot/></div>
      {move > 0.02 && move < 0.98 && <div style={{position: 'absolute', left: 300 + 420 * move, top: 760 - 90 * Math.sin(move * Math.PI), fontSize: 54}}>💸</div>}
      <div style={{position: 'absolute', left: 70, top: 950, width: 940}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 12}}>
          {Array.from({length: 15}, (_, i) => (
            <div key={i} style={{height: 92, borderRadius: 16, background: forty(i) > 0.5 ? C.orange : '#fff', boxShadow: '0 6px 16px rgba(60,30,10,0.1)',
              opacity: Math.min(days(i) * 1.6, 1), transform: `scale(${0.6 + 0.4 * Math.min(days(i), 1.05)})`, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', fontWeight: 800}}>
              <div style={{fontSize: 18, color: forty(i) > 0.5 ? '#FFE3D6' : C.grey}}>Dec {i + 5}</div>
              <div style={{fontSize: 28, color: '#fff', opacity: forty(i)}}>$40</div>
            </div>))}
          <div style={{height: 92, borderRadius: 16, background: C.ink, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800,
            opacity: Math.min(days(15) * 1.6, 1)}}>🏠 20</div>
        </div>
      </div>
      <Tag p={per} t="Safe to spend: $40 a day" x={540} y={1190} bg={C.orange} size={40}/>
      <Her mood="happy" from={S3 + 6} changedAt={at(64)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: rent day ----------------
const RentDay: React.FC = () => {
  const f = useCurrentFrame();
  const head = sp(f, S4 + 2, {damping: 12, stiffness: 160, mass: 0.7});
  const out = interpolate(f, [at(70), at(72) + 6], [0, 1], {...CL, easing: ease});
  const shortP = sp(f, at(74), {damping: 8, stiffness: 240, mass: 0.6});
  const fineP = sp(f, at(78), {damping: 9, stiffness: 220, mass: 0.6});
  const shake = f >= at(74) && f < at(74) + 12 ? Math.sin((f - at(74)) * 2.2) * 10 * (1 - (f - at(74)) / 12) : 0;
  return (
    <AbsoluteFill>
      <Tag p={head} t="📅 Dec 20 · rent day" x={540} y={640} bg={C.ink} size={36}/>
      <div style={{position: 'absolute', left: 538, top: 740, width: 4, height: 840, background: `repeating-linear-gradient(${C.muted} 0 18px, transparent 18px 32px)`}}/>
      <div style={{position: 'absolute', left: 70, top: 760, transform: `translateX(${shake}px)`}}>
        <Acct p={1} label="His balance" value={out > 0.6 ? '−$200' : money(1200 - 1400 * out)} sub={out > 0.6 ? 'rent took $1,400' : 'rent: $1,400'} tone={out > 0.6 ? C.orange : C.ink} w={420}/></div>
      <div style={{position: 'absolute', left: 590, top: 760}}>
        <Acct p={1} label="Rent · set aside" value={money(1400 - 1400 * out)} sub={out > 0.6 ? 'rent paid' : 'rent: $1,400'} w={420} hot/></div>
      <Tag p={shortP} t="⚠ $200 short" x={290} y={1030} bg={C.orange} size={36}/>
      <Tag p={fineP} t="✓ she's fine" x={790} y={1030} bg={C.ink} size={36}/>
      <Him mood={f >= at(73) ? 'worried' : 'neutral'} changedAt={at(73)}/>
      <Her mood="happy" changedAt={at(77)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: the line + send ----------------
const Close: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, at(80)), b = sp(f, at(84));
  const dim = interpolate(f, [at(84), at(86)], [0, 1], {...CL, easing: ease});
  const toSend = interpolate(f, [at(89) - 4, at(89) + 10], [0, 1], {...CL, easing: ease});
  const sheet = sp(f, at(89) + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const tap = at(101) + 2;
  const press = interpolate(f, [tap - 3, tap, tap + 5], [0, 1, 0], CL);
  const sent = sp(f, tap + 4, {damping: 10, stiffness: 200, mass: 0.6});
  const cur = interpolate(f, [at(97), tap], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - toSend, filter: `blur(${toSend * 10}px)`, transform: `translateY(${-toSend * 120}px)`}}>
        <div style={{position: 'absolute', left: 70, top: 680, opacity: 1 - 0.45 * dim}}><Acct p={a} label="Balance" value="$2,000" sub="what's there" w={420}/></div>
        <div style={{position: 'absolute', left: 590, top: 680, transform: `scale(${1 + 0.06 * dim})`}}><Acct p={b} label="Safe to spend" value="$40" sub="what's safe to spend today" tone={C.orange} w={420} hot/></div>
        <Him mood="neutral" from={S5 + 6}/><Her mood="happy" from={S5 + 10}/>
      </div>
      <div style={{position: 'absolute', left: 120, top: 660, opacity: Math.min(sheet * 1.4, 1) * toSend, transform: `translateY(${(1 - sheet) * 260}px)`}}>
        <Card w={840} h={470} style={{padding: 34}}>
          <Label t="Share"/>
          <div style={{display: 'flex', gap: 26, alignItems: 'center', marginTop: 22}}>
            <div style={{width: 150, height: 200, borderRadius: 20, background: C.cream, border: `3px solid ${C.line}`, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', fontWeight: 800}}><div style={{fontSize: 26, color: C.grey}}>$2,000</div><div style={{fontSize: 40, color: C.orange}}>$40</div></div>
            <div><div style={{fontSize: 38, fontWeight: 800, letterSpacing: -0.5}}>Same paycheck, two plans</div>
              <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 6}}>balance vs. safe to spend</div></div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 36, padding: '20px 24px', borderRadius: 24, background: '#F6F2ED'}}>
            <div style={{width: 72, height: 72, borderRadius: 36, background: C.tint, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>👍</div>
            <div style={{flex: 1}}><div style={{fontSize: 34, fontWeight: 800}}>That friend</div>
              <div style={{fontSize: 22, fontWeight: 700, color: C.grey}}>"I checked, I'm fine"</div></div>
            <div style={{background: sent > 0.3 ? C.ink : C.orange, color: '#fff', fontSize: 32, fontWeight: 800, borderRadius: 999, padding: '16px 38px',
              transform: `scale(${1 - 0.08 * press})`}}>{sent > 0.3 ? 'Sent ✓' : 'Send'}</div>
          </div>
        </Card>
        <div style={{position: 'absolute', left: 680 + 120 * (1 - cur), top: 350 + 220 * (1 - cur), opacity: cur > 0 ? 1 : 0, fontSize: 64,
          transform: `scale(${1 - 0.15 * press})`}}>👆</div>
      </div>
      {toSend > 0.5 && <><Him mood="happy" h={260} x={400}/><Her mood="happy" h={260} x={680}/></>}
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 1, 0.3], ['pop', 4, 0.3], ['whoosh', at(5) - 6, 0.2], ['pop', at(5) - 4, 0.3], ['pop', at(9) - 2, 0.35], ['thud', at(11), 0.4],
  ['pop', at(14), 0.25], ['pop', at(15) + 2, 0.25], ['thud', at(19), 0.5],
  ['whoosh', S2, 0.45], ['pop', S2 + 4, 0.3], ['pop', at(21) - 2, 0.3], ['pop', at(22), 0.25], ['pop', at(23), 0.25],
  ['whoosh', at(24) - 6, 0.35], ['pop', at(27), 0.3], ['pop', at(34), 0.35], ['thud', at(37), 0.4], ...BUYS.map((_, i) => ['pop', at(37) + 6 + i * 7, 0.2]),
  ['whoosh', S3, 0.45], ['pop', at(44) - 2, 0.3], ['whoosh', at(45), 0.35], ['thud', at(48) + 6, 0.45], ...Array.from({length: 15}, (_, i) => ['pop', at(54) + i * 2, 0.08]),
  ['thud', at(64), 0.55],
  ['whoosh', S4, 0.45], ['whoosh', at(70), 0.35], ['thud', at(74), 0.7], ['pop', at(78), 0.45],
  ['whoosh', S5, 0.45], ['pop', at(80), 0.3], ['pop', at(84), 0.35], ['whoosh', at(89) - 4, 0.4], ['pop', at(101) + 2, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const TwoPlans: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><HisPlan/></Scene>
    <Scene from={S3} to={S4}><HerPlan/></Scene>
    <Scene from={S4} to={S5}><RentDay/></Scene>
    <Scene from={S5} to={END_TP} last><Close/></Scene>
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, backdropFilter: 'blur(16px)',
        background: 'linear-gradient(180deg, rgba(249,245,239,0.9) 0%, rgba(249,245,239,0.9) 80%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage: 'linear-gradient(180deg, #000 82%, transparent 100%)', maskImage: 'linear-gradient(180deg, #000 82%, transparent 100%)'}}/>
    </AbsoluteFill>
    <Headline/>
    <Audio src={staticFile('tp.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);
