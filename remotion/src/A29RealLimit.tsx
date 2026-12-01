// Artifact Reel A29 (2026-12-01-a29-real-limit): S29 rebuilt in the artifact format (Srini, 2026-12-01).
// Study: Gross & Souleles, QJE 2002 (NBER w8314 abstract): after credit-limit increases, debt rose immediately; on average
// 10-14 cents per extra dollar of limit; largest near the limit but also significant well below it. US card accounts,
// 1990s, average effect. $2,000 x 10-14% = $200-$280 (illustrative). The three steps are our rule.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_a29.json';
import {makeWords, makeLines, makeHL, clock, Scene, Tag, Center, At, One, Formula, Strip, Stat, RowSpec, CW, SHADOW, ROW, WHITE, GREY,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[8, 10, '$2,000.'], [47, 47, '1990s'], [57, 60, '10–14¢'], [76, 78, '$2,000,'], [80, 85, '$200–$280']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$2,000.', 'Right?', 'three-step', 'protects', '10–14¢', 'not', '$200–$280', 'real', 'full', 'alert', '1990s', 'no.', 'keep']);
const {at, ln, end} = clock(RAW);
export const END_A29 = end + 60;
const S2 = at(22) - 6, S3 = at(40) - 6, S4 = at(91) - 6, S5 = at(115) - 6, S6 = at(135) - 6;

const ROWS: RowSpec[] = [
  {label: 'Your real limit', value: 'What you can pay off in full each month'},
  {label: 'Alert', value: 'Set a balance alert at that number'},
  {label: 'Limit increase offered?', value: 'Say no, or keep it with the alert at your real limit'},
];
const TITLE = 'Your Real Limit';

const Phone: React.FC<{p: number}> = ({p}) => (
  <div style={{background: WHITE, borderRadius: 30, padding: '22px 26px', boxShadow: '0 18px 40px rgba(60,30,10,0.16)', display: 'flex', gap: 20, alignItems: 'center',
    opacity: Math.min(p * 1.5, 1), transform: `translateY(${(1 - Math.min(p, 1)) * -60}px)`}}>
    <div style={{width: 76, height: 76, borderRadius: 20, background: C.ink, color: WHITE, fontSize: 40, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>$</div>
    <div><div style={{fontSize: 28, fontWeight: 700, color: GREY}}>Your bank · now</div>
      <div style={{fontSize: 40, fontWeight: 700, color: C.ink, lineHeight: 1.15}}>Good news! Your credit limit went up <span style={{color: C.orange}}>$2,000</span>.</div></div>
  </div>
);
// opening (polish pass 2): the notification drops in with a ping, then the limit bar grows by +$2,000
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const drop = Math.min(sp(f, -4, bounce), 1.08), ping = interpolate(f, [4, 26], [0, 1], CL);
  const grow = interpolate(f, [ln(8), ln(8) + 18], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 650 + (1 - drop) * -180, opacity: Math.min(drop * 1.6, 1)}}>
        <div style={{position: 'absolute', left: 38, top: 38, width: 76, height: 76, borderRadius: 38, border: `4px solid ${C.orange}`, opacity: 1 - ping, transform: `scale(${1 + ping * 1.4})`}}/>
        <Phone p={1}/></div>
      <At y={905}><Float amp={4} period={90}><div style={{background: WHITE, borderRadius: 26, padding: '22px 28px', boxShadow: SHADOW}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}><span style={{fontSize: 30, fontWeight: 600, color: GREY}}>Credit limit</span>
          <span style={{fontSize: 40, fontWeight: 700, color: C.orange, opacity: grow}}>+$2,000</span></div>
        <div style={{display: 'flex', height: 36, marginTop: 12, borderRadius: 12, overflow: 'hidden', background: ROW}}>
          <div style={{width: '62%', background: C.ink}}/><div style={{width: `${30 * grow}%`, background: C.orange}}/></div>
      </div></Float></At>
      <Center y={1120}><Tag p={sp(f, ln(11), bounce)} t="“I never go near my limit.”" size={34}/></Center>
      <Center y={1210}><Tag p={sp(f, ln(21), bounce)} t="So it doesn't matter?" orange/></Center>
      <One who="her" mood={f >= ln(11) ? 'happy' : 'neutral'} y={1330} h={330} changedAt={ln(11)}/>
    </AbsoluteFill>
  );
};
const Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft), slots = [0, 1, 2].map(i => sp(f, S2 + 6 + i * 4, soft)), hint = sp(f, ln(31), soft);
  return (
    <AbsoluteFill>
      <At y={650} p={card}><Formula title={TITLE} rows={ROWS} fills={[0, 0, 0]} slots={slots} hot={f >= ln(31) ? 2 : -1} hints={[undefined, undefined, 'the one that protects you']} hintO={[0, 0, hint]}/></At>
      <One who="her" mood="neutral" y={1200} h={400} from={S2 + 4}/>
    </AbsoluteFill>
  );
};
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, S3 + 4, soft), b = sp(f, ln(57), soft), c = sp(f, ln(67), bounce), d = sp(f, ln(80), soft);
  return (
    <AbsoluteFill>
      <At y={650} p={a}><div style={{background: WHITE, borderRadius: 26, padding: '24px 30px', boxShadow: SHADOW}}>
        <div style={{fontSize: 42, fontWeight: 800, letterSpacing: -0.8, color: C.ink}}>What happened after a limit increase</div>
        <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 4}}>US card accounts · 1990s · on average</div></div></At>
      <At y={860} p={b}><Stat label="Debt went up right away" value="+10–14¢" sub="for every new $1 of limit" big={72}/></At>
      <Center y={1100}><Tag p={c} t="not just for people near their limit" size={32}/></Center>
      <At y={1190} p={d}><div style={{display: 'flex', gap: 20}}><Stat label="On a +$2,000 limit" value="+$200–$280" sub="more debt, on average · illustrative" orange/></div></At>
    </AbsoluteFill>
  );
};
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[f >= ln(93) ? 1 : 0, f >= ln(108) ? 1 : 0, 0]} hot={f >= ln(106) ? 1 : 0}
        hints={[undefined, undefined, 'the one that protects you']} hintO={[0, 0, 1]}/></At>
      <One who="her" mood="neutral" y={1200} h={400} from={S4 + 6}/>
    </AbsoluteFill>
  );
};
const Step3: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, f >= ln(122) ? 1 : 0]} hot={2} hints={[undefined, undefined, 'the one that protects you']} hintO={[0, 0, 1]}/></At>
      <One who="her" mood={f >= ln(122) ? 'happy' : 'worried'} y={1325} h={325} from={S5 + 6} changedAt={ln(122)}/>
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1]} side="any card"><Strip title="Tonight: find your real limit and set the alert" p={sp(f, S6 + 4, soft)}/>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 22}}><Tag p={sp(f, ln(135), bounce)} t="Send this to the friend who never goes near their limit" size={30}/></div></Formula></At>
      <div style={{opacity: interpolate(f, [S6, S6 + 8], [1, 0], CL)}}><One who="her" mood="happy" y={1325} h={325}/></div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.35], ['pop', ln(11), 0.3], ['thud', ln(21), 0.4], ['whoosh', S2, 0.4], ['pop', ln(31), 0.35],
  ['whoosh', S3, 0.4], ['pop', ln(57), 0.35], ['pop', ln(67), 0.3], ['thud', ln(80), 0.45],
  ['whoosh', S4, 0.4], ['pop', ln(93), 0.35], ['pop', ln(108), 0.35], ['whoosh', S5, 0.4], ['pop', ln(122), 0.4],
  ['whoosh', S6, 0.35], ['pop', ln(135), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const A29RealLimit: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Promise/></Scene>
    <Scene from={S3} to={S4}><Study/></Scene>
    <Scene from={S4} to={S5}><Steps/></Scene>
    <Scene from={S5} to={S6} keep><Step3/></Scene>
    <Scene from={S6} to={END_A29} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('a29.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const A29Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 270, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 76, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Your limit went up.</div><div>Debt <span style={{color: C.orange}}>tends to follow</span>.</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 560}}><Phone p={1}/></div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 820, textAlign: 'center', fontSize: 34, fontWeight: 600, color: GREY}}>Your real limit, in three steps</div>
    <One who="her" mood="worried" y={960} h={620}/>
  </AbsoluteFill>
);
