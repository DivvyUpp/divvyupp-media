// Artifact Reel 2026-12-11-c10-car-test (content-playbook concept 10, "The car affordability test", calc; illustrative).
// Told as a scene: Ava, two weeks into a new job, is approved for $850 a month; four questions before she signs; her
// "Easily" on question 3 counted the bonus in her offer letter; she takes the test drive, not the car.
// The card, as written in the playbook (re-checked 2026-12-11):
//   1 can I cover the full cost? $850 payment + $200 insurance + $150 gas + $100 upkeep = $1,300 a month;
//     $1,300 / $6,000 take-home = 21.7%, "about 22%"
//   2 can I meet existing obligations?   3 can I keep savings and emergency funds?
//   4 can I afford it without future raises or bonuses?
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_c10car.json';
import {makeWords, makeHL, clock, Scene, At, Formula, RowSpec, CW, WHITE, GREY, SHADOW, ROW, Say, Pair,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c10car.json
const W = makeWords(RAW, [[2, 4, '$850'], [39, 40, '$1,300'], [44, 45, '22%'], [48, 49, '$6,000']]);
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!]["”]?$/.test(w), commaQ = (w: string) => /[,:]["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i === W.length - 1 || endQ(w.w) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['approved!', '$850', 'new', 'Four', 'sign.', 'last', 'approval.', 'full', 'cost.', '$1,300', '22%', '$6,000', 'owes?', 'Yes.',
  'savings', '"Easily."', 'bank', 'raise', 'bonus?', 'quiet.', 'bonus', 'eats', 'pen.', 'test', 'car."', 'shopping']);
const {at, ln, end} = clock(RAW);
export const END_C10 = end + 3;
const S2 = at(17) - 6, S5 = at(98) - 6;
const SHEET = ln(111);
const TAP = at(118) + 8;

const TITLE = 'Car Affordability Test';
const Label30: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 572, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>;

const Q = ['Can I cover the full cost?', 'Can I still pay what I already owe?', 'Can I keep my savings and emergency fund?', 'Can I afford it with no raise and no bonus?'];
const rowsAt = (f: number): RowSpec[] => [
  {label: Q[0], value: f >= ln(39) ? '$1,300 a month, not $850' : '?', sub: f >= ln(48) ? 'about 22% of her $6,000 take-home' : f >= ln(44) ? 'about 22% of her take-home' : undefined},
  {label: Q[1], value: 'Yes, she says'},
  {label: Q[2], value: f >= ln(86) ? 'Only with her bonus' : '“Easily,” she says', sub: f >= ln(86) ? '“Easily” counted the bonus in her offer letter' : undefined},
  {label: Q[3], value: f >= ln(94) ? 'No' : '?', sub: f >= ln(94) ? 'without the bonus, the car comes out of her savings' : undefined},
];
const fillsAt = (f: number) => [f >= ln(34) ? 1 : f >= S2 + 10 ? 0.6 : 0, f >= ln(59) ? 1 : f >= ln(51) ? 0.6 : 0,
  f >= ln(65) ? 1 : f >= ln(60) ? 0.6 : 0, f >= ln(80) ? 1 : f >= ln(70) ? 0.6 : 0];
const hotAt = (f: number) => (f >= ln(70) ? 3 : f >= ln(60) ? 2 : f >= ln(51) ? 1 : f >= ln(30) ? 0 : -1);

const Pill: React.FC<{p: number; t: React.ReactNode; dark?: boolean; size?: number}> = ({p, t, dark, size = 32}) => (
  <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: size, borderRadius: 999, padding: '10px 26px', whiteSpace: 'nowrap',
    background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink, boxShadow: SHADOW, opacity: p > 0 ? Math.min(p * 1.6, 1) : 0,
    transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'left center'}}>{t}</span>
);

// 0-6 s: the approval. Frame 0 already shows the approval, the dealer's line and both people.
const Approval: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.06 * Math.sin(interpolate(f, [ln(2), ln(2) + 10], [0, Math.PI], CL));
  const stamp = sp(f, ln(1), bounce);
  return (
    <Box w={CW} style={{padding: '22px 30px 24px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Auto loan</div>
        <div style={{fontSize: 28, fontWeight: 800, color: WHITE, background: C.ink, borderRadius: 999, padding: '6px 22px', letterSpacing: 1,
          transform: `scale(${0.8 + 0.2 * Math.min(stamp, 1.1)})`}}>APPROVED</div>
      </div>
      <div style={{fontSize: 84, fontWeight: 800, color: C.orange, letterSpacing: -2, lineHeight: 1.1, transform: `scale(${pulse})`, transformOrigin: 'left center'}}>
        $850<span style={{fontSize: 40, color: GREY}}> a month</span></div>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 4}}>Sign here: <span style={{display: 'inline-block', width: 300, borderBottom: `3px solid ${C.muted}`}}/></div>
    </Box>
  );
};
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={630} p={sp(f, -8, bounce)}><Float amp={4} period={80}><Approval/></Float></At>
      <Say p={sp(f, -6, bounce)} who="him" text="“You’re approved!”" y={930} size={44}/>
      <div style={{position: 'absolute', left: GRID.l, top: 1095, width: CW, display: 'flex', justifyContent: 'flex-end'}}>
        <Pill p={sp(f, ln(11), bounce)} t={<>Ava · <span style={{color: C.orange}}>2 weeks</span> into her new job</>}/>
      </div>
      <Pair y={1225} h={430} him="happy" her="happy" changedAt={ln(11)}/>
    </AbsoluteFill>
  );
};

// question 1: the full cost fills her take-home bar to true scale ($6,000 = the full bar)
const COSTS: [string, number, number][] = [['Payment', 850, 34], ['Insurance', 200, 35], ['Gas', 150, 36], ['Upkeep', 100, 38]];
const CostPanel: React.FC = () => {
  const f = useCurrentFrame();
  const BW = CW - 56;
  let x = 0;
  return (
    <Box w={CW} style={{padding: '22px 28px 24px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>The full cost, each month</div>
        <div style={{fontSize: 52, fontWeight: 800, color: C.orange, letterSpacing: -1, opacity: Math.min(sp(f, ln(39), bounce) * 1.6, 1)}}>$1,300</div>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 14px', marginTop: 10}}>
        {COSTS.map(([k, v, w], i) => {
          const p = sp(f, ln(w), bounce);
          return (
            <div key={k} style={{display: 'flex', justifyContent: 'space-between', background: ROW, borderRadius: 16, padding: '8px 18px', fontSize: 30, fontWeight: 700,
              opacity: Math.min(p * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(p, 1.05)})`}}>
              <span style={{color: GREY}}>{i ? '+ ' : ''}{k}</span><span style={{color: C.ink}}>${v.toLocaleString('en-US')}</span>
            </div>
          );
        })}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 18}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Her take-home{f >= ln(48) ? ': $6,000 a month' : ''}</div>
        <div style={{fontSize: 36, fontWeight: 800, color: C.orange, opacity: Math.min(sp(f, ln(44), bounce) * 1.6, 1)}}>about 22%</div>
      </div>
      <div style={{position: 'relative', height: 40, marginTop: 8, borderRadius: 12, background: ROW, overflow: 'hidden', width: BW}}>
        {COSTS.map(([k, v, w], i) => {
          const p = interpolate(f, [ln(w), ln(w) + 8], [0, 1], {...CL, easing: ease});
          const left = x; x += v;
          return <div key={k} style={{position: 'absolute', top: 0, bottom: 0, left: (left / 6000) * BW, width: (v / 6000) * BW * p,
            background: C.orange, opacity: 1 - i * 0.18, borderRight: `2px solid ${WHITE}`}}/>;
        })}
      </div>
    </Box>
  );
};

// 6-38 s: the card builds as its words are spoken; under it the cost panel, then Ava and the dealer
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, S2 + 6 + i * 4, soft));
  const cost = f >= ln(30) - 2 && f < ln(51) + 4;
  const costP = sp(f, ln(30), soft), costO = interpolate(f, [ln(51) - 6, ln(51)], [1, 0], CL);
  const people = f >= ln(51) - 2 || f < ln(30) + 4;
  const pO = f < ln(30) + 4 ? interpolate(f, [ln(30) - 4, ln(30) + 2], [1, 0], CL) : interpolate(f, [ln(51) - 2, ln(51) + 6], [0, 1], CL);
  const ava: Mood = f >= ln(98) ? 'happy' : f >= ln(80) ? 'worried' : f >= ln(65) ? 'happy' : 'neutral';
  const dealer: Mood = f >= ln(80) ? 'confused' : 'happy';
  const easy = sp(f, ln(65), bounce), easyO = interpolate(f, [ln(66) + 6, ln(66) + 14], [1, 0], CL);
  const bank = f >= ln(66) - 2 && f < ln(80) + 6;
  const bankO = interpolate(f, [ln(80) - 2, ln(80) + 6], [1, 0], CL);
  const quiet = f >= ln(80) - 2;
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={615}><Formula title={TITLE} side="Ava’s answers" rows={rowsAt(f)} slots={slots} fills={fillsAt(f)} ph="Question" tight hot={hotAt(f)}
        hints={['', '', '', 'not about approval']} hintO={[0, 0, 0, sp(f, ln(27), soft)]}/></At>
      {cost && <div style={{position: 'absolute', left: GRID.l, top: 1275, opacity: Math.min(costP * 1.6, 1) * costO, transform: `translateY(${(1 - Math.min(costP, 1)) * 40}px)`}}><CostPanel/></div>}
      {people && <div style={{opacity: pO}}>
        {f < ln(66) + 14 && <Say p={easy} who="her" text="“Easily.”" y={1290} o={easyO} size={40}/>}
        {bank && <div style={{position: 'absolute', left: GRID.l, top: 1300, opacity: bankO, display: 'flex', gap: 14}}><Pill p={sp(f, ln(67), bounce)} t="Bank: approved" dark/><Pill p={sp(f, ln(70), bounce)} t={<>Her savings: <span style={{color: C.orange}}>?</span></>}/></div>}
        {quiet && <div style={{position: 'absolute', left: GRID.l, top: 1300, width: CW, display: 'flex', justifyContent: 'flex-end'}}>
          <Pill p={sp(f, ln(86), bounce)} t={<>Offer letter: <span style={{color: C.orange}}>bonus</span> not paid yet</>}/></div>}
        <Pair y={1400} h={260} him={dealer} her={ava} changedAt={f >= ln(80) ? ln(80) : f >= ln(65) ? ln(65) : ln(51)}/>
      </div>}
    </AbsoluteFill>
  );
};

// 38 s to the end: the finished card held for a screenshot; the pen goes back; the share sheet
const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [SHEET - 2, SHEET + 6], [1, 0], CL);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={615}><Formula title={TITLE} side="Ava’s answers" rows={rowsAt(99999)} fills={[1, 1, 1, 1]} hot={3} ph="Question" tight/></At>
      <div style={{opacity: out}}>
        <div style={{position: 'absolute', left: GRID.l, top: 1300, display: 'flex', gap: 14}}>
          <Pill size={27} p={sp(f, ln(100), bounce)} t="Pen: handed back" dark/>
          <Pill size={27} p={sp(f, ln(106), bounce)} t="Test drive: yes"/>
          <Pill size={27} p={sp(f, ln(108), bounce)} t={<>Car: <span style={{color: C.orange}}>not today</span></>}/>
        </div>
        <Pair y={1400} h={260} him="neutral" her="happy" changedAt={ln(98)}/>
      </div>
      {/* clipped at y 1660 so the sheet never crosses Instagram's bottom zone while it slides up */}
      <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 1660, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', transform: 'translateY(556px)'}}>
          <ShareSheet start={SHEET} tap={TAP} w={835} title="Car Affordability Test" sub="4 questions before you sign" thumbTop="$850?" thumbBottom="$1,300"
            who="Sam · car shopping" whoSub="“Run these 4 before you sign?”" initials="S"/>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(1), 0.35], ['pop', ln(11), 0.3], ['whoosh', S2, 0.35], ['thud', ln(27), 0.35],
  ['whoosh', ln(30), 0.3], ['pop', ln(34), 0.3], ['pop', ln(35), 0.3], ['pop', ln(36), 0.3], ['pop', ln(38), 0.3], ['thud', ln(39), 0.45],
  ['pop', ln(44), 0.35], ['pop', ln(59), 0.35], ['pop', ln(65), 0.35], ['pop', ln(67), 0.3], ['thud', ln(80), 0.4],
  ['pop', ln(86), 0.35], ['thud', ln(94), 0.4], ['pop', ln(101), 0.3], ['pop', ln(106), 0.3], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C10CarTest: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S5} keep><Build/></Scene>
    <Scene from={S5} to={END_C10} last cut><EndScene/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c10car.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the result, inside y 300-1600
export const C10Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 62, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>“You’re approved!</div>
      <div>$850 a month.”</div>
      <div>The real cost: <span style={{color: C.orange}}>$1,300 a month</span></div>
      <div style={{fontSize: 36, marginTop: 10, color: GREY}}>4 questions before you sign · illustrative</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 640}}>
      <Formula title={TITLE} side="Ava’s answers" rows={rowsAt(99999)} fills={[1, 1, 1, 1]} hot={3} ph="Question" tight/>
    </div>
    <Pair y={1330} h={270} him="neutral" her="happy"/>
  </AbsoluteFill>
);
