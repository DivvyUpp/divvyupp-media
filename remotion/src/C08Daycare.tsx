// Reel C08 (2026-12-06-c08-daycare): backlog #2 alternative scene, the C02 mold on the income-gap couple; shared cost = daycare.
// Our example: after their other bills he has $4,500 left, she has $1,500. Daycare $1,800 a month.
// 3) Half each: $900 each -> he keeps $3,600, she keeps $600.
// 2) By income (2/3, 1/3): $1,200 / $600 -> he keeps $3,300, she keeps $900.
// 1) By what's left ($4,500 : $1,500 = 3 : 1): $1,350 / $450 -> he keeps $3,150, she keeps $1,050; both keep 70%.
// The ranking is our opinion.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline} from './reelkit';
import wordsJson from './words_c08.json';
import {makeWords, makeLines, makeHL, clock, Duo, Pair, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT, usd,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c08.json
const W = makeWords(RAW, [[1, 2, '$1,800'], [16, 17, '$600'], [32, 33, '$4,500'], [37, 38, '$1,500.'], [46, 47, '$3,600.'],
  [50, 51, '$600.'], [55, 56, '$1,200'], [58, 59, '$600.'], [64, 65, '$900.'], [82, 82, '$1,350'], [84, 84, '$450.'], [87, 88, '70%.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$1,800', 'pickup,', '$600', 'fair.', '$4,500', '$1,500.', 'worst:', '$3,600.', '$600.', 'income.', '$900.',
  '$1,350', '$450.', '70%.', 'partner']);
const {at, ln, end} = clock(RAW);
export const END_C08 = end + 60;   // hold the finished ranking 2 extra seconds for a screenshot
const S2 = at(19) - 6, S3 = at(28) - 6, S4 = at(39) - 6, S5 = at(52) - 6, S6 = at(66) - 6, S8 = at(89) - 6;
const BAR = CW - 52;

// ---------------- the ranking card (worst at the bottom) ----------------
type Rank = {n: number; label: string; keeps: string};
const RANKS: Rank[] = [
  {n: 1, label: "By what's left", keeps: 'He pays $1,350 · She pays $450'},
  {n: 2, label: 'By income', keeps: 'She keeps $900'},
  {n: 3, label: 'Half each', keeps: 'She keeps $600'},
];
const Ranking: React.FC<{shown: number[]; values: number[]; slots?: number[]; hot?: number}> = ({shown, values, slots = [1, 1, 1], hot = -1}) => (
  <Box w={CW} style={{padding: '24px 26px 18px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4}}>
      <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>3 ways to split $1,800</div>
      <div style={{fontSize: 32, fontWeight: 600, color: GREY}}>our ranking</div>
    </div>
    {RANKS.map((r, i) => {
      const s = Math.min(slots[i] ?? 1, 1), on = shown[i] ?? 0, v = values[i] ?? 0, isHot = hot === i;
      return (
        <div key={r.n} style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 20, padding: '14px 0', minHeight: 96, boxSizing: 'border-box',
          borderTop: i ? `2px solid ${DIV}` : 'none', opacity: s, transform: `translateX(${(1 - s) * 50}px)`}}>
          {isHot && <div style={{position: 'absolute', left: -26, top: 10, bottom: 10, width: 6, borderRadius: 3, background: C.orange}}/>}
          <div style={{width: 52, height: 52, borderRadius: 26, flexShrink: 0, background: on ? (r.n === 1 ? C.orange : C.ink) : WHITE, color: on ? WHITE : SOFT,
            border: on ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 32, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{r.n}</div>
          <div style={{flex: 1, minWidth: 0}}>
            {on ? <>
              <div style={{fontSize: 38, fontWeight: 700, color: C.ink, letterSpacing: -0.6}}>{r.label}
                {r.n === 3 && <span style={{marginLeft: 14, fontSize: 24, fontWeight: 700, color: WHITE, background: C.ink, borderRadius: 999, padding: '3px 14px', verticalAlign: 'middle'}}>worst</span>}</div>
              {v > 0 && <div style={{fontSize: 32, fontWeight: 600, color: r.n === 1 ? C.orange : GREY, opacity: Math.min(v * 1.6, 1)}}>{r.keeps}</div>}
            </> : <div style={{fontSize: 34, fontWeight: 600, color: SOFT}}>?</div>}
          </div>
        </div>
      );
    })}
  </Box>
);

// ---------------- one person's share of the flights, against what they have left after bills (true scale) ----------------
const SCALE = BAR / 4500;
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
            fontSize: 32, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden'}}>{inside > 190 && pPay > 0.6 ? `daycare ${usd(pay)}` : ''}</div>
        </div>
        {short && <div style={{position: 'absolute', left: fw + 4, top: 0, height: 44, width: over, borderRadius: 14, background: C.orange,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 700, color: WHITE, whiteSpace: 'nowrap', overflow: 'hidden'}}>
          {over > 150 && pPay > 0.6 ? `short ${res}` : ''}</div>}
      </div>
    </div>
  );
};
const RankHead: React.FC<{n: number; t: string; sub: string}> = ({n, t, sub}) => (
  <>
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 52, height: 52, borderRadius: 26, background: n === 1 ? C.orange : C.ink, color: WHITE, fontSize: 32, fontWeight: 800,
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

// ---------------- scene 1: daycare $1,800; "Half each," he says; she does every pickup ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, -2, bounce), say = sp(f, ln(5) - 4, bounce), him = sp(f, -4, bounce), her = sp(f, -2, bounce), pick = sp(f, ln(10), bounce);
  return (
    <AbsoluteFill>
      <Say p={say} who="him" text="“Half each.”" y={650}/>
      <div style={{position: 'absolute', top: 690, left: GRID.l, width: CW, display: 'flex', justifyContent: 'flex-end'}}>
        <div style={{background: WHITE, borderRadius: 24, padding: '14px 26px', textAlign: 'right', boxShadow: '0 10px 26px rgba(60,30,10,0.12)', opacity: Math.min(card * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(card, 1.08)})`, transformOrigin: 'right top'}}>
          <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>Daycare, every month</div>
          <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: C.ink}}>$1,800</div>
        </div>
      </div>
      <Float amp={5} period={80}><Duo him="happy" her={f >= ln(16) ? 'worried' : 'neutral'} changedAt={ln(16)}/></Float>
      <Under x={540 - 40 - hw / 2} y={1380}><Tag p={him} t="$3,600 left" size={36}/></Under>
      <Under x={540 + 40 + hw / 2} y={1380}><Tag p={her} t="$600 left" orange size={36}/></Under>
      <Under x={540 + 40 + hw / 2} y={1460}><Tag p={pick} t="every pickup" size={30}/></Under>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: three ways; only one is fair ----------------
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft), slots = [0, 1, 2].map(i => sp(f, S2 + 6 + (2 - i) * 4, soft));
  return (
    <AbsoluteFill>
      <At y={650} p={card}><Ranking shown={[0, 0, 0]} values={[0, 0, 0]} slots={slots}/></At>
      <Center y={1100}><Tag p={sp(f, ln(24), bounce)} t="Only one is fair to both" orange size={36}/></Center>
      <Pair y={1290} h={360} him="neutral" her="worried" from={S2 + 4}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: after their other bills: $4,500 and $1,500 (true scale) ----------------
const Free: React.FC<{who: string; free: number; p: number; pNum: number; alarm?: boolean}> = ({who, free, p, pNum, alarm}) => (
  <div style={{opacity: Math.min(p * 1.5, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
      <div style={{fontSize: 34, fontWeight: 700, color: C.ink}}>{who} has left</div>
      <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: alarm ? C.orange : C.ink, opacity: Math.min(pNum * 1.6, 1),
        transform: `scale(${0.85 + 0.15 * Math.min(pNum, 1.05)})`, transformOrigin: 'right bottom'}}>{usd(free)}</div>
    </div>
    <div style={{height: 44, marginTop: 10, width: free * SCALE * Math.min(p * 1.2, 1), borderRadius: 14, background: alarm ? C.orange : C.ink}}/>
  </div>
);
const Setup: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, S3 + 8, soft), b = sp(f, S3 + 14, soft);
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px 26px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -0.8, color: C.ink}}>After their other bills</div>
        </div>
        <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 6}}>Daycare $1,800 a month comes next</div>
        <div style={{height: 2, background: DIV, margin: '16px 0 18px'}}/>
        <Free who="He" free={4500} p={a} pNum={sp(f, ln(32), bounce)}/>
        <div style={{height: 26}}/>
        <Free who="She" free={1500} p={b} pNum={sp(f, ln(37), bounce)} alarm/>
      </Box></At>
      <Pair y={1330} h={340} him="neutral" her="worried" from={S3 + 4}/>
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
      <Share who="He" free={4500} pay={he} pIn={1} pPay={ph} pRes={sp(f, resAt[0], bounce)}/>
      <div style={{height: 26}}/>
      <Share who="She" free={1500} pay={she} pIn={1} pPay={ps} pRes={sp(f, resAt[1], bounce)}/>
    </Box></At>
  );
};
const Half: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Split n={3} t="Half each" sub="Daycare $1,800 · $900 each" subAt={S4 + 4} he={900} she={900} heAt={ln(42)} sheAt={ln(42) + 6} resAt={[ln(46), ln(50)]}/>
      <Pair y={1330} h={340} him="happy" her={f >= ln(50) ? 'sad' : 'worried'} from={S4 + 4} changedAt={ln(50)}/>
    </AbsoluteFill>
  );
};
const Income: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Split n={2} t="By income" sub="He earns 2/3 of their pay, so he pays 2/3" subAt={ln(53)} he={1200} she={600} heAt={ln(55)} sheAt={ln(58)} resAt={[ln(57), ln(64)]}/>
      <Center y={1200}><Tag p={sp(f, ln(63), bounce)} t="She still keeps only $900" orange size={32}/></Center>
      <Pair y={1330} h={340} him="neutral" her={f >= ln(63) ? 'frustrated' : 'neutral'} from={S5 + 4} changedAt={ln(63)}/>
    </AbsoluteFill>
  );
};
const Left: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Split n={1} t="By what's left" sub="He has 3× what she has left, so he pays 3×" subAt={ln(70)} he={1350} she={450} heAt={ln(82)} sheAt={ln(84)} resAt={[ln(83), ln(85)]}/>
      <Center y={1200}><Tag p={sp(f, ln(86), bounce)} t="Both keep 70% of what's left" orange size={34}/></Center>
      <Pair y={1330} h={340} him="happy" her={f >= ln(84) ? 'happy' : 'neutral'} from={S6 + 4} changedAt={ln(84)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: one ask: send it before the next daycare bill ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650}><Ranking shown={[1, 1, 1]} values={[1, 1, 1]} hot={0}/></At>
      <Center y={1110}><Tag p={sp(f, ln(89), bounce)} t="Send this to your partner" size={36}/></Center>
      <Center y={1200}><Tag p={sp(f, ln(94), bounce)} t="before the next daycare bill" orange size={36}/></Center>
      <Pair y={1330} h={330} him="happy" her="happy" from={S8 + 4}/>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 32, fontWeight: 800, color: GREY, letterSpacing: 1.2,
    opacity: interpolate(f, [S2, S2 + 8], [0, 1], CL)}}>EACH MONTH</div>;
};

const SFX: [string, number, number][] = ([
  ['pop', 4, 0.3], ['pop', ln(5), 0.3], ['pop', ln(10), 0.3], ['thud', ln(16), 0.4],
  ['whoosh', S2, 0.45], ['pop', ln(24), 0.35],
  ['whoosh', S3, 0.45], ['pop', ln(32), 0.3], ['thud', ln(37), 0.4],
  ['whoosh', S4, 0.45], ['pop', ln(42), 0.3], ['thud', ln(50), 0.5],
  ['whoosh', S5, 0.45], ['pop', ln(55), 0.3], ['pop', ln(58), 0.3], ['thud', ln(63), 0.45],
  ['whoosh', S6, 0.45], ['pop', ln(82), 0.3], ['pop', ln(84), 0.3], ['pop', ln(86), 0.35],
  ['whoosh', S8, 0.4], ['pop', ln(89), 0.35], ['pop', ln(94), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C08Daycare: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Intro/></Scene>
    <Scene from={S3} to={S4}><Setup/></Scene>
    <Scene from={S4} to={S5}><Half/></Scene>
    <Scene from={S5} to={S6}><Income/></Scene>
    <Scene from={S6} to={S8}><Left/></Scene>
    <Scene from={S8} to={END_C08} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Audio src={staticFile('c08.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C08Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 78, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>“Half each” for daycare?</div><div>She keeps <span style={{color: C.orange}}>$600</span>.</div>
    </div>
    <At y={600}><Ranking shown={[0, 1, 1]} values={[0, 1, 1]}/></At>
    <Pair y={1130} h={470} him="happy" her="worried"/>
  </AbsoluteFill>
);
