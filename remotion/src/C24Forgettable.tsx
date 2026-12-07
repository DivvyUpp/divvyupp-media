// Artifact Reel C24 (2026-12-07-c24-forgettable): content-playbook concept 24, "Find money you spend but don't enjoy",
// built as written (Srini, 2026-12-01): the Spending Happiness Audit, 1 necessary, 2 meaningful, 3 forgettable,
// 4 find the repeats. Calculation-backed, illustrative: $7 + $4 + $9 = $20 a day; $20 x 365 = $7,300 a year.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_c24.json';
import {makeWords, makeLines, makeHL, clock, Scene, Tag, Center, At, One, Duo, Say, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[49, 49, '$7'], [53, 53, '$4'], [56, 56, '$9'], [69, 70, '$20,'], [73, 77, '$7,300']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['waste', 'seven', 'Three', 'hiding.', 'Necessary:', 'Meaningful:', 'stay.', "where's", 'waste?', '$7', '$4', '$9',
  'Neither', 'picture', 'forgettable', '$20,', 'day.', '$7,300', 'quiet.', 'cut', 'meaningful."', 'Screenshot', 'send', 'partner.']);
const {at, ln, end} = clock(RAW);
export const END_C24 = end + 60;
const S2 = at(14) - 6, S3 = at(23) - 6, S4 = at(37) - 6, S5 = at(46) - 6, S6 = at(64) - 6, S7 = at(83) - 6, S8 = at(93) - 6;

const ROWS: RowSpec[] = [
  {label: 'Necessary', value: 'Rent, groceries, gas', sub: 'keep'},
  {label: 'Meaningful', value: 'Her yoga, his dinner out', sub: 'keep, no judging'},
  {label: 'Forgettable', value: '$20 a day', sub: 'delivery fee, snack, add-on'},
];
const TITLE = 'The Spending Audit';
const HINTS: (string | undefined)[] = [undefined, undefined, 'the money?'];

const BUYS: [string, string, number][] = [['Delivery fee', '−$7', 49], ['Snack', '−$4', 53], ['Add-on', '−$9', 56]];
const Ping: React.FC<{t: string; amt: string; p: number}> = ({t, amt, p}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, background: WHITE, borderRadius: 26, padding: '18px 26px', boxShadow: SHADOW, marginBottom: 16,
    opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * -40}px) scale(${0.94 + 0.06 * Math.min(p, 1)})`}}>
    <div style={{width: 60, height: 60, borderRadius: 18, background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 32, height: 22, borderRadius: 5, border: `4px solid ${WHITE}`, boxSizing: 'border-box'}}/></div>
    <div style={{flex: 1}}>
      <div style={{fontSize: 26, fontWeight: 700, color: GREY}}>Card payment</div>
      <div style={{fontSize: 36, fontWeight: 700, color: C.ink}}>{t}</div>
    </div>
    <div style={{fontSize: 44, fontWeight: 700, color: C.orange}}>{amt}</div>
  </div>
);
// the last seven days, as the bank app lists them
const WEEK: [string, string][] = [['Mon', '6'], ['Tue', '4'], ['Wed', '7'], ['Thu', '5']];
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const list = sp(f, ln(8), soft);
  return (
    <AbsoluteFill>
      <Say p={1} who="him" text={'"We never waste money."'} y={650}/>
      <At y={790} p={list}><div style={{background: WHITE, borderRadius: 26, padding: '18px 26px', boxShadow: SHADOW, display: 'flex', gap: 18, alignItems: 'center'}}>
        <div style={{fontSize: 30, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>Last 7 days</div>
        {WEEK.map(([d, n], i) => <div key={d} style={{opacity: Math.min(sp(f, ln(9) + i * 5, bounce) * 1.6, 1), fontSize: 26, fontWeight: 700, color: GREY,
          background: '#F6F2ED', borderRadius: 999, padding: '8px 16px', whiteSpace: 'nowrap'}}>{d} · {n}</div>)}
        <div style={{fontSize: 26, fontWeight: 700, color: GREY}}>…</div>
      </div></At>
      <Duo m={0} him={f >= ln(6) ? 'neutral' : 'happy'} her={f >= ln(6) ? 'confused' : 'neutral'} changedAt={ln(6)} y0={960} h0={440}/>
    </AbsoluteFill>
  );
};
const fillsAt = (f: number) => [f >= ln(24) ? 1 : f >= ln(23) ? 0.6 : 0, f >= ln(28) ? 1 : f >= ln(27) ? 0.6 : 0,
  f >= ln(69) ? 1 : f >= ln(66) ? 0.6 : 0];
const Card: React.FC<{done?: boolean}> = ({done}) => {
  const f = useCurrentFrame();
  const fills = done ? [1, 1, 1] : fillsAt(f);
  const slots = [0, 1, 2].map(i => sp(f, S2 + 4 + i * 4, soft));
  const hot = done ? -1 : f >= ln(64) ? 2 : f >= ln(27) ? 1 : f >= ln(23) ? 0 : -1;
  return <Formula title={TITLE} rows={ROWS} fills={fills} slots={done ? undefined : slots} tight hot={hot} side="illustrative" ph="Pile"
    hints={HINTS} hintO={[0, 0, f >= ln(16) && f < ln(64) ? 1 : 0]}>
    <Strip title={done || f >= ln(73) ? 'It repeats: $7,300 a year' : f >= ln(64) ? 'It repeats: $ ? a year' : 'Where is the money hiding?'}
      p={done ? 1 : sp(f, ln(16), soft)}/>
  </Formula>;
};
const Piles: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S2 + 2, soft)}><Card/></At>
      <Duo m={1} him="neutral" her="neutral"/>
    </AbsoluteFill>
  );
};
const Keep: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      <Center y={1210}><Tag p={sp(f, ln(35), bounce)} t="Both stay" size={34}/></Center>
      <Duo m={1} him="happy" her="happy" changedAt={ln(28)}/>
    </AbsoluteFill>
  );
};
const Where: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      <Center y={1210}><Tag p={sp(f, ln(38), bounce)} t={f >= ln(41) ? "Neither can name a thing" : "Where's the waste?"} orange size={34}/></Center>
      <Duo m={1} him={f >= ln(41) ? 'confused' : 'happy'} her={f >= ln(41) ? 'confused' : 'neutral'} changedAt={ln(41)}/>
    </AbsoluteFill>
  );
};
const Reads: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}>{BUYS.map(([t, a, i]) => <Ping key={t} t={t} amt={a} p={sp(f, ln(i), bounce)}/>)}</At>
      <Center y={1080}><Tag p={sp(f, ln(58), bounce)} t="Neither can picture one" size={34}/></Center>
      <Duo m={1} him={f >= ln(58) ? 'worried' : 'confused'} her={f >= ln(58) ? 'worried' : 'confused'} changedAt={ln(58)}/>
    </AbsoluteFill>
  );
};
const Total: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S6 + 2, soft)}><Card/></At>
      <Duo m={1} him={f >= ln(80) ? 'sad' : 'worried'} her={f >= ln(80) ? 'sad' : 'worried'} changedAt={ln(80)}/>
    </AbsoluteFill>
  );
};
const Deal: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      <Say p={sp(f, ln(86), bounce)} who="her" text={'"We cut those. Not each other\'s meaningful."'} y={1320} size={36}/>
      <Duo m={1} him="happy" her="happy" changedAt={ln(83)} y1={1430} h1={230}/>
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Card done/></At>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1320, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
        <Tag p={sp(f, ln(93), bounce)} t="Screenshot the three piles" orange size={34}/>
        <Tag p={sp(f, ln(98), bounce)} t="Send this to your partner" size={34}/>
      </div>
      <Duo m={1} him="happy" her="happy" y1={1470} h1={190}/>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', ln(8), 0.3], ['whoosh', S2, 0.4], ['pop', ln(24), 0.35], ['pop', ln(28), 0.35], ['pop', ln(35), 0.3], ['thud', ln(38), 0.45],
  ['whoosh', S5, 0.35], ['pop', ln(49), 0.35], ['pop', ln(53), 0.35], ['pop', ln(56), 0.35], ['whoosh', S6, 0.35], ['pop', ln(69), 0.4],
  ['thud', ln(73), 0.5], ['pop', ln(86), 0.3], ['pop', ln(93), 0.35], ['pop', ln(98), 0.3],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C24Forgettable: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} keep><Piles/></Scene>
    <Scene from={S3} to={S4} keep cut><Keep/></Scene>
    <Scene from={S4} to={S5}><Where/></Scene>
    <Scene from={S5} to={S6}><Reads/></Scene>
    <Scene from={S6} to={S7} keep><Total/></Scene>
    <Scene from={S7} to={S8} keep cut><Deal/></Scene>
    <Scene from={S8} to={END_C24} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c24.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C24Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>"We never waste money."</div><div>So she pulled up the <span style={{color: C.orange}}>last 7 days</span>.</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 520}}>
      <Formula title={TITLE} rows={ROWS} fills={[1, 1, 0]} tight side="illustrative" ph="Pile" hints={HINTS} hintO={[0, 0, 1]}>
        <Strip title="Forgettable, all year: $ ?"/>
      </Formula>
    </div>
    <Duo m={1} him="confused" her="neutral" y1={1250} h1={340}/>
  </AbsoluteFill>
);
