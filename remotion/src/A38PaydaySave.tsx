// Artifact Reel A38 (2026-12-01-a38-payday-save): S38 rebuilt in the artifact format (Srini, 2026-12-01).
// Source: CFPB 2022, Consumer Savings App Strategies and Savings Outcomes (127,243 goals, one app): round-ups $1.40 each,
// about 58 a month (about $81); fixed rules $32.57 each, about 5 a month (about $163); fixed rules associated with a
// 1.5-3.5x larger increase in the most saved within a year. An association in one app, not an experiment. Step 3 is our tip.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_a38.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, One, Formula, Strip, BarsCard, RowSpec, CW, SHADOW, WHITE, GREY,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[13, 13, '58'], [50, 53, '127,000'], [61, 63, '$1.40'], [66, 66, '58'], [70, 71, '$81.'], [75, 76, '$32.57,'],
  [83, 86, '$163.'], [111, 120, '1.5–3.5×']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['saves', '58', 'lot.', 'three-step', 'real', '127,000', '$1.40', '$81.', '$32.57,', '$163.', 'keep', 'fixed', 'payday.', '1.5–3.5×', 'much', 'raise.']);
const {at, ln, end} = clock(RAW);
export const END_A38 = end + 60;
const S2 = at(23) - 6, S3 = at(44) - 6, S4 = at(87) - 6, S5 = at(124) - 6, S6 = at(145) - 6;

const ROWS: RowSpec[] = [
  {label: 'Round-ups', value: "Keep them. They're a bonus"},
  {label: 'Payday', value: 'Add one fixed transfer every payday', sub: 'linked to 1.5–3.5× bigger savings growth'},
  {label: 'How much', value: 'Start at what your round-ups save', sub: 'then raise it with every raise · our tip'},
];
const TITLE = 'The Payday Save';

const Dots: React.FC<{n: number}> = ({n}) => (
  <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14}}>
    {Array.from({length: 58}, (_, i) => <div key={i} style={{width: 34, height: 34, borderRadius: 17, background: i < n ? C.orange : '#EEE7DF'}}/>)}
  </div>
);
// opening (rehook, Srini 2026-12-01): two people and her line first; then the month's round-ups pop in one by one and the
// counter runs; small "+$1.40" saves float up
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const m = interpolate(f, [ln(8), ln(8) + 14], [0, 1], {...CL, easing: ease});
  const say = sp(f, -4, bounce), card = sp(f, ln(8), soft);
  const n = f < ln(8) ? 18 : Math.min(58, 18 + Math.floor((f - ln(8)) * 1.4));
  const rise = (k: number) => { const t = ((f + k * 17) % 50) / 50; return {o: Math.sin(t * Math.PI), y: -t * 70}; };
  return (
    <AbsoluteFill>
      <Say p={say} o={1 - m} who="her" text="“My app saves for me.”" y={650}/>
      <At y={660} p={card}><Float amp={4} period={90}><div style={{position: 'relative', background: WHITE, borderRadius: 28, padding: '26px 30px', boxShadow: SHADOW}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={{fontSize: 32, fontWeight: 700, color: GREY}}>Round-ups this month</span><span style={{fontSize: 64, fontWeight: 700, color: C.ink}}>{n}</span></div>
        <Dots n={n}/>
        {f >= ln(8) && n < 58 && [0, 1].map(k => { const r = rise(k); return (
          <div key={k} style={{position: 'absolute', right: 30 + k * 150, top: -40 + r.y, opacity: r.o, fontSize: 30, fontWeight: 700, color: WHITE, background: C.orange,
            borderRadius: 999, padding: '6px 16px', boxShadow: '0 8px 18px rgba(60,30,10,0.16)'}}>+$1.40</div>); })}
      </div></Float></At>
      <Center y={1140}><Tag p={sp(f, ln(18), bounce)} t="Feels like a lot" orange/></Center>
      <Duo m={m} him="neutral" her="happy" y1={1300} h1={340}/>
    </AbsoluteFill>
  );
};
const Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft), slots = [0, 1, 2].map(i => sp(f, S2 + 6 + i * 4, soft)), hint = sp(f, ln(36), soft);
  return (
    <AbsoluteFill>
      <At y={650} p={card}><Formula title={TITLE} rows={ROWS} fills={[0, 0, 0]} slots={slots} hot={f >= ln(36) ? 1 : -1} hints={[undefined, 'where the real money is']} hintO={[0, hint]}/></At>
      <One who="her" mood="neutral" y={1200} h={400} from={S2 + 4}/>
    </AbsoluteFill>
  );
};
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const head = sp(f, ln(44), soft), a = sp(f, ln(59), soft), b = sp(f, ln(72), soft);
  return (
    <AbsoluteFill>
      <At y={650} p={head}><BarsCard head="In one savings app" sub="CFPB · 127,243 savings goals · a link, not a test" max={170}
        bars={[{label: 'Round-ups: $1.40 × ~58', text: '≈ $81 a month', v: 81, p: a}, {label: 'Fixed: $32.57 × ~5', text: '≈ $163 a month', v: 163, p: b, hot: true}]}/></At>
      <One who="her" mood={f >= ln(83) ? 'confused' : 'neutral'} y={1190} h={400} from={S3 + 6} changedAt={ln(83)}/>
    </AbsoluteFill>
  );
};
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[f >= ln(89) ? 1 : 0, f >= ln(97) ? 1 : 0, 0]} hot={f >= ln(95) ? 1 : 0}
        hints={[undefined, 'where the real money is']} hintO={[0, 1]}/></At>
      <One who="her" mood="neutral" y={1220} h={380} from={S4 + 6}/>
    </AbsoluteFill>
  );
};
const Step3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, f >= ln(132) ? 1 : 0]} hot={2}/></At>
      <div style={{opacity: interpolate(f, [ln(132) - 4, ln(132) + 2], [1, 0], CL)}}><Center y={1230}><Tag p={sp(f, ln(124), bounce)} t="But how much?" orange size={34}/></Center></div>
      <One who="her" mood={f >= ln(132) ? 'happy' : 'confused'} y={1300} h={340} from={S5 + 6} changedAt={ln(132)}/>
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1]} side="any savings app"><Strip title="Tonight: check what your round-ups saved last month" p={sp(f, S6 + 4, soft)}/>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 22}}><Tag p={sp(f, ln(145), bounce)} t="Send this to the friend whose app saves for them" size={30}/></div></Formula></At>
      <div style={{opacity: interpolate(f, [S6, S6 + 8], [1, 0], CL)}}><One who="her" mood="happy" y={1300} h={340}/></div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['whoosh', ln(8), 0.3], ['pop', ln(18), 0.35], ['whoosh', S2, 0.4], ['pop', ln(36), 0.35], ['whoosh', S3, 0.4], ['pop', ln(59), 0.35], ['thud', ln(72), 0.45],
  ['whoosh', S4, 0.4], ['pop', ln(89), 0.35], ['pop', ln(97), 0.35], ['whoosh', S5, 0.4], ['thud', ln(124), 0.4], ['pop', ln(132), 0.4],
  ['whoosh', S6, 0.35], ['pop', ln(145), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const A38PaydaySave: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Promise/></Scene>
    <Scene from={S3} to={S4}><Study/></Scene>
    <Scene from={S4} to={S5}><Steps/></Scene>
    <Scene from={S5} to={S6} keep><Step3/></Scene>
    <Scene from={S6} to={END_A38} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('a38.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const A38Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 270, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 76, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>58 round-ups a month.</div><div>Is it <span style={{color: C.orange}}>enough</span>?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 560, background: WHITE, borderRadius: 28, padding: '22px 26px', boxSizing: 'border-box', boxShadow: '0 14px 34px rgba(60,30,10,0.13)'}}>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Round-ups this month</div><Dots n={58}/></div>
    <One who="her" mood="confused" y={1000} h={600}/>
  </AbsoluteFill>
);
