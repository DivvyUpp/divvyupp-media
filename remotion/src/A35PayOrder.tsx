// Artifact Reel A35 (2026-12-01-a35-pay-order): S35 rebuilt in the artifact format (Srini, 2026-12-01).
// Study: Gathergood, Mahoney, Stewart & Weber, AER 2019 (NBER w24161; NBER Digest Feb 2018): 1.4M UK cardholders sent on
// average about 51.5% of extra payments to the higher-rate card; the rates differed by 6.3 points on average.
// Calculation (illustrative): $4,000 at 29% and $4,000 at 18%, $500 a month, monthly interest: split evenly $1,721 over
// 20 months; highest rate first ($25 minimum on the other) $1,468 over 19 months.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_a35.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, One, Formula, Strip, BarsCard, RowSpec, CW, DARK_SUB, WHITE, GREY,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[12, 14, '$500'], [46, 49, '1.4 million'], [99, 100, '$4,000'], [103, 103, '29%'], [105, 106, '18%,'], [107, 108, '$500'],
  [115, 118, '$1,721'], [124, 126, '$1,468.'], [128, 131, '$250']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['"Half', 'sure.', '$500', 'interest', 'three-step', 'wrong.', '1.4 million', 'minimum,', 'highest', 'half', '$1,721', '$1,468.', '$250', 'sooner.', 'roll', 'rates']);
const {at, ln, end} = clock(RAW);
export const END_A35 = end + 60;
const S2 = at(26) - 6, S3 = at(53) - 6, S4 = at(92) - 6, S5 = at(138) - 6, S6 = at(153) - 6;

const ROWS: RowSpec[] = [
  {label: 'Minimums', value: 'Pay every minimum, on time'},
  {label: 'Every extra dollar', value: 'To the highest rate (APR) first'},
  {label: 'Card paid off?', value: 'Roll its whole payment to the next'},
];
const TITLE = 'The Pay-Down Order';

const CardPic: React.FC<{name: string; apr: string; dark?: boolean}> = ({name, apr, dark}) => (
  <div style={{flex: 1, height: 250, borderRadius: 26, background: dark ? C.ink : '#E4DCD2', color: dark ? WHITE : C.ink, padding: '22px 26px', boxSizing: 'border-box',
    boxShadow: '0 14px 34px rgba(60,30,10,0.16)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
    <div style={{display: 'flex', justifyContent: 'space-between'}}><span style={{fontSize: 28, fontWeight: 700}}>{name}</span>
      <span style={{width: 54, height: 40, borderRadius: 8, background: dark ? '#D9B36A' : '#C9B58E'}}/></div>
    <div><div style={{fontSize: 26, fontWeight: 600, opacity: 0.75}}>interest rate</div><div style={{fontSize: 72, fontWeight: 700, letterSpacing: -2}}>{apr}</div></div>
  </div>
);
// opening (rehook, Srini 2026-12-01): two people and his line first; then the two cards swing in, the $500 coin drops,
// and on "split" it splits toward both cards
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const m = interpolate(f, [ln(10), ln(10) + 14], [0, 1], {...CL, easing: ease});
  const say = sp(f, -4, bounce), hmm = sp(f, ln(6), bounce);
  const inA = Math.min(sp(f, ln(10), soft), 1), inB = Math.min(sp(f, ln(10) + 4, soft), 1);
  const coin = sp(f, ln(12), bounce), q = sp(f, ln(18), bounce);
  const split = interpolate(f, [ln(18), ln(18) + 16], [0, 1], {...CL, easing: ease});
  const half = (side: -1 | 1) => (
    <div style={{position: 'absolute', left: CW / 2 - 90 + side * 230 * split, top: 0, width: 180, textAlign: 'center', opacity: split}}>
      <div style={{display: 'inline-block', background: C.orange, color: WHITE, borderRadius: 999, padding: '10px 26px', fontSize: 40, fontWeight: 700}}>$250</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Say p={say} o={1 - m} who="him" text="“Half on each card.”" y={650}/>
      <Say p={hmm} o={1 - m} who="her" text="Hmm…" y={760} size={40}/>
      <At y={650}><div style={{display: 'flex', gap: 24}}>
        <div style={{flex: 1, opacity: inA, transform: `translateX(${(1 - inA) * -260}px) rotate(${-2 - 6 * (1 - inA)}deg)`}}><Float amp={6} period={84}><CardPic name="Card A" apr="29%" dark/></Float></div>
        <div style={{flex: 1, opacity: inB, transform: `translateX(${(1 - inB) * 260}px) rotate(${2 + 6 * (1 - inB)}deg)`}}><Float amp={6} period={84} phase={40}><CardPic name="Card B" apr="18%"/></Float></div>
      </div></At>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 950, height: 170}}>
        <div style={{position: 'absolute', left: CW / 2 - 85, top: (1 - Math.min(coin, 1)) * -120, width: 170, height: 170, borderRadius: 85, background: C.ink, color: WHITE,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: f < ln(12) ? 0 : Math.min(coin * 1.6, 1) * (1 - split), transform: `scale(${0.8 + 0.2 * Math.min(coin, 1.1)})`}}>
          <div style={{fontSize: 48, fontWeight: 700, color: C.orange}}>$500</div><div style={{fontSize: 26, fontWeight: 600, color: DARK_SUB}}>extra</div></div>
        {half(-1)}{half(1)}
      </div>
      <Center y={1150}><Tag p={q} t="How do you split it?" orange/></Center>
      <Duo m={m} him={f >= ln(18) ? 'confused' : 'happy'} her={f >= ln(6) ? 'confused' : 'neutral'} changedAt={ln(6)} y1={1290} h1={340}/>
    </AbsoluteFill>
  );
};
const Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft), slots = [0, 1, 2].map(i => sp(f, S2 + 6 + i * 4, soft)), hint = sp(f, ln(40), soft), chip = sp(f, ln(46), bounce);
  return (
    <AbsoluteFill>
      <At y={650} p={card}><Formula title={TITLE} rows={ROWS} fills={[0, 0, 0]} slots={slots} hot={f >= ln(40) ? 1 : -1} hints={[undefined, 'most people get this wrong']} hintO={[0, hint]}/></At>
      <Center y={1120}><Tag p={chip} t="UK bank records · 1.4 million cardholders" size={30}/></Center>
      <One who="him" mood="neutral" y={1250} h={380} from={S2 + 4}/>
    </AbsoluteFill>
  );
};
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const r1 = f >= ln(55) ? 1 : 0, r2 = f >= ln(65) ? 1 : 0, study = sp(f, ln(77), soft), apart = sp(f, ln(89), bounce);
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[r1, r2, 0]} hot={f >= ln(63) ? 1 : 0} tight hints={[undefined, 'most people get this wrong']} hintO={[0, 1]}/></At>
      <At y={1050} p={study}><BarsCard head="In the study" sub="UK bank records · 1.4 million cardholders · on average" max={100}
        bars={[{label: 'Sent to the higher-rate card', text: 'about half', v: 51.5, p: study}, {label: 'The cheapest choice', text: 'all of it', v: 100, p: study, hot: true}]}
        foot="even with rates about 6 points apart" footP={apart}/></At>
    </AbsoluteFill>
  );
};
const Calc: React.FC = () => {
  const f = useCurrentFrame();
  const head = sp(f, S4 + 4, soft), a = sp(f, ln(115), soft), b = sp(f, ln(124), soft), kept = sp(f, ln(128), bounce);
  return (
    <AbsoluteFill>
      <At y={650} p={head}><BarsCard head="Two cards, $4,000 each" sub="29% and 18% · paying $500 a month in total · illustrative" max={1800}
        bars={[{label: 'Split evenly', text: '$1,721 interest', v: 1721, p: a}, {label: 'Highest rate first', text: '$1,468', v: 1468, p: b, hot: true}]}
        foot="About $250 kept, and done a month sooner" footP={kept}/></At>
      <One who="him" mood={f >= ln(128) ? 'happy' : 'neutral'} y={1200} h={400} from={S4 + 6} changedAt={ln(128)}/>
    </AbsoluteFill>
  );
};
const Step3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, f >= ln(140) ? 1 : 0]} hot={2}/></At>
      <One who="him" mood="happy" y={1200} h={400} from={S5 + 6}/>
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  const strip = sp(f, ln(153), soft), pill = sp(f, ln(166), bounce);
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1]} side="any cards"><Strip title="Tonight: is every extra dollar going to your highest rate?" p={strip}/>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 22}}><Tag p={pill} t="Send this to whoever pays the card bills" size={34}/></div></Formula></At>
      <div style={{opacity: interpolate(f, [S6, S6 + 8], [1, 0], CL)}}><One who="him" mood="happy" y={1200} h={400}/></div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(6), 0.3], ['whoosh', ln(10), 0.3], ['pop', ln(12), 0.3], ['thud', ln(18), 0.4], ['whoosh', S2, 0.4], ['pop', ln(40), 0.35], ['pop', ln(46), 0.3],
  ['whoosh', S3, 0.4], ['pop', ln(55), 0.35], ['pop', ln(65), 0.35], ['pop', ln(77), 0.3],
  ['whoosh', S4, 0.4], ['pop', ln(115), 0.3], ['pop', ln(124), 0.35], ['thud', ln(128), 0.45],
  ['whoosh', S5, 0.4], ['pop', ln(140), 0.4], ['whoosh', S6, 0.35], ['pop', ln(166), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const A35PayOrder: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Promise/></Scene>
    <Scene from={S3} to={S4}><Steps/></Scene>
    <Scene from={S4} to={S5}><Calc/></Scene>
    <Scene from={S5} to={S6} keep><Step3/></Scene>
    <Scene from={S6} to={END_A35} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('a35.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const A35Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 270, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 78, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Two cards. <span style={{color: C.orange}}>$500</span> extra.</div><div>Where does it go?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 560, display: 'flex', gap: 24}}><CardPic name="Card A" apr="29%" dark/><CardPic name="Card B" apr="18%"/></div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 860, textAlign: 'center', fontSize: 34, fontWeight: 600, color: GREY}}>The pay-down order, with the math inside</div>
    <One who="him" mood="confused" y={1000} h={600}/>
  </AbsoluteFill>
);
