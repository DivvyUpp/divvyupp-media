// Artifact Reel 2026-12-12-c15-payment-test (content-playbook concept 15, "Affording the payment vs the purchase",
// insight; every number illustrative). Told as a scene: Nina is about to make an offer on a house, counting on "once
// rates drop, I'll refinance"; her friend Jo sends four questions; question 4 (no raise, no bonus, no refinance) shows
// she is $300 a month short of her savings plan; she passes and sets her real limit.
// The card (concept 10's four questions, with "without raises, bonuses or refinancing"), arithmetic re-checked 2026-12-12:
//   take-home $9,000 a month
//   1 full cost: $2,800 payment + $1,000 taxes, insurance and upkeep = $3,800
//   2 what she already pays (loans and living costs): $3,500, still covered
//   3 savings plan $2,000 a month: "once I refinance"
//   4 no raise, bonus or refinance: 9,000 - 3,800 - 3,500 = $1,700 left; 2,000 - 1,700 = $300 short a month;
//     36 months x $300 = $10,800 behind her plan in three years
//   limit: full cost must fall $300, to $3,500; with the same $1,000 on top, the payment is about $2,500
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline} from './reelkit';
import wordsJson from './words_c15p.json';
import {makeWords, makeHL, clock, Scene, At, Formula, RowSpec, CW, WHITE, GREY, SHADOW, ROW, DIV, Say, One, Strip,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c15p.json
const W = makeWords(RAW, [[15, 16, '$2,800'], [20, 21, '$9,000'], [53, 54, '$3,800.'], [60, 61, '$3,500,'], [70, 71, '$2,000'],
  [94, 95, '$1,700'], [97, 98, '$300'], [102, 105, '$10,800'], [119, 120, '$2,500.']]);
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!]["”]?$/.test(w), commaQ = (w: string) => /[,:]["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i === W.length - 1 || endQ(w.w) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 7 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['refinance."', 'payment.', 'house?', '$2,800', '$9,000', 'four', 'genuinely', 'fourth', 'trapped.', 'full', '$3,800.', '$3,500,', 'Yes.',
  '$2,000', '"Freeze', 'years."', 'Four:', '$1,700', '$300', '$10,800', 'plan', 'skips', '$2,500.', 'major', 'purchase.']);
const {at, ln, end} = clock(RAW);
export const END_C15P = end;
const S2 = at(23) - 6, S5 = at(112) - 6;
const SHEET = ln(121);
const TAP = at(127) + 10;

const TITLE = 'The Real Affordability Test';
const Label30: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 572, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>;

const Q = ['Can I cover the full cost?', 'Can I still pay what I already owe?', 'Can I keep my savings and emergency fund?',
  'Can I afford it without raises, bonuses or refinancing?'];
const rowsAt = (f: number): RowSpec[] => [
  {label: Q[0], value: f >= ln(53) ? '$3,800 a month, not $2,800' : '?'},
  {label: Q[1], value: f >= ln(64) ? 'Yes: her $3,500 is covered' : f >= ln(60) ? '$3,500 a month' : '?'},
  {label: Q[2], value: f >= ln(94) ? '$1,700 left for a $2,000 plan' : f >= ln(74) ? '“Once I refinance,” she says' : '?'},
  {label: Q[3], value: f >= ln(97) ? 'No: $300 short every month' : '?', sub: f >= ln(102) ? '$10,800 behind her plan in 3 years' : undefined},
];
const fillsAt = (f: number) => [f >= ln(53) ? 1 : f >= ln(44) ? 0.6 : 0, f >= ln(60) ? 1 : f >= ln(55) ? 0.6 : 0,
  f >= ln(74) ? 1 : f >= ln(65) ? 0.6 : 0, f >= ln(97) ? 1 : f >= ln(87) ? 0.6 : 0];
const hotAt = (f: number) => (f >= ln(87) ? 3 : f >= ln(65) ? 2 : f >= ln(55) ? 1 : f >= ln(44) ? 0 : -1);

const Pill: React.FC<{p: number; t: React.ReactNode; dark?: boolean; size?: number}> = ({p, t, dark, size = 32}) => (
  <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: size, borderRadius: 999, padding: '10px 26px', whiteSpace: 'nowrap',
    background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink, boxShadow: SHADOW, border: dark ? 'none' : `3px solid ${C.ink}`, opacity: p > 0 ? Math.min(p * 1.6, 1) : 0,
    transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'left center'}}>{t}</span>
);

// a drawn house (no emoji): orange roof, ink walls, a door and two windows
const House: React.FC<{w?: number}> = ({w = 230}) => (
  <svg width={w} height={w * 0.78} viewBox="0 0 230 180">
    <rect x="0" y="0" width="230" height="180" rx="20" fill={ROW}/>
    <path d="M30 88 L115 28 L200 88 Z" fill={C.orange}/>
    <rect x="48" y="86" width="134" height="76" fill={WHITE} stroke={C.ink} strokeWidth="6"/>
    <rect x="102" y="114" width="26" height="48" fill={C.ink}/>
    <rect x="62" y="102" width="26" height="24" fill={C.ink} opacity="0.85"/>
    <rect x="142" y="102" width="26" height="24" fill={C.ink} opacity="0.85"/>
  </svg>
);
const Listing: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.07 * Math.sin(interpolate(f, [ln(15), ln(15) + 10], [0, Math.PI], CL));
  const offer = interpolate(f, [ln(14), ln(14) + 6], [0, 1], CL);
  return (
    <Box w={CW} style={{padding: '22px 26px', display: 'flex', gap: 26, alignItems: 'center'}}>
      <House/>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>For sale · 3 bed</div>
        <div style={{fontSize: 28, fontWeight: 700, color: GREY, marginTop: 6}}>Est. payment</div>
        <div style={{fontSize: 76, fontWeight: 800, color: C.orange, letterSpacing: -2, lineHeight: 1.05, transform: `scale(${pulse})`, transformOrigin: 'left center'}}>
          $2,800<span style={{fontSize: 36, color: GREY}}>/mo</span></div>
        <div style={{display: 'inline-block', marginTop: 12, fontSize: 28, fontWeight: 800, borderRadius: 999, padding: '10px 26px',
          background: offer > 0.5 ? C.orange : C.ink, color: WHITE, transform: `scale(${1 + 0.08 * Math.sin(offer * Math.PI)})`}}>Make an offer</div>
      </div>
    </Box>
  );
};

// 0-6 s: the listing, Nina's line and Nina. Frame 0 already shows all three.
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={630} p={sp(f, -8, bounce)}><Float amp={4} period={80}><Listing/></Float></At>
      <Say p={sp(f, -6, bounce)} who="her" text="“Once rates drop, I’ll refinance.”" y={930} size={44}/>
      <div style={{position: 'absolute', left: GRID.l, top: 1080}}>
        <Pill p={sp(f, ln(20), bounce)} t={<>Nina’s take-home: <span style={{color: C.orange}}>$9,000</span> a month</>}/>
      </div>
      <One who="her" mood="happy" y={1200} h={430} changedAt={ln(5)}/>
    </AbsoluteFill>
  );
};

// a text from Jo, drawn like a phone message
const Text: React.FC<{p: number; text: string; o?: number}> = ({p, text, o = 1}) => (
  <div style={{opacity: Math.min(p * 1.6, 1) * o, transform: `translateY(${(1 - Math.min(p, 1)) * 30}px)`}}>
    <Box w={CW} style={{padding: '18px 24px', display: 'flex', gap: 18, alignItems: 'flex-start'}}>
      <div style={{width: 64, height: 64, flexShrink: 0, borderRadius: 32, background: C.ink, color: WHITE, fontSize: 28, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center'}}>J</div>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontSize: 26, fontWeight: 700, color: GREY}}>Jo · text message</div>
        <div style={{display: 'inline-block', marginTop: 6, background: ROW, borderRadius: 26, borderTopLeftRadius: 8, padding: '12px 22px',
          fontSize: 36, fontWeight: 700, lineHeight: 1.2, color: C.ink}}>{text}</div>
      </div>
    </Box>
  </div>
);

// question 1: the full cost against her take-home, to true scale ($9,000 = the full bar)
const CostPanel: React.FC = () => {
  const f = useCurrentFrame();
  const BW = CW - 56;
  const a = interpolate(f, [ln(44), ln(44) + 10], [0, 1], {...CL, easing: ease});
  const b = interpolate(f, [ln(49), ln(52) + 6], [0, 1], {...CL, easing: ease});
  const items: [string, string, number][] = [['Loan payment', '$2,800', ln(44)], ['+ Taxes, insurance, upkeep', '$1,000', ln(49)]];
  return (
    <Box w={CW} style={{padding: '22px 28px 24px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>The full cost, each month</div>
        <div style={{fontSize: 52, fontWeight: 800, color: C.orange, letterSpacing: -1, opacity: Math.min(sp(f, ln(53), bounce) * 1.6, 1)}}>$3,800</div>
      </div>
      {items.map(([k, v, t]) => {
        const p = sp(f, t, bounce);
        return (
          <div key={k} style={{display: 'flex', justifyContent: 'space-between', background: ROW, borderRadius: 16, padding: '8px 18px', marginTop: 10, fontSize: 30, fontWeight: 700,
            opacity: Math.min(p * 1.6, 1), transform: `scale(${0.88 + 0.12 * Math.min(p, 1.05)})`, transformOrigin: 'left center'}}>
            <span style={{color: GREY}}>{k}</span><span style={{color: C.ink}}>{v}</span>
          </div>
        );
      })}
      <div style={{fontSize: 28, fontWeight: 700, color: GREY, marginTop: 16}}>Her take-home: $9,000 a month</div>
      <div style={{position: 'relative', height: 40, marginTop: 8, borderRadius: 12, background: ROW, overflow: 'hidden', width: BW}}>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: 0, width: (2800 / 9000) * BW * a, background: C.orange}}/>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: (2800 / 9000) * BW, width: (1000 / 9000) * BW * b, background: C.orange, opacity: 0.6, borderLeft: `2px solid ${WHITE}`}}/>
      </div>
    </Box>
  );
};

// questions 2-3: her month, one line per money change; "Left" stays hidden until question 4
const LRow: React.FC<{k: string; v: string; p: number; orange?: boolean; bold?: boolean; tag?: string; tagP?: number; top?: boolean}> = ({k, v, p, orange, bold, tag, tagP = 0, top}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderTop: top ? 'none' : `2px solid ${DIV}`,
    opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <span style={{fontSize: 30, fontWeight: 700, color: bold ? C.ink : GREY}}>{k}
      {tag && tagP > 0 && <span style={{marginLeft: 12, fontSize: 24, fontWeight: 700, color: WHITE, background: C.ink, borderRadius: 999, padding: '3px 14px', opacity: Math.min(tagP * 1.6, 1)}}>{tag}</span>}</span>
    <span style={{fontSize: 36, fontWeight: 700, color: orange ? C.orange : C.ink, letterSpacing: -0.5}}>{v}</span>
  </div>
);
const Month: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Box w={CW} style={{padding: '18px 28px 16px'}}>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginBottom: 4}}>Nina’s month, if she buys</div>
      <LRow top k="Take-home" v="$9,000" p={1} bold/>
      <LRow k="House, full cost" v="−$3,800" p={1} orange/>
      <LRow k="What she already pays" v="−$3,500" p={sp(f, ln(60), bounce)} orange tag="covered" tagP={sp(f, ln(64), bounce)}/>
      <LRow k="Savings plan" v="$2,000" p={sp(f, ln(70), bounce)}/>
    </Box>
  );
};

// question 4: the month without a refinance, then 36 months of the gap, each month a cell
const Gap: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = ln(102), t1 = ln(111) + 4;
  const n = Math.round(interpolate(f, [t0, t1], [0, 36], CL));
  return (
    <Box w={CW} style={{padding: '18px 28px 20px'}}>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginBottom: 4}}>No raise, no bonus, no refinance</div>
      <LRow top k="Take-home, frozen" v="$9,000" p={1}/>
      <LRow k="Left after house and bills" v={f >= ln(94) ? '$1,700' : '?'} p={1} bold/>
      <LRow k="Her savings plan" v="$2,000" p={1}/>
      <LRow k="Short, every month" v={f >= ln(97) ? '−$300' : '?'} p={1} orange bold/>
      <div style={{display: 'flex', gap: 4, marginTop: 14, opacity: Math.min(sp(f, ln(101), soft) * 1.6, 1)}}>
        {Array.from({length: 36}).map((_, i) => (
          <div key={i} style={{flex: 1, height: 28, borderRadius: 5, background: i < n ? C.orange : ROW}}/>
        ))}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8, opacity: Math.min(sp(f, ln(101), soft) * 1.6, 1)}}>
        <span style={{fontSize: 28, fontWeight: 700, color: GREY}}>{n} of 36 months</span>
        <span style={{fontSize: 36, fontWeight: 800, color: C.orange}}>−${(n * 300).toLocaleString('en-US')} <span style={{fontSize: 28, color: GREY}}>behind her plan</span></span>
      </div>
    </Box>
  );
};

const LOW = 1262;
// 6-41 s: the card builds as its words are spoken; under it one panel per question
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, S2 + 6 + i * 4, soft));
  const win = (a: number, b: number) => {
    const p = sp(f, a, soft);
    const o = interpolate(f, [b - 5, b + 1], [1, 0], CL);
    return {show: f >= a - 2 && f < b + 2, s: {position: 'absolute' as const, left: GRID.l, top: LOW, opacity: Math.min(p * 1.6, 1) * o, transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}};
  };
  const jo1 = win(S2, ln(44)), cost = win(ln(44), ln(55)), month = win(ln(55), ln(77)), jo2 = win(ln(77), ln(87)), gap = win(ln(87), S5 + 8);
  const nina: Mood = f >= ln(97) ? 'worried' : f >= ln(77) ? 'confused' : 'happy';
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><Formula title={TITLE} side="Nina’s answers" rows={rowsAt(f)} slots={slots} fills={fillsAt(f)} ph="Question" tight hot={hotAt(f)}
        hints={['', '', '', 'keeps you from getting trapped']} hintO={[0, 0, 0, sp(f, ln(38), soft)]}/></At>
      {jo1.show && <div style={jo1.s}>
        <Text p={1} text="4 questions before you offer."/>
        <One who="her" mood="neutral" y={170} h={220} x={GRID.l + CW / 2 - 81}/>
      </div>}
      {cost.show && <div style={cost.s}><CostPanel/></div>}
      {month.show && <div style={{...month.s, top: 1215}}>
        <Month/>
        {f >= ln(74) - 2 && <div style={{position: 'absolute', left: -GRID.l, top: 322, width: CW, display: 'flex', justifyContent: 'flex-end'}}>
          <Say p={sp(f, ln(74), bounce)} who="her" text="“Once I refinance.”" y={0} size={38}/></div>}
      </div>}
      {jo2.show && <div style={jo2.s}>
        <Text p={1} text="Freeze your pay and your rate for 3 years."/>
        <div style={{display: 'flex', gap: 12, marginTop: 18}}>
          <Pill size={28} p={sp(f, ln(80), bounce)} t="Pay: $9,000, frozen" dark/>
          <Pill size={28} p={sp(f, ln(83), bounce)} t="Rate: today’s" dark/>
          <Pill size={28} p={sp(f, ln(85), bounce)} t="36 months"/>
        </div>
        <One who="her" mood={nina} y={250} h={150} x={GRID.l + CW / 2 - 56} changedAt={ln(77)}/>
      </div>}
      {gap.show && <div style={{...gap.s, top: 1218}}><Gap/></div>}
    </AbsoluteFill>
  );
};

// a compact share row under the card (the full sheet would cover the finished card): named recipient, Send tapped
const Share: React.FC = () => {
  const f = useCurrentFrame();
  const p = sp(f, SHEET, soft);
  const press = interpolate(f, [TAP - 2, TAP, TAP + 5], [0, 1, 0], CL);
  const sent = f >= TAP + 3;
  return (
    <div style={{position: 'absolute', left: GRID.l, top: 1490, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 60}px)`}}>
      <Box w={CW} style={{padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 64, height: 64, flexShrink: 0, borderRadius: 32, background: C.ink, color: WHITE, fontSize: 26, fontWeight: 800,
          display: 'flex', alignItems: 'center', justifyContent: 'center'}}>S</div>
        <div style={{flex: 1, minWidth: 0}}>
          <div style={{fontSize: 30, fontWeight: 800, lineHeight: 1.15}}>Share to Sam · house hunting</div>
          <div style={{fontSize: 26, fontWeight: 700, color: GREY}}>“Run #4 before you offer?”</div>
        </div>
        <div style={{position: 'relative', flexShrink: 0, background: sent ? C.ink : C.orange, color: WHITE, fontSize: 30, fontWeight: 800, borderRadius: 999,
          padding: '14px 30px', transform: `scale(${1 - 0.08 * press})`}}>{sent ? 'Sent' : 'Send'}
          {f >= TAP - 2 && f < TAP + 18 && <div style={{position: 'absolute', left: '50%', top: '50%', width: 30 + 90 * interpolate(f, [TAP - 2, TAP + 18], [0, 1], CL),
            height: 30 + 90 * interpolate(f, [TAP - 2, TAP + 18], [0, 1], CL), transform: 'translate(-50%, -50%)', borderRadius: '50%',
            border: `4px solid ${C.ink}`, opacity: interpolate(f, [TAP - 2, TAP + 18], [0.8, 0], CL)}}/>}
        </div>
      </Box>
    </div>
  );
};

// 41 s to the end: Nina passes, the finished card with her limit is held for a screenshot, the share sheet sits below it
const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  const lim = sp(f, ln(118), soft);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><Formula title={TITLE} side="Nina’s answers" rows={rowsAt(99999)} fills={[1, 1, 1, 1]} hot={3} ph="Question" tight>
        <Strip p={lim} title="Her limit, no refinance needed:" cells={[['$3,500', 'a month, all-in'], ['$2,500', 'loan payment'], ['$1,000', 'taxes, insurance, upkeep']]}/>
      </Formula></At>
      <div style={{position: 'absolute', left: GRID.l, top: 1395, display: 'flex', gap: 14}}>
        <Pill size={30} p={sp(f, ln(113), bounce)} t="Skips this house" dark/>
        <Pill size={30} p={sp(f, ln(119), bounce)} t={<>Payment limit: <span style={{color: C.orange}}>$2,500</span></>}/>
      </div>
      <Share/>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(14), 0.3], ['pop', ln(15), 0.35], ['pop', ln(20), 0.3], ['whoosh', S2, 0.35], ['thud', ln(38), 0.35],
  ['whoosh', ln(44), 0.3], ['pop', ln(49), 0.3], ['thud', ln(53), 0.45], ['whoosh', ln(55), 0.3], ['pop', ln(60), 0.3], ['pop', ln(64), 0.35],
  ['pop', ln(70), 0.3], ['pop', ln(74), 0.35], ['whoosh', ln(77), 0.3], ['pop', ln(80), 0.3], ['pop', ln(83), 0.3], ['whoosh', ln(87), 0.3],
  ['pop', ln(94), 0.35], ['thud', ln(97), 0.45], ['thud', ln(111), 0.4], ['pop', ln(113), 0.35], ['pop', ln(118), 0.35],
  ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C15PaymentTest: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S5} keep><Build/></Scene>
    <Scene from={S5} to={END_C15P} last cut><EndScene/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c15p.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the result, inside y 300-1600
export const C15PaymentTestCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 60, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>“Once rates drop,</div>
      <div>I’ll refinance.”</div>
      <div>She can pay <span style={{color: C.orange}}>$2,800</span>.</div>
      <div>Her real limit is lower.</div>
      <div style={{fontSize: 34, marginTop: 10, color: GREY}}>4 questions before a big purchase · illustrative</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 680}}>
      <Formula title={TITLE} side="Nina’s answers" rows={rowsAt(99999)} fills={[1, 1, 1, 1]} hot={3} ph="Question" tight>
        <Strip title="Her limit, no refinance needed:" cells={[['$3,500', 'a month, all-in'], ['$2,500', 'loan payment'], ['$1,000', 'taxes, insurance, upkeep']]}/>
      </Formula>
    </div>
    <One who="her" mood="happy" y={1440} h={200}/>
  </AbsoluteFill>
);
