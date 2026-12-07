// Explore Reel 2026-12-07-x02-constant-fixing (budgeting-app complaint #4, "constant fixing", Srini 2026-12-07).
// Mirror: she fixed her car payment yesterday and today it's back under Shopping; every Sunday she reviews every
// transaction. Turn: DivvyUpp finds the paychecks (two of them), sorts bills from flexible spending, one wrong item is
// moved with a tap, then the safe-to-spend number. Illustrative numbers only.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline, Tap} from './reelkit';
import wordsJson from './words_x02.json';
import {makeWords, makeLines, makeHL, clock, Scene, Tag, Center, At, One, Stat, Note, TopLabel,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, CW, SHADOW, WHITE, GREY, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[34, 34, 'DivvyUpp']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['yesterday.', 'shopping.', 'Again.', 'Sunday,', 'single', 'okay.', 'babysit', 'paychecks,', 'two.', 'sorts', 'Bills', 'Flexible',
  'wrong?', 'tap.', 'goal,', 'safe', 'smart', 'day.', 'month.', 'decide', 'there.']);
const {at, ln, end} = clock(RAW);
export const END_X02 = end + 60;
const S2 = at(11) - 6, S3 = at(27) - 6, S4 = at(47) - 6, S5 = at(70) - 6, S6 = at(83) - 6, S7 = at(93) - 6;

// a category chip; `hot` = the wrong one (orange)
const Chip2: React.FC<{t: string; hot?: boolean; k?: number}> = ({t, hot, k = 1}) => (
  <span style={{display: 'inline-block', fontSize: 26, fontWeight: 800, borderRadius: 999, padding: '6px 16px', whiteSpace: 'nowrap',
    color: hot ? WHITE : C.ink, background: hot ? C.orange : '#EEE7DF', transform: `scale(${0.8 + 0.2 * Math.min(k, 1.1)})`}}>{t}</span>
);
const Txn: React.FC<{name: string; amt: string; cat: string; hot?: boolean; k?: number; dim?: boolean; check?: boolean}> = ({name, amt, cat, hot, k, dim, check}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 4px', borderTop: '2px solid #EEE7DF', opacity: dim ? 0.45 : 1}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{width: 30, height: 30, borderRadius: 15, border: `3px solid ${check ? C.ink : '#D9D1C8'}`, background: check ? C.ink : 'transparent', flexShrink: 0}}/>
      <div><div style={{fontSize: 32, fontWeight: 800}}>{name}</div><div style={{fontSize: 24, fontWeight: 600, color: GREY}}>{amt}</div></div>
    </div>
    <Chip2 t={cat} hot={hot} k={k}/>
  </div>
);

// 0-6 s: the car payment is back under Shopping
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const day = f >= ln(6) ? 'Today' : 'Yesterday';
  const fixed = f >= ln(1) && f < ln(9);
  const k = sp(f, f >= ln(9) ? ln(9) : ln(1), bounce);
  return (
    <AbsoluteFill>
      <At y={630}><Float amp={3} period={90}><div style={{background: WHITE, borderRadius: 30, padding: '20px 26px 8px', boxShadow: SHADOW}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6}}>
          <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -1}}>Transactions</div>
          <div style={{fontSize: 28, fontWeight: 700, color: f >= ln(6) ? C.orange : GREY}}>{day}</div>
        </div>
        <Txn name="Car payment" amt="$412" cat={fixed ? 'Bills' : 'Shopping'} hot={!fixed} k={k} check={fixed}/>
        <Txn name="Groceries" amt="$86" cat="Food" dim/>
        <Txn name="Gas" amt="$48" cat="Transport" dim/>
      </div></Float></At>
      {f >= ln(9) && <div style={{position: 'absolute', left: GRID.l, top: 1110, opacity: Math.min(sp(f, ln(10), bounce) * 1.6, 1)}}>
        <Tag p={sp(f, ln(10), bounce)} t="Again." orange size={40}/></div>}
      <One who="her" mood="frustrated" y={1080} h={560} x={560} changedAt={ln(9)}/>
    </AbsoluteFill>
  );
};

// 6-12 s: every Sunday, every transaction
const Sunday: React.FC = () => {
  const f = useCurrentFrame();
  const left = Math.max(0, Math.round(interpolate(f, [ln(14), ln(18) + 20], [47, 31], CL)));
  const rows: [string, string, string][] = [['Coffee', '$6', 'Food'], ['Phone bill', '$85', 'Shopping'], ['Gym', '$40', 'Fun'], ['Pharmacy', '$22', 'Shopping']];
  return (
    <AbsoluteFill>
      <At y={630} p={sp(f, S2 + 2, soft)}><div style={{display: 'flex', gap: 24}}>
        <Stat label="Every Sunday" value="Review"/>
        <Stat label="Still to check" value={`${left}`} orange/>
      </div></At>
      <At y={880} p={sp(f, ln(13), soft)}><div style={{background: WHITE, borderRadius: 30, padding: '6px 26px 8px', boxShadow: SHADOW}}>
        {rows.map(([n, a, c], i) => <Txn key={n} name={n} amt={a} cat={c} hot={c === 'Shopping'} check={f >= ln(15) + i * 14}/>)}
      </div></At>
      <div style={{position: 'absolute', left: GRID.l, top: 1330}}><Tag p={sp(f, ln(23), bounce)} t="Am I okay this month?" size={36}/></div>
      <One who="her" mood={f >= ln(19) ? 'sad' : 'frustrated'} y={1290} h={360} x={640} changedAt={ln(19)}/>
    </AbsoluteFill>
  );
};

// 12-19 s: the turn; it finds the paychecks, even two
const Pay: React.FC<{p: number; who: string; when: string; amt: string}> = ({p, who, when, amt}) => (
  <div style={{background: WHITE, borderRadius: 26, padding: '18px 24px', boxShadow: SHADOW, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <div><div style={{fontSize: 24, fontWeight: 700, color: GREY}}>INCOME FOUND · {when}</div><div style={{fontSize: 38, fontWeight: 800}}>{who}</div></div>
    <div style={{fontSize: 46, fontWeight: 800, letterSpacing: -1}}>{amt}</div>
  </div>
);
const Turn: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 640, display: 'flex', flexDirection: 'column', gap: 18}}>
        <Note title="No categories to set up." sub="No weekly review." p={sp(f, ln(31), bounce)}/>
        <Pay p={sp(f, ln(41), bounce)} who="Paycheck" when="EVERY 2 WEEKS" amt="$2,150"/>
        <Pay p={sp(f, ln(46), bounce)} who="Second paycheck" when="TWICE A MONTH" amt="$1,400"/>
      </div>
      <One who="her" mood={f >= ln(41) ? 'neutral' : 'sad'} y={1240} h={400} changedAt={ln(41)}/>
    </AbsoluteFill>
  );
};

// 19-27 s: sorted for her; one is wrong, moved with a tap
const ITEMS: {n: string; a: string; bill: boolean}[] = [
  {n: 'Rent', a: '$1,850', bill: true}, {n: 'Car payment', a: '$412', bill: true}, {n: 'Phone bill', a: '$85', bill: true},
  {n: 'Groceries', a: '$86', bill: false}, {n: 'Dinner out', a: '$64', bill: false}, {n: 'Coffee', a: '$6', bill: false},
];
const Sort: React.FC = () => {
  const f = useCurrentFrame();
  const move = interpolate(f, [ln(65) + 4, ln(65) + 20], [0, 1], {...CL, easing: ease});
  const col = (bill: boolean) => ITEMS.map((it, i) => ({...it, i})).filter(it => it.bill === bill);
  const card = (title: string, bill: boolean, hot: boolean) => (
    <div style={{flex: 1, background: WHITE, borderRadius: 30, padding: '18px 20px 12px', boxShadow: SHADOW, minHeight: 440, position: 'relative', overflow: 'hidden'}}>
      <div style={{fontSize: 34, fontWeight: 800, color: hot ? C.orange : C.ink}}>{title}</div>
      <div style={{fontSize: 22, fontWeight: 700, color: GREY, marginBottom: 6}}>{bill ? 'same every month' : 'changes week to week'}</div>
      {col(bill).map(it => {
        const p = sp(f, ln(bill ? 53 : 57) + (it.i % 3) * 5, bounce);
        return <div key={it.n} style={{display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: '2px solid #EEE7DF', fontSize: 28, fontWeight: 800,
          opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * (bill ? -60 : 60)}px)`}}><span>{it.n}</span><span style={{color: GREY}}>{it.a}</span></div>;
      })}
      {/* the gym: sorted as flexible by mistake, moved to bills with a tap */}
      {(bill ? move > 0 : move < 1) && f >= ln(62) - 4 && (
        <div style={{display: 'flex', justifyContent: 'space-between', padding: '12px 12px', margin: '6px -12px 0', fontSize: 28, fontWeight: 800, borderRadius: 16,
          border: `3px solid ${bill ? C.ink : C.orange}`, opacity: bill ? move : 1 - move, transform: `translateX(${bill ? (1 - move) * 80 : -move * 80}px)`}}>
          <span>Gym</span><span style={{color: GREY}}>$40</span></div>)}
    </div>
  );
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640} p={sp(f, S4 + 2, soft)}><div style={{display: 'flex', gap: 20}}>
        {card('Bills', true, false)}
        {card('Flexible', false, true)}
      </div></At>
      <Tap x={GRID.l + CW * 0.75} y={958} at={ln(65)}/>
      <div style={{position: 'absolute', left: GRID.l, top: 1310}}><Tag p={sp(f, ln(62), bounce)} t="Got one wrong? One tap." size={34}/></div>
      <One who="her" mood={f >= ln(65) ? 'happy' : 'neutral'} y={1300} h={340} x={680} changedAt={ln(65)}/>
    </AbsoluteFill>
  );
};

// 27-31 s: the savings goal, then the number
const Safe: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640} p={sp(f, ln(71), bounce)}><Stat label="Your savings goal" value="$1,000 a month"/></At>
      <At y={860} p={sp(f, ln(78), bounce)}><div style={{background: C.ink, color: WHITE, borderRadius: 30, padding: '26px 30px', boxShadow: SHADOW}}>
        <div style={{fontSize: 30, fontWeight: 700, color: '#CFC6BC'}}>Safe to spend today</div>
        <div style={{fontSize: 120, fontWeight: 800, letterSpacing: -3, lineHeight: 1.05, color: C.orange}}>$62</div>
        <div style={{fontSize: 28, fontWeight: 600, color: '#CFC6BC'}}>bills covered, savings goal on track</div>
      </div></At>
      <One who="her" mood="happy" y={1260} h={380} changedAt={ln(78)}/>
    </AbsoluteFill>
  );
};

// 31-35 s: the tagline
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 24}}>
        <div style={{flex: 1, opacity: Math.min(sp(f, ln(83), bounce) * 1.6, 1)}}><Stat label="Every day" value="Spend smart" big={56}/></div>
        <div style={{flex: 1, opacity: Math.min(sp(f, ln(87), bounce) * 1.6, 1)}}><Stat label="Every month" value="Goal hit" orange big={56}/></div>
      </div></At>
      <One who="her" mood="happy" y={960} h={560} changedAt={S6 + 4}/>
    </AbsoluteFill>
  );
};

// 35 s to the end: the site's promise
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S7 + 4, soft)}><div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
        <Note title="You decide how much to save." p={sp(f, ln(93), bounce)}/>
        <Note title="We figure out how to get you there." p={sp(f, ln(99), bounce)}/>
      </div></At>
      <One who="her" mood="happy" y={940} h={420}/>
      <Center y={1420}><Tag p={sp(f, ln(101), bounce)} t="divvyupp.com · free in beta" orange size={36}/></Center>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(1), 0.3], ['whoosh', ln(6), 0.3], ['thud', ln(9), 0.45], ['pop', ln(10), 0.35], ['whoosh', S2, 0.35],
  ['pop', ln(15), 0.25], ['pop', ln(15) + 14, 0.25], ['pop', ln(15) + 28, 0.25], ['pop', ln(23), 0.35], ['whoosh', S3, 0.35], ['pop', ln(31), 0.35],
  ['pop', ln(41), 0.35], ['pop', ln(46), 0.35], ['whoosh', S4, 0.35], ['pop', ln(53), 0.3], ['pop', ln(57), 0.3], ['pop', ln(62), 0.35],
  ['pop', ln(65), 0.4], ['whoosh', S5, 0.35], ['pop', ln(71), 0.35], ['thud', ln(78), 0.4], ['whoosh', S6, 0.35], ['pop', ln(83), 0.35],
  ['pop', ln(87), 0.35], ['whoosh', S7, 0.35], ['pop', ln(93), 0.35], ['pop', ln(101), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const X02ConstantFixing: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Sunday/></Scene>
    <Scene from={S3} to={S4}><Turn/></Scene>
    <Scene from={S4} to={S5}><Sort/></Scene>
    <Scene from={S5} to={S6}><Safe/></Scene>
    <Scene from={S6} to={S7}><Payoff/></Scene>
    <Scene from={S7} to={END_X02} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('x02.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const X02Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Fixed it yesterday.</div><div>Today it's <span style={{color: C.orange}}>Shopping</span> again.</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 630}}>
      <div style={{background: WHITE, borderRadius: 30, padding: '8px 26px', boxShadow: SHADOW}}>
        <Txn name="Car payment" amt="$412" cat="Shopping" hot/>
      </div>
    </div>
    <One who="her" mood="frustrated" y={900} h={640}/>
  </AbsoluteFill>
);
