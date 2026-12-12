// Artifact Reel 2026-12-12-c17-second-salary (content-playbook concept 17, "What is your second salary worth?", calc;
// every number illustrative). Told as a scene: Marcus's $70,000 job keeps $1,700 a month after daycare and work costs;
// "So I'll quit." Priya says that's not the real number; the four steps; step 4 prices what the cash misses.
// The card (The Second Income Calculator), arithmetic re-checked 2026-12-12:
//   1 take-home $4,300 a month
//   2 childcare -$2,000 (their daughter is 2: full-time daycare until kindergarten, 3 years)
//   3 work costs -$600 (commute, lunches, work clothes): 4,300 - 2,000 - 600 = $1,700 a month; x 12 = $20,400 a year
//   4 what the cash misses: the family health plan is on his job; moving the family to Priya's plan costs $500 more a
//     month = $6,000 a year; his employer's 5% match = 5% x 70,000 = $3,500 a year (if he puts in 5%);
//     20,400 + 6,000 + 3,500 = $29,900 a year ("almost thirty thousand, not twenty"); future earnings and
//     fulfillment are weighed, not priced.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline} from './reelkit';
import wordsJson from './words_c17s.json';
import {makeWords, makeHL, clock, Scene, At, Formula, RowSpec, CW, WHITE, GREY, SHADOW, ROW, DIV, DARK_SUB, Say, One, Pair, Strip,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

// "Seventeen" is stamped at 3.98 s but the voice says it from ~4.5 s (a beat after "keep?"; RMS check): pin it
const RAW = (wordsJson as Word[]).map((w, i) => (i === 10 ? {...w, s: 4.55} : w));
// [first word, last word, shown as]; checked against words_c17s.json
const W = makeWords(RAW, [[2, 3, '$70,000.'], [10, 11, '$1,700'], [46, 47, '$4,300.'], [50, 51, '$2,000.'], [55, 56, '$600.'],
  [76, 77, '$500'], [83, 84, '$3,500'], [90, 91, '$30,000'], [95, 95, '$20,000.']]);
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!;]["”]?$/.test(w), commaQ = (w: string) => /[,:]["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i === W.length - 1 || endQ(w.w) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 7 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['$70,000.', 'keep?', '$1,700', 'quit."', 'only', 'cash.', 'Four', 'second', 'salary', 'three.', '$4,300.', '$2,000.', '$600.',
  'you,"', 'misses.', 'health', '$500', '$3,500', 'match.', 'benefits:', '$30,000', '$20,000.', 'kindergarten', 'years.', '"Okay.', 'yet."', 'calculation', 'stay', 'home.']);
const {at, ln, end} = clock(RAW);
export const END_C17S = end;
const S2 = at(28) - 6, S5 = at(104) - 6;
const SHEET = ln(108);
const TAP = at(119) + 10;

const TITLE = 'The Second Income Calculator';
const Label30: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 572, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>;

const LABELS = ['Take-home pay', 'Childcare', 'Work costs: commute, lunches, clothes', 'What the cash misses, per year'];
const rowsAt = (f: number): RowSpec[] => [
  {label: LABELS[0], value: f >= ln(46) ? '$4,300 a month' : '?'},
  {label: LABELS[1], value: f >= ln(50) ? '−$2,000 a month' : '?'},
  {label: LABELS[2], value: f >= ln(55) ? '−$600 a month' : '?', sub: f >= ln(56) ? 'Cash kept: $1,700 a month · $20,400 a year' : undefined},
  {label: LABELS[3], value: f >= ln(83) ? '+$9,500 in benefits' : f >= ln(76) ? '+$6,000 in benefits' : '?', sub: f >= 99990 ? 'Health plan $6,000 + match he earns $3,500' : undefined},
];
const fillsAt = (f: number) => [f >= ln(46) ? 1 : f >= ln(44) ? 0.6 : 0, f >= ln(50) ? 1 : f >= ln(48) ? 0.6 : 0,
  f >= ln(55) ? 1 : f >= ln(52) ? 0.6 : 0, f >= ln(76) ? 1 : f >= ln(61) ? 0.6 : 0];
const hotAt = (f: number) => (f >= ln(61) ? 3 : f >= ln(52) ? 2 : f >= ln(48) ? 1 : f >= ln(44) ? 0 : -1);

const Pill: React.FC<{p: number; t: React.ReactNode; dark?: boolean; size?: number}> = ({p, t, dark, size = 32}) => (
  <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: size, borderRadius: 999, padding: '10px 26px', whiteSpace: 'nowrap',
    background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink, boxShadow: SHADOW, border: dark ? 'none' : `3px solid ${C.ink}`, opacity: p > 0 ? Math.min(p * 1.6, 1) : 0,
    transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'left center'}}>{t}</span>
);

// the daycare contract on the kitchen table (drawn, no emoji)
const Contract: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.07 * Math.sin(interpolate(f, [ln(15), ln(15) + 10], [0, Math.PI], CL));
  const sal = sp(f, ln(2), bounce);
  const kept = sp(f, ln(10), bounce);
  return (
    <Box w={CW} style={{padding: '22px 28px', display: 'flex', gap: 26, alignItems: 'stretch'}}>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>Daycare · toddler room, age 2</div>
        <div style={{fontSize: 76, fontWeight: 800, color: C.orange, letterSpacing: -2, lineHeight: 1.05, transform: `scale(${pulse})`, transformOrigin: 'left center'}}>
          $2,000<span style={{fontSize: 36, color: GREY}}> a month</span></div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, marginTop: 10}}>
          <span style={{fontSize: 28, fontWeight: 700, color: GREY}}>Sign here</span>
          <div style={{flex: 1, borderBottom: `3px solid ${C.ink}`, marginBottom: 8}}/>
        </div>
      </div>
      <div style={{width: 250, flexShrink: 0, borderLeft: `2px solid ${DIV}`, paddingLeft: 24, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        <div style={{fontSize: 26, fontWeight: 700, color: GREY}}>Marcus’s job</div>
        <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1, opacity: f >= ln(2) - 2 ? Math.min(sal * 1.6, 1) : 1}}>{f >= ln(2) - 2 ? '$70,000' : '?'}</div>
        <div style={{fontSize: 26, fontWeight: 700, color: GREY, marginTop: 6}}>Family keeps</div>
        <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1, opacity: f >= ln(10) - 2 ? Math.min(kept * 1.6, 1) : 1, transform: `scale(${0.8 + 0.2 * Math.min(kept, 1.05)})`, transformOrigin: 'left center'}}>
          {f >= ln(10) - 2 ? <>$1,700<span style={{fontSize: 26, color: GREY}}>/mo</span></> : '?'}</div>
      </div>
    </Box>
  );
};

// 0-9.5 s: the contract, Marcus and Priya; frame 0 already shows all three
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const him: Mood = f >= ln(19) ? 'frustrated' : 'neutral';
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={630} p={sp(f, -8, bounce)}><Float amp={4} period={80}><Contract/></Float></At>
      {f >= ln(19) - 2 && <Say p={sp(f, ln(19), bounce)} who="him" text="“So I’ll quit.”" y={935} size={46}/>}
      {f >= ln(22) - 2 && <Say p={sp(f, ln(22), bounce)} who="her" text="“That’s only the cash.”" y={1040} size={44}/>}
      <Pair y={1140} h={480} him={him} her={f >= ln(22) ? 'happy' : 'neutral'} changedAt={f >= ln(22) ? ln(22) : ln(19)}/>
    </AbsoluteFill>
  );
};

// steps 1-3: his month to true scale ($4,300 = the full bar)
const MonthBar: React.FC = () => {
  const f = useCurrentFrame();
  const BW = CW - 56;
  const a = interpolate(f, [ln(50), ln(50) + 12], [0, 1], {...CL, easing: ease});
  const b = interpolate(f, [ln(55), ln(55) + 12], [0, 1], {...CL, easing: ease});
  const kept = sp(f, ln(56), bounce);
  const items: [string, string, number, string][] = [['Take-home', '$4,300', ln(44), '$4,300'], ['− Daycare', '$2,000', ln(50), '$2,300'], ['− Work costs', '$600', ln(55), '$1,700']];
  return (
    <Box w={CW} style={{padding: '20px 28px 24px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Marcus’s paycheck, each month</div>
        <div style={{fontSize: 52, fontWeight: 800, color: C.ink, letterSpacing: -1, opacity: Math.min(kept * 1.6, 1)}}>$1,700</div>
      </div>
      <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 8, padding: '0 18px', fontSize: 24, fontWeight: 700, color: GREY}}><span style={{width: 150, textAlign: 'right'}}>left</span></div>
      {items.map(([k, v, t, left]) => {
        const p = k === 'Take-home' ? 1 : sp(f, t, bounce);
        const shown = k === 'Take-home' ? f >= ln(46) - 2 : true;
        return (
          <div key={k} style={{display: 'flex', alignItems: 'center', background: ROW, borderRadius: 16, padding: '8px 18px', marginTop: 8, fontSize: 30, fontWeight: 700,
            opacity: Math.min(p * 1.6, 1), transform: `scale(${0.88 + 0.12 * Math.min(p, 1.05)})`, transformOrigin: 'left center'}}>
            <span style={{color: GREY, flex: 1}}>{k}</span><span style={{color: k === 'Take-home' ? C.ink : C.orange, width: 150, textAlign: 'right'}}>{shown ? v : '?'}</span>
            <span style={{color: C.ink, width: 150, textAlign: 'right'}}>{shown ? left : ''}</span>
          </div>
        );
      })}
      <div style={{position: 'relative', height: 44, marginTop: 16, borderRadius: 12, background: C.ink, overflow: 'hidden', width: BW, opacity: Math.min(sp(f, ln(46), soft) * 1.6, 1)}}>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: 0, width: (2000 / 4300) * BW * a, background: C.orange}}/>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: (2000 / 4300) * BW, width: (600 / 4300) * BW * b, background: C.orange, opacity: 0.6, borderLeft: `2px solid ${WHITE}`}}/>
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 26, fontWeight: 700}}>
        <span style={{color: C.orange, opacity: a}}>Daycare + work costs</span>
        <span style={{color: C.ink, opacity: Math.min(kept * 1.6, 1)}}>Kept · $20,400 a year</span>
      </div>
    </Box>
  );
};

// step 4: what the cash misses, priced line by line
const LRow: React.FC<{k: string; v: string; p: number; sub?: string; orange?: boolean; top?: boolean}> = ({k, v, p, sub, orange, top}) => (
  <div style={{padding: '8px 0', borderTop: top ? 'none' : `2px solid ${DIV}`, opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16}}>
      <span style={{fontSize: 30, fontWeight: 700, color: C.ink}}>{k}</span>
      <span style={{fontSize: 38, fontWeight: 800, color: orange ? C.orange : C.ink, letterSpacing: -0.5, whiteSpace: 'nowrap'}}>{v}</span>
    </div>
    {sub && <div style={{fontSize: 26, fontWeight: 600, color: GREY}}>{sub}</div>}
  </div>
);
const Misses: React.FC = () => {
  const f = useCurrentFrame();
  const tot = sp(f, ln(86), bounce);
  return (
    <Box w={CW} style={{padding: '18px 28px 18px'}}>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginBottom: 4}}>Cash plus benefits, each year</div>
      <LRow top k="Cash kept, $1,700 × 12" v="$20,400" p={1}/>
      <LRow k="Replacing his family health plan" v={f >= ln(76) ? '+$6,000' : '?'} p={sp(f, ln(66), bounce)} sub={f >= ln(73) ? 'On Priya’s plan it costs $500 more a month' : undefined} orange/>
      <LRow k="401(k) match he earns" v={f >= ln(83) ? '+$3,500' : '?'} p={sp(f, ln(81), bounce)} sub={f >= ln(83) ? '5% of pay, if he puts in 5% too' : undefined} orange/>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, padding: '12px 20px', borderRadius: 18, background: C.ink, color: WHITE,
        opacity: Math.min(tot * 1.6, 1), transform: `scale(${0.92 + 0.08 * Math.min(tot, 1.05)})`, transformOrigin: 'left center'}}>
        <span style={{fontSize: 32, fontWeight: 700}}>Cash + benefits</span>
        <span style={{fontSize: 46, fontWeight: 800, color: WHITE}}>$29,900 <span style={{fontSize: 28, color: DARK_SUB}}>a year</span></span>
      </div>
    </Box>
  );
};

// "daycare ends at kindergarten, his career doesn't": ten years, daycare cells stop after year 3, his job keeps going
const Years: React.FC = () => {
  const f = useCurrentFrame();
  const d = interpolate(f, [ln(98), ln(100) + 6], [0, 3], CL);
  const c = interpolate(f, [ln(102), ln(103) + 8], [0, 10], CL);
  const kg = sp(f, ln(100), bounce);
  const Cell: React.FC<{on: boolean; orange?: boolean}> = ({on, orange}) => (
    <div style={{flex: 1, height: 34, borderRadius: 6, background: on ? (orange ? C.orange : C.ink) : ROW}}/>
  );
  return (
    <Box w={CW} style={{padding: '18px 28px 20px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>The next 10 years</div>
        <div style={{fontSize: 26, fontWeight: 700, color: GREY}}>their daughter is 2</div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 14}}>
        <span style={{width: 230, fontSize: 28, fontWeight: 700, color: C.ink}}>Full-time care</span>
        <div style={{flex: 1, display: 'flex', gap: 5}}>{Array.from({length: 10}).map((_, i) => <Cell key={i} on={i < d} orange/>)}</div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 12}}>
        <span style={{width: 230, fontSize: 28, fontWeight: 700, color: C.ink}}>His career</span>
        <div style={{flex: 1, display: 'flex', gap: 5}}>{Array.from({length: 10}).map((_, i) => <Cell key={i} on={i < c}/>)}</div>
      </div>
      <div style={{position: 'relative', height: 44, marginTop: 8}}>
        <div style={{position: 'absolute', left: 244 + (CW - 56 - 244) * 0.3 - 4, top: 0, fontSize: 26, fontWeight: 800, color: C.orange, whiteSpace: 'nowrap',
          opacity: Math.min(kg * 1.6, 1)}}>▲ She starts kindergarten</div>
      </div>
      <div style={{display: 'flex', gap: 12, marginTop: 6}}>
        <Pill size={26} p={sp(f, ln(103), bounce)} t="Future earnings" dark/>
        <Pill size={26} p={sp(f, ln(103), bounce)} t="Does he want this work?"/>
      </div>
    </Box>
  );
};

const LOW = 1185;
// 9.5-40.5 s: the card builds as its words are spoken; under it one panel per beat
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, S2 + 6 + i * 4, soft));
  const win = (a: number, b: number) => {
    const p = sp(f, a, soft);
    const o = interpolate(f, [b - 5, b + 1], [1, 0], CL);
    return {show: f >= a - 2 && f < b + 2, s: {position: 'absolute' as const, left: GRID.l, top: LOW, opacity: Math.min(p * 1.6, 1) * o, transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}};
  };
  const pair = win(S2, ln(44)), month = win(ln(44), ln(57)), told = win(ln(57), ln(61) + 6), miss = win(ln(61) + 6, ln(96)), yrs = win(ln(96), S5 + 8);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><Formula title={TITLE} side="Marcus" rows={rowsAt(f)} slots={slots} fills={fillsAt(f)} ph="Step" tight hot={hotAt(f)}
        hints={['', '', '', 'what the cash misses']} hintO={[0, 0, 0, sp(f, ln(39), soft)]}/></At>
      {pair.show && <div style={pair.s}>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 10}}>
          <Pill p={sp(f, ln(39), bounce)} t={<>Don’t stop at step <span style={{color: C.orange}}>3</span></>} dark size={34}/>
        </div>
        <div style={{position: 'absolute', left: -GRID.l, top: 110}}><Pair y={0} h={340} him="confused" her="neutral"/></div>
      </div>}
      {month.show && <div style={month.s}><MonthBar/></div>}
      {told.show && <div style={told.s}>
        <Say p={sp(f, ln(57), bounce)} who="him" text="“Told you.”" y={0} size={46}/>
        <div style={{position: 'absolute', left: -GRID.l, top: 120}}><Pair y={0} h={330} him="happy" her="neutral" changedAt={ln(57)}/></div>
      </div>}
      {miss.show && <div style={miss.s}><Misses/></div>}
      {yrs.show && <div style={yrs.s}><Years/></div>}
    </AbsoluteFill>
  );
};

// a compact share row under the card: named recipient, Send tapped on the last word
const Share: React.FC = () => {
  const f = useCurrentFrame();
  const p = sp(f, SHEET, soft);
  const press = interpolate(f, [TAP - 2, TAP, TAP + 5], [0, 1, 0], CL);
  const sent = f >= TAP + 3;
  return (
    <div style={{position: 'absolute', left: GRID.l, top: 1505, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 60}px)`}}>
      <Box w={CW} style={{padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 64, height: 64, flexShrink: 0, borderRadius: 32, background: C.ink, color: WHITE, fontSize: 26, fontWeight: 800,
          display: 'flex', alignItems: 'center', justifyContent: 'center'}}>A</div>
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{fontSize: 30, fontWeight: 800, lineHeight: 1.15}}>Share to Alex · touring daycares</div>
          <div style={{fontSize: 26, fontWeight: 700, color: GREY}}>“All 4 steps with our numbers?”</div>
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

const RESULT: [string, string][] = [['$20,400', 'cash alone'], ['3 years', 'to kindergarten'], ['Weigh too', 'career, fulfillment']];
// 40.5 s to the end: Marcus's answer, the finished card held for a screenshot, the share row below it
const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><Formula title={TITLE} side="Marcus" rows={rowsAt(99999)} fills={[1, 1, 1, 1]} hot={3} ph="Step" tight>
        <Strip p={1} title="Cash + benefits: $29,900 a year, not $20,400" cells={RESULT} firstOrange={false}/>
      </Formula></At>
      <Say p={sp(f, ln(104), bounce)} who="him" text="“Okay. Not quitting yet.”" y={1400} size={40}/>
      <Share/>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(10), 0.35], ['pop', ln(15), 0.3], ['pop', ln(19), 0.35], ['pop', ln(22), 0.35], ['whoosh', S2, 0.35], ['thud', ln(39), 0.35],
  ['whoosh', ln(44), 0.3], ['pop', ln(46), 0.3], ['pop', ln(50), 0.3], ['pop', ln(55), 0.3], ['thud', ln(56), 0.45], ['pop', ln(57), 0.35],
  ['whoosh', ln(61) + 6, 0.3], ['pop', ln(66), 0.3], ['pop', ln(76), 0.35], ['pop', ln(83), 0.35], ['thud', ln(86), 0.45],
  ['whoosh', ln(96), 0.3], ['pop', ln(100), 0.35], ['pop', ln(103), 0.3], ['pop', ln(104), 0.35], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C17SecondSalary: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S5} keep><Build/></Scene>
    <Scene from={S5} to={END_C17S} last cut><EndScene/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c17s.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the result, inside y 300-1600
export const C17SecondSalaryCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 56, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink}}>
      <div>His <span style={{color: C.orange}}>$70,000</span> job keeps</div>
      <div><span style={{color: C.orange}}>$1,700</span> a month after</div>
      <div>daycare and work costs.</div>
      <div>“So I’ll quit.”</div>
      <div style={{fontSize: 34, marginTop: 10, color: GREY}}>The real number takes 4 steps · illustrative</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 660}}>
      <Formula title={TITLE} side="Marcus" rows={rowsAt(99999)} fills={[1, 1, 1, 1]} hot={3} ph="Step" tight>
        <Strip title="Cash + benefits: $29,900 a year, not $20,400" cells={RESULT} firstOrange={false}/>
      </Formula>
    </div>
    <Pair y={1475} h={125} him="happy" her="happy"/>
  </AbsoluteFill>
);
