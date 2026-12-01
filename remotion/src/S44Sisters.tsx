// Study Reel S44 in the artifact format (2026-12-01-s44-sisters). Source: Killingsworth, Kahneman & Mellers (2023),
// "Income and emotional well-being: A conflict resolved", PNAS 120(10) e2208661120. 33,391 employed US adults,
// experience sampling. Most people: happiness rose with (log) income past $100k; happiest 30%: rose faster above $100k;
// least happy ~15-20%: flattened around $100k. Correlational. The sisters are an illustrative example; the move is ours.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_s44.json';
import {makeWords, makeLines, makeHL, clock, Scene, Tag, Center, At, One, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, Float, Note, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[6, 7, '$90,000.'], [25, 26, '$75K.'], [30, 30, '$250K,'], [57, 58, '33,000'], [83, 85, '$100,000.'], [91, 92, '30%,'],
  [107, 110, '15–20%.'], [118, 120, '$100K.'], [131, 133, '$75K claim.'], [135, 136, '$90K'], [172, 173, '$75K.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$90,000.', 'raise.', '$75K.', '$250K,', 'study.', 'twist', '33,000', 'random', 'rising', '$100,000.', 'plateau.', '30%,', 'faster.',
  'least', '15–20%.', 'Kahneman.', '$75K claim.', 'calendar.', 'tonight,', 'date']);
const {at, ln, end} = clock(RAW);
export const END_S44 = end + 60;
const S2 = at(27) - 6, S3 = at(50) - 6, S4 = at(57) - 6, S5 = at(75) - 6, S6 = at(121) - 6, S7 = at(145) - 6, S8 = at(160) - 6, S6b = at(134) - 6;

const ROWS: RowSpec[] = [
  {label: 'Most people', value: 'Kept rising past $100K', sub: 'no plateau'},
  {label: 'The happiest 30%', value: 'Rose even faster'},
  {label: 'The least happy 15–20%', value: 'Flattened around $100K'},
  {label: 'Your move', value: 'Write down the raise you put off', sub: 'and the date you will ask · our tip'},
];
const TITLE = 'Happier past $75K?';
const HINTS = ['most people', 'the happiest', 'the least happy', 'your move'];
const HO = [1, 1, 1, 1];
const EVID = '33,391 employed US adults · a link, not proof';

const Salary: React.FC<{who: string; amt: string; p: number; hot?: boolean}> = ({who, amt, p, hot}) => (
  <div style={{flex: 1, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`, outline: hot ? `5px solid ${C.orange}` : 'none'}}>
    <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>{who}</div>
    <div style={{fontSize: 66, fontWeight: 700, letterSpacing: -1.5, color: C.ink}}>{amt}</div>
    <div style={{fontSize: 28, fontWeight: 500, color: GREY}}>a year</div>
  </div>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const quote = sp(f, ln(19), soft);
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 24}}><Salary who="Sister 1" amt="$90K" p={1}/><Salary who="Sister 2" amt="$250K" p={sp(f, 8, bounce)}/></div></At>
      <Center y={930}><Tag p={Math.max(sp(f, 18, bounce), 0)} t={f >= ln(8) ? 'Not asking for a raise' : 'Who is happier?'} orange/></Center>
      <At y={1050} p={quote}><Float amp={4}><div style={{background: C.ink, color: WHITE, borderRadius: 26, padding: '18px 26px', fontSize: 38, fontWeight: 700, width: 560}}>
        "Money stops making you happier at $75K."</div></Float></At>
      <One who="her" mood={f >= ln(8) ? 'confused' : 'neutral'} x={600} y={1240} h={400} changedAt={ln(8)}/>
      <div style={{position: 'absolute', left: GRID.l, top: 1560, fontSize: 28, fontWeight: 600, color: GREY}}>Illustrative example</div>
    </AbsoluteFill>
  );
};
const Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, ln(36) - 8, soft), slots = [0, 1, 2, 3].map(i => sp(f, ln(36) - 4 + i * 4, soft));
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 24, opacity: interpolate(f, [ln(36) - 6, ln(36)], [1, 0], CL)}}>
        <Salary who="Sister 1" amt="$90K" p={1}/><Salary who="Sister 2" amt="$250K" p={1} hot/></div></At>
      <Center y={930}><div style={{opacity: interpolate(f, [ln(36) - 6, ln(36)], [1, 0], CL)}}><Tag p={sp(f, ln(31), bounce)} t="She pulls up a study" orange/></div></Center>
      <At y={640} p={card}><Formula title={TITLE} rows={ROWS} hints={HINTS} hintO={HO} fills={[0, 0, 0, 0]} slots={slots} tight hot={3}/></At>
      <One who="her" mood="confused" x={600} y={1290} h={350}/>
    </AbsoluteFill>
  );
};
const Twist: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} hints={HINTS} hintO={HO} fills={[0, 0, 0, 0]} tight/></At>
      <Center y={1200}><Tag p={sp(f, ln(52), bounce)} t="The twist: who wrote it" orange/></Center>
      <One who="her" mood="confused" x={600} y={1290} h={350}/>
    </AbsoluteFill>
  );
};
const Ping: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, ln(61), bounce), b = sp(f, ln(69), bounce);
  const n = Math.round(interpolate(f, [ln(57), ln(58) + 12], [0, 33391], CL));
  return (
    <AbsoluteFill>
      <At y={640}><div style={{background: WHITE, borderRadius: 28, padding: '24px 30px', boxShadow: SHADOW}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Working Americans in the study</div>
        <div style={{fontSize: 96, fontWeight: 700, letterSpacing: -2, color: C.ink}}>{n.toLocaleString('en-US')}</div>
      </div></At>
      <At y={920} p={a}><div style={{display: 'flex', gap: 20, alignItems: 'center', background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW}}>
        <div style={{width: 60, height: 60, borderRadius: 16, background: C.orange}}/>
        <div><div style={{fontSize: 26, fontWeight: 700, color: GREY}}>Random moment · now</div>
          <div style={{fontSize: 38, fontWeight: 700, color: C.ink}}>{f >= ln(69) ? 'How do you feel, right now?' : 'New check-in'}</div></div>
      </div></At>
      <Center y={1130}><div style={{display: 'flex', gap: 14, opacity: Math.min(b * 1.6, 1)}}>
        {['Very bad', 'So-so', 'Very good'].map((t, i) => <Tag key={t} p={sp(f, ln(71) + i * 4, bounce)} t={t} orange={i === 2} size={32}/>)}
      </div></Center>
      <One who="her" mood="neutral" x={600} y={1290} h={350}/>
    </AbsoluteFill>
  );
};
const Findings: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [f >= ln(79) ? 1 : f >= ln(75) ? 0.6 : 0, f >= ln(93) ? 1 : f >= ln(88) ? 0.6 : 0, f >= ln(101) ? 1 : f >= ln(97) ? 0.6 : 0, 0];
  const hot = f >= ln(97) ? 2 : f >= ln(88) ? 1 : 0;
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} hints={HINTS} hintO={HO} fills={fills} tight hot={hot}>
        <div style={{marginTop: 8, fontSize: 26, fontWeight: 600, color: GREY}}>{EVID}</div>
      </Formula></At>
      <div style={{position: 'absolute', left: GRID.l, top: 1290, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start'}}>
        <Tag p={sp(f, ln(103), bounce)} t="Only this group flattens" orange size={32}/>
        <Tag p={sp(f, ln(113), bounce)} t="At about $100K, not $75K" size={32}/>
      </div>
      <One who="her" mood={f >= ln(103) ? 'confused' : f >= ln(86) ? 'happy' : 'neutral'} x={640} y={1300} h={340} changedAt={f >= ln(103) ? ln(103) : ln(86)}/>
    </AbsoluteFill>
  );
};
const Author: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} hints={HINTS} hintO={HO} fills={[1, 1, 1, 0]} tight>
        <div style={{marginTop: 8, fontSize: 26, fontWeight: 600, color: GREY}}>{EVID}</div>
      </Formula></At>
      <At y={1260} p={sp(f, ln(125), bounce)}><div style={{width: 520}}><Note title="Co-author: Daniel Kahneman" sub={f >= ln(127) ? 'the man behind the $75K claim' : 'PNAS, 2023'} p={1}/></div></At>
      <One who="her" mood="happy" x={640} y={1300} h={340}/>
    </AbsoluteFill>
  );
};
const Reaction: React.FC = () => {
  const f = useCurrentFrame();
  const cal = sp(f, ln(142), bounce);
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} hints={HINTS} hintO={HO} fills={[1, 1, 1, 0]} tight>
        <div style={{marginTop: 8, fontSize: 26, fontWeight: 600, color: GREY}}>{EVID}</div>
      </Formula></At>
      <At y={1260} p={cal}><div style={{width: 520, background: WHITE, borderRadius: 22, padding: '14px 22px', boxShadow: SHADOW}}>
        <div style={{fontSize: 26, fontWeight: 700, color: C.orange}}>CALENDAR · NEW EVENT</div>
        <div style={{fontSize: 36, fontWeight: 700, color: C.ink}}>Ask for the raise</div></div></At>
      <One who="her" mood={f >= ln(140) ? 'happy' : 'neutral'} x={640} y={1300} h={340} changedAt={ln(140)}/>
    </AbsoluteFill>
  );
};
const Move: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} hints={HINTS} hintO={HO} fills={[1, 1, 1, f >= ln(150) ? 1 : 0.6]} tight hot={3}>
        <div style={{marginTop: 8, fontSize: 26, fontWeight: 600, color: GREY}}>{EVID}</div>
      </Formula></At>
      <One who="her" mood="happy" x={600} y={1300} h={340}/>
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Formula title={TITLE} rows={ROWS} hints={HINTS} hintO={HO} fills={[1, 1, 1, 1]} tight side="PNAS 2023">
        <Strip title="Killingsworth, Kahneman & Mellers · 33,391 employed US adults · a link, not proof · each extra $ counts less" p={1} firstOrange={false}/>
      </Formula></At>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1430, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
        <Tag p={sp(f, ln(160), bounce)} t="Send it to whoever quotes $75K" orange size={34}/>
        <Tag p={sp(f, ln(166), bounce)} t="Full study in the caption" size={28}/>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 8, 0.3], ['pop', 18, 0.3], ['pop', ln(19), 0.3], ['pop', ln(31), 0.35], ['whoosh', ln(36), 0.4], ['thud', ln(52), 0.4],
  ['whoosh', S4, 0.4], ['pop', ln(61), 0.35], ['pop', ln(79), 0.35], ['pop', ln(93), 0.35], ['pop', ln(101), 0.35], ['thud', ln(125), 0.45],
  ['pop', ln(142), 0.4], ['whoosh', S7, 0.35], ['pop', ln(150), 0.35], ['pop', ln(160), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S44Sisters: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first keep><Hook/></Scene>
    <Scene from={S2} to={S3} keep cut><Promise/></Scene>
    <Scene from={S3} to={S4} cut><Twist/></Scene>
    <Scene from={S4} to={S5}><Ping/></Scene>
    <Scene from={S5} to={S6} keep><Findings/></Scene>
    <Scene from={S6} to={S6b} keep cut><Author/></Scene>
    <Scene from={S6b} to={S7} keep cut><Reaction/></Scene>
    <Scene from={S7} to={S8} keep cut><Move/></Scene>
    <Scene from={S8} to={END_S44} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('s44.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S44Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 74, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Two sisters. $90K vs $250K.</div><div>Who's <span style={{color: C.orange}}>happier</span>?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 560, display: 'flex', gap: 24}}>
      <Salary who="Sister 1" amt="$90K" p={1}/><Salary who="Sister 2" amt="$250K" p={1}/></div>
    <div style={{position: 'absolute', left: GRID.l, top: 880, width: 600, background: C.ink, color: WHITE, borderRadius: 26, padding: '18px 26px', fontSize: 38, fontWeight: 700}}>
      "Money stops making you happier at $75K."</div>
    <One who="her" mood="confused" x={560} y={1100} h={500}/>
    <div style={{position: 'absolute', left: GRID.l, top: 1540, fontSize: 30, fontWeight: 600, color: GREY}}>Illustrative example · real study</div>
  </AbsoluteFill>
);
