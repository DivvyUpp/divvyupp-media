// Hook variant B (2026-12-08-c25b-coffee) of Artifact Reel C25 (2026-12-01-c25-guilt-free). Body byte-identical to A
// (same take, spliced at A's pause before "Here's"); only the opening line, first frame and cover changed.
// Original header: content-playbook concept 25, "The guilt-free spending formula",
// built as written (Srini, 2026-12-01). Calculation-backed, illustrative: $8,000 - $4,500 - $1,500 - $800 = $1,200 a
// month; x12/52 = $276.92 a week (about $277); x12/365 = $39.45 a day (about $39). Step 4 = a year of irregular costs / 12.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_c25b.json';
import {makeWords, makeLines, makeHL, clock, Scene, Tag, Center, At, One, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[0, 1, '$8,000'], [59, 61, '$8,000'], [72, 73, '$4,500.'], [80, 81, '$1,500.'], [85, 86, '$2,000'], [114, 114, '12.'],
  [116, 117, '$800'], [122, 123, '$1,200'], [127, 128, '$277'], [132, 133, '$39']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$8,000', 'balance', 'coffee.', 'number.', 'four-step', 'three.', 'job.', 'take-home', '$8,000', 'essentials.', '$4,500.', 'savings', '$1,500.',
  '$2,000', 'yet.', 'Christmas?', 'year', '12.', '$800', '$1,200', '$277', '$39', 'guilt-free.', 'Screenshot', 'partner,']);
const {at, ln, end} = clock(RAW);
export const END_C25B = end + 60;
const S2 = at(18) - 6, S3 = at(53) - 6, S4 = at(82) - 6, S5 = at(103) - 6, S6 = at(120) - 6, S7 = at(142) - 6;

const ROWS: RowSpec[] = [
  {label: 'Take-home pay', value: '$8,000 a month'},
  {label: 'Essentials', value: '− $4,500', sub: 'rent, bills, groceries'},
  {label: 'Savings and goals', value: '− $1,500', sub: 'taken out first'},
  {label: 'Irregular costs', value: '− $800', sub: 'a year of them ÷ 12'},
];
const TITLE = 'The Guilt-Free Formula';

// opening (variant B, 2026-12-08): $8,000 comes in, then a balance check before every coffee
const CHECKS: [string, string][] = [['Mon 8:04', '$5.40'], ['Tue 8:11', '$4.95'], ['Wed 7:58', '$5.40']];
const Pay: React.FC<{p: number}> = ({p}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW, marginBottom: 22,
    transform: `scale(${0.96 + 0.04 * Math.min(p, 1)})`}}>
    <div style={{flex: 1}}>
      <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>Take-home pay</div>
      <div style={{fontSize: 40, fontWeight: 800, color: C.ink}}>Comes in every month</div>
    </div>
    <div style={{fontSize: 52, fontWeight: 800, color: C.ink}}>+$8,000</div>
  </div>
);
const Check: React.FC<{t: string; amt: string; p: number}> = ({t, amt, p}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, background: WHITE, borderRadius: 26, padding: '16px 26px', boxShadow: SHADOW, marginBottom: 16,
    opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * -40}px) scale(${0.94 + 0.06 * Math.min(p, 1)})`}}>
    <div style={{width: 60, height: 60, borderRadius: 18, background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 30, height: 30, borderRadius: 15, border: `4px solid ${WHITE}`, boxSizing: 'border-box'}}/></div>
    <div style={{flex: 1}}>
      <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>{t} · checked balance</div>
      <div style={{fontSize: 36, fontWeight: 700, color: C.ink}}>Then: coffee</div>
    </div>
    <div style={{fontSize: 42, fontWeight: 700, color: C.orange}}>−{amt}</div>
  </div>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const ps = [sp(f, ln(8), bounce), sp(f, ln(11), bounce), sp(f, ln(13), bounce)];
  const q = sp(f, ln(15), bounce);
  return (
    <AbsoluteFill>
      <At y={630}><Pay p={sp(f, 0, bounce) + 1}/>{CHECKS.map(([t, a], i) => <Check key={t} t={t} amt={a} p={ps[i]}/>)}</At>
      <Center y={1200}><Tag p={Math.max(q, sp(f, 4, bounce))} t={f >= ln(15) ? 'Missing: one number' : 'Checking again?'} orange/></Center>
      <One who="her" mood={f >= ln(14) ? 'confused' : 'worried'} y={1300} h={360} changedAt={ln(14)}/>
    </AbsoluteFill>
  );
};
const Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft), slots = [0, 1, 2, 3].map(i => sp(f, S2 + 6 + i * 4, soft)), hint = sp(f, ln(36), soft);
  return (
    <AbsoluteFill>
      <At y={640} p={card}><Formula title={TITLE} rows={ROWS} fills={[0, 0, 0, 0]} slots={slots} tight hot={f >= ln(36) ? 3 : -1}
        hints={[undefined, undefined, undefined, "don't skip it"]} hintO={[0, 0, 0, hint]}/></At>
      <One who="her" mood="neutral" y={1290} h={350} from={S2 + 4}/>
    </AbsoluteFill>
  );
};
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [f >= ln(59) ? 1 : f >= ln(53) ? 0.6 : 0, f >= ln(72) ? 1 : f >= ln(64) ? 0.6 : 0, f >= ln(80) ? 1 : f >= ln(74) ? 0.6 : 0, 0];
  const hot = f >= ln(74) ? 2 : f >= ln(64) ? 1 : 0;
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={fills} tight hot={hot} hints={[undefined, undefined, undefined, "don't skip it"]} hintO={[0, 0, 0, 1]}/></At>
      <One who="her" mood="neutral" y={1290} h={350} from={S3 + 6}/>
    </AbsoluteFill>
  );
};
const CHIPS: [string, number][] = [['Christmas', 92], ['Vacation', 94], ['Car repair', 96]];
const Rehook: React.FC = () => {
  const f = useCurrentFrame();
  const left = sp(f, ln(85), bounce);
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, 0]} tight hot={3} hints={[undefined, undefined, undefined, 'still missing']} hintO={[0, 0, 0, 1]}>
        <Strip title={f >= ln(89) ? 'Left to spend: $2,000? Not yet.' : 'Left to spend: $2,000?'} p={left}/>
      </Formula></At>
      <div style={{position: 'absolute', left: GRID.l, top: 1310, display: 'flex', gap: 16}}>
        {CHIPS.map(([t, i]) => <Tag key={t} p={sp(f, ln(i), bounce)} t={t} size={34}/>)}
      </div>
      <div style={{opacity: interpolate(f, [ln(93) - 6, ln(93)], [1, 0], CL)}}><One who="her" mood="happy" y={1290} h={350} from={S4 + 6}/></div>
      <div style={{opacity: interpolate(f, [ln(93) - 6, ln(93)], [0, 1], CL)}}><One who="her" mood="worried" x={620} y={1400} h={250}/></div>
    </AbsoluteFill>
  );
};
const Step4: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, f >= ln(116) ? 1 : f >= ln(103) ? 0.6 : 0]} tight hot={3}/></At>
      <At y={1320} p={sp(f, ln(105), soft)}><Float amp={4}><div style={{background: WHITE, borderRadius: 22, padding: '16px 24px', boxShadow: SHADOW, width: 520}}>
        <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>A year of them</div>
        <div style={{fontSize: 40, fontWeight: 700, color: C.ink}}>{f >= ln(112) ? 'divided by 12' : 'Christmas, trips, repairs'}</div>
      </div></Float></At>
      <One who="her" mood={f >= ln(116) ? 'happy' : 'confused'} x={640} y={1300} h={340} from={S5 + 6} changedAt={ln(116)}/>
    </AbsoluteFill>
  );
};
const Result: React.FC<{done?: boolean}> = ({done}) => {
  const f = useCurrentFrame();
  const cells: [string, string][] = [[f >= ln(122) || done ? '$1,200' : '…', 'a month'], [f >= ln(127) || done ? '$277' : '…', 'a week'], [f >= ln(132) || done ? '$39' : '…', 'a day']];
  return <Strip title="Guilt-free spending" cells={cells} p={done ? 1 : sp(f, S6 + 2, soft)}/>;
};
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, 1]} tight side="illustrative"><Result/></Formula></At>
      <Center y={1480}><Tag p={sp(f, ln(141), bounce)} t="Guilt-free" orange/></Center>
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, 1]} tight side="illustrative"><Result done/></Formula></At>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1455, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
        <Tag p={sp(f, ln(142), bounce)} t="Screenshot this for payday" orange size={34}/>
        <Tag p={sp(f, ln(148), bounce)} t="Work out yours with your partner" size={34}/>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', ln(8), 0.3], ['pop', ln(11), 0.3], ['pop', ln(13), 0.3], ['pop', ln(15), 0.35], ['whoosh', S2, 0.4], ['pop', ln(36), 0.35], ['whoosh', S3, 0.4],
  ['pop', ln(59), 0.35], ['pop', ln(72), 0.35], ['pop', ln(80), 0.35], ['thud', ln(89), 0.45], ['pop', ln(93), 0.3], ['pop', ln(95), 0.3],
  ['pop', ln(97), 0.3], ['whoosh', S5, 0.4], ['pop', ln(116), 0.4], ['whoosh', S6, 0.35], ['pop', ln(122), 0.4], ['pop', ln(127), 0.35],
  ['pop', ln(132), 0.35], ['pop', ln(142), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C25BCoffee: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} keep><Promise/></Scene>
    <Scene from={S3} to={S4} keep cut><Steps/></Scene>
    <Scene from={S4} to={S5} keep cut><Rehook/></Scene>
    <Scene from={S5} to={S6} keep cut><Step4/></Scene>
    <Scene from={S6} to={S7} keep cut><Payoff/></Scene>
    <Scene from={S7} to={END_C25B} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c25b.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C25BCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 74, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>$8,000 a month.</div><div>Still checks her <span style={{color: C.orange}}>balance</span></div><div>before every coffee.</div></div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 600}}>
      <Formula title={TITLE} rows={ROWS} fills={[0, 0, 0, 0]} tight hints={[undefined, undefined, undefined, "don't skip it"]} hintO={[0, 0, 0, 1]}>
        <Strip title="Your guilt-free number: $ ?"/>
      </Formula>
    </div>
    <One who="her" mood="confused" y={1200} h={420}/>
  </AbsoluteFill>
);
