// Artifact Reel 2026-12-09-a07-upgrade (content-playbook concept 07, "Same salary, different futures", calc; illustrative).
// Told as a scene: Maya and Dan, same job, same $100,000 salary. At the dealership she says the trade-up is "only $1,200
// more a month"; Dan kept his old car. In 20 years one of them could have about $600,000 more (hypothetical, the source's
// hook). The card, as written in the playbook (re-checked 2026-12-09):
//   1 monthly cost $1,200
//   2 total cash cost over 20 years $288,000 ($1,200 x 12 = $14,400 a year, x 20)
//   3 potential invested value about $625,000 at 7% a year, monthly compounding ($1,200 a month for 240 months at
//     0.07/12, end-of-month deposits = $625,112); hypothetical, before taxes and fees.
// $625,000 / $288,000 = 2.17, so "more than double what she'd pay" holds.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_a07.json';
import {makeWords, makeHL, clock, Scene, Tag, At, Formula, RowSpec, CW, WHITE, GREY, SOFT, SHADOW, ROW, Say, Pair,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_a07.json
const W = makeWords(RAW, [[2, 3, '$1,200'], [21, 21, '20'], [28, 30, '$600,000'], [49, 50, '$1,200'], [64, 64, '20'],
  [66, 69, '$288,000.'], [79, 80, '$1,200'], [85, 86, '7%'], [90, 93, '$625,000.']]);
// sentence ends may sit inside a closing quote ('month,"', 'it."', 'years."')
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
const HL = makeHL(W, ['only', '$1,200', 'more', 'salary.', 'old', '$600,000', 'Three', 'upgrade.', 'third', 'tag.', 'extra', 'never', '$288,000.', 'shrugs.',
  'invested', '$625,000.', 'Hypothetical,', 'double', 'three', 'next']);
const {at, ln, end} = clock(RAW);
export const END_A07 = end + 3;
const S2 = at(32) - 6, S5 = at(105) - 6;
const BARS = at(84) - 6;
const TAP = at(120) + 2;

const TITLE = 'The True Cost of an Upgrade';
const Label30: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 572, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>;

// the card, built as its words are spoken
const rowsAt = (f: number): RowSpec[] => [
  {label: 'Your extra cost each month', value: '$1,200'},
  {label: 'Total it: 20 years of payments', value: '$288,000'},
  {label: 'What that money could grow to, invested', value: 'about $625,000', sub: f >= ln(94) ? '7% a year, monthly compounding · hypothetical, before taxes and fees' : undefined},
];
const fillsAt = (f: number) => [f >= ln(49) ? 1 : f >= ln(46) ? 0.6 : 0, f >= ln(66) ? 1 : f >= ln(53) ? 0.6 : 0, f >= ln(90) ? 1 : f >= ln(74) ? 0.6 : 0];

// Dan (left) and Maya (right): the house pair sprites
const Duo2: React.FC<{y: number; h: number; dan: Mood; maya: Mood; changedAt?: number; o?: number}> = ({y, h, dan, maya, changedAt, o = 1}) => (
  <div style={{position: 'absolute', inset: 0, opacity: o}}>
    <Pair y={y} h={h} him={dan} her={maya} changedAt={changedAt}/>
  </div>
);
const Names: React.FC<{y: number; h: number; p?: number}> = ({y, h, p = 1}) => {
  const w = h * 600 / 810;
  const s: React.CSSProperties = {position: 'absolute', top: y, width: w, textAlign: 'center', fontFamily, fontSize: 32, fontWeight: 800, color: C.ink, opacity: Math.min(p * 1.6, 1)};
  return <><div style={{...s, left: 540 - 40 - w}}>Dan</div><div style={{...s, left: 580}}>Maya</div></>;
};

// 0-7.4 s: the dealership. Frame 0 already shows both of them, the offer and her line.
const Offer: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.06 * Math.sin(interpolate(f, [ln(2), ln(2) + 10], [0, Math.PI], CL));
  const sig = interpolate(f, [ln(12), ln(12) + 14], [0, 1], {...CL, easing: ease});
  return (
    <Box w={CW} style={{padding: '24px 30px 26px'}}>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Trade-up at the dealership</div>
      <div style={{fontSize: 80, fontWeight: 800, color: C.orange, letterSpacing: -2, lineHeight: 1.08, transform: `scale(${pulse})`, transformOrigin: 'left center'}}>+$1,200 a month</div>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 18, marginTop: 14}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY, whiteSpace: 'nowrap'}}>Sign here</div>
        <div style={{flex: 1, height: 4, background: C.muted, borderRadius: 2, position: 'relative', marginBottom: 10}}>
          <div style={{position: 'absolute', left: 0, top: 0, height: 4, width: `${sig * 100}%`, background: C.ink, borderRadius: 2}}/>
        </div>
      </div>
    </Box>
  );
};
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const kept = f >= ln(15);
  const apart = f >= ln(23);
  const ch = [ln(4), ln(7), ln(9), ln(15), ln(28)].filter(x => f >= x).pop() ?? -99;
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={630} p={sp(f, -8, bounce)}><Float amp={4} period={80}><Offer/></Float></At>
      <Say p={sp(f, -6, bounce)} who="her" text="“It’s only $1,200 more a month.”" y={905} size={42}/>
      <div style={{position: 'absolute', left: GRID.l, top: 1035, display: 'flex', gap: 16, width: CW}}>
        <div style={{opacity: f >= ln(13) ? 1 : 0}}><Tag p={sp(f, ln(13), bounce)} t="Dan · $100,000 salary" size={30}/></div>
        <div style={{opacity: f >= ln(14) ? 1 : 0}}><Tag p={sp(f, ln(14), bounce)} t="Maya · $100,000" size={30} orange/></div>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 1115, display: 'flex', gap: 16, width: CW}}>
        <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: 30, borderRadius: 999, padding: '10px 24px', background: WHITE, color: C.ink, boxShadow: SHADOW,
          opacity: kept ? 1 : 0, transform: `scale(${0.7 + 0.3 * Math.min(sp(f, ln(15), bounce), 1.08)})`, transformOrigin: 'left center'}}>Dan kept his old car</span>
        <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: 30, borderRadius: 999, padding: '10px 24px', background: WHITE, color: C.ink, boxShadow: SHADOW,
          opacity: apart ? 1 : 0, transform: `scale(${0.7 + 0.3 * Math.min(sp(f, ln(23), bounce), 1.08)})`, transformOrigin: 'left center', whiteSpace: 'nowrap'}}>
          In 20 years: <span style={{color: f >= ln(28) ? C.orange : SOFT}}>{f >= ln(28) ? '~$600,000 apart' : '?'}</span></span>
      </div>
      <Duo2 y={1225} h={430} dan={f >= ln(28) ? 'happy' : f >= ln(4) ? 'confused' : 'neutral'} maya={f >= ln(28) ? 'confused' : 'happy'} changedAt={ch}/>
    </AbsoluteFill>
  );
};

// 20 years of monthly payments: one cell per year fills as the words run; the running total ticks up $14,400 a year
const Years: React.FC<{p: number; o?: number}> = ({p, o = 1}) => {
  const f = useCurrentFrame();
  const n = interpolate(f, [ln(56), ln(66) + 3], [0, 20], CL);
  return (
    <Box w={CW} style={{padding: '20px 28px 22px', opacity: Math.min(p * 1.6, 1) * o, transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Year {Math.max(1, Math.ceil(n))} of 20 · $1,200 every month</div>
        <div style={{fontSize: 40, fontWeight: 800, color: C.orange, letterSpacing: -0.8}}>${(Math.floor(n) * 14400).toLocaleString('en-US')}</div>
      </div>
      <div style={{display: 'flex', gap: 6, marginTop: 14}}>
        {Array.from({length: 20}, (_, i) => {
          const on = Math.min(Math.max(n - i, 0), 1);
          return <div key={i} style={{flex: 1, height: 54, borderRadius: 8, background: on > 0 ? C.orange : ROW, opacity: on > 0 ? 0.35 + 0.65 * on : 1,
            transform: `scaleY(${0.8 + 0.2 * on})`}}/>;
        })}
      </div>
    </Box>
  );
};

// the two totals drawn to true scale ($625,000 = full width)
const Compare: React.FC = () => {
  const f = useCurrentFrame();
  const full = CW - 56;
  const pA = sp(f, BARS + 2, soft), pB = interpolate(f, [ln(90), ln(93) + 8], [0, 1], {...CL, easing: ease});
  const foot = sp(f, ln(99), bounce);
  const bar = (label: string, val: string, v: number, p: number, hot: boolean) => (
    <div style={{marginTop: 14}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <span style={{fontSize: 30, fontWeight: 700, color: GREY}}>{label}</span>
        <span style={{fontSize: 46, fontWeight: 800, letterSpacing: -1, color: hot ? C.orange : C.ink, opacity: Math.min(p * 2, 1)}}>{val}</span>
      </div>
      <div style={{height: 40, marginTop: 6, borderRadius: 12, background: ROW, overflow: 'hidden'}}>
        <div style={{height: '100%', width: full * v / 625000 * Math.min(p, 1), borderRadius: 10, background: hot ? C.orange : C.ink}}/>
      </div>
    </div>
  );
  return (
    <Box w={CW} style={{padding: '18px 28px 24px', opacity: Math.min(pA * 1.6, 1), transform: `translateY(${(1 - Math.min(pA, 1)) * 40}px)`}}>
      {bar('What she’d pay over 20 years', '$288,000', 288000, pA, true)}
      {bar('If invested instead, at 7% a year', '~$625,000', 625000, pB, false)}
      <div style={{marginTop: 18, padding: '14px 20px', borderRadius: 18, background: C.ink, color: WHITE, fontSize: 34, fontWeight: 700, opacity: Math.min(foot * 1.6, 1),
        transform: `scale(${0.92 + 0.08 * Math.min(foot, 1)})`, transformOrigin: 'left center'}}>More than double what she’d pay</div>
    </Box>
  );
};

// 7.4-38 s: the card builds; the scene under it moves from the 20 years, to her shrug, his question, then the two totals
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2].map(i => sp(f, S2 + 6 + i * 5, soft));
  const yearsP = sp(f, ln(53), soft);
  const yearsO = interpolate(f, [ln(70) - 6, ln(70)], [1, 0], CL);
  const peopleO = interpolate(f, [BARS - 6, BARS], [1, 0], CL);
  const worth = sp(f, ln(72), bounce), worthO = interpolate(f, [ln(74) - 4, ln(74) + 2], [1, 0], CL);
  const ask = sp(f, ln(74), bounce), askO = interpolate(f, [BARS - 6, BARS], [1, 0], CL);
  const maya: Mood = f >= ln(70) ? 'happy' : f >= ln(66) ? 'confused' : 'neutral';
  const dan: Mood = f >= ln(74) ? 'confused' : 'neutral';
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={615}><Formula title={TITLE} rows={rowsAt(f)} slots={slots} fills={fillsAt(f)} ph="Step"
        hot={f >= ln(74) ? 2 : f >= ln(53) ? 1 : f >= ln(46) ? 0 : -1}
        hints={['', '', 'not on the price tag']} hintO={[0, 0, sp(f, ln(40), soft)]}/></At>
      {f >= ln(53) && f < ln(70) + 2 && <div style={{position: 'absolute', left: GRID.l, top: 1245}}><Years p={yearsP} o={yearsO}/></div>}
      {f >= ln(70) - 2 && f < ln(74) + 4 && <Say p={worth} who="her" text="“Worth it.”" y={1245} o={worthO} size={44}/>}
      {f >= ln(74) - 2 && f < BARS + 2 && <Say p={ask} who="him" text="“What if it were invested instead?”" y={1245} o={askO} size={40}/>}
      {f < BARS + 2 && !(f >= ln(53) && f < ln(70) - 4) && <Duo2 y={1370} h={290} dan={dan} maya={maya} changedAt={f >= ln(74) ? ln(74) : ln(70)} o={peopleO}/>}
      {f >= BARS - 2 && <div style={{position: 'absolute', left: GRID.l, top: 1245}}><Compare/></div>}
    </AbsoluteFill>
  );
};

// 38 s to the end: the finished card held for a screenshot; her decision; the share sheet, Send tapped on "loan."
const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [ln(113), ln(113) + 8], [1, 0], CL);
  const pIn = sp(f, S5 + 2, bounce);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={615}><Formula title={TITLE} rows={rowsAt(99999)} fills={[1, 1, 1]} hot={2} ph="Step"/></At>
      <div style={{opacity: out}}>
        <Say p={sp(f, ln(106), bounce)} who="her" text="“My old car gets three more years.”" y={1245} size={40}/>
        <div style={{opacity: Math.min(pIn * 1.5, 1)}}>
          <Duo2 y={1370} h={290} dan={f >= ln(106) ? 'happy' : 'neutral'} maya={f >= ln(105) ? 'happy' : 'confused'} changedAt={f >= ln(106) ? ln(106) : ln(105)}/>
        </div>
      </div>
      {/* clipped at y 1660 so the sheet never crosses Instagram's bottom zone while it slides up */}
      <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 1660, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', transform: 'translateY(574px)'}}>
        <ShareSheet start={ln(113)} tap={TAP} w={835} title="The True Cost of an Upgrade" sub="3 steps before you sign" thumbTop="True" thumbBottom="cost"
          who="Sam (your partner)" whoSub="“Step 3 before we sign anything?”" initials="S"/>
      </div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(2), 0.3], ['pop', ln(13), 0.3], ['pop', ln(14), 0.3], ['pop', ln(15), 0.35], ['whoosh', S2, 0.35],
  ['thud', ln(40), 0.35], ['pop', ln(49), 0.35], ['pop', ln(28), 0.3], ['whoosh', ln(53), 0.3], ['thud', ln(66), 0.45], ['pop', ln(72), 0.35],
  ['pop', ln(74), 0.35], ['whoosh', BARS, 0.35], ['thud', ln(90), 0.45], ['pop', ln(99), 0.35], ['whoosh', S5, 0.3], ['pop', ln(106), 0.35],
  ['whoosh', ln(113), 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const A07Upgrade: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S5} keep><Build/></Scene>
    <Scene from={S5} to={END_A07} last cut><EndScene/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('a07.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the result, inside y 300-1600
export const A07Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 66, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>“Only $1,200 more a month.”</div>
      <div>If invested: <span style={{color: C.orange}}>about $625,000</span></div>
      <div style={{fontSize: 36, marginTop: 10, color: GREY}}>3 steps before any upgrade · hypothetical, 7% a year</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 590}}>
      <Formula title={TITLE} rows={rowsAt(99999)} fills={[1, 1, 1]} hot={2} ph="Step"/>
    </div>
    <Pair y={1190} h={400} him="neutral" her="confused"/>
  </AbsoluteFill>
);
void SOFT;
