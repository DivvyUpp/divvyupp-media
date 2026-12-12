// Artifact Reel 2026-12-12-c22-rolling-budget (content-playbook concept 22, "Why your monthly budget fails", calc;
// every number illustrative). Told as a scene: Lena is about to skip Jo's birthday dinner because she has spent $1,400
// of her $2,000 spending budget by the 10th; Jo sends three steps; step 3 (divide by the days left, redo it after every
// spend) turns the $90 dinner into "$30 to about $27 a day" and she goes.
// The card (the playbook's Rolling Spending Calculator), arithmetic re-checked 2026-12-12, 30-day month:
//   1 the month's spending budget $2,000 (bills already paid)
//   2 minus what's spent by day 10: $1,400 -> $600 left
//   3 divide by the days left: $600 / 20 = $30 a day; redo it after every spend
//   rehook: the old number $2,000 / 30 = $66.67, "about $67": days 11-18 = 8 x $67 = $536, $64 left, gone on the 19th;
//           days 20-30 = 11 days with $0
//   redo after a spend: $90 dinner, if that is all she spends that day: $600 - $90 = $510 for the other 19 days
//           = $26.84 a day, "about $27"
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline} from './reelkit';
import wordsJson from './words_c22r.json';
import {makeWords, makeHL, clock, Scene, At, Formula, RowSpec, CW, WHITE, GREY, SHADOW, ROW, DIV, One, Strip,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c22r.json
const W = makeWords(RAW, [[11, 11, '10th,'], [15, 16, '$1,400'], [19, 19, '$2,000'], [26, 26, '$67'], [56, 57, '$2,000.'], [62, 63, '$600'],
  [65, 65, '$67'], [72, 72, '19th.'], [79, 79, '20'], [81, 81, '$30'], [90, 90, '$0?'], [96, 96, '$90.'], [100, 100, '19'], [104, 104, '$30'], [107, 107, '$27.'],
  [108, 108, '“$30'], [110, 110, '$27?']]);
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!]["”]?$/.test(w), commaQ = (w: string) => /[,:]["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i === W.length - 1 || endQ(w.w) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 7 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['skip', 'dinner.', '10th,', '$1,400', '$2,000', '$67', 'problem.', 'redo', 'three', 'fixed', 'skips.', '$2,000.', 'minus', '$600', 'gone', '19th.',
  'divide', '$30', 'Redo', '$0?', 'Stop', '$90.', '19', '$27.', '$27?', 'in."', 'perfect', 'adjusts.', 'shares']);
const {at, ln, end} = clock(RAW);
export const END_C22R = end;
const S2 = at(34) - 6, S5 = at(108) - 6;
const P_BAR = ln(58), P_OLD = ln(65), P_STEP3 = ln(73), P_DIN = ln(95);
const SHEET = ln(125);
const TAP = at(131) + 10;

const TITLE = 'The Rolling Spending Calculator';
const Label30: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 572, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE · 30-DAY MONTH</div>;

const rowsAt = (f: number): RowSpec[] => [
  {label: 'The month’s spending budget', value: f >= ln(56) ? '$2,000' : '?', sub: f >= ln(56) ? 'Bills already paid' : undefined},
  {label: 'Minus what’s spent so far', value: f >= ln(62) ? '$600 left' : f >= ln(59) ? '−$1,400 by day 10' : '?', sub: f >= ln(62) ? '$1,400 spent by day 10' : undefined},
  {label: 'Divide by the days left', value: f >= ln(81) ? '$30 a day for 20 days' : f >= ln(79) ? '20 days left' : '?',
    sub: f >= ln(89) ? 'Redo after every spend. Below $0? Stop, redo.' : f >= ln(84) ? 'Redo it after every spend' : undefined},
];
const fillsAt = (f: number) => [f >= ln(56) ? 1 : 0.6, f >= ln(59) ? 1 : 0.6, f >= ln(79) ? 1 : 0.6];
const hotAt = (f: number) => (f >= ln(73) ? 2 : f >= ln(58) ? 1 : f >= ln(53) ? 0 : -1);

const Pill: React.FC<{p: number; t: React.ReactNode; dark?: boolean; size?: number}> = ({p, t, dark, size = 32}) => (
  <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: size, borderRadius: 999, padding: '10px 26px', whiteSpace: 'nowrap',
    background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink, boxShadow: SHADOW, border: dark ? 'none' : `3px solid ${C.ink}`, opacity: p > 0 ? Math.min(p * 1.6, 1) : 0,
    transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'left center'}}>{t}</span>
);

// ---------- the chat with Jo (frame 0 already shows the invite) ----------
const Msg: React.FC<{p: number; text: string; me?: boolean; size?: number}> = ({p, text, me, size = 38}) => (
  <div style={{display: 'flex', justifyContent: me ? 'flex-end' : 'flex-start', marginTop: 12, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 24}px) scale(${0.9 + 0.1 * Math.min(p, 1.05)})`, transformOrigin: me ? 'right bottom' : 'left bottom'}}>
    <div style={{maxWidth: 620, fontSize: size, fontWeight: 700, lineHeight: 1.2, padding: '12px 24px', borderRadius: 26,
      borderTopLeftRadius: me ? 26 : 8, borderBottomRightRadius: me ? 8 : 26, background: me ? C.ink : ROW, color: me ? WHITE : C.ink}}>{text}</div>
  </div>
);
const Chat: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Box w={CW} style={{padding: '18px 26px 20px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{width: 56, height: 56, borderRadius: 28, background: C.orange, color: WHITE, fontSize: 26, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>J</div>
        <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>Jo · text message</div>
      </div>
      <Msg p={1} text="Birthday dinner Saturday? About $90."/>
      {f >= ln(7) && <Msg p={sp(f, ln(7), bounce)} me text="I can’t."/>}
      {f >= ln(25) && <Msg p={sp(f, ln(25), bounce)} text="Your $67 a day is the problem. Do this."/>}
    </Box>
  );
};

// ---------- the month as 30 day tiles (two rows of 15) ----------
type Tile = {bg: string; border?: string; o?: number};
const Tiles: React.FC<{tile: (i: number) => Tile}> = ({tile}) => (
  <div style={{display: 'grid', gridTemplateColumns: 'repeat(15, 1fr)', gap: 6, marginTop: 12}}>
    {Array.from({length: 30}).map((_, i) => {
      const t = tile(i);
      return <div key={i} style={{height: 40, borderRadius: 8, background: t.bg, opacity: t.o ?? 1, border: t.border ?? 'none', boxSizing: 'border-box'}}/>;
    })}
  </div>
);
const TileFoot: React.FC<{l: string; r: React.ReactNode}> = ({l, r}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 10}}>
    <span style={{fontSize: 28, fontWeight: 700, color: GREY}}>{l}</span><span style={{fontSize: 30, fontWeight: 700, color: C.ink}}>{r}</span>
  </div>
);
const SPENT = (i: number) => i < 10;
// hook and promise: days 1-10 spent; $1,400 appears as it is said
const MonthNow: React.FC = () => {
  const f = useCurrentFrame();
  const shown = f >= ln(15);
  return (
    <Box w={CW} style={{padding: '18px 28px 18px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Lena’s spending budget · day 10</div>
        <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, color: C.orange}}>{shown ? '$1,400' : '$?'}<span style={{fontSize: 28, color: GREY}}> spent</span></div>
      </div>
      <Tiles tile={i => ({bg: SPENT(i) ? C.orange : ROW})}/>
      <TileFoot l="Day 1" r={<>of <span style={{color: C.ink}}>{f >= ln(19) ? '$2,000' : '$?'}</span> for the month</>}/>
    </Box>
  );
};
// step 2: what is left, to true scale ($2,000 = the full bar)
const LeftBar: React.FC = () => {
  const f = useCurrentFrame();
  const BW = CW - 56;
  const a = interpolate(f, [ln(59), ln(61) + 4], [0, 1], {...CL, easing: ease});
  const b = sp(f, ln(62), soft);
  return (
    <Box w={CW} style={{padding: '22px 28px 24px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Her $2,000 month, on day 10</div>
        <div style={{fontSize: 52, fontWeight: 800, color: C.ink, letterSpacing: -1, opacity: Math.min(b * 1.6, 1)}}>$600 left</div>
      </div>
      <div style={{position: 'relative', height: 56, marginTop: 14, borderRadius: 14, background: ROW, overflow: 'hidden', width: BW}}>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: 0, width: (1400 / 2000) * BW * a, background: C.orange}}/>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: (1400 / 2000) * BW, width: (600 / 2000) * BW * Math.min(b, 1), background: C.ink, borderLeft: `3px solid ${WHITE}`}}/>
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 30, fontWeight: 700}}>
        <span style={{color: C.orange, opacity: a}}>Spent $1,400</span><span style={{color: C.ink, opacity: Math.min(b * 1.6, 1)}}>Left $600</span>
      </div>
    </Box>
  );
};
// rehook: keep spending the old $67 a day and the $600 is gone on day 19; days 20-30 have $0
const OldNumber: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = ln(65), t1 = ln(72) + 4;
  const d = interpolate(f, [t0, t1], [0, 9], CL);          // days 11-19 used up, one tile at a time
  const left = Math.max(0, 600 - 67 * Math.floor(d));
  const shownLeft = Math.floor(d) >= 9 ? 0 : left;
  const empty = sp(f, ln(72), soft);
  return (
    <Box w={CW} style={{padding: '18px 28px 18px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Keep the old number: $67 a day</div>
        <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, color: shownLeft === 0 ? C.orange : C.ink}}>${shownLeft}<span style={{fontSize: 28, color: GREY}}> left</span></div>
      </div>
      <Tiles tile={i => SPENT(i) ? {bg: C.orange} : i < 10 + Math.floor(d) ? {bg: C.ink} : i >= 19 ? {bg: WHITE, border: `3px dashed ${empty > 0.5 ? C.orange : C.muted}`} : {bg: ROW}}/>
      <TileFoot l={Math.floor(d) >= 9 ? 'Day 19: only $64, then gone' : `Day ${10 + Math.max(1, Math.ceil(d))} · −$67 a day`}
        r={<span style={{color: C.orange, opacity: Math.min(empty * 1.6, 1)}}>11 days with $0</span>}/>
    </Box>
  );
};
// step 3: the $600 spread over the 20 days left
const NewNumber: React.FC = () => {
  const f = useCurrentFrame();
  const d = interpolate(f, [ln(79), ln(80) + 8], [0, 20], CL);
  const v = sp(f, ln(81), bounce);
  const redo = sp(f, ln(84), soft);
  return (
    <Box w={CW} style={{padding: '18px 28px 18px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>$600 over the 20 days left</div>
        <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, color: C.orange, opacity: Math.min(v * 1.6, 1)}}>$30<span style={{fontSize: 28, color: GREY}}> a day</span></div>
      </div>
      <Tiles tile={i => SPENT(i) ? {bg: C.orange} : i < 10 + d ? {bg: C.ink} : {bg: ROW}}/>
      <TileFoot l="Days 11 to 30" r={<span style={{opacity: Math.min(redo * 1.6, 1)}}>Redo it after every spend</span>}/>
    </Box>
  );
};
// redo after a spend: the dinner, one row per money change
const LRow: React.FC<{k: string; v: string; p: number; orange?: boolean; bold?: boolean; top?: boolean; big?: boolean}> = ({k, v, p, orange, bold, top, big}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderTop: top ? 'none' : `2px solid ${DIV}`,
    opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <span style={{fontSize: 30, fontWeight: 700, color: bold ? C.ink : GREY}}>{k}</span>
    <span style={{fontSize: big ? 44 : 36, fontWeight: 700, color: orange ? C.orange : C.ink, letterSpacing: -0.5}}>{v}</span>
  </div>
);
const Dinner: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Box w={CW} style={{padding: '16px 28px 14px'}}>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginBottom: 2}}>Redo it: dinner is all she spends Saturday</div>
      <LRow top k="Left on day 10" v="$600" p={1}/>
      {f >= ln(96) - 1 && <LRow k="Birthday dinner" v="−$90" p={sp(f, ln(96), bounce)} orange/>}
      {f >= ln(100) - 1 && <LRow k="Left for the other 19 days" v="$510" p={sp(f, ln(100), bounce)} bold/>}
      {f >= ln(107) - 1 && <LRow k="Each of those days (was $30)" v="$26.84" p={sp(f, ln(107), bounce)} orange bold big/>}
    </Box>
  );
};

// ---------- scenes ----------
// 0-12 s: Jo's invite, Lena's "I can't", her month, Lena. Frame 0 already shows the invite, the spent days and Lena.
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={630}><Chat/><div style={{height: 22}}/><MonthNow/></At>
      <One who="her" mood={f >= ln(25) ? 'confused' : 'worried'} y={1268} h={380} changedAt={ln(25)}/>
    </AbsoluteFill>
  );
};

const LOW = 1150;
// 12-41 s: the card builds as its words are spoken; under it one panel per step
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2].map(i => sp(f, S2 + 6 + i * 4, soft));
  const win = (a: number, b: number) => {
    const p = sp(f, a, soft);
    const o = interpolate(f, [b - 5, b + 1], [1, 0], CL);
    return {show: f >= a - 2 && f < b + 2, s: {position: 'absolute' as const, left: GRID.l, top: LOW, opacity: Math.min(p * 1.6, 1) * o, transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}};
  };
  const now = win(S2, P_BAR), bar = win(P_BAR, P_OLD), old = win(P_OLD, P_STEP3), step3 = win(P_STEP3, P_DIN), din = win(P_DIN, S5 + 8);
  const lena: Mood = f >= ln(107) ? 'happy' : f >= ln(96) ? 'confused' : 'worried';
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><Formula title={TITLE} rows={rowsAt(f)} slots={slots} fills={fillsAt(f)} ph="Step" tight hot={hotAt(f)}
        tags={[undefined, undefined, f < ln(81) ? 'what $67 a day skips' : undefined]} tagO={[1, 1, sp(f, ln(44), soft)]}/></At>
      {now.show && <div style={now.s}><MonthNow/>
        <One who="her" mood="confused" y={210} h={270} x={CW / 2 - 100}/></div>}
      {bar.show && <div style={bar.s}><LeftBar/>
        <One who="her" mood="worried" y={225} h={255} x={CW / 2 - 94}/></div>}
      {old.show && <div style={old.s}><OldNumber/>
        <One who="her" mood="worried" y={210} h={270} x={CW / 2 - 100} changedAt={ln(69)}/></div>}
      {step3.show && <div style={step3.s}><NewNumber/>
        <One who="her" mood="neutral" y={210} h={270} x={CW / 2 - 100} changedAt={ln(81)}/></div>}
      {din.show && <div style={din.s}><Dinner/>
        <One who="her" mood={lena} y={310} h={170} x={CW / 2 - 63} changedAt={ln(107)}/></div>}
    </AbsoluteFill>
  );
};

// a compact share row under the card, named recipient, Send tapped on the last word
const Share: React.FC = () => {
  const f = useCurrentFrame();
  const p = sp(f, SHEET, soft);
  const press = interpolate(f, [TAP - 2, TAP, TAP + 5], [0, 1, 0], CL);
  const sent = f >= TAP + 3;
  return (
    <div style={{position: 'absolute', left: GRID.l, top: 1505, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 60}px)`}}>
      <Box w={CW} style={{padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 64, height: 64, flexShrink: 0, borderRadius: 32, background: C.ink, color: WHITE, fontSize: 26, fontWeight: 800,
          display: 'flex', alignItems: 'center', justifyContent: 'center'}}>S</div>
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{fontSize: 30, fontWeight: 800, lineHeight: 1.15}}>Share to Sam · our budget</div>
          <div style={{fontSize: 26, fontWeight: 700, color: GREY}}>“Redo ours tonight?”</div>
        </div>
        <div style={{position: 'relative', flexShrink: 0, background: sent ? C.ink : C.orange, color: WHITE, fontSize: 30, fontWeight: 800, borderRadius: 999,
          padding: '14px 30px', transform: `scale(${1 - 0.08 * press})`}}>{sent ? 'Sent' : 'Send'}
          {f >= TAP - 2 && f < TAP + 18 && <div style={{position: 'absolute', left: '50%', top: '50%', width: 30 + 90 * interpolate(f, [TAP - 2, TAP + 18], [0, 1], CL),
            height: 30 + 90 * interpolate(f, [TAP - 2, TAP + 18], [0, 1], CL), transform: 'translate(-50%, -50%)', borderRadius: '50%',
            border: `4px solid ${C.ink}`, opacity: interpolate(f, [TAP - 2, TAP + 18], [0.8, 0], CL)}}/>}
        </div>
      </Box>
    </div>
  );
};

const FinalCard: React.FC<{p?: number}> = ({p = 1}) => (
  <Formula title={TITLE} rows={rowsAt(99999)} fills={[1, 1, 1]} hot={2} ph="Step" tight>
    <Strip p={p} title="Redo it: a $90 dinner, all she spends that day" cells={[['$510', 'left after dinner'], ['$26.84 a day', 'the other 19 days, was $30']]}/>
  </Formula>
);

// 41 s to the end: Lena's "I'm in", the finished card held for a screenshot, the share row below it
const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  const say = sp(f, ln(108), bounce);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><FinalCard p={sp(f, S5 + 2, soft)}/></At>
      <One who="her" mood="happy" y={1310} h={180} x={GRID.l + 10} changedAt={ln(111)}/>
      <div style={{position: 'absolute', left: GRID.l + 175, top: 1340, opacity: Math.min(say * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(say, 1.05)})`, transformOrigin: 'left bottom'}}>
        <div style={{fontSize: 40, fontWeight: 800, lineHeight: 1.2, padding: '18px 28px', borderRadius: 30, borderBottomLeftRadius: 8, background: WHITE, color: C.ink, boxShadow: SHADOW}}>
          “$30 to $27? {f >= ln(111) ? <span style={{color: C.orange}}>I’m in.</span> : null}”</div>
      </div>
      <Share/>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(7), 0.35], ['pop', ln(15), 0.35], ['pop', ln(25), 0.35], ['whoosh', S2, 0.35], ['thud', ln(44), 0.35],
  ['pop', ln(56), 0.35], ['whoosh', P_BAR, 0.3], ['pop', ln(62), 0.35], ['whoosh', P_OLD, 0.3], ['thud', ln(72), 0.45], ['whoosh', P_STEP3, 0.3],
  ['pop', ln(81), 0.4], ['pop', ln(84), 0.3], ['pop', ln(89), 0.3], ['whoosh', P_DIN, 0.3], ['pop', ln(96), 0.35], ['pop', ln(100), 0.3], ['thud', ln(107), 0.4],
  ['pop', ln(108), 0.35], ['pop', ln(111), 0.4], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C22RollingBudget: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S5} keep><Build/></Scene>
    <Scene from={S5} to={END_C22R} last cut><EndScene/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c22r.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the result, inside y 300-1600
export const C22RollingBudgetCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 66, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink}}>
      <div>$1,400 gone by the 10th.</div>
      <div>Skip the <span style={{color: C.orange}}>$90</span> birthday dinner?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW + 105, top: 500}}>
      <Box w={CW + 105} style={{padding: '18px 26px 22px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 56, height: 56, borderRadius: 28, background: C.orange, color: WHITE, fontSize: 26, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>J</div>
          <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>Jo · text message</div>
        </div>
        <Msg p={1} text="Birthday dinner Saturday? About $90." size={42}/>
        <Msg p={1} me text="I can’t. I’ve blown $1,400 of my $2,000." size={42}/>
      </Box>
    </div>
    <One who="her" mood="happy" y={930} h={560} x={40}/>
    <div style={{position: 'absolute', left: 470, top: 1000, width: 540}}>
      <div style={{background: WHITE, borderRadius: 30, borderBottomLeftRadius: 8, boxShadow: SHADOW, padding: '20px 28px', fontSize: 46, fontWeight: 800, lineHeight: 1.15, color: C.ink}}>
        “$30 to $27 a day? <span style={{color: C.orange}}>I’m in.</span>”</div>
      <div style={{marginTop: 26, background: C.ink, color: WHITE, borderRadius: 26, padding: '20px 26px'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: DIV}}>The Rolling Spending Calculator</div>
        <div style={{fontSize: 36, fontWeight: 700, marginTop: 6, lineHeight: 1.2}}>Divide what’s left by the days left.<br/><span style={{color: C.orange}}>Redo it after every spend.</span></div>
      </div>
      <div style={{marginTop: 18, fontSize: 30, fontWeight: 700, color: GREY}}>3 steps · illustrative example</div>
    </div>
  </AbsoluteFill>
);
