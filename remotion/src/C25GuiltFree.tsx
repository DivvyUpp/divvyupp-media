// Artifact Reel C25 (2026-12-01-c25-guilt-free): content-playbook concept 25, "The guilt-free spending formula",
// built as written (Srini, 2026-12-01). Calculation-backed, illustrative: $8,000 - $4,500 - $1,500 - $800 = $1,200 a
// month; x12/52 = $276.92 a week (about $277); x12/365 = $39.45 a day (about $39). Step 4 = a year of irregular costs / 12.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_c25.json';
import {makeWords, makeLines, makeHL, clock, Scene, Tag, Center, At, One, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[58, 60, '$8,000'], [71, 72, '$4,500.'], [79, 80, '$1,500.'], [84, 85, '$2,000'], [113, 113, '12.'],
  [115, 116, '$800'], [121, 122, '$1,200'], [126, 127, '$277'], [131, 132, '$39']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['guilty', 'number.', 'four-step', 'three.', 'job.', 'take-home', '$8,000', 'essentials.', '$4,500.', 'savings', '$1,500.',
  '$2,000', 'yet.', 'Christmas?', 'year', '12.', '$800', '$1,200', '$277', '$39', 'guilt-free.', 'Screenshot', 'partner,']);
const {at, ln, end} = clock(RAW);
export const END_C25 = end + 60;
const S2 = at(17) - 6, S3 = at(52) - 6, S4 = at(81) - 6, S5 = at(102) - 6, S6 = at(119) - 6, S7 = at(141) - 6;

const ROWS: RowSpec[] = [
  {label: 'Take-home pay', value: '$8,000 a month'},
  {label: 'Essentials', value: '− $4,500', sub: 'rent, bills, groceries'},
  {label: 'Savings and goals', value: '− $1,500', sub: 'taken out first'},
  {label: 'Irregular costs', value: '− $800', sub: 'a year of them ÷ 12'},
];
const TITLE = 'The Guilt-Free Formula';

// opening: card payments land one after another, each one a small sting
const BUYS: [string, string][] = [['Dinner out', '−$64'], ['New running shoes', '−$95'], ['Concert tickets', '−$120']];
const Ping: React.FC<{t: string; amt: string; p: number}> = ({t, amt, p}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW, marginBottom: 18,
    opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * -40}px) scale(${0.94 + 0.06 * Math.min(p, 1)})`}}>
    <div style={{width: 64, height: 64, borderRadius: 18, background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 34, height: 24, borderRadius: 5, border: `4px solid ${WHITE}`, boxSizing: 'border-box'}}/></div>
    <div style={{flex: 1}}>
      <div style={{fontSize: 26, fontWeight: 700, color: GREY}}>Card payment</div>
      <div style={{fontSize: 36, fontWeight: 700, color: C.ink}}>{t}</div>
    </div>
    <div style={{fontSize: 44, fontWeight: 700, color: C.orange}}>{amt}</div>
  </div>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const ps = [1, sp(f, 14, bounce), sp(f, 32, bounce)];
  const q = sp(f, ln(15), bounce);
  return (
    <AbsoluteFill>
      <At y={640}>{BUYS.map(([t, a], i) => <Ping key={t} t={t} amt={a} p={ps[i]}/>)}</At>
      <Center y={1150}><Tag p={Math.max(q, sp(f, 46, bounce))} t={f >= ln(15) ? 'Missing: one number' : 'Guilty again?'} orange/></Center>
      <One who="her" mood={f >= ln(12) ? 'confused' : 'worried'} y={1260} h={380} changedAt={ln(12)}/>
    </AbsoluteFill>
  );
};
const Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft), slots = [0, 1, 2, 3].map(i => sp(f, S2 + 6 + i * 4, soft)), hint = sp(f, ln(35), soft);
  return (
    <AbsoluteFill>
      <At y={640} p={card}><Formula title={TITLE} rows={ROWS} fills={[0, 0, 0, 0]} slots={slots} tight hot={f >= ln(35) ? 3 : -1}
        hints={[undefined, undefined, undefined, "don't skip it"]} hintO={[0, 0, 0, hint]}/></At>
      <One who="her" mood="neutral" y={1290} h={350} from={S2 + 4}/>
    </AbsoluteFill>
  );
};
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [f >= ln(58) ? 1 : f >= ln(52) ? 0.6 : 0, f >= ln(71) ? 1 : f >= ln(63) ? 0.6 : 0, f >= ln(79) ? 1 : f >= ln(73) ? 0.6 : 0, 0];
  const hot = f >= ln(73) ? 2 : f >= ln(63) ? 1 : 0;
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
  const left = sp(f, ln(84), bounce);
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, 0]} tight hot={3} hints={[undefined, undefined, undefined, 'still missing']} hintO={[0, 0, 0, 1]}>
        <Strip title={f >= ln(88) ? 'Left to spend: $2,000? Not yet.' : 'Left to spend: $2,000?'} p={left}/>
      </Formula></At>
      <div style={{position: 'absolute', left: GRID.l, top: 1310, display: 'flex', gap: 16}}>
        {CHIPS.map(([t, i]) => <Tag key={t} p={sp(f, ln(i), bounce)} t={t} size={34}/>)}
      </div>
      <div style={{opacity: interpolate(f, [ln(92) - 6, ln(92)], [1, 0], CL)}}><One who="her" mood="happy" y={1290} h={350} from={S4 + 6}/></div>
      <div style={{opacity: interpolate(f, [ln(92) - 6, ln(92)], [0, 1], CL)}}><One who="her" mood="worried" x={620} y={1400} h={250}/></div>
    </AbsoluteFill>
  );
};
const Step4: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, f >= ln(115) ? 1 : f >= ln(102) ? 0.6 : 0]} tight hot={3}/></At>
      <At y={1320} p={sp(f, ln(104), soft)}><Float amp={4}><div style={{background: WHITE, borderRadius: 22, padding: '16px 24px', boxShadow: SHADOW, width: 520}}>
        <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>A year of them</div>
        <div style={{fontSize: 40, fontWeight: 700, color: C.ink}}>{f >= ln(111) ? 'divided by 12' : 'Christmas, trips, repairs'}</div>
      </div></Float></At>
      <One who="her" mood={f >= ln(115) ? 'happy' : 'confused'} x={640} y={1300} h={340} from={S5 + 6} changedAt={ln(115)}/>
    </AbsoluteFill>
  );
};
const Result: React.FC<{done?: boolean}> = ({done}) => {
  const f = useCurrentFrame();
  const cells: [string, string][] = [[f >= ln(121) || done ? '$1,200' : '…', 'a month'], [f >= ln(126) || done ? '$277' : '…', 'a week'], [f >= ln(131) || done ? '$39' : '…', 'a day']];
  return <Strip title="Guilt-free spending" cells={cells} p={done ? 1 : sp(f, S6 + 2, soft)}/>;
};
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, 1]} tight side="illustrative"><Result/></Formula></At>
      <Center y={1480}><Tag p={sp(f, ln(140), bounce)} t="Guilt-free" orange/></Center>
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, 1]} tight side="illustrative"><Result done/></Formula></At>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1455, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
        <Tag p={sp(f, ln(141), bounce)} t="Screenshot this for payday" orange size={34}/>
        <Tag p={sp(f, ln(147), bounce)} t="Work out yours with your partner" size={34}/>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 14, 0.3], ['pop', 32, 0.3], ['pop', ln(15), 0.35], ['whoosh', S2, 0.4], ['pop', ln(35), 0.35], ['whoosh', S3, 0.4],
  ['pop', ln(58), 0.35], ['pop', ln(71), 0.35], ['pop', ln(79), 0.35], ['thud', ln(88), 0.45], ['pop', ln(92), 0.3], ['pop', ln(94), 0.3],
  ['pop', ln(96), 0.3], ['whoosh', S5, 0.4], ['pop', ln(115), 0.4], ['whoosh', S6, 0.35], ['pop', ln(121), 0.4], ['pop', ln(126), 0.35],
  ['pop', ln(131), 0.35], ['pop', ln(141), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C25GuiltFree: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} keep><Promise/></Scene>
    <Scene from={S3} to={S4} keep cut><Steps/></Scene>
    <Scene from={S4} to={S5} keep cut><Rehook/></Scene>
    <Scene from={S5} to={S6} keep cut><Step4/></Scene>
    <Scene from={S6} to={S7} keep cut><Payoff/></Scene>
    <Scene from={S7} to={END_C25} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c25.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C25Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 74, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Make good money.</div><div>Still feel <span style={{color: C.orange}}>guilty</span> spending it?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 520}}>
      <Formula title={TITLE} rows={ROWS} fills={[0, 0, 0, 0]} tight hints={[undefined, undefined, undefined, "don't skip it"]} hintO={[0, 0, 0, 1]}>
        <Strip title="Your guilt-free number: $ ?"/>
      </Formula>
    </div>
    <One who="her" mood="confused" y={1200} h={420}/>
  </AbsoluteFill>
);
