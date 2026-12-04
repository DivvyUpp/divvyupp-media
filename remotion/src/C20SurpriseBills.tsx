// Artifact Reel 2026-12-04-c20-surprise-bills (content-playbook concept 20, "Unexpected expenses that were predictable", calc).
// Told as a scene: the $1,200 car insurance renewal "came out of nowhere"; last year it was the same bill in the same month.
// Every number is illustrative: $1,800 + $1,200 + $2,400 + $3,000 + $1,200 = $9,600 a year = $800 a month (insurance's share $100).
// Catch-up: $1,200 still missing, 3 months left = $400 a month until it's paid.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_c20.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY, TopLabel, BarsCard,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[6, 8, '$1,200,'], [64, 65, '$1,800.'], [67, 68, '$1,200.'], [70, 71, '$2,400.'], [73, 74, '$3,000.'], [76, 77, '$1,200.'],
  [82, 83, '$9,600.'], [88, 89, '$800'], [108, 109, '$100'], [114, 115, '$300.'], [116, 117, '$900'], [129, 130, '$1,200'], [133, 134, '$400']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$1,200,', 'nowhere,"', 'credit', 'card.', 'surprise', 'monthly', 'four', 'once', '$9,600.', '$800', '"Done,"', "nothing's", '$900',
  'catch-up.', '$400', 'plan']);
const {at, ln, end} = clock(RAW);
export const END_C20 = end + 165;
const S2 = at(35) - 6, S3 = at(54) - 6, S4 = at(78) - 6, S5 = at(119) - 6, S6 = at(140) - 6, S7 = at(152) - 6;

const TITLE = 'The No-Surprise Calendar';
const ROWS: RowSpec[] = [
  {label: 'List every once-a-year cost', value: '5 costs', sub: 'holidays, insurance, school, vacation, gifts'},
  {label: 'Add them up', value: '$9,600 a year'},
  {label: 'Set aside every month', value: '$800 a month', sub: 'the insurance’s share: $100'},
  {label: 'Catch up: what’s missing, over months left', value: '$400 a month, not $100', sub: 'insurance only: $1,100 a month in all for 3 months, then $800'},
];

const Card: React.FC<{p: number; what: string; amt: string; note?: string; orange?: boolean}> = ({p, what, amt, note, orange}) => (
  <div style={{flex: 1, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.9 + 0.1 * Math.min(p, 1.05)})`}}>
    <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{what}</div>
    <div style={{fontSize: 72, fontWeight: 700, letterSpacing: -1.5, color: orange ? C.orange : C.ink, lineHeight: 1.08}}>{amt}</div>
    {note && <div style={{fontSize: 30, fontWeight: 600, color: orange ? C.orange : C.ink}}>{note}</div>}
  </div>
);

// 0-13 s: the renewal notice, her line, last year's statement
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Float amp={4} period={80}><div style={{display: 'flex', gap: 24}}>
        <Card p={sp(f, -6, bounce)} what="Car insurance renewal" amt="$1,200" note={f >= ln(9) ? 'Due in 3 months' : 'Just landed'} orange/>
        <Card p={sp(f, ln(20), bounce)} what="Last year, same month" amt="$1,200" note={f >= ln(29) ? 'Went on the credit card' : 'Same bill'}/>
      </div></Float></At>
      <Say p={sp(f, ln(13), bounce)} who="her" text="“That came out of nowhere.”" y={900} size={40}/>
      <Duo him={f >= ln(25) ? 'worried' : 'neutral'} her={f >= ln(13) ? 'confused' : 'neutral'} changedAt={f >= ln(25) ? ln(25) : ln(13)} y0={1030} h0={520}/>
    </AbsoluteFill>
  );
};
// 13-22 s: the empty card; step 3 looks finished, step 4 saves this bill
const Loop: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, S2 + 6 + i * 4, soft));
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={ROWS} tight slots={slots} fills={[0, 0, 0, 0]} hot={f >= ln(49) ? 3 : f >= ln(45) ? 2 : -1}
        hints={['', '', 'looks finished', 'saves this bill']} hintO={[0, 0, sp(f, ln(47), soft), sp(f, ln(51), soft)]}/></At>
      <Duo him="neutral" her="neutral" y0={1240} h0={380}/>
    </AbsoluteFill>
  );
};
// 22-35 s: step one, each yearly cost as its word is said, bars to true scale
const COSTS: [string, number, number][] = [['Holidays', 1800, 64], ['Car insurance', 1200, 67], ['School', 2400, 70], ['Vacation', 3000, 73], ['Gifts', 1200, 76]];
const List: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={620}><div>
        <BarsCard head="1. Every once-a-year cost" bars={COSTS.map(([label, v, i]) => ({label, text: `$${v.toLocaleString('en-US')}`, v, p: sp(f, ln(i), bounce),
          hot: label === 'Car insurance'}))} max={3000}/>
      </div></At>
      <Duo him="neutral" her={f >= ln(67) ? 'worried' : 'neutral'} changedAt={ln(67)} y0={1400} h0={250}/>
    </AbsoluteFill>
  );
};
// 35-53 s: steps 2 and 3 fill; "Done." Then the insurance is due in 3 months: $300 saved by then, $900 short
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [1, f >= ln(82) ? 1 : f >= ln(78) ? 0.6 : 0, f >= ln(88) ? 1 : f >= ln(84) ? 0.6 : 0, 0];
  const hot = f >= ln(84) ? 2 : f >= ln(78) ? 1 : 0;
  const strip = f >= ln(95);
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={ROWS} tight fills={fills} hot={hot}>
        {strip && <Strip p={sp(f, ln(95), soft)} title="Insurance due in 3 months · saved so far: $0"
          cells={f >= ln(112) ? [['$300', 'saved by then at $100 a month'], ...(f >= ln(116) ? [['$900', 'short'] as [string, string]] : [])] : undefined} firstOrange={false}/>}
      </Formula></At>
      <Say p={sp(f, ln(92), bounce)} o={f >= ln(95) ? interpolate(f, [ln(95), ln(95) + 6], [1, 0], CL) : 1} who="him" text="“Done.”" y={1215} size={40}/>
      {f < ln(95) + 6 && <div style={{opacity: interpolate(f, [ln(95), ln(95) + 6], [1, 0], CL)}}><Duo him={f >= ln(92) ? 'happy' : 'neutral'} her="neutral" changedAt={ln(92)} y0={1310} h0={320}/></div>}
    </AbsoluteFill>
  );
};
// 53-64 s: step four, the catch-up
const Catch: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [1, 1, 1, f >= ln(133) ? 1 : f >= ln(119) ? 0.6 : 0];
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={ROWS} tight fills={fills} hot={3}>
        {f >= ln(122) && <Strip p={sp(f, ln(122), soft)} title="What’s still missing, over the months left"
          cells={f >= ln(129) ? [['$1,200', 'still missing'], ['3', 'months left'], ...(f >= ln(133) ? [['$400', 'a month, until paid'] as [string, string]] : [])] : undefined}/>}
      </Formula></At>
    </AbsoluteFill>
  );
};
// 64-69 s: "Still out of nowhere?" and a pillow
const Pillow: React.FC<{t: number}> = ({t}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [t, t + 12], [0, 1], CL);
  if (f < t) return null;
  const x = 760 - 380 * k, y = 1100 - Math.sin(k * Math.PI) * 140;
  return <div style={{position: 'absolute', left: x, top: y, width: 150, height: 110, borderRadius: 34, background: '#EADBC8', border: `5px solid ${C.ink}`,
    transform: `rotate(${-200 * k}deg)`, opacity: interpolate(f, [t + 18, t + 26], [1, 0], CL)}}/>;
};
const React2: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 24}}>
        <Card p={sp(f, S6 + 4, bounce)} what="Car insurance" amt="$400" note="a month, until paid" orange/>
        <Card p={sp(f, S6 + 8, bounce)} what="All the other yearly costs" amt="$700" note="a month, as planned"/>
      </div></At>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <Say p={sp(f, ln(142), bounce)} who="him" text="“Still out of nowhere?”" y={900} size={40}/>
      <Duo him="happy" her={f >= ln(146) ? 'happy' : 'neutral'} changedAt={ln(146)} y0={1030} h0={520}/>
      <Pillow t={ln(147)}/>
    </AbsoluteFill>
  );
};
// 69 s to the end: the finished card, held for a screenshot
const SHEET = ln(160) + 75;
const End: React.FC = () => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [SHEET - 4, SHEET + 6], [1, 0], CL);
  return (
    <AbsoluteFill>
      {f >= SHEET - 4 && <ShareSheet start={SHEET} tap={SHEET + 30} title="The No-Surprise Calendar" sub="4 steps, illustrative example" thumbTop="$9,600" thumbBottom="$800/mo"
        who="Whoever you plan the year with" whoSub="partner, roommate, family" initials="US"/>}
      <div style={{opacity: fade}}><At y={600}><Formula title={TITLE} rows={ROWS} tight fills={[1, 1, 1, 1]} side="example"/></At></div>
      <Center y={1450}><Tag p={sp(f, ln(152), bounce)} t="Send this to whoever you plan the year with" orange size={32}/></Center>
      <Center y={1545}><div style={{fontSize: 28, fontWeight: 600, color: GREY, opacity: Math.min(sp(f, ln(152) + 10, soft) * 1.6, 1)}}>Illustrative example · use your own numbers</div></Center>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(13), 0.35], ['pop', ln(20), 0.35], ['thud', ln(29), 0.35], ['whoosh', S2, 0.35], ['thud', ln(49), 0.35],
  ['whoosh', S3, 0.35], ['pop', ln(64), 0.3], ['pop', ln(67), 0.3], ['pop', ln(70), 0.3], ['pop', ln(73), 0.3], ['pop', ln(76), 0.3],
  ['whoosh', S4, 0.35], ['pop', ln(82), 0.35], ['pop', ln(88), 0.35], ['pop', ln(92), 0.3], ['thud', ln(116), 0.4],
  ['whoosh', S5, 0.35], ['pop', ln(129), 0.35], ['thud', ln(133), 0.4], ['whoosh', S6, 0.35], ['pop', ln(142), 0.35], ['whoosh', ln(147), 0.4],
  ['whoosh', S7, 0.35], ['pop', ln(152), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C20SurpriseBills: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Loop/></Scene>
    <Scene from={S3} to={S4}><List/></Scene>
    <Scene from={S4} to={S5} keep><Build/></Scene>
    <Scene from={S5} to={S6} cut><Catch/></Scene>
    <Scene from={S6} to={S7}><React2/></Scene>
    <Scene from={S7} to={END_C20} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c20.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C20Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 76, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink}}>
      <div>Car insurance: <span style={{color: C.orange}}>$1,200</span>.</div><div style={{fontSize: 58, marginTop: 8}}>Same bill as last year.</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 520, display: 'flex', gap: 24}}>
      <Card p={1} what="Renewal, due in 3 mo." amt="$1,200" note="Saved for it: $0" orange/>
      <Card p={1} what="Last year, same month" amt="$1,200" note="Went on the credit card"/>
    </div>
    <Say p={1} who="her" text="“That came out of nowhere.”" y={790} size={40}/>
    <Say p={1} who="him" text="“Still out of nowhere?”" y={935} size={40}/>
    <Duo him="happy" her="confused" y0={1050} h0={540}/>
  </AbsoluteFill>
);
