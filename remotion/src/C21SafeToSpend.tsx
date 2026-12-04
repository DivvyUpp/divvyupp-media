// Artifact Reel 2026-12-04-c21-safe-to-spend (content-playbook concept 21, "$8,400 in the bank, only $300 to spend", calc).
// Told as a scene: he has a $600 couch in the cart because checking says $8,400; she runs four numbers first.
// Every number is illustrative: $8,400 - $6,600 bills before payday - $1,000 savings - $500 groceries and gas = $300.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_c21.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY, TopLabel,
  bounce, soft, sp, useCurrentFrame, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[2, 6, '$8,400.'], [10, 10, '$600'], [15, 16, '40%'], [56, 59, '$8,400.'], [69, 69, '15th.'], [77, 78, '$6,600.'],
  [81, 81, '$1,000'], [89, 90, '$800'], [105, 105, '15th.'], [106, 107, '$500.'], [111, 113, '$300.'], [115, 118, '$8,400.'], [131, 132, '$300']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$8,400.', '$600', 'couch', 'grand,"', 'four', 'fourth', '$6,600.', '$800', 'enough,"', '$500.', '$300.', 'plan.', 'guilt-free.',
  'balance', 'spending']);
const {at, ln, end} = clock(RAW);
export const END_C21 = end + 96;
const S2 = at(20) - 6, S3 = at(41) - 6, S4 = at(54) - 6, S5 = at(108) - 6, S6 = at(119) - 6, S7 = at(135) - 6;

const TITLE = 'Safe to Spend Before Payday';
const ROWS: RowSpec[] = [
  {label: 'What’s in checking', value: '$8,400'},
  {label: 'Bills before payday (the 15th)', value: '−$6,600', sub: 'rent, car, card bill, daycare'},
  {label: 'Savings, moved out first', value: '−$1,000'},
  {label: 'Groceries and gas until payday', value: '−$500'},
];

// a white card: small grey line, big value, a note
const Card: React.FC<{p: number; what: string; amt: string; note?: string; orange?: boolean; strike?: boolean}> = ({p, what, amt, note, orange, strike}) => (
  <div style={{flex: 1, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.9 + 0.1 * Math.min(p, 1.05)})`}}>
    <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{what}</div>
    <div style={{fontSize: 72, fontWeight: 700, letterSpacing: -1.5, color: orange ? C.orange : C.ink, lineHeight: 1.08, textDecoration: strike ? 'line-through' : 'none',
      textDecorationThickness: 5}}>{amt}</div>
    {note && <div style={{fontSize: 30, fontWeight: 600, color: orange ? C.orange : C.ink}}>{note}</div>}
  </div>
);

// 0-8 s: both of them, the balance and the couch in frame 0
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Float amp={4} period={80}><div style={{display: 'flex', gap: 24}}>
        <Card p={sp(f, -6, bounce)} what="Checking" amt="$8,400" note="Payday: the 15th"/>
        <Card p={sp(f, -2, bounce)} what="In his cart: a couch" amt="$600" note={f >= ln(15) ? '40% off, tonight only' : 'Ready to buy'} orange/>
      </div></Float></At>
      <Duo him={f >= ln(7) ? 'happy' : 'neutral'} her="neutral" changedAt={ln(7)} y0={960} h0={560}/>
    </AbsoluteFill>
  );
};
// 8-15 s: "We have eight grand." / "Four numbers first."
const Argue: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 24}}>
        <Card p={1} what="Checking" amt="$8,400"/>
        <Card p={1} what="The couch" amt="$600" orange/>
      </div></At>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <Say p={sp(f, ln(20), bounce)} who="him" text="“We have eight grand.”" y={880}/>
      <Say p={sp(f, ln(28), bounce)} who="her" text="“Four numbers first.”" y={990}/>
      <Duo him="happy" her={f >= ln(28) ? 'confused' : 'neutral'} changedAt={ln(28)} y0={1120} h0={480}/>
    </AbsoluteFill>
  );
};
// 15-20 s: the empty card; step 4 "decides the couch"
const Loop: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, S3 + 6 + i * 4, soft));
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={ROWS} tight slots={slots} fills={[0, 0, 0, 0]} hot={f >= ln(49) ? 3 : f >= ln(46) ? 1 : -1}
        hints={['', 'most stop here', '', 'decides the couch']} hintO={[0, sp(f, ln(43), soft), 0, sp(f, ln(49), soft)]}/></At>
      <Duo him="neutral" her="neutral" y0={1300} h0={320}/>
    </AbsoluteFill>
  );
};
// 20-51 s: the card fills as each amount is said; what's left counts down underneath
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [f >= ln(56) ? 1 : f >= ln(54) ? 0.6 : 0, f >= ln(77) ? 1 : f >= ln(60) ? 0.6 : 0, f >= ln(81) ? 1 : f >= ln(79) ? 0.6 : 0,
    f >= ln(106) ? 1 : f >= ln(99) ? 0.6 : 0];
  const hot = f >= ln(99) ? 3 : f >= ln(79) ? 2 : f >= ln(60) ? 1 : 0;
  const left = f >= ln(106) ? '$300' : f >= ln(89) ? '$800' : f >= ln(77) ? '$1,800' : f >= ln(56) ? '$8,400' : '';
  const him = f >= ln(106) ? 'worried' : f >= ln(92) ? 'happy' : 'neutral';
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={ROWS} tight fills={fills} hot={hot} hints={['', '', '', 'decides the couch']} hintO={[0, 0, 0, 1]}>
        {left && <Strip title={`Left: ${left}`}/>}
      </Formula></At>
      <Say p={sp(f, ln(92), bounce)} o={f >= ln(106) ? 0 : 1} who="him" text="“Still enough. I’m buying it.”" y={1250} size={40}/>
      <Duo him={him} her="neutral" changedAt={ln(106)} y0={1360} h0={280}/>
    </AbsoluteFill>
  );
};
// 51-55 s: the answer, side by side
const Result: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 24}}>
        <Card p={sp(f, S5 + 4, bounce)} what="Balance" amt="$8,400" strike={f >= ln(114)}/>
        <Card p={sp(f, ln(108), bounce)} what="Safe to spend" amt="$300" note="until the 15th" orange/>
      </div></At>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <Duo him={f >= ln(114) ? 'confused' : 'worried'} her="neutral" changedAt={ln(114)} y0={960} h0={560}/>
    </AbsoluteFill>
  );
};
// 55-63 s: the couch moves to next month; this week's $300, no guilt
const After: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 24}}>
        <Card p={sp(f, S6 + 4, bounce)} what="The couch" amt="$600" note="Next month’s plan"/>
        <Card p={sp(f, ln(129), bounce)} what="This week" amt="$300" note="Guilt-free" orange/>
      </div></At>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <Duo him="happy" her="happy" changedAt={ln(119)} y0={960} h0={560}/>
    </AbsoluteFill>
  );
};
// 63 s to the end: the finished card, held for a screenshot
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={600}><Formula title={TITLE} rows={ROWS} tight fills={[1, 1, 1, 1]} side="your numbers">
        <Strip title="Safe to spend: $300, not $8,400" cells={[['$8,400', 'balance'], ['−$8,100', 'spoken for'], ['$300', 'safe']]} firstOrange={false}/>
      </Formula></At>
      <Center y={1450}><Tag p={sp(f, ln(141), bounce)} t="Send this to whoever you share checking with" orange size={32}/></Center>
      <Center y={1545}><div style={{fontSize: 28, fontWeight: 600, color: GREY, opacity: Math.min(sp(f, ln(141) + 10, soft) * 1.6, 1)}}>Illustrative example · use your own numbers</div></Center>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(10), 0.35], ['whoosh', S2, 0.35], ['pop', ln(20), 0.35], ['pop', ln(28), 0.35], ['whoosh', S3, 0.35],
  ['thud', ln(49), 0.35], ['whoosh', S4, 0.35], ['pop', ln(56), 0.35], ['pop', ln(77), 0.35], ['pop', ln(81), 0.35], ['pop', ln(92), 0.3],
  ['thud', ln(106), 0.4], ['whoosh', S5, 0.35], ['thud', ln(108), 0.45], ['whoosh', S6, 0.35], ['pop', ln(129), 0.35],
  ['whoosh', S7, 0.35], ['pop', ln(141), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C21SafeToSpend: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first keep><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Argue/></Scene>
    <Scene from={S3} to={S4} keep><Loop/></Scene>
    <Scene from={S4} to={S5} cut><Build/></Scene>
    <Scene from={S5} to={S6}><Result/></Scene>
    <Scene from={S6} to={S7} keep><After/></Scene>
    <Scene from={S7} to={END_C21} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c21.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C21Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 72, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Checking says <span style={{color: C.orange}}>$8,400</span>.</div><div>He wants the couch.</div><div style={{fontSize: 56, marginTop: 10}}>How much is safe to spend?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 640, display: 'flex', gap: 24}}>
      <Card p={1} what="Checking" amt="$8,400" note="Payday: the 15th"/>
      <Card p={1} what="In his cart: a couch" amt="$600" note="40% off, tonight only" orange/>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 900, display: 'flex', justifyContent: 'center'}}>
      <span style={{fontSize: 40, fontWeight: 700, color: WHITE, background: C.ink, borderRadius: 999, padding: '12px 30px'}}>Four numbers. The answer: <span style={{color: C.orange}}>not $8,400</span></span></div>
    <div style={{position: 'absolute', left: GRID.l, top: 990, fontSize: 26, fontWeight: 700, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
    <Duo him="happy" her="confused" y0={1060} h0={520}/>
  </AbsoluteFill>
);
