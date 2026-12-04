// Artifact Reel 2026-12-04-c12-runway (content-playbook concept 12, "How long can you survive without a paycheck?", calc).
// Told as a scene: layoffs announced at his company; "We'd be fine for a year. We've got the house and the 401(k)."
// Every number is illustrative: accessible savings $10,000 over monthly must-pays $7,000 = 1.43 months, about 43 days
// (30-day months). Cushion: three months = $21,000, six months = $42,000. Income $250,000 a year.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_c12.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY, TopLabel,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[7, 10, '$250,000'], [64, 65, '$10,000.'], [73, 74, '$7,000.'], [77, 80, '1.4 months.'], [84, 85, '43 days.'],
  [96, 97, '$21,000.'], [100, 100, '$42,000.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['layoffs.', '$250,000', 'fine', 'year,"', 'house', 'last', 'paycheck.', 'wrong.', 'cash', 'emergency.', "don't", 'count.', '$10,000.',
  'must', '$7,000.', 'divide.', '1.4 months.', '43 days.', 'cushion', '$21,000.', '$42,000.', 'tonight."', 'math', 'tonight']);
const {at, ln, end} = clock(RAW);
export const END_C12 = end + 165;
const S2 = at(28) - 6, S3 = at(46) - 6, S4 = at(66) - 6, S5 = at(86) - 6, S7 = at(107) - 6;
const SHEET = at(117) + 60;

const TITLE = 'The Runway Calculator';
const rows = (days: boolean): RowSpec[] => [
  {label: 'Cash you can use in an emergency', value: '$10,000', sub: 'not the house, the 401(k) or credit cards'},
  {label: 'What you must pay every month', value: '$7,000 a month', sub: 'mortgage, food, insurance, the car'},
  {label: 'Divide: how long it lasts', value: days ? '1.4 months: about 43 days' : '1.4 months'},
];
const ROWS = rows(true);

const Card: React.FC<{p: number; what: string; amt: string; note?: string; orange?: boolean; amtSize?: number}> = ({p, what, amt, note, orange, amtSize = 66}) => (
  <div style={{flex: 1, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.9 + 0.1 * Math.min(p, 1.05)})`}}>
    <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{what}</div>
    <div style={{fontSize: amtSize, fontWeight: 700, letterSpacing: -1.5, color: orange ? C.orange : C.ink, lineHeight: 1.08}}>{amt}</div>
    {note && <div style={{fontSize: 30, fontWeight: 600, color: orange ? C.orange : C.ink}}>{note}</div>}
  </div>
);
const Chip: React.FC<{p: number; t: string; out?: boolean}> = ({p, t, out}) => (
  <div style={{position: 'relative', fontSize: 34, fontWeight: 700, color: out ? GREY : C.ink, background: WHITE, borderRadius: 999, padding: '12px 28px', boxShadow: SHADOW,
    opacity: Math.min(p * 1.6, 1), transform: `scale(${0.8 + 0.2 * Math.min(p, 1.05)})`}}>
    {t}
    {out && <div style={{position: 'absolute', left: 18, right: 18, top: '50%', height: 5, borderRadius: 3, background: C.orange}}/>}
  </div>
);

// 0-9 s: the layoff notice, the income, his line
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Float amp={4} period={80}><div style={{display: 'flex', gap: 24}}>
        <Card p={sp(f, -6, bounce)} what="Email from his company" amt="Layoffs" note="announced today" orange/>
        <Card p={sp(f, -2, bounce)} what="They make" amt="$250,000" note="a year"/>
      </div></Float></At>
      {f < ln(13) + 4 && <div style={{position: 'absolute', left: GRID.l, top: 900, opacity: interpolate(f, [ln(13), ln(13) + 4], [1, 0], CL)}}>
        <div style={{fontSize: 44, fontWeight: 800, color: WHITE, background: C.orange, borderRadius: 999, padding: '16px 34px', boxShadow: SHADOW}}>How long would their savings last?</div></div>}
      <Say p={sp(f, ln(13), bounce)} who="him" text={f >= ln(21) ? '“We’ve got the house and the 401(k).”' : '“We’d be fine for a year.”'} y={900} size={40}/>
      <Duo him={f >= ln(13) ? 'happy' : 'neutral'} her={f >= ln(1) ? 'worried' : 'neutral'} changedAt={f >= ln(13) ? ln(13) : ln(1)} y0={1060} h0={500}/>
    </AbsoluteFill>
  );
};
// 9-16 s: the empty three-step card; step one is where he's wrong
const Loop: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2].map(i => sp(f, S2 + 6 + i * 4, soft));
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={ROWS} tight slots={slots} fills={[0, 0, 0]} hot={f >= ln(40) ? 0 : -1}
        hints={['where he’s wrong', '', '']} hintO={[sp(f, ln(43), soft), 0, 0]}/></At>
      <Duo him="neutral" her="neutral" y0={1180} h0={420}/>
    </AbsoluteFill>
  );
};
// 16-26 s: step one: the house, the 401(k), the credit cards don't count; savings $10,000
const Step1: React.FC = () => {
  const f = useCurrentFrame();
  const struck = f >= ln(61);
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={ROWS} tight fills={[f >= ln(64) ? 1 : 0.6, 0, 0]} hot={0}/></At>
      <div style={{position: 'absolute', left: GRID.l, top: 1130, fontSize: 30, fontWeight: 700, color: GREY, opacity: sp(f, ln(54), soft)}}>
        {struck ? 'Not emergency cash:' : 'What about...'}</div>
      <div style={{position: 'absolute', left: GRID.l, top: 1185, display: 'flex', gap: 18}}>
        <Chip p={sp(f, ln(55), bounce)} t="The house" out={struck}/>
        <Chip p={sp(f, ln(57), bounce)} t="The 401(k)" out={struck}/>
        <Chip p={sp(f, ln(59), bounce)} t="Credit cards" out={struck}/>
      </div>
      <Duo him={struck ? 'confused' : 'neutral'} her="neutral" changedAt={ln(61)} y0={1300} h0={300}/>
    </AbsoluteFill>
  );
};
// 26-38 s: step two ($7,000), step three: 1.4 months, not a year, 43 days
const Step23: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [1, f >= ln(73) ? 1 : f >= ln(66) ? 0.6 : 0, f >= ln(77) ? 1 : f >= ln(75) ? 0.6 : 0];
  const hot = f >= ln(75) ? 2 : 1;
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={rows(f >= ln(84))} tight fills={fills} hot={hot}>
        {f >= ln(81) && <Strip p={sp(f, ln(81), soft)} title="How long their savings last"
          cells={[['A year', 'what he said'], ...(f >= ln(84) ? [['43 days', 'the math'] as [string, string]] : [])]} firstOrange={false}/>}
      </Formula></At>
      <Duo him={f >= ln(84) ? 'worried' : 'neutral'} her="neutral" changedAt={ln(84)} y0={1330} h0={270}/>
    </AbsoluteFill>
  );
};
// 38-44 s: she looks at him; the cushion: three months $21,000, six months $42,000
const Cushion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={ROWS} tight fills={[1, 1, 1]} hot={-1}>
        {f >= ln(91) && <Strip p={sp(f, ln(91), soft)} title="The cushion to aim for"
          cells={[[f >= ln(96) ? '$21,000' : '...', '3 months'], ...(f >= ln(98) ? [[f >= ln(100) ? '$42,000' : '...', '6 months'] as [string, string]] : [])]}/>}
      </Formula></At>
      <Duo him="worried" her={f >= ln(86) ? 'frustrated' : 'neutral'} changedAt={ln(86)} y0={1330} h0={270}/>
    </AbsoluteFill>
  );
};
const FULL = (
  <Formula title={TITLE} rows={ROWS} tight fills={[1, 1, 1]} side="example">
    <Strip title="The cushion to aim for" cells={[['$21,000', '3 months'], ['$42,000', '6 months']]}/>
  </Formula>
);
// 44 s to the end: his laugh, then the finished card held for a screenshot, then the share sheet
const End: React.FC = () => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [SHEET - 4, SHEET + 6], [1, 0], CL);
  const sayO = interpolate(f, [S7, S7 + 8], [1, 0], CL);
  return (
    <AbsoluteFill>
      {f >= SHEET - 4 && <ShareSheet start={SHEET} tap={SHEET + 30} title="The Runway Calculator" sub="3 steps, illustrative example" thumbTop="43 days" thumbBottom="runway"
        who="Whoever you share the bills with" whoSub="partner, roommate, family" initials="US"/>}
      <div style={{opacity: fade}}>
        <At y={600}>{FULL}</At>
        {f < S7 + 8 && <div style={{opacity: sayO}}>
          <Say p={sp(f, ln(103), bounce)} who="him" text="“Okay. We start tonight.”" y={1300} size={40}/>
          <Duo him={f >= ln(101) ? 'happy' : 'worried'} her={f >= ln(103) ? 'happy' : 'frustrated'} changedAt={ln(101)} y0={1420} h0={220}/>
        </div>}
        <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1325, opacity: Math.min(sp(f, S7 + 6, bounce) * 1.6, 1)}}>
          <div style={{fontSize: 32, fontWeight: 800, lineHeight: 1.25, color: WHITE, background: C.orange, borderRadius: 28, padding: '16px 28px', textAlign: 'center'}}>Do this math tonight with<br/>whoever you share the bills with</div></div>
        <Center y={1470}><div style={{fontSize: 28, fontWeight: 600, color: GREY, opacity: Math.min(sp(f, S7 + 16, soft) * 1.6, 1)}}>Illustrative example · use your own numbers</div></Center>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(13), 0.35], ['pop', ln(21), 0.35], ['whoosh', S2, 0.35], ['thud', ln(43), 0.35],
  ['whoosh', S3, 0.35], ['pop', ln(55), 0.3], ['pop', ln(57), 0.3], ['pop', ln(59), 0.3], ['thud', ln(61), 0.35], ['pop', ln(64), 0.35],
  ['whoosh', S4, 0.35], ['pop', ln(73), 0.35], ['pop', ln(77), 0.35], ['pop', ln(81), 0.3], ['thud', ln(84), 0.45],
  ['whoosh', S5, 0.35], ['pop', ln(96), 0.35], ['pop', ln(100), 0.35], ['pop', ln(103), 0.35], ['whoosh', S7, 0.35], ['pop', SHEET, 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C12Runway: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Loop/></Scene>
    <Scene from={S3} to={S4} keep><Step1/></Scene>
    <Scene from={S4} to={S5} keep><Step23/></Scene>
    <Scene from={S5} to={at(101) - 6} keep><Cushion/></Scene>
    <Scene from={at(101) - 6} to={END_C12} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c12.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C12Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 74, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink}}>
      <div>Layoffs at his company.</div><div style={{fontSize: 58, marginTop: 8}}>How long would they last?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 520, display: 'flex', gap: 24}}>
      <Card p={1} what="They make" amt="$250,000" note="a year"/>
      <Card p={1} what="He says they'd last" amt="A year" note="The math: ?" orange/>
    </div>
    <Say p={1} who="him" text="“We’ve got the house and the 401(k).”" y={800} size={40}/>
    <Duo him="happy" her="worried" y0={960} h0={600}/>
  </AbsoluteFill>
);
