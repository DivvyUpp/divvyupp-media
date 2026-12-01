// Artifact Reel A32 (2026-12-01-a32-put-back): S32 rebuilt in the artifact format (Srini, 2026-12-01).
// Study: Bushong, King, Camerer & Rangel, AER 2010 (Caltech PDF): 57 students bid 68c (name), 71c (photo), 113c (real item in
// front of them), "increased by 61 percent"; follow-up with 30 students: real item behind clear plexiglass 81c vs 114c within
// reach (70c photo). Lab study, students, snacks. The three steps are our rule, built on the finding.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_a32.json';
import {makeWords, makeLines, makeHL, clock, Scene, Tag, Center, At, One, Formula, Strip, BarsCard, Stat, RowSpec, CW, WHITE, GREY,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[46, 47, '68¢.'], [50, 50, '71¢.'], [59, 61, '$1.13.'], [63, 63, '⅔'], [89, 90, '81¢,'], [92, 94, '$1.14']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['skip', 'hand.', 'Why?', 'three-step', 'Caltech', '68¢.', '71¢.', '$1.13.', '⅔', 'name.', 'mostly', 'rule.', 'plastic.', '81¢,', '$1.14', 'reach,', 'back.', 'minute']);
const {at, ln, end} = clock(RAW);
export const END_A32 = end + 60;
const S2 = at(15) - 6, S3 = at(35) - 6, S4 = at(68) - 6, S5 = at(104) - 6, S6 = at(128) - 6;

const ROWS: RowSpec[] = [
  {label: 'Put it back', value: 'Back on the shelf'},
  {label: 'Step back', value: 'Out of reach'},
  {label: 'Still want it a minute later?', value: 'Then buy it'},
];
const TITLE = 'The Put-It-Back Rule';

// opening (polish pass 2): the candy bar you'd skip online flies into your hand at the register
const Candy: React.FC = () => (
  <div style={{width: 210, height: 86, borderRadius: 16, background: C.orange, color: WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 30, fontWeight: 800, letterSpacing: 2, boxShadow: '0 10px 24px rgba(60,30,10,0.18)'}}>CANDY</div>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [ln(6), ln(6) + 20], [0, 1], {...CL, easing: ease});
  const x = -215 + 430 * t, y = -Math.sin(t * Math.PI) * 120;
  return (
    <AbsoluteFill>
      <At y={660}><div style={{display: 'flex', gap: 20}}>
        <Float amp={5} period={80}><div style={{width: (CW - 20) / 2}}><Stat label="Online" value="You'd skip it" sub="the same candy bar" big={50}/></div></Float>
        <Float amp={5} period={80} phase={40}><div style={{width: (CW - 20) / 2}}><Stat label="At the register" value="In your hand" sub="already" orange big={50}/></div></Float>
      </div></At>
      <div style={{position: 'absolute', left: 540 - 105 + x, top: 900 + y, transform: `rotate(${-8 + 16 * t}deg)`}}><Candy/></div>
      <Center y={1080}><Tag p={sp(f, ln(14), bounce)} t="Why?" orange size={44}/></Center>
      <One who="him" mood={f >= ln(14) ? 'confused' : 'happy'} y={1220} h={420} changedAt={ln(14)}/>
    </AbsoluteFill>
  );
};
const Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft), slots = [0, 1, 2].map(i => sp(f, S2 + 6 + i * 4, soft)), hint = sp(f, ln(25), soft), chip = sp(f, ln(31), bounce);
  return (
    <AbsoluteFill>
      <At y={650} p={card}><Formula title={TITLE} rows={ROWS} fills={[0, 0, 0]} slots={slots} hot={f >= ln(25) ? 1 : -1} hints={[undefined, 'the one the study points to']} hintO={[0, hint]}/></At>
      <Center y={1120}><Tag p={chip} t="Caltech lab study · students · snacks" size={30}/></Center>
      <One who="him" mood="neutral" y={1250} h={380} from={S2 + 4}/>
    </AbsoluteFill>
  );
};
const Study1: React.FC = () => {
  const f = useCurrentFrame();
  const head = sp(f, ln(35), soft);
  return (
    <AbsoluteFill>
      <At y={650} p={head}><BarsCard head="What students bid for the same snack" sub="real money · Caltech lab study" max={120}
        bars={[{label: 'Shown the name', text: '68¢', v: 68, p: sp(f, ln(46), soft)}, {label: 'Shown a photo', text: '71¢', v: 71, p: sp(f, ln(50), soft)},
          {label: 'Real snack in front of them', text: '$1.13', v: 113, p: sp(f, ln(59), soft), hot: true}]}
        foot="About ⅔ more than the name, for the same snack" footP={sp(f, ln(62), bounce)}/></At>
    </AbsoluteFill>
  );
};
const Study2: React.FC = () => {
  const f = useCurrentFrame();
  const head = sp(f, ln(68), soft);
  return (
    <AbsoluteFill>
      <At y={650} p={head}><BarsCard head="Second test: behind clear plastic" sub="still in sight, just out of reach" max={120}
        bars={[{label: 'Behind clear plastic', text: '81¢', v: 81, p: sp(f, ln(89), soft)}, {label: 'Within reach', text: '$1.14', v: 114, p: sp(f, ln(92), soft), hot: true}]}
        foot="It's mostly the reach, not the look" footP={sp(f, ln(97), bounce)}/></At>
      <One who="him" mood={f >= ln(97) ? 'happy' : 'neutral'} y={1200} h={400} from={S4 + 6} changedAt={ln(97)}/>
    </AbsoluteFill>
  );
};
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const hot = f >= ln(118) ? 2 : f >= ln(111) ? 1 : 0;
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[f >= ln(108) ? 1 : 0, f >= ln(113) ? 1 : 0, f >= ln(120) ? 1 : 0]} hot={hot}/></At>
      <One who="him" mood="happy" y={1230} h={380} from={S5 + 6}/>
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1]} side="any checkout"><Strip title="Caltech lab study: 68¢ for the name, $1.13 for the snack in front of them. Our rule, built on it." p={sp(f, S6 + 4, soft)}/>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 22}}><Tag p={sp(f, ln(128), bounce)} t="Send this to the friend who grabs one more thing" size={30}/></div></Formula></At>
      <div style={{opacity: interpolate(f, [S6, S6 + 8], [1, 0], CL)}}><One who="him" mood="happy" y={1230} h={380}/></div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', ln(6), 0.3], ['thud', ln(14), 0.4], ['whoosh', S2, 0.4], ['pop', ln(25), 0.35], ['pop', ln(31), 0.3],
  ['whoosh', S3, 0.4], ['pop', ln(46), 0.3], ['pop', ln(50), 0.3], ['thud', ln(59), 0.45],
  ['whoosh', S4, 0.4], ['pop', ln(89), 0.35], ['pop', ln(92), 0.35], ['thud', ln(97), 0.4],
  ['whoosh', S5, 0.4], ['pop', ln(108), 0.35], ['pop', ln(113), 0.35], ['pop', ln(120), 0.35], ['whoosh', S6, 0.35], ['pop', ln(128), 0.4],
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
