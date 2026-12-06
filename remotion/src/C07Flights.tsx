// Reel C07 (2026-12-06-c07-flights): backlog #2, the C02 mold on the income-gap couple; shared cost = two flights home.
// Illustrative: take-home $7,000 / $3,500; bills $6,000 split 50/50 ($3,000 each), so left after bills $4,000 / $500.
// Flights $1,800. 3) Half each: $900 each -> he has $3,100 left, she is $400 short.
// 2) By income (2/3, 1/3): $1,200 / $600 -> he has $2,800 left, she is $100 short.
// 1) By what's left after bills ($4,000 : $500 = 8 : 1): $1,600 / $200 = 40% of each one's left-over money; nobody short.
// The ranking is our opinion.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline} from './reelkit';
import wordsJson from './words_c07.json';
import {makeWords, makeLines, makeHL, clock, Duo, Pair, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT, usd,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c07.json
const W = makeWords(RAW, [[10, 11, '$3,100'], [15, 16, '$400'], [30, 31, '$1,800.'], [35, 36, '$7,000,'], [40, 41, '$3,500.'],
  [49, 50, '$4,000,'], [53, 54, '$500.'], [61, 62, '$900'], [65, 66, '$400'], [74, 75, '$1,200,'], [78, 79, '$600.'], [86, 87, '$100'],
  [98, 98, '8'], [124, 124, '“Okay.”'], [125, 125, '“That\'s'], [127, 127, 'fair.”'], [107, 108, '$1,600.'], [111, 112, '$200.'], [115, 116, '40%']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$3,100', '$400', 'nobody', '$1,800.', '$4,000,', '$500.', 'worst:', '$900', 'income.', '$1,200,', '$600.',
  'fair,"', '$100', 'left', 'bills.', '$1,600.', '$200.', '40%', 'actually', 'partner', '“Okay.”']);
const {at, ln, end} = clock(RAW);
export const END_C07 = end + 60;   // hold the finished ranking 2 extra seconds for a screenshot
const S2 = at(18) - 6, S3 = at(28) - 6, S4 = at(55) - 6, S5 = at(68) - 6, S6 = at(89) - 6, S7 = at(120) - 6, S8 = at(130) - 6;
const BAR = CW - 52;

// ---------------- the ranking card (worst at the bottom) ----------------
type Rank = {n: number; label: string; keeps: string};
const RANKS: Rank[] = [
  {n: 1, label: "By what's left after bills", keeps: 'He pays $1,600 · She pays $200'},
  {n: 2, label: 'By income', keeps: 'She is still $100 short'},
  {n: 3, label: 'Half each', keeps: 'She is $400 short'},
];
const Ranking: React.FC<{shown: number[]; values: number[]; slots?: number[]; hot?: number}> = ({shown, values, slots = [1, 1, 1], hot = -1}) => (
  <Box w={CW} style={{padding: '24px 26px 18px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4}}>
      <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>3 ways to split $1,800</div>
      <div style={{fontSize: 28, fontWeight: 600, color: GREY}}>our ranking</div>
    </div>
    {RANKS.map((r, i) => {
      const s = Math.min(slots[i] ?? 1, 1), on = shown[i] ?? 0, v = values[i] ?? 0, isHot = hot === i;
      return (
        <div key={r.n} style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 20, padding: '14px 0', minHeight: 96, boxSizing: 'border-box',
          borderTop: i ? `2px solid ${DIV}` : 'none', opacity: s, transform: `translateX(${(1 - s) * 50}px)`}}>
          {isHot && <div style={{position: 'absolute', left: -26, top: 10, bottom: 10, width: 6, borderRadius: 3, background: C.orange}}/>}
          <div style={{width: 52, height: 52, borderRadius: 26, flexShrink: 0, background: on ? (r.n === 1 ? C.orange : C.ink) : WHITE, color: on ? WHITE : SOFT,
            border: on ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{r.n}</div>
          <div style={{flex: 1, minWidth: 0}}>
            {on ? <>
              <div style={{fontSize: 38, fontWeight: 700, color: C.ink, letterSpacing: -0.6}}>{r.label}
                {r.n === 3 && <span style={{marginLeft: 14, fontSize: 24, fontWeight: 700, color: WHITE, background: C.ink, borderRadius: 999, padding: '3px 14px', verticalAlign: 'middle'}}>worst</span>}</div>
              {v > 0 && <div style={{fontSize: 28, fontWeight: 600, color: r.n === 1 ? C.orange : GREY, opacity: Math.min(v * 1.6, 1)}}>{r.keeps}</div>}
            </> : <div style={{fontSize: 34, fontWeight: 600, color: SOFT}}>?</div>}
          </div>
        </div>
      );
    })}
  </Box>
);

// ---------------- one person's month: take-home bar, the bills part in grey, what's left after bills ----------------
const Month: React.FC<{who: string; pay: number; bill: number; pIn: number; pBill: number; pLeft: number; alarm?: boolean}> = ({who, pay, bill, pIn, pBill, pLeft, alarm}) => {
  const full = BAR * pay / 7000, b = BAR * bill / 7000;
  return (
    <div style={{opacity: Math.min(pIn * 1.5, 1), transform: `translateY(${(1 - Math.min(pIn, 1)) * 40}px)`}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
        <div><div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{who} takes home</div>
          <div style={{fontSize: 44, fontWeight: 700, letterSpacing: -1, color: C.ink}}>{usd(pay)}</div></div>
        <div style={{textAlign: 'right', opacity: Math.min(pLeft * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(pLeft, 1.05)})`, transformOrigin: 'right bottom'}}>
          <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>left after bills</div>
          <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: alarm ? C.orange : C.ink}}>{usd(pay - bill)}</div></div>
      </div>
      <div style={{position: 'relative', height: 44, marginTop: 10, width: full * Math.min(pIn * 1.2, 1), borderRadius: 14, background: alarm ? C.orange : C.ink, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: b * Math.min(pBill, 1), background: C.muted, display: 'flex', alignItems: 'center', paddingLeft: 14,
          boxSizing: 'border-box', fontSize: 28, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden'}}>{pBill > 0.6 ? `${usd(bill)} bills` : ''}</div>
      </div>
    </div>
  );
};

// ---------------- one person's share of the flights, against what they have left after bills (true scale) ----------------
const SCALE = BAR / 4000;
const Share: React.FC<{who: string; free: number; pay: number; pIn: number; pPay: number; pRes: number}> = ({who, free, pay, pIn, pPay, pRes}) => {
  const fw = free * SCALE, pw = pay * SCALE, short = pay > free, inside = Math.min(pw, fw) * Math.min(pPay, 1), over = short ? (pw - fw) * Math.min(pPay, 1) : 0;
  const res = short ? usd(pay - free) : usd(free - pay);
  return (
    <div style={{opacity: Math.min(pIn * 1.5, 1), transform: `translateY(${(1 - Math.min(pIn, 1)) * 40}px)`}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
        <div><div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{who} · left after bills {usd(free)}</div>
          <div style={{fontSize: 44, fontWeight: 700, letterSpacing: -1, color: C.ink}}>pays {pPay > 0.02 ? usd(pay) : '?'}</div></div>
        <div style={{textAlign: 'right', opacity: Math.min(pRes * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(pRes, 1.05)})`, transformOrigin: 'right bottom'}}>
          <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{short ? 'short' : 'left'}</div>
          <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: short ? C.orange : C.ink}}>{short ? '−' : ''}{res}</div></div>
      </div>
      <div style={{position: 'relative', height: 44, marginTop: 10}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: 44, width: fw, borderRadius: 14, background: C.ink, overflow: 'hidden'}}>
          <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: inside, background: C.muted, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden'}}>{inside > 190 && pPay > 0.6 ? `flights ${usd(pay)}` : ''}</div>
        </div>
        {short && <div style={{position: 'absolute', left: fw + 4, top: 0, height: 44, width: over, borderRadius: 14, background: C.orange,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, color: WHITE, whiteSpace: 'nowrap', overflow: 'hidden'}}>
          {over > 150 && pPay > 0.6 ? `short ${res}` : ''}</div>}
      </div>
    </div>
  );
};
const RankHead: React.FC<{n: number; t: string; sub: string}> = ({n, t, sub}) => (
  <>
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 52, height: 52, borderRadius: 26, background: n === 1 ? C.orange : C.ink, color: WHITE, fontSize: 28, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
      <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -0.8, color: C.ink}}>{t}</div>
    </div>
    <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 6, minHeight: 38}}>{sub}</div>
    <div style={{height: 2, background: DIV, margin: '16px 0 18px'}}/>
  </>
);
const hw = 470 * 600 / 810;
const Under: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => (
  <div style={{position: 'absolute', top: y, left: x - 220, width: 440, display: 'flex', justifyContent: 'center'}}>{children}</div>
);

// ---------------- scene 1: "Half each," he says about the flights home ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const say = sp(f, -4, bounce), him = sp(f, -4, bounce), her = sp(f, -2, bounce), card = sp(f, ln(6), bounce);
  return (
    <AbsoluteFill>
      <Say p={say} who="him" text="“Half each.”" y={650}/>
      <div style={{position: 'absolute', top: 690, left: GRID.l, width: CW, display: 'flex', justifyContent: 'flex-end'}}>
        <div style={{background: WHITE, borderRadius: 24, padding: '14px 26px', textAlign: 'right', boxShadow: '0 10px 26px rgba(60,30,10,0.12)', opacity: Math.min(card * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(card, 1.08)})`, transformOrigin: 'right top'}}>
          <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>2 flights home</div>
          <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: C.ink}}>$1,800</div>
        </div>
      </div>
      <Float amp={5} period={80}><Duo him="happy" her={f >= ln(15) ? 'worried' : 'neutral'} changedAt={ln(15)}/></Float>
      <Under x={540 - 40 - hw / 2} y={1380}><Tag p={him} t="$3,100 left" size={36}/></Under>
      <Under x={540 + 40 + hw / 2} y={1380}><Tag p={her} t="$400 short" orange size={36}/></Under>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: three ways; only one leaves nobody short ----------------
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft), slots = [0, 1, 2].map(i => sp(f, S2 + 6 + (2 - i) * 4, soft));
  return (
    <AbsoluteFill>
      <At y={650} p={card}><Ranking shown={[0, 0, 0]} values={[0, 0, 0]} slots={slots}/></At>
      <Center y={1100}><Tag p={sp(f, ln(23), bounce)} t="Only one leaves nobody short" orange size={36}/></Center>
      <Pair y={1290} h={360} him="neutral" her="worried" from={S2 + 4}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: the couple: bills 50/50 leave him $4,000 and her $500 ----------------
const Setup: React.FC = () => {
  const f = useCurrentFrame();
  const fl = sp(f, ln(30), bounce), a = sp(f, S3 + 8, soft), b = sp(f, S3 + 14, soft);
  const bills = interpolate(f, [ln(42), ln(42) + 12], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px 26px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -0.8, color: C.ink}}>Two flights home</div>
          <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: C.orange, opacity: Math.min(fl * 1.6, 1),
            transform: `scale(${0.8 + 0.2 * Math.min(fl, 1.05)})`}}>$1,800</div>
        </div>
        <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 6, minHeight: 38}}>{f >= ln(42) ? 'Bills $6,000 · split 50/50, $3,000 each' : ' '}</div>
        <div style={{height: 2, background: DIV, margin: '16px 0 18px'}}/>
        <Month who="He" pay={7000} bill={3000} pIn={a} pBill={bills} pLeft={sp(f, ln(49), bounce)}/>
        <div style={{height: 26}}/>
        <Month who="She" pay={3500} bill={3000} pIn={b} pBill={bills} pLeft={sp(f, ln(53), bounce)} alarm/>
      </Box></At>
      <Pair y={1330} h={340} him="neutral" her={f >= ln(53) ? 'worried' : 'neutral'} from={S3 + 4} changedAt={ln(53)}/>
    </AbsoluteFill>
  );
};

// ---------------- scenes 4-6: the three splits, each against what's left after bills ----------------
const Split: React.FC<{n: number; t: string; sub: string; subAt: number; he: number; she: number; heAt: number; sheAt: number; resAt: [number, number]}> =
  ({n, t, sub, subAt, he, she, heAt, sheAt, resAt}) => {
  const f = useCurrentFrame();
  const ph = interpolate(f, [heAt, heAt + 12], [0, 1], {...CL, easing: ease}), ps = interpolate(f, [sheAt, sheAt + 12], [0, 1], {...CL, easing: ease});
  return (
    <At y={650}><Box w={CW} style={{padding: '24px 26px 26px'}}>
      <RankHead n={n} t={t} sub={f >= subAt ? sub : ' '}/>
      <Share who="He" free={4000} pay={he} pIn={1} pPay={ph} pRes={sp(f, resAt[0], bounce)}/>
      <div style={{height: 26}}/>
      <Share who="She" free={500} pay={she} pIn={1} pPay={ps} pRes={sp(f, resAt[1], bounce)}/>
    </Box></At>
  );
};
const Half: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Split n={3} t="Half each" sub="Flights $1,800 · $900 each" subAt={ln(61)} he={900} she={900} heAt={ln(61)} sheAt={ln(61) + 6} resAt={[ln(61) + 14, ln(64)]}/>
      <Pair y={1330} h={340} him="happy" her={f >= ln(64) ? 'sad' : 'worried'} from={S4 + 4} changedAt={ln(64)}/>
    </AbsoluteFill>
  );
};
const Income: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Split n={2} t="By income" sub="He earns 2/3 of their pay, so he pays 2/3" subAt={ln(72)} he={1200} she={600} heAt={ln(74)} sheAt={ln(78)} resAt={[ln(76), ln(84)]}/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1200, display: 'flex', justifyContent: 'space-between'}}>
        <Tag p={sp(f, ln(80), bounce)} t="“That's fair,” he says" size={32}/><Tag p={sp(f, ln(84), bounce)} t="Still $100 short" orange size={32}/>
      </div>
      <Pair y={1330} h={340} him={f >= ln(80) ? 'happy' : 'neutral'} her={f >= ln(84) ? 'frustrated' : 'neutral'} from={S5 + 4} changedAt={ln(84)}/>
    </AbsoluteFill>
  );
};
const Left: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Split n={1} t="By what's left after bills" sub="He has 8× what she has left, so he pays 8×" subAt={ln(98)} he={1600} she={200} heAt={ln(107)} sheAt={ln(111)} resAt={[ln(109), ln(112)]}/>
      <Center y={1200}><Tag p={sp(f, ln(115), bounce)} t="Each spends 40% of what's left" orange size={34}/></Center>
      <Pair y={1330} h={340} him="neutral" her={f >= ln(111) ? 'happy' : 'neutral'} from={S6 + 4} changedAt={ln(111)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: he does the math ----------------
const Math1: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650}><Ranking shown={[1, 1, 1]} values={[1, 1, 1]} hot={0}/></At>
      <Say p={sp(f, ln(124), bounce)} who="him" text="“Okay. That's actually fair.”" y={1100} size={40}/>
      <Pair y={1330} h={340} him={f >= ln(124) ? 'happy' : 'confused'} her="happy" from={S7 + 4} changedAt={ln(124)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 8: one ask: send it before booking ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650}><Ranking shown={[1, 1, 1]} values={[1, 1, 1]} hot={0}/></At>
      <Center y={1110}><Tag p={sp(f, ln(130), bounce)} t="Send this to your partner" size={36}/></Center>
      <Center y={1200}><Tag p={sp(f, ln(135), bounce)} t="before you book" orange size={36}/></Center>
      <Pair y={1330} h={330} him="happy" her="happy" from={S8 + 4}/>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2,
    opacity: interpolate(f, [S2, S2 + 8], [0, 1], CL)}}>ILLUSTRATIVE NUMBERS · TAKE-HOME PAY</div>;
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(10), 0.3], ['thud', ln(15), 0.4],
  ['whoosh', S2, 0.45], ['pop', ln(23), 0.35],
  ['whoosh', S3, 0.45], ['pop', ln(30), 0.35], ['pop', ln(32), 0.3], ['pop', ln(37), 0.3], ['pop', ln(49), 0.3], ['thud', ln(53), 0.45],
  ['whoosh', S4, 0.45], ['pop', ln(61), 0.3], ['thud', ln(64), 0.5],
  ['whoosh', S5, 0.45], ['pop', ln(74), 0.3], ['pop', ln(78), 0.3], ['pop', ln(80), 0.3], ['thud', ln(84), 0.45],
  ['whoosh', S6, 0.45], ['pop', ln(98), 0.3], ['pop', ln(107), 0.3], ['pop', ln(111), 0.3], ['pop', ln(115), 0.35],
  ['whoosh', S7, 0.4], ['pop', ln(124), 0.35],
  ['whoosh', S8, 0.4], ['pop', ln(130), 0.35], ['pop', ln(135), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C07Flights: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Intro/></Scene>
    <Scene from={S3} to={S4}><Setup/></Scene>
    <Scene from={S4} to={S5}><Half/></Scene>
    <Scene from={S5} to={S6}><Income/></Scene>
    <Scene from={S6} to={S7}><Left/></Scene>
    <Scene from={S7} to={S8}><Math1/></Scene>
    <Scene from={S8} to={END_C07} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Audio src={staticFile('c07.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C07Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 78, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>“Half each” for the flights?</div><div>She's <span style={{color: C.orange}}>$400 short</span>.</div>
    </div>
    <At y={600}><Ranking shown={[0, 1, 1]} values={[0, 1, 1]}/></At>
    <Pair y={1130} h={470} him="happy" her="worried"/>
  </AbsoluteFill>
);
