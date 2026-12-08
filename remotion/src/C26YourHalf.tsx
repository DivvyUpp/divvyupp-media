// Reel C26 (2026-12-08-c26-your-half): backlog #16, the higher earner's minimizing line as the opening; C02 mold on the
// income-gap couple; shared cost = groceries. Our example: after their other bills he has $4,500 left, she has $1,500.
// Groceries $1,200 a month.
// 3) Half each: $600 each -> he keeps $3,900, she keeps $900.
// 2) By income (2/3, 1/3): $800 / $400 -> he keeps $3,700, she keeps $1,100.
// 1) By what's left ($4,500 : $1,500 = 3 : 1): $900 / $300 -> he keeps $3,600, she keeps $1,200; both keep 80%.
// The ranking is our opinion.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline} from './reelkit';
import wordsJson from './words_c26.json';
import {makeWords, makeLines, makeHL, clock, Duo, Pair, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT, usd,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c26.json
const W = makeWords(RAW, [[9, 10, '$1,200.'], [36, 37, '$4,500'], [41, 42, '$1,500.'], [50, 51, '$900.'], [61, 62, '$1,100.'], [81, 82, '80%.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['half,"', '$1,200.', 'quiet.', 'worst', '$4,500', '$1,500.', 'worst:', '$900.', 'income.', '$1,100.', '80%.', 'fair."', 'partner']);
const {at, ln, end} = clock(RAW);
export const END_C26 = end + 60;   // hold the finished ranking 2 extra seconds for a screenshot
const S2 = at(19) - 6, S3 = at(30) - 6, S4 = at(43) - 6, S5 = at(52) - 6, S6 = at(63) - 6, S7 = at(83) - 6, S8 = at(92) - 6;
const BAR = CW - 52;

// ---------------- the ranking card (worst at the bottom) ----------------
type Rank = {n: number; label: string; keeps: string};
const RANKS: Rank[] = [
  {n: 1, label: "By what's left", keeps: 'He pays $900 · She pays $300'},
  {n: 2, label: 'By income', keeps: 'She keeps $1,100'},
  {n: 3, label: 'Half each', keeps: 'She keeps $900'},
];
const Ranking: React.FC<{shown: number[]; values: number[]; slots?: number[]; hot?: number}> = ({shown, values, slots = [1, 1, 1], hot = -1}) => (
  <Box w={CW} style={{padding: '24px 26px 18px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4}}>
      <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>3 ways to split $1,200</div>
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

// ---------------- one person's share of the groceries, against what they have left after bills (true scale) ----------------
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
            fontSize: 32, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden'}}>{inside > 190 && pPay > 0.6 ? `groceries ${usd(pay)}` : ''}</div>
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

// ---------------- scene 1: "Just send me your half," he says; groceries $1,200; she opens her bank app ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const say = sp(f, -4, bounce), card = sp(f, 6, bounce), him = sp(f, ln(5), bounce), her = sp(f, ln(5) + 6, bounce), app = sp(f, ln(14), bounce);
  return (
    <AbsoluteFill>
      <Say p={say} who="him" text="“Just send me your half.”" y={650}/>
      <div style={{position: 'absolute', top: 790, left: GRID.l, width: CW, display: 'flex', justifyContent: 'flex-end'}}>
        <div style={{background: WHITE, borderRadius: 24, padding: '14px 26px', textAlign: 'right', boxShadow: '0 10px 26px rgba(60,30,10,0.12)', opacity: Math.min(card * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(card, 1.08)})`, transformOrigin: 'right top'}}>
          <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>Groceries, this month</div>
          <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: C.ink}}>$1,200</div>
        </div>
      </div>
      <Float amp={5} period={80}><Duo him="happy" her={f >= ln(18) ? 'worried' : 'neutral'} changedAt={ln(18)}/></Float>
      <Under x={540 - 40 - hw / 2} y={1380}><Tag p={him} t="$600 · fine" size={36}/></Under>
      <Under x={540 + 40 + hw / 2} y={1380}><Tag p={her} t="$600 · ?" orange size={36}/></Under>
      <Under x={540 + 40 + hw / 2} y={1460}><Tag p={app} t="checks her bank app" size={30}/></Under>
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
      <Center y={1100}><Tag p={sp(f, ln(26), bounce)} t="Most couples pick the worst one" orange size={36}/></Center>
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
        <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 6}}>Groceries $1,200 a month come next</div>
        <div style={{height: 2, background: DIV, margin: '16px 0 18px'}}/>
        <Free who="He" free={4500} p={a} pNum={sp(f, ln(36), bounce)}/>
        <div style={{height: 26}}/>
        <Free who="She" free={1500} p={b} pNum={sp(f, ln(41), bounce)} alarm/>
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
      <Split n={3} t="Half each" sub="Groceries $1,200 · $600 each" subAt={S4 + 4} he={600} she={600} heAt={ln(46)} sheAt={ln(46) + 6} resAt={[ln(48) - 4, ln(50)]}/>
      <Pair y={1330} h={340} him="happy" her={f >= ln(50) ? 'sad' : 'worried'} from={S4 + 4} changedAt={ln(50)}/>
    </AbsoluteFill>
  );
};
const Income: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Split n={2} t="By income" sub="He earns 2/3 of their pay, so he pays 2/3" subAt={ln(53)} he={800} she={400} heAt={ln(54)} sheAt={ln(54) + 8} resAt={[ln(55), ln(61)]}/>
      <Center y={1200}><Tag p={sp(f, ln(60), bounce)} t="She still keeps only $1,100" orange size={32}/></Center>
      <Pair y={1330} h={340} him="neutral" her={f >= ln(60) ? 'frustrated' : 'neutral'} from={S5 + 4} changedAt={ln(60)}/>
    </AbsoluteFill>
  );
};
const Left: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Split n={1} t="By what's left" sub="He has 3× what she has left, so he pays 3×" subAt={ln(67)} he={900} she={300} heAt={ln(75)} sheAt={ln(76) + 4} resAt={[ln(77), ln(79)]}/>
      <Center y={1200}><Tag p={sp(f, ln(81), bounce)} t="Both keep 80% of what's left" orange size={34}/></Center>
      <Pair y={1330} h={340} him="happy" her={f >= ln(79) ? 'happy' : 'neutral'} from={S6 + 4} changedAt={ln(79)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: she shows him; "Okay. That's actually fair." ----------------
const Agree: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650}><Ranking shown={[1, 1, 1]} values={[1, 1, 1]} hot={0}/></At>
      <Say p={sp(f, ln(88), bounce)} who="him" text="“Okay. That's actually fair.”" y={1150} size={40}/>
      <Pair y={1330} h={330} him={f >= ln(88) ? 'happy' : 'neutral'} her="happy" from={S7 + 4} changedAt={ln(88)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 8: one ask: send it before the next grocery run ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650}><Ranking shown={[1, 1, 1]} values={[1, 1, 1]} hot={0}/></At>
      <Center y={1110}><Tag p={sp(f, ln(92), bounce)} t="Send this to your partner" size={36}/></Center>
      <Center y={1200}><Tag p={sp(f, ln(97), bounce)} t="before the next grocery run" orange size={36}/></Center>
      <Pair y={1330} h={330} him="happy" her="happy" from={S8 + 4}/>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 32, fontWeight: 800, color: GREY, letterSpacing: 1.2,
    opacity: interpolate(f, [S2, S2 + 8], [0, 1], CL)}}>EACH MONTH · ILLUSTRATIVE</div>;
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ["pop", 6, 0.3], ["pop", ln(5), 0.3], ['pop', ln(14), 0.3], ['thud', ln(18), 0.4],
  ['whoosh', S2, 0.45], ['pop', ln(26), 0.35],
  ['whoosh', S3, 0.45], ['pop', ln(36), 0.3], ['thud', ln(41), 0.4],
  ['whoosh', S4, 0.45], ['pop', ln(46), 0.3], ['thud', ln(50), 0.5],
  ['whoosh', S5, 0.45], ['pop', ln(54), 0.3], ['thud', ln(60), 0.45],
  ['whoosh', S6, 0.45], ['pop', ln(75), 0.3], ['pop', ln(77), 0.3], ['pop', ln(81), 0.35],
  ['whoosh', S7, 0.4], ['pop', ln(88), 0.35],
  ['whoosh', S8, 0.4], ['pop', ln(92), 0.35], ['pop', ln(97), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C26YourHalf: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Intro/></Scene>
    <Scene from={S3} to={S4}><Setup/></Scene>
    <Scene from={S4} to={S5}><Half/></Scene>
    <Scene from={S5} to={S6}><Income/></Scene>
    <Scene from={S6} to={S7}><Left/></Scene>
    <Scene from={S7} to={S8}><Agree/></Scene>
    <Scene from={S8} to={END_C26} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Audio src={staticFile('c26.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C26Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 74, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>“Just send me your half.”</div><div>Groceries: <span style={{color: C.orange}}>$1,200</span>. Who's short?</div>
    </div>
    <At y={600}><Ranking shown={[0, 1, 1]} values={[0, 1, 1]}/></At>
    <Pair y={1130} h={470} him="happy" her="worried"/>
  </AbsoluteFill>
);
