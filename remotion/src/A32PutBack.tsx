// Artifact Reel A32 (2026-12-01-a32-put-back): S32 rebuilt in the artifact format (Srini, 2026-12-01).
// Study: Bushong, King, Camerer & Rangel, AER 2010 (Caltech PDF): 57 students bid 68c (name), 71c (photo), 113c (real item in
// front of them), "increased by 61 percent"; follow-up with 30 students: real item behind clear plexiglass 81c vs 114c within
// reach (70c photo). Lab study, students, snacks. The three steps are our rule, built on the finding.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_a32.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, One, Formula, Strip, BarsCard, Stat, RowSpec, CW, WHITE, GREY,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[36, 37, '68¢.'], [40, 40, '71¢.'], [49, 51, '$1.13.'], [53, 53, '⅔'], [79, 80, '81¢.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['grabs', 'online."', 'Why?', 'Caltech', '68¢.', '71¢.', '$1.13.', '⅔', 'name.', 'mostly', 'rule.', 'plastic.', '81¢.', 'dollar.', 'reach,', 'back.', 'minute']);
const {at, ln, end} = clock(RAW);
export const END_A32 = end + 60;
const S2 = at(18) - 6, S3 = at(25) - 6, S4 = at(58) - 6, S5 = at(95) - 6, S6 = at(119) - 6;

const ROWS: RowSpec[] = [
  {label: 'Put it back', value: 'Back on the shelf'},
  {label: 'Step back', value: 'Out of reach'},
  {label: 'Still want it a minute later?', value: 'Then buy it'},
];
const TITLE = 'The Put-It-Back Rule';

// opening (rehook, Srini 2026-12-01): two people at the register; the candy bar flies into his hand, then her line
const Candy: React.FC = () => (
  <div style={{width: 210, height: 86, borderRadius: 16, background: C.orange, color: WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 30, fontWeight: 800, letterSpacing: 2, boxShadow: '0 10px 24px rgba(60,30,10,0.18)'}}>CANDY</div>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [ln(3), ln(3) + 18], [0, 1], {...CL, easing: ease});
  const x = 760 - 715 * t, y = 560 + 600 * t - Math.sin(t * Math.PI) * 160;
  const say = sp(f, ln(8), bounce), why = sp(f, ln(17), bounce);
  return (
    <AbsoluteFill>
      <Say p={say} who="her" text="“You'd never add that online.”" y={650}/>
      <Duo him={f >= ln(15) ? 'confused' : 'happy'} her={f >= ln(15) ? 'happy' : 'neutral'} changedAt={ln(15)}/>
      <div style={{position: 'absolute', left: x, top: y, opacity: interpolate(f, [ln(3) - 4, ln(3)], [0, 1], CL), transform: `rotate(${18 - 30 * t}deg)`}}>
        <Float amp={4} period={60}><Candy/></Float></div>
      <Center y={1380}><Tag p={why} t="Why?" orange size={46}/></Center>
    </AbsoluteFill>
  );
};
const Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft), slots = [0, 1, 2].map(i => sp(f, S2 + 6 + i * 4, soft)), hint = sp(f, ln(21), soft), chip = sp(f, ln(19), bounce);
  return (
    <AbsoluteFill>
      <At y={650} p={card}><Formula title={TITLE} rows={ROWS} fills={[0, 0, 0]} slots={slots} hot={f >= ln(21) ? 1 : -1} hints={[undefined, 'the one the study points to']} hintO={[0, hint]}/></At>
      <Center y={1120}><Tag p={chip} t="Caltech lab study · students · snacks" size={30}/></Center>
      <One who="him" mood="neutral" y={1250} h={380} from={S2 + 4}/>
    </AbsoluteFill>
  );
};
const Study1: React.FC = () => {
  const f = useCurrentFrame();
  const head = sp(f, ln(25), soft);
  return (
    <AbsoluteFill>
      <At y={650} p={head}><BarsCard head="What students bid for the same snack" sub="real money · Caltech lab study" max={120}
        bars={[{label: 'Shown the name', text: '68¢', v: 68, p: sp(f, ln(36), soft)}, {label: 'Shown a photo', text: '71¢', v: 71, p: sp(f, ln(40), soft)},
          {label: 'Real snack in front of them', text: '$1.13', v: 113, p: sp(f, ln(49), soft), hot: true}]}
        foot="About ⅔ more than the name, for the same snack" footP={sp(f, ln(52), bounce)}/></At>
    </AbsoluteFill>
  );
};
const Study2: React.FC = () => {
  const f = useCurrentFrame();
  const head = sp(f, ln(58), soft);
  return (
    <AbsoluteFill>
      <At y={650} p={head}><BarsCard head="Second test: behind clear plastic" sub="still in sight, just out of reach" max={120}
        bars={[{label: 'Behind clear plastic', text: '81¢', v: 81, p: sp(f, ln(79), soft)}, {label: 'Within reach', text: 'over $1', v: 114, p: sp(f, ln(85), soft), hot: true}]}
        foot="It's mostly the reach, not the look" footP={sp(f, ln(88), bounce)}/></At>
      <One who="him" mood={f >= ln(88) ? 'happy' : 'neutral'} y={1200} h={400} from={S4 + 6} changedAt={ln(88)}/>
    </AbsoluteFill>
  );
};
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const hot = f >= ln(109) ? 2 : f >= ln(102) ? 1 : 0;
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[f >= ln(99) ? 1 : 0, f >= ln(104) ? 1 : 0, f >= ln(111) ? 1 : 0]} hot={hot}/></At>
      <One who="him" mood="happy" y={1230} h={380} from={S5 + 6}/>
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1]} side="any checkout"><Strip title="Caltech lab study: 68¢ for the name, $1.13 for the snack in front of them. Our rule, built on it." p={sp(f, S6 + 4, soft)}/>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 22}}><Tag p={sp(f, ln(119), bounce)} t="Send this to the friend who grabs one more thing" size={30}/></div></Formula></At>
      <div style={{opacity: interpolate(f, [S6, S6 + 8], [1, 0], CL)}}><One who="him" mood="happy" y={1230} h={380}/></div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['whoosh', ln(3), 0.35], ['pop', ln(4) + 12, 0.3], ['pop', ln(8), 0.3], ['thud', ln(17), 0.4], ['whoosh', S2, 0.4], ['pop', ln(21), 0.35], ['pop', ln(19), 0.3],
  ['whoosh', S3, 0.4], ['pop', ln(36), 0.3], ['pop', ln(40), 0.3], ['thud', ln(49), 0.45],
  ['whoosh', S4, 0.4], ['pop', ln(79), 0.35], ['pop', ln(85), 0.35], ['thud', ln(88), 0.4],
  ['whoosh', S5, 0.4], ['pop', ln(99), 0.35], ['pop', ln(104), 0.35], ['pop', ln(111), 0.35], ['whoosh', S6, 0.35], ['pop', ln(119), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const A32PutBack: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Promise/></Scene>
    <Scene from={S3} to={S4}><Study1/></Scene>
    <Scene from={S4} to={S5}><Study2/></Scene>
    <Scene from={S5} to={S6} keep><Steps/></Scene>
    <Scene from={S6} to={END_A32} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('a32.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const A32Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 270, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 76, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Same snack. In reach,</div><div>people bid <span style={{color: C.orange}}>⅔ more</span></div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 560, display: 'flex', gap: 20}}>
      <Stat label="Shown the name" value="68¢"/><Stat label="Snack in front of them" value="$1.13" orange/></div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 800, textAlign: 'center', fontSize: 34, fontWeight: 600, color: GREY}}>Caltech lab study · the put-it-back rule inside</div>
    <One who="him" mood="confused" y={960} h={620}/>
  </AbsoluteFill>
);
