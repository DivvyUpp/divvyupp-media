// Artifact Reel 2026-12-07-c18-baby-rehearsal (content-playbook concept 18, "Financially rehearse having a baby").
// Calculation-backed, illustrative: the couple, the $1,450 daycare quote, the $550 of diapers, formula and insurance,
// the tires and the wedding are our example; the four-step rehearsal is the playbook's editorial tool.
// $1,450 + $550 = $2,000 a month; six months x $2,000 = $12,000; minus the $400 pulled back = $11,600 after run 1.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_c18.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY, TopLabel,
  bounce, soft, sp, useCurrentFrame, C, fontFamily, GRID, Word, interpolate, CL} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[37, 38, '$1,450.'], [42, 43, '$550.'], [44, 45, '$2,000'], [74, 75, '$400'], [117, 117, '$50']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['money.', 'ready', 'prove', 'months,', 'four-step', 'rehearsal.', 'settles', 'price', '$1,450.', '$550.', '$2,000', 'savings', 'first.',
  'left.', 'easy.', 'names.', 'tires:', '$400', 'wedding', 'credit', 'dip.', 'Two.', 'paper,', 'not', 'yet.', 'cut?"', 'Takeout', '$50', 'zero', 'dips.', 'partner']);
const {at, ln, end} = clock(RAW);
export const END_C18 = end + 120;
const S2 = at(23) - 6, S3 = at(32) - 6, S4 = at(48) - 6, S5 = at(56) - 6, S6 = at(93) - 6, S7 = at(106) - 6, S8 = at(127) - 6;
const SHEET = at(131) - 2, TAP = at(136) + 6, BACK = TAP + 24;

const TITLE = 'Baby Budget Rehearsal';
const ROWS: RowSpec[] = [
  {label: 'Price the baby', value: '$2,000 a month'},
  {label: 'Move it first', value: 'Every payday, to savings'},
  {label: 'Live on the rest', value: '6 months'},
  {label: 'Count every dip', value: 'Dips: 2'},
];
const rowsAt = (f: number, done?: boolean): RowSpec[] => ROWS.map((r, i) => (i === 3 && (done || f >= ln(125)) ? {...r, value: '0 dips: ready'} : r));
const fillsAt = (f: number) => [f >= ln(44) ? 1 : f >= ln(32) ? 0.6 : 0, f >= ln(49) ? 1 : f >= ln(48) ? 0.6 : 0,
  f >= ln(57) ? 1 : f >= ln(56) ? 0.6 : 0, f >= ln(97) ? 1 : f >= ln(93) ? 0.6 : 0];
const hotAt = (f: number) => (f >= ln(93) ? 3 : f >= ln(56) ? 2 : f >= ln(48) ? 1 : f >= ln(32) ? 0 : -1);
const stripAt = (f: number, done?: boolean) => (done || f >= ln(125) ? 'Run 2: 0 dips. Ready.' : f >= ln(101) ? 'Run 1: 2 dips. Not yet.'
  : f >= ln(93) ? 'A dip: savings pulled back, or a card used' : 'Step 4 settles it');

// the card: arrives with its four empty slots already in it (no empty body), fills step by step
const Card: React.FC<{arrive?: number; done?: boolean}> = ({arrive, done}) => {
  const f = useCurrentFrame();
  const slots = arrive === undefined || done ? undefined : [0, 1, 2, 3].map(i => sp(f, arrive + 2 + i * 3, soft));
  return <Formula title={TITLE} rows={rowsAt(f, done)} fills={done ? [1, 1, 1, 1] : fillsAt(f)} slots={slots} hot={done ? -1 : hotAt(f)} tight side="illustrative">
    <Strip title={stripAt(f, done)} p={done ? 1 : sp(f, ln(28), soft)} firstOrange/>
  </Formula>;
};

// a ledger panel under the card (step 1): each cost lands as it is said, the total last
const Line: React.FC<{t: string; v: string; p: number; total?: boolean}> = ({t, v, p, total}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, padding: '10px 0', borderTop: total ? `3px solid ${C.ink}` : '2px solid #EEE7DF',
    opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <span style={{fontSize: total ? 34 : 30, fontWeight: total ? 800 : 600, color: total ? C.ink : GREY}}>{t}</span>
    <span style={{fontSize: total ? 46 : 38, fontWeight: 700, color: total ? C.orange : C.ink, whiteSpace: 'nowrap'}}>{v}</span>
  </div>
);
const Panel: React.FC<{children: React.ReactNode; pad?: string}> = ({children, pad = '14px 28px 12px'}) => (
  <div style={{background: WHITE, borderRadius: 26, padding: pad, boxShadow: SHADOW}}>{children}</div>
);

// six months of the rehearsal: OK cells in ink, dips in orange; the savings total ticks up as each month lands
type Cell = {m: number; dip?: string; at: number; fr?: number};
const RUN1: Cell[] = [{m: 1, at: 62}, {m: 2, at: 65}, {m: 3, dip: '−$400', at: 72}, {m: 4, at: 83}, {m: 5, dip: 'Card', at: 86}, {m: 6, at: 94}];
const SAVED1 = [2000, 4000, 5600, 7600, 9600, 11600], SAVED2 = [2000, 4000, 6000, 8000, 10000, 12000];
const cf = (c: Cell) => c.fr ?? ln(c.at);
const Months: React.FC<{cells: Cell[]; label: string; saved: number[]}> = ({cells, label, saved}) => {
  const f = useCurrentFrame();
  const done = cells.filter(c => f >= cf(c)).length;
  return (
    <Panel pad="16px 24px 18px">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <span style={{fontSize: 30, fontWeight: 800, color: C.ink}}>{label}</span>
        <span style={{fontSize: 30, fontWeight: 700, color: GREY}}>Baby savings <span style={{color: C.ink, fontSize: 36}}>{done ? `$${saved[done - 1].toLocaleString('en-US')}` : '$0'}</span></span>
      </div>
      <div style={{display: 'flex', gap: 12, marginTop: 14}}>
        {cells.map(c => {
          const p = sp(f, cf(c), bounce), on = f >= cf(c);
          return (
            <div key={c.m} style={{flex: 1, height: 116, borderRadius: 18, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              background: on ? (c.dip ? C.orange : C.ink) : WHITE, border: on ? 'none' : `2px solid ${C.muted}`, transform: `scale(${on ? 0.9 + 0.1 * Math.min(p, 1.06) : 1})`}}>
              <div style={{fontSize: 26, fontWeight: 700, color: on ? '#F3E9DF' : GREY}}>Month {c.m}</div>
              <div style={{fontSize: 32, fontWeight: 800, color: on ? WHITE : '#B9B0A6'}}>{on ? (c.dip ?? 'OK') : '·'}</div>
            </div>);
        })}
      </div>
    </Panel>
  );
};

// 0-8.7 s: two people, one line each; the six-month plan appears as "six months" is said
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <Say p={Math.max(sp(f, 0, bounce), 0.6)} who="him" text={'"We make good money. We\'re ready for a baby."'} y={640} size={42}/>
      <Say p={sp(f, ln(11), bounce)} who="her" text={'"Prove it."'} y={830} size={48} orange/>
      <Duo him={f >= ln(11) ? 'confused' : 'happy'} her={f >= ln(11) ? 'neutral' : 'happy'} changedAt={ln(11)} y0={960} h0={440}/>
      <At y={1420} p={sp(f, ln(15), soft)}><Panel pad="16px 24px">
        <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
          <span style={{fontSize: 30, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap', marginRight: 6}}>6 months</span>
          {[1, 2, 3, 4, 5, 6].map(m => <div key={m} style={{flex: 1, height: 64, borderRadius: 14, border: `2px solid ${C.muted}`, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 28, fontWeight: 700, color: GREY, opacity: Math.min(sp(f, ln(16) + m * 3, bounce) * 1.6, 1)}}>{m}</div>)}
        </div>
        <div style={{fontSize: 28, fontWeight: 600, color: GREY, marginTop: 8, opacity: Math.min(sp(f, ln(18), soft) * 1.6, 1)}}>living like the baby is already here</div>
      </Panel></At>
    </AbsoluteFill>
  );
};
// 8.7-13.8 s: the card arrives with its four steps; step 4 is the one that settles it
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S2 + 2, soft)}><Card arrive={S2}/></At>
      <Duo m={1} him="happy" her="neutral" y1={1260} h1={360}/>
    </AbsoluteFill>
  );
};
// 13.8-23 s: step 1, price the baby: each cost lands as it is said
const Price: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      <At y={1250} p={sp(f, ln(36), soft)}><Panel>
        <Line t="Daycare quote" v="$1,450" p={sp(f, ln(36), bounce)}/>
        <Line t="Diapers, formula, insurance" v="$550" p={sp(f, ln(42), bounce)}/>
        <Line t="Every month" v="$2,000" p={sp(f, ln(44), bounce)} total/>
      </Panel></At>
      <Duo m={1} him="neutral" her="neutral" y1={1490} h1={170}/>
    </AbsoluteFill>
  );
};
// 23-27 s: step 2, on payday the $2,000 moves to savings before anything else
const Move: React.FC = () => {
  const f = useCurrentFrame();
  const mv = sp(f, ln(52), soft);
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      <At y={1250} p={sp(f, S4 + 2, soft)}><Panel pad="18px 28px">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={{fontSize: 30, fontWeight: 800, color: C.ink}}>Payday</span>
          <span style={{fontSize: 28, fontWeight: 700, color: GREY}}>before anything else</span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14}}>
          <div style={{flex: 1, height: 84, borderRadius: 18, background: '#F6F2ED', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 700, color: GREY}}>Checking</div>
          <div style={{width: 120, height: 8, borderRadius: 4, background: C.muted, position: 'relative'}}>
            <div style={{position: 'absolute', left: 0, top: 0, height: 8, borderRadius: 4, width: `${Math.min(mv, 1) * 100}%`, background: C.orange}}/>
          </div>
          <div style={{flex: 1, height: 84, borderRadius: 18, background: f >= ln(54) ? C.ink : '#F6F2ED', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32, fontWeight: 700, color: f >= ln(54) ? WHITE : GREY}}>Savings {f >= ln(54) ? '+$2,000' : ''}</div>
        </div>
      </Panel></At>
      <Duo m={1} him="neutral" her="happy" changedAt={ln(54)} y1={1460} h1={200}/>
    </AbsoluteFill>
  );
};
// 27-43 s: step 3, live on the rest: months 1 and 2 are easy, then the tires and the wedding
const Live: React.FC = () => {
  const f = useCurrentFrame();
  const dip = f >= ln(72);
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      <At y={1250} p={sp(f, S5 + 2, soft)}><Months cells={RUN1} label="Run 1" saved={SAVED1}/></At>
      {f < ln(70) && <Say p={sp(f, ln(66), bounce)} who="him" text={'"Ava? Or Leo?"'} y={1462} size={32}/>}
      {dip && <Center y={1462}><Tag p={sp(f, f >= ln(85) ? ln(85) : ln(72), bounce)} t={f >= ln(85) ? 'Month 5: wedding weekend, $600 on the card' : 'Month 3: new tires, $400 back out'} orange size={30}/></Center>}
      <Duo m={1} him={dip ? 'worried' : 'happy'} her={dip ? 'worried' : 'happy'} changedAt={ln(72)} y1={1530} h1={130}/>
    </AbsoluteFill>
  );
};
// 43-51 s: step 4, count every dip: two. On paper ready, in real life not yet
const Count: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      <At y={1250}><Months cells={RUN1} label="Run 1" saved={SAVED1}/></At>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1462, display: 'flex', gap: 16, justifyContent: 'center'}}>
        <Tag p={sp(f, ln(98), bounce)} t="On paper: ready" size={30}/>
        <Tag p={sp(f, ln(101), bounce)} t="Real life: not yet" orange size={30}/>
      </div>
      <Duo m={1} him={f >= ln(101) ? 'sad' : 'worried'} her="worried" changedAt={ln(101)} y1={1530} h1={130}/>
    </AbsoluteFill>
  );
};
// 51-59 s: "What do we cut?" Two cuts, then the second run: zero dips
const RUN2: Cell[] = [1, 2, 3, 4, 5, 6].map(m => ({m, at: 123, fr: ln(123) + (m - 1) * 5}));
const Fix: React.FC = () => {
  const f = useCurrentFrame();
  const second = f >= ln(123);
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      {!second && <Say p={sp(f, ln(106), bounce)} who="him" text={'"Okay. What do we cut?"'} y={1250} size={40}/>}
      {second && <At y={1250} p={sp(f, ln(123), soft)}><Months cells={RUN2} label="Run 2" saved={SAVED2}/></At>}
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: second ? 1462 : 1380, display: 'flex', gap: 14, justifyContent: 'center'}}>
        <Tag p={sp(f, ln(113), bounce)} t="Takeout: once a week" size={30}/>
        <Tag p={sp(f, ln(117), bounce)} t="Car fund: $50 a month" size={30}/>
      </div>
      <Duo m={1} him={second ? 'happy' : 'neutral'} her={second ? 'happy' : 'neutral'} changedAt={ln(123)} y1={1530} h1={130}/>
    </AbsoluteFill>
  );
};
// 59 s to the end: the finished card held, the send line, then the share sheet with a tap on Send
const End: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [SHEET - 4, SHEET + 6], [1, 0], CL) + interpolate(f, [BACK, BACK + 10], [0, 1], CL);
  return (
    <AbsoluteFill>
      {f >= SHEET - 4 && f < BACK + 10 && <div style={{opacity: interpolate(f, [BACK, BACK + 8], [1, 0], CL)}}>
        <ShareSheet start={SHEET} tap={TAP} title={TITLE} sub="4 steps · illustrative" thumbTop="Run 2" thumbBottom="0 dips"
          who="Your partner" whoSub="if you're planning a family" initials="US" w={880}/></div>}
      <div style={{opacity: Math.min(out, 1)}}>
        <At y={640}><Card done/></At>
        <Center y={1250}><Tag p={sp(f, ln(127), bounce)} t={f >= BACK ? 'Screenshot the four steps' : 'Send this to your partner'} orange size={34}/></Center>
      </div>
      <Duo m={1} him="happy" her="happy" y1={1360} h1={290}/>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(11), 0.4], ['pop', ln(15), 0.3], ['whoosh', S2, 0.4], ['pop', ln(28), 0.35], ['whoosh', S3, 0.3], ['pop', ln(36), 0.35],
  ['pop', ln(42), 0.35], ['thud', ln(44), 0.4], ['whoosh', S4, 0.3], ['whoosh', ln(52), 0.35], ['whoosh', S5, 0.3], ['pop', ln(62), 0.35], ['pop', ln(65), 0.35],
  ['pop', ln(66), 0.3], ['thud', ln(72), 0.45], ['pop', ln(83), 0.3], ['thud', ln(86), 0.45], ['pop', ln(94), 0.3], ['thud', ln(97), 0.4], ['pop', ln(98), 0.3],
  ['pop', ln(101), 0.35], ['pop', ln(106), 0.3], ['pop', ln(113), 0.35], ['pop', ln(117), 0.35], ['whoosh', ln(123), 0.35], ['pop', ln(125), 0.45],
  ['pop', ln(127), 0.35], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C18BabyRehearsal: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} keep><Steps/></Scene>
    <Scene from={S3} to={S4} keep cut><Price/></Scene>
    <Scene from={S4} to={S5} keep cut><Move/></Scene>
    <Scene from={S5} to={S6} keep cut><Live/></Scene>
    <Scene from={S6} to={S7} keep cut><Count/></Scene>
    <Scene from={S7} to={S8} keep cut><Fix/></Scene>
    <Scene from={S8} to={END_C18} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c18.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C18Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 68, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>"We're ready for a baby."</div><div>She said: <span style={{color: C.orange}}>prove it.</span></div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 520}}>
      <Formula title={TITLE} rows={rowsAt(0, true)} fills={[1, 1, 1, 1]} tight side="illustrative">
        <Strip title="Run 1: 2 dips. Run 2: 0 dips."/>
      </Formula>
    </div>
    <Duo m={1} him="confused" her="neutral" y1={1160} h1={420}/>
  </AbsoluteFill>
);
