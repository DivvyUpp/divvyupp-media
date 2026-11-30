// Gate-test Reel "paycheck stops" (2026-11-29), polish pass 2 (Srini: make every deduction visible, cleaner alignment).
// Illustrative example, labelled on screen. Ledger (hooks/gt-paycheck-stops.json): $8,300 on Dec 1 2026, no more pay.
// Dec 1 mortgage 2,400; Dec 5 daycare 1,300; every Saturday (Dec 5, 12, 19, 26, Jan 2) groceries+gas 240; Dec 12 car 480;
// Dec 15 utilities+phone 310; Jan 1 mortgage 2,400 -> $450; Jan 2 -> $210; Jan 5 (day 36) daycare 1,300 can't be covered.
// Balance / monthly bills ($5,530 a month) would say ~45 days.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, Sequence} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Scene, Person} from './S10Person';
import {Headline, Frost, Box, Cap, Stat, Pop, Chip, ShareSheet, sp, timing, usd, Word} from './reelkit';
import wordsJson from './words_gtps.json';

const W = wordsJson as Word[];
const {at, end} = timing(W);
export const END_PS = end;
const S2 = at(16) - 6, S4 = at(57) - 6, S5 = at(79) - 6;

const GROUPS: [number, number][] = [[0, 3], [4, 8], [9, 15], [16, 23], [24, 28], [29, 37], [38, 43], [44, 48], [49, 56], [57, 65], [66, 75], [76, 78], [79, 86]];
const HL = new Set([2, 4, 5, 11, 15, 16, 20, 24, 34, 36, 38, 39, 40, 45, 49, 50, 52, 53, 55, 61, 62, 68, 69, 71, 72, 74, 75, 77, 78, 84, 85]);

// day 1 = Dec 1 ... day 32 = Jan 1, day 36 = Jan 5; the day counter follows the voice
const DAYKEYS: [number, number][] = [[at(16), 1], [at(20), 5], [at(27), 8], [at(30), 12], [at(32), 15], [at(33), 26], [at(34), 31], [at(36), 32], [at(42), 33], [at(45), 36]];
const dayAt = (f: number) => Math.max(1, Math.floor(interpolate(f, DAYKEYS.map(k => k[0]), DAYKEYS.map(k => k[1]), CL)));
const frameOfDay = (d: number) => {
  for (let i = 1; i < DAYKEYS.length; i++) { const [f0, d0] = DAYKEYS[i - 1], [f1, d1] = DAYKEYS[i];
    if (d <= d1) return Math.round(f0 + (f1 - f0) * Math.max(0, d - d0) / Math.max(1, d1 - d0)); }
  return DAYKEYS[DAYKEYS.length - 1][0];
};
const dateOf = (d: number) => (d <= 31 ? `Dec ${d}` : `Jan ${d - 31}`);

type Ev = {d: number; t: string; a: number; fr: number; declined?: boolean};
const RAW: Omit<Ev, 'fr'>[] = [
  {d: 1, t: 'Mortgage', a: 2400}, {d: 5, t: 'Daycare', a: 1300}, {d: 5, t: 'Groceries + gas', a: 240}, {d: 12, t: 'Car payment', a: 480},
  {d: 12, t: 'Groceries + gas', a: 240}, {d: 15, t: 'Utilities + phone', a: 310}, {d: 19, t: 'Groceries + gas', a: 240}, {d: 26, t: 'Groceries + gas', a: 240},
  {d: 32, t: 'Mortgage', a: 2400}, {d: 33, t: 'Groceries + gas', a: 240}, {d: 36, t: 'Daycare', a: 1300, declined: true},
];
const EVENTS: Ev[] = RAW.map((e, i) => ({...e, fr: frameOfDay(e.d) + (RAW.slice(0, i).filter(x => x.d === e.d).length) * 8}));
const paid = EVENTS.filter(e => !e.declined);
const balanceAt = (f: number) => 8300 - paid.reduce((s, e) => s + e.a * interpolate(f, [e.fr, e.fr + 10], [0, 1], {...CL, easing: ease}), 0);
const runningAfter = (i: number) => 8300 - EVENTS.slice(0, i + 1).filter(e => !e.declined).reduce((s, e) => s + e.a, 0);

const Her: React.FC<{mood: 'happy' | 'neutral' | 'worried' | 'sad'; from?: number; changedAt?: number; h?: number}> = ({mood, from = 0, changedAt, h = 230}) => (
  <div style={{position: 'absolute', left: 70, top: 1630 - h}}><Person who="her" mood={mood} h={h} from={from} changedAt={changedAt}/></div>
);

// ---------------- the bank-app transaction list: newest on top, older rows slide down ----------------
const ROW = 80;
const Ledger: React.FC<{f: number; rows?: number}> = ({f, rows = 5}) => {
  const seen = EVENTS.map((e, i) => ({e, i})).filter(({e}) => f >= e.fr - 1).reverse();
  const p = (fr: number) => sp(f, fr, {damping: 16, stiffness: 170, mass: 0.7});
  return (
    <Box w={835} h={92 + rows * ROW} style={{position: 'relative', padding: '22px 28px'}}>
      <Cap t="Checking · transactions"/>
      <div style={{position: 'absolute', left: 28, right: 28, top: 70, height: rows * ROW, overflow: 'hidden'}}>
        {seen.map(({e, i}, k) => {
          const slot = seen.slice(0, k).reduce((s, x) => s + Math.min(p(x.e.fr), 1), 0);
          const me = Math.min(p(e.fr), 1);
          if (slot > rows) return null;
          return (
            <div key={i} style={{position: 'absolute', left: 0, right: 0, top: slot * ROW, height: ROW, display: 'flex', alignItems: 'center', gap: 18,
              borderBottom: `2px solid ${C.line}`, opacity: me, transform: `translateX(${(1 - me) * -40}px)`}}>
              {e.declined && <div style={{position: 'absolute', left: -28, top: 8, bottom: 8, width: 8, background: C.red, borderRadius: 4}}/>}
              <div style={{width: 110, fontSize: 24, fontWeight: 800, color: C.grey}}>{dateOf(e.d)}</div>
              <div style={{flex: 1, fontSize: 32, fontWeight: 800, color: e.declined ? C.red : C.ink}}>{e.t}</div>
              <div style={{textAlign: 'right'}}>
                <div style={{fontSize: 32, fontWeight: 800, color: e.declined ? C.red : C.orange, textDecoration: e.declined ? 'line-through' : 'none'}}>−${e.a.toLocaleString('en-US')}</div>
                <div style={{fontSize: 20, fontWeight: 700, color: e.declined ? C.red : C.grey}}>{e.declined ? `can't cover · $210 left` : `left: ${usd(runningAfter(i))}`}</div>
              </div>
            </div>);
        })}
      </div>
    </Box>
  );
};

// ---------------- scene 1: the hook ----------------
const COMING: [string, string, string][] = [['Dec 1', 'Mortgage', '$2,400'], ['Dec 5', 'Daycare', '$1,300'], ['Dec 12', 'Car payment', '$480'], ['Saturdays', 'Groceries + gas', '$240']];
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const cam = interpolate(f, [0, S2], [1, 1.04], CL);
  const day = sp(f, 4, {damping: 12, stiffness: 160, mass: 0.7});
  const box = sp(f, at(5) - 6, {damping: 14, stiffness: 160, mass: 0.7});
  const row = (k: number) => sp(f, at(5) + k * 10, {damping: 13, stiffness: 200, mass: 0.6});
  const g = (k: number) => sp(f, at(15) + k * 5, {damping: 10, stiffness: 240, mass: 0.5});
  const ex = sp(f, at(1));
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 60%'}}>
      <div style={{position: 'absolute', left: 70, top: 640}}><Stat label="Checking" value="$8,300" sub="Dec 1 · no more paychecks" w={560}/></div>
      <Pop p={day} x={660} y={640}><Stat label="Lasts" value="? days" sub="before a bill bounces" w={350} accent size={80}/></Pop>
      <Pop p={box} x={70} y={900}>
        <Box w={835} style={{padding: '20px 28px'}}>
          <Cap t="Coming up"/>
          {COMING.map(([d, t, a], k) => { const p = Math.min(row(k), 1);
            return <div key={t} style={{display: 'flex', alignItems: 'center', height: 50, opacity: p, transform: `translateX(${(1 - p) * -30}px)`}}>
              <div style={{width: 160, fontSize: 24, fontWeight: 800, color: C.grey}}>{d}</div>
              <div style={{flex: 1, fontSize: 30, fontWeight: 800}}>{t}</div>
              <div style={{fontSize: 30, fontWeight: 800}}>{a}</div></div>; })}
        </Box>
      </Pop>
      <Chip p={g(0)} t="Guess:" x={300} y={1250} dark size={32}/>
      <Chip p={g(1)} t="2 weeks" x={445} y={1250} size={32}/>
      <Chip p={g(2)} t="a month" x={620} y={1250} size={32}/>
      <Chip p={g(3)} t="3 months" x={445} y={1330} size={32}/>
      <Her mood="neutral" from={1}/>
      <Chip p={ex} t="illustrative example" x={640} y={1560} size={22}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the money runs out, one transaction at a time ----------------
const Run: React.FC = () => {
  const f = useCurrentFrame();
  const head = sp(f, S2 + 2);
  const led = sp(f, S2 + 6, {damping: 15, stiffness: 140, mass: 0.8});
  const day = dayAt(f);
  const bal = balanceAt(f);
  const last = [...paid].reverse().find(e => f >= e.fr);
  const dP = last ? interpolate(f, [last.fr, last.fr + 4, last.fr + 22, last.fr + 30], [0, 1, 1, 0], CL) : 0;
  const declined = EVENTS[EVENTS.length - 1];
  const fail = f >= declined.fr;
  const shake = f >= declined.fr && f < declined.fr + 12 ? Math.sin((f - declined.fr) * 2.2) * 10 * (1 - (f - declined.fr) / 12) : 0;
  const d36 = sp(f, at(49), {damping: 10, stiffness: 200, mass: 0.6});
  const track = (day - 1) / 35;
  return (
    <AbsoluteFill>
      <Pop p={head} x={70} y={640}>
        <div style={{transform: `translateX(${shake}px)`}}>
          <Stat label="Checking" value={usd(bal)} sub={fail ? 'daycare needs $1,300' : `after ${dateOf(day)}`} w={560} accent={bal < 500}>
            <div style={{position: 'absolute', right: 28, top: 64, fontSize: 40, fontWeight: 800, color: C.orange, opacity: dP,
              transform: `translateY(${(1 - dP) * 14}px)`}}>{last ? `−$${last.a.toLocaleString('en-US')}` : ''}</div>
          </Stat>
        </div>
      </Pop>
      <Pop p={head} x={660} y={640}><Stat label="Day" value={String(day)} sub={dateOf(day)} w={350} accent={fail} size={92}/></Pop>
      {/* timeline Dec 1 -> Jan 5 */}
      <div style={{position: 'absolute', left: 70, top: 900, width: 940, opacity: Math.min(head * 1.5, 1)}}>
        <div style={{height: 12, borderRadius: 6, background: C.line}}><div style={{height: 12, borderRadius: 6, width: `${track * 100}%`, background: fail ? C.orange : C.ink}}/></div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily, fontWeight: 800, fontSize: 22, color: C.grey}}><span>Dec 1</span><span>Jan 1</span><span>Jan 5</span></div>
      </div>
      <Pop p={led} x={70} y={970}><Ledger f={f}/></Pop>
      <Chip p={d36} t="Day 36: the first bill she can't cover" x={300} y={1490} dark size={30}/>
      <Her mood={fail ? 'sad' : day >= 32 ? 'worried' : 'neutral'} changedAt={fail ? declined.fr : frameOfDay(32)} h={200}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: the payoff, your own number ----------------
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  const quick = sp(f, S4 + 4), strike = interpolate(f, [at(59), at(59) + 10], [0, 1], {...CL, easing: ease});
  const real = sp(f, at(66), {damping: 11, stiffness: 200, mass: 0.6});
  const card = sp(f, at(68), {damping: 14, stiffness: 150, mass: 0.8});
  const step = (i: number) => Math.min(sp(f, [at(70), at(73), at(75)][i], {damping: 12, stiffness: 220, mass: 0.6}), 1);
  const shot = sp(f, at(77), {damping: 10, stiffness: 220, mass: 0.6});
  const STEPS = ['Your checking balance today', 'Every bill and weekly cost, by date', 'Subtract in date order. The first bill you can’t cover is your day.'];
  return (
    <AbsoluteFill>
      <Pop p={quick} x={70} y={640}>
        <Stat label="Balance ÷ monthly bills" value="≈ 45 days" sub="the quick guess" w={460} size={78}>
          <div style={{position: 'absolute', left: 24, top: 104, height: 8, borderRadius: 4, background: C.orange, width: 330 * strike}}/>
        </Stat>
      </Pop>
      <Pop p={real} x={560} y={640}><Stat label="In date order" value="Day 36" sub="the first bill she can't cover" w={450} accent size={78}/></Pop>
      <Pop p={card} x={70} y={920}>
        <Box w={835} style={{padding: '26px 30px'}}>
          <Cap t="Find your day tonight" c={C.orange}/>
          {STEPS.map((s, i) => <div key={i} style={{display: 'flex', gap: 22, alignItems: 'flex-start', marginTop: 24, opacity: step(i), transform: `translateX(${(1 - step(i)) * 50}px)`}}>
            <div style={{width: 56, height: 56, flexShrink: 0, borderRadius: 28, background: C.ink, color: '#fff', fontSize: 30, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <div style={{fontSize: 36, fontWeight: 800, lineHeight: 1.2, paddingTop: 6}}>{s}</div></div>)}
        </Box>
      </Pop>
      <Chip p={shot} t="Screenshot this" x={300} y={1480} orange size={32}/>
      <Her mood="neutral" h={200}/>
    </AbsoluteFill>
  );
};

const Close: React.FC = () => (
  <AbsoluteFill>
    <ShareSheet start={S5 + 4} tap={at(86) + 4} title="How many days would $8,300 last?" sub="the first bill you can't cover"
      thumbTop="$8,300" thumbBottom="Day 36" who="Whoever you split bills with" whoSub="mortgage, daycare, groceries" initials="AJ"/>
    <Her mood="neutral" from={S5 + 8} h={220}/>
  </AbsoluteFill>
);

const SFX: [string, number, number][] = ([
  ['pop', 4, 0.3], ['pop', at(4) - 2, 0.3], ...[0, 1, 2, 3].map(k => ['pop', at(5) + k * 10, 0.18]), ...[0, 1, 2, 3].map(k => ['pop', at(15) + k * 5, 0.22]),
  ['whoosh', S2, 0.45], ...paid.map(e => ['thud', e.fr, 0.2]), ['thud', EVENTS[EVENTS.length - 1].fr, 0.7], ['pop', at(49), 0.45],
  ['whoosh', S4, 0.45], ['whoosh', at(59), 0.3], ['thud', at(66), 0.5], ['pop', at(70), 0.3], ['pop', at(73), 0.3], ['pop', at(75), 0.3], ['pop', at(77), 0.35],
  ['whoosh', S5, 0.4], ['pop', at(86) + 4, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const PaycheckStops: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S4}><Run/></Scene>
    <Scene from={S4} to={S5}><Payoff/></Scene>
    <Scene from={S5} to={END_PS} last><Close/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('gtps.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

const Mk: React.FC<{t: string}> = ({t}) => (
  <span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
    <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>{t}</span>
);
export const PaycheckStopsCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 310, left: 50, right: 50, textAlign: 'center', fontWeight: 800, fontSize: 76, lineHeight: 1.18, letterSpacing: -1.5, color: C.ink}}>
      Her paycheck stops.<br/><Mk t="$8,300"/> lasts how many <Mk t="days?"/></div>
    <div style={{position: 'absolute', left: 70, top: 640}}><Stat label="Checking" value="$8,300" sub="Dec 1 · no more paychecks" w={560}/></div>
    <div style={{position: 'absolute', left: 660, top: 640}}><Stat label="Lasts" value="36 days" sub="Jan 5" w={350} accent size={72}/></div>
    <div style={{position: 'absolute', left: 70, top: 900}}><Ledger f={99999} rows={4}/></div>
    <div style={{position: 'absolute', left: 300, top: 1340}}><span style={{fontWeight: 800, fontSize: 30, color: '#fff', background: C.ink, borderRadius: 999, padding: '12px 26px', whiteSpace: 'nowrap'}}>The first bill she can't cover</span></div>
    <div style={{position: 'absolute', left: 70, top: 1330}}><Person who="her" mood="sad" h={230}/></div>
    <div style={{position: 'absolute', left: 640, top: 1560}}><span style={{fontWeight: 800, fontSize: 22, color: C.ink, background: '#fff', borderRadius: 999, padding: '8px 20px'}}>illustrative example</span></div>
  </AbsoluteFill>
);
