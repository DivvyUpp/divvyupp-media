// Artifact Reel 2026-12-08-c04-three-numbers (content-playbook concept 04, "Three numbers every couple should know", calc).
// Told as a scene: checking says $8,000 and she is booking a $900 weekend; he asks how much of it already has a job.
// Every number is illustrative and runs to the next payday (12 days): $8,000 - $7,300 = $700, where $7,300 = mortgage
// $2,900 + card bill $2,100 + car $450 + groceries and gas $850 + savings $1,000. The $900 weekend moves to after payday.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_c04.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY, TopLabel,
  bounce, soft, sp, useCurrentFrame, Float, C, fontFamily, GRID, Word} from './artifactkit';

// the illustrative label at 30 px (house minimum)
const Label30: React.FC<{y?: number}> = ({y = 572}) => <div style={{position: 'absolute', left: GRID.l, top: y, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>;

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[0, 2, '$8,000'], [11, 11, '$900'], [43, 44, '$8,000.'], [48, 48, '12'], [64, 65, '$7,300.'], [67, 68, '$8,000'],
  [71, 72, '$8,000.'], [78, 79, '$700.'], [83, 84, '$900.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$8,000', 'fine,"', '$900', 'job?', 'Three', 'third', 'balance', '$7,300.', 'never', '$700.', 'after', 'Same', 'Screenshot', 'partner,']);
const {at, ln, end} = clock(RAW);
export const END_C04 = end + 96;
const S2 = at(14) - 6, S3 = at(24) - 6, S4 = at(40) - 6, S5 = at(73) - 6, S6 = at(85) - 6, S7 = at(96) - 6;

const TITLE = 'Three Numbers Before Payday';
const ROWS: RowSpec[] = [
  {label: 'In the account', value: '$8,000'},
  {label: 'Leaves before payday (12 days)', value: '−$7,300', sub: 'mortgage $2,900 · card bill $2,100 · car $450 · groceries $850 · savings $1,000'},
  {label: 'Safe to spend until payday', value: '$700'},
];
const ITEMS: [string, number][] = [['Mortgage $2,900', 53], ['Card bill $2,100', 54], ['Car $450', 56], ['Groceries $850', 57], ['Savings $1,000', 63]];

// a white card: small grey line, big value, a note
const Card: React.FC<{p: number; what: string; amt: string; note?: string; orange?: boolean}> = ({p, what, amt, note, orange}) => (
  <div style={{flex: 1, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.9 + 0.1 * Math.min(p, 1.05)})`}}>
    <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{what}</div>
    <div style={{fontSize: 72, fontWeight: 700, letterSpacing: -1.5, color: orange ? C.orange : C.ink, lineHeight: 1.08}}>{amt}</div>
    {note && <div style={{fontSize: 30, fontWeight: 600, color: orange ? C.orange : C.ink}}>{note}</div>}
  </div>
);
const Pair2: React.FC<{a: [string, string, string?]; b: [string, string, string?]; pa?: number; pb?: number}> = ({a, b, pa = 1, pb = 1}) => (
  <div style={{display: 'flex', gap: 24}}>
    <Card p={pa} what={a[0]} amt={a[1]} note={a[2]}/>
    <Card p={pb} what={b[0]} amt={b[1]} note={b[2]} orange/>
  </div>
);

// 0-6 s: both of them, the balance and the weekend in frame 0
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={640}><Float amp={4} period={80}>
        <Pair2 a={['Checking', '$8,000', 'Payday: in 12 days']} b={['Weekend away', '$900', f >= ln(9) ? 'Booking now' : 'In her cart']} pa={sp(f, -6, bounce)} pb={sp(f, -2, bounce)}/>
      </Float></At>
      <Say p={sp(f, ln(5), bounce)} who="her" text="“We’re fine.”" y={890}/>
      <Duo him="neutral" her="happy" y0={1010} h0={540}/>
    </AbsoluteFill>
  );
};
// 6-9 s: his one question
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={640}><Pair2 a={['Checking', '$8,000', 'Payday: in 12 days']} b={['Weekend away', '$900', 'Booking now']}/></At>
      <Say p={sp(f, ln(14), bounce)} who="him" text="“How much already has a job?”" y={890} size={42}/>
      <Duo him="neutral" her={f >= ln(20) ? 'confused' : 'happy'} changedAt={ln(20)} y0={1010} h0={540}/>
    </AbsoluteFill>
  );
};
// 9-15 s: the empty card; the third number is the one the balance can't show
const Loop: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2].map(i => sp(f, S3 + 6 + i * 5, soft));
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={640}><Formula title={TITLE} rows={ROWS} slots={slots} fills={[0, 0, 0]} ph="Number" hot={f >= ln(31) ? 2 : -1}
        hints={['', '', 'your balance can’t show it']} hintO={[0, 0, sp(f, ln(36), soft)]}/></At>
      <Duo him="neutral" her="confused" y0={1250} h0={380}/>
    </AbsoluteFill>
  );
};
// 15-29 s: number 1, then number 2 builds bill by bill
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [f >= ln(43) ? 1 : 0.6, f >= ln(64) ? 1 : f >= ln(45) ? 0.6 : 0, 0];
  const hot = f >= ln(45) ? 1 : 0;
  const never = f >= ln(66);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={fills} hot={hot} ph="Number">
        {never && <Strip title="$8,000 was never $8,000" p={sp(f, ln(66), soft)}/>}
      </Formula></At>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: never ? 1345 : 1200, display: 'flex', flexWrap: 'wrap', gap: 14}}>
        {ITEMS.map(([t, i]) => <Tag key={t} p={sp(f, ln(i), bounce)} t={t} size={32}/>)}
      </div>
      <Duo him="neutral" her={never ? 'worried' : 'confused'} changedAt={ln(66)} y0={1470} h0={200}/>
    </AbsoluteFill>
  );
};
// 29-35 s: number 3, against the weekend
const Result: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, f >= ln(78) ? 1 : 0.6]} hot={2} ph="Number">
        {f >= ln(80) && <Strip title="The weekend: $900. Safe until payday: $700." p={sp(f, ln(80), soft)}/>}
      </Formula></At>
      <Duo him="neutral" her={f >= ln(80) ? 'worried' : 'confused'} changedAt={ln(80)} y0={1330} h0={320}/>
    </AbsoluteFill>
  );
};
// 35-38 s: same trip, the weekend after payday
const After: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={640}><Pair2 a={['Weekend away', '$900', 'After payday']} b={['Until payday', '$700', 'Safe to spend']} pa={sp(f, S6 + 2, bounce)} pb={sp(f, S6 + 8, bounce)}/></At>
      <Center y={900}><Tag p={sp(f, ln(94), bounce)} t="Same trip" orange/></Center>
      <Duo him="happy" her="happy" changedAt={S6 + 4} y0={1010} h0={540}/>
    </AbsoluteFill>
  );
};
// 38 s to the end: the finished card held for a screenshot; the share sheet slides up under it, Send tapped on "third"
const End: React.FC = () => (
  <AbsoluteFill>
    <Label30/>
    <At y={615}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1]} hot={2} ph="Number"/></At>
    <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', transform: 'translateY(560px)'}}>
      <ShareSheet start={ln(98)} tap={ln(104)} w={835} title="Our three numbers" sub="$8,000 · −$7,300 · $700" thumbTop="Our" thumbBottom="3rd #"
        who="Your partner" whoSub="“What’s our third number?”" initials="P"/>
    </div>
  </AbsoluteFill>
);

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(5), 0.35], ['whoosh', S2, 0.35], ['pop', ln(14), 0.35], ['whoosh', S3, 0.35], ['thud', ln(36), 0.35],
  ['whoosh', S4, 0.35], ['pop', ln(43), 0.35], ['pop', ln(53), 0.3], ['pop', ln(54), 0.3], ['pop', ln(56), 0.3], ['pop', ln(57), 0.3],
  ['pop', ln(63), 0.3], ['thud', ln(64), 0.4], ['whoosh', S5, 0.35], ['thud', ln(78), 0.45], ['whoosh', S6, 0.35], ['pop', ln(94), 0.35],
  ['whoosh', S7, 0.35], ['whoosh', ln(98), 0.35], ['pop', ln(104), 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C04ThreeNumbers: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first keep><Hook/></Scene>
    <Scene from={S2} to={S3} keep><Ask/></Scene>
    <Scene from={S3} to={S4} cut><Loop/></Scene>
    <Scene from={S4} to={S5} keep><Build/></Scene>
    <Scene from={S5} to={S6} keep><Result/></Scene>
    <Scene from={S6} to={S7} cut><After/></Scene>
    <Scene from={S7} to={END_C04} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c04.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C04Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>$8,000 in checking.</div><div>Safe until payday: <span style={{color: C.orange}}>$700</span>.</div>
      <div style={{fontSize: 46, marginTop: 12, color: GREY}}>The 3 numbers every couple should know</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 560}}>
      <Formula title={TITLE} rows={ROWS} fills={[1, 1, 1]} hot={2} ph="Number"/>
    </div>
    <Duo him="neutral" her="confused" y0={1160} h0={460}/>
  </AbsoluteFill>
);
