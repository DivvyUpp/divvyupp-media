// Artifact Reel C03 (2026-12-02-c03-whose-side): take a side (comment test). Script approved by Srini 2026-12-02.
// Same illustrative couple as C01/C02: take-home $7,000 / $3,500, bills $6,000 split 50/50, so she keeps $500 and
// he keeps $4,000. She insists on paying half. Both sides get a real point; no answer is given on purpose.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline} from './reelkit';
import wordsJson from './words_c03.json';
import {Month} from './C02SplitRanked';
import {makeWords, makeLines, makeHL, clock, Duo, Pair, Scene, Tag, Center, At, CW, SHADOW, WHITE, GREY, DIV,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c03.json
const W = makeWords(RAW, [[18, 19, '$3,500.'], [23, 24, '$7,000.'], [29, 30, '$3,000'], [34, 35, '$500.'], [38, 39, '$4,000.']]).map(w => ({...w, w: w.w.replace(/"/g, '')}));   // the bubble shows the quote; the headline needs no quote marks
const GROUPS = makeLines(W);
const HL = makeHL(W, ['twice', 'half', '$3,500.', '$7,000.', '$3,000', '$500.', '$4,000.', 'side:', 'team.', 'broke', 'thousands', 'everything.', 'final', 'say.',
  'owe', 'more.', 'right?', 'comments.']);
const {at, ln, end} = clock(RAW);
export const END_C03 = end + 60;   // hold the question 2 extra seconds
const S2 = at(15) - 6, S3 = at(40) - 6, S4 = at(59) - 6, S5 = at(83) - 6;
const hw = 470 * 600 / 810;

// a spoken quote in a bubble that grows sentence by sentence as it is said
const Quote: React.FC<{who: 'him' | 'her'; parts: [number, string][]; y: number}> = ({who, parts, y}) => {
  const f = useCurrentFrame();
  const left = who === 'him', first = sp(f, ln(parts[0][0]), bounce);
  const text = parts.filter(([i]) => f >= ln(i)).map(([, t]) => t).join(' ');
  return (
    <div style={{position: 'absolute', top: y, left: GRID.l, width: CW, display: 'flex', justifyContent: left ? 'flex-start' : 'flex-end',
      opacity: Math.min(first * 1.6, 1), transform: `translateY(${(1 - Math.min(first, 1)) * 40}px)`}}>
      <div style={{maxWidth: 720, fontFamily, fontWeight: 800, fontSize: 46, lineHeight: 1.22, letterSpacing: -0.5, padding: '24px 34px', borderRadius: 36,
        borderBottomLeftRadius: left ? 8 : 36, borderBottomRightRadius: left ? 36 : 8, background: left ? C.ink : C.orange, color: WHITE, boxShadow: SHADOW}}>{text || ' '}</div>
    </div>
  );
};
const Side: React.FC<{who: 'him' | 'her'; y: number; p: number}> = ({who, y, p}) => (
  <div style={{position: 'absolute', top: y, left: GRID.l, width: CW, display: 'flex', justifyContent: who === 'him' ? 'flex-start' : 'flex-end'}}>
    <Tag p={p} t={who === 'him' ? 'His side' : 'Her side'} orange={who === 'her'} size={34}/>
  </div>
);
const Chip: React.FC<{p: number; t: string; x: number; dark?: boolean}> = ({p, t, x, dark}) => (
  <div style={{position: 'absolute', top: 760, left: x - 160, width: 320, display: 'flex', justifyContent: 'center'}}>
    <span style={{fontFamily, fontWeight: 800, fontSize: 38, borderRadius: 999, padding: '12px 28px', background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink,
      boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.8 + 0.2 * Math.min(p, 1.05)})`}}>{t}</span>
  </div>
);

// ---------------- scene 1: he earns twice as much; she pays half anyway ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Chip p={sp(f, ln(2), bounce)} t="Earns 2×" x={540 - 40 - hw / 2} dark/>
      <Chip p={sp(f, ln(4), bounce)} t="Earns 1×" x={540 + 40 + hw / 2}/>
      <Float amp={5} period={80}><Duo him="neutral" her={f >= ln(8) ? 'frustrated' : 'neutral'} changedAt={ln(8)}/></Float>
      <div style={{position: 'absolute', left: 540 + 40 + hw / 2 - 220, width: 440, top: 1380, display: 'flex', justifyContent: 'center'}}>
        <Tag p={sp(f, ln(10), bounce)} t="Pays half anyway" orange size={36}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the numbers: half the bills each; she keeps $500, he keeps $4,000 ----------------
const Numbers: React.FC = () => {
  const f = useCurrentFrame();
  const bills = interpolate(f, [ln(25), ln(25) + 12], [0, 1], CL);
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px 26px'}}>
        <div style={{fontSize: 38, fontWeight: 800, letterSpacing: -0.5, color: C.ink}}>Bills: <span style={{color: C.orange}}>$6,000</span> a month, split 50/50</div>
        <div style={{fontSize: 26, fontWeight: 500, color: GREY}}>{f >= ln(25) ? '$3,000 each · her choice' : ' '}</div>
        <div style={{height: 2, background: DIV, margin: '16px 0 18px'}}/>
        <Month who="She" pay={3500} bill={3000} pIn={sp(f, ln(15), soft)} pBill={bills} pLeft={sp(f, ln(32), bounce)} alarm/>
        <div style={{height: 26}}/>
        <Month who="He" pay={7000} bill={3000} pIn={sp(f, ln(20), soft)} pBill={bills} pLeft={sp(f, ln(36), bounce)}/>
      </Box></At>
      <Pair y={1330} h={340} him="neutral" her={f >= ln(32) ? 'worried' : 'neutral'} from={S2 + 4} changedAt={ln(32)}/>
    </AbsoluteFill>
  );
};

// ---------------- scenes 3 and 4: his side, then hers (she gets the last word) ----------------
const His: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Side who="him" y={640} p={sp(f, ln(40), bounce)}/>
      <Quote who="him" y={730} parts={[[42, 'We’re a team.'], [45, 'You’re broke every month, and I have thousands left over.'], [55, 'Let me pay more.']]}/>
      <Pair y={1120} h={440} him="happy" her="neutral" from={S3 + 4}/>
    </AbsoluteFill>
  );
};
const Hers: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Side who="her" y={640} p={sp(f, ln(59), bounce)}/>
      <Quote who="her" y={730} parts={[[61, 'I’ve seen what happens when one person pays for everything.'], [71, 'They get the final say.'], [76, 'I’d rather be broke than owe you.']]}/>
      <Pair y={1120} h={440} him={f >= ln(76) ? 'confused' : 'neutral'} her="frustrated" from={S4 + 4} changedAt={ln(76)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: who's right? both sides side by side; one ask: comments ----------------
const Vote: React.FC<{p: number; who: string; line: string; orange?: boolean}> = ({p, who, line, orange}) => (
  <div style={{flex: 1, background: orange ? C.orange : C.ink, color: WHITE, borderRadius: 28, padding: '22px 24px', boxShadow: SHADOW,
    opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <div style={{fontSize: 30, fontWeight: 700, opacity: 0.8}}>{who}</div>
    <div style={{fontSize: 40, fontWeight: 800, lineHeight: 1.18, letterSpacing: -0.5, marginTop: 6}}>{line}</div>
  </div>
);
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 650, display: 'flex', gap: 22}}>
        <Vote p={sp(f, S5 + 6, bounce)} who="His side" line="“Let me pay more.”"/>
        <Vote p={sp(f, S5 + 10, bounce)} who="Her side" line="“I’d rather be broke than owe you.”" orange/>
      </div>
      <Center y={1000}><Tag p={sp(f, ln(86), bounce)} t="Tell us in the comments" size={36}/></Center>
      <Center y={1085}><Tag p={sp(f, ln(91), bounce)} t="Which side are you on?" orange size={36}/></Center>
      <Pair y={1200} h={420} him="confused" her="confused" from={S5 + 4}/>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2,
    opacity: interpolate(f, [S2, S2 + 8, S3 - 4, S3 + 4], [0, 1, 1, 0], CL)}}>ILLUSTRATIVE NUMBERS · TAKE-HOME PAY</div>;
};

const SFX: [string, number, number][] = ([
  ['pop', ln(2), 0.3], ['pop', ln(4), 0.3], ['thud', ln(10), 0.4],
  ['whoosh', S2, 0.45], ['pop', ln(15), 0.3], ['pop', ln(20), 0.3], ['thud', ln(32), 0.5], ['pop', ln(36), 0.3],
  ['whoosh', S3, 0.45], ['pop', ln(42), 0.3], ['pop', ln(45), 0.25], ['pop', ln(55), 0.3],
  ['whoosh', S4, 0.45], ['pop', ln(61), 0.3], ['pop', ln(71), 0.25], ['thud', ln(76), 0.45],
  ['whoosh', S5, 0.4], ['pop', ln(86), 0.35], ['pop', ln(91), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C03WhoseSide: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Numbers/></Scene>
    <Scene from={S3} to={S4}><His/></Scene>
    <Scene from={S4} to={S5}><Hers/></Scene>
    <Scene from={S5} to={END_C03} last><Ask/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Audio src={staticFile('c03.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C03Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 80, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>He earns 2×.</div><div>She pays <span style={{color: C.orange}}>half</span> anyway.</div><div>Who’s right?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 640, display: 'flex', gap: 22}}>
      <Vote p={1} who="His side" line="“Let me pay more.”"/>
      <Vote p={1} who="Her side" line="“I’d rather be broke than owe you.”" orange/>
    </div>
    <Pair y={1080} h={560} him="confused" her="frustrated"/>
  </AbsoluteFill>
);
