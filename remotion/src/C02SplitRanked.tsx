// Artifact Reel C02 (2026-12-02-c02-split-ranked): the Fair Split sequel, "worst to best" (Srini approved the script 2026-12-02).
// Same illustrative couple as C01: take-home $7,000 and $3,500, shared bills $6,000.
// 3) 50/50: each pays $3,000; keeps $4,000 / $500. 2) By income (2/3, 1/3): pays $4,000 / $2,000; keeps $3,000 / $1,500.
// 1) Equal free money: $10,500 - $6,000 = $4,500, so $2,250 each; he pays $4,750, she pays $1,250. The ranking is our opinion.
// v3: each then saves $1,000, puts $1,000 toward groceries and gas, keeps $250 fun money (C01's plan; bills are rent, utilities, insurance).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline} from './reelkit';
import wordsJson from './words_c02.json';
import {makeWords, makeLines, makeHL, clock, Duo, Pair, Say, Scene, Tag, Center, At, CW, SHADOW, WHITE, GREY, DIV, SOFT, usd,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c02.json
const W = makeWords(RAW, [[2, 3, '$500'], [37, 37, '50/50.'], [41, 42, '$7,000.'], [46, 47, '$3,500.'], [50, 51, '$6,000.'], [56, 57, '$4,000.'],
  [60, 61, '$500.'], [69, 69, '2/3,'], [70, 71, '$4,000.'], [74, 75, '$2,000.'], [78, 79, '$3,000,'], [82, 83, '$1,500.'],
  [102, 105, '$10,500.'], [108, 109, '$6,000.'], [111, 112, '$4,500'], [117, 118, '$2,250'], [123, 124, '$4,750'], [130, 131, '$1,250.'],
  [134, 135, '$1,000,'], [137, 138, '$1,000'], [145, 145, '$250']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$500', 'nothing.', 'everything', 'worst:', '50/50.', '$4,000.', '$500.', '2/3,', '$2,000.', '$3,000,', '$1,500.', 'Fairer.',
  'twice', 'equal', '$10,500.', '$6,000.', '$4,500', '$2,250', '$4,750', '$1,250.', 'saves', '$1,000,', '$1,000', '$250', 'fun', 'partner.', 'fair?']);
const {at, ln, end} = clock(RAW);
export const END_C02 = end + 60;   // hold the finished ranking 2 extra seconds for a screenshot
const S2 = at(28) - 6, S3 = at(38) - 6, S4 = at(62) - 6, S5 = at(93) - 6, S6 = at(132) - 6, S7 = at(149) - 6;
const BAR = CW - 52;

// ---------------- the ranking card (worst at the bottom, filled bottom-up) ----------------
type Rank = {n: number; label: string; keeps: string};
const RANKS: Rank[] = [
  {n: 1, label: 'Equal free money', keeps: 'Each keeps $2,250 · saves $1,000'},
  {n: 2, label: 'Split by income', keeps: 'He keeps $3,000 · She keeps $1,500'},
  {n: 3, label: 'Fifty-fifty', keeps: 'He keeps $4,000 · She keeps $500'},
];
const Ranking: React.FC<{shown: number[]; values: number[]; slots?: number[]; hot?: number}> = ({shown, values, slots = [1, 1, 1], hot = -1}) => (
  <Box w={CW} style={{padding: '24px 26px 18px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4}}>
      <div style={{fontSize: 46, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>3 ways to split money</div>
      <div style={{fontSize: 26, fontWeight: 600, color: GREY}}>our ranking</div>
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

// ---------------- one person's month: take-home bar, the bills part in grey, what's kept ----------------
const Month: React.FC<{who: string; pay: number; bill: number; pIn: number; pBill: number; pLeft: number; alarm?: boolean}> = ({who, pay, bill, pIn, pBill, pLeft, alarm}) => {
  const full = BAR * pay / 7000, b = BAR * bill / 7000;
  return (
    <div style={{opacity: Math.min(pIn * 1.5, 1), transform: `translateY(${(1 - Math.min(pIn, 1)) * 40}px)`}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
        <div><div style={{fontSize: 26, fontWeight: 600, color: GREY}}>{who} takes home</div>
          <div style={{fontSize: 44, fontWeight: 700, letterSpacing: -1, color: C.ink}}>{usd(pay)}</div></div>
        <div style={{textAlign: 'right', opacity: Math.min(pLeft * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(pLeft, 1.05)})`, transformOrigin: 'right bottom'}}>
          <div style={{fontSize: 26, fontWeight: 600, color: GREY}}>keeps</div>
          <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: alarm ? C.orange : C.ink}}>{usd(pay - bill)}</div></div>
      </div>
      <div style={{position: 'relative', height: 44, marginTop: 10, width: full * Math.min(pIn * 1.2, 1), borderRadius: 14, background: alarm ? C.orange : C.ink, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: b * Math.min(pBill, 1), background: C.muted, display: 'flex', alignItems: 'center', paddingLeft: 14,
          boxSizing: 'border-box', fontSize: 26, fontWeight: 600, color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden'}}>{pBill > 0.6 ? `${usd(bill)} bills` : ''}</div>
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
    <div style={{fontSize: 26, fontWeight: 500, color: GREY, marginTop: 6}}>{sub}</div>
    <div style={{height: 2, background: DIV, margin: '16px 0 18px'}}/>
  </>
);
// a tag under one of the two people in the opening (centre of his or her figure)
const hw = 470 * 600 / 810;
const Under: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => (
  <div style={{position: 'absolute', top: y, left: x - 220, width: 440, display: 'flex', justifyContent: 'center'}}>{children}</div>
);

// ---------------- scene 1: "It's only five hundred each" ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const say = sp(f, -4, bounce), him = sp(f, ln(13), bounce), her = sp(f, ln(17), bounce);
  return (
    <AbsoluteFill>
      <Say p={say} who="him" text="“It's only $500 each.”" y={650}/>
      <div style={{position: 'absolute', top: 800, left: GRID.l, width: CW, display: 'flex', justifyContent: 'flex-start', paddingLeft: 32, boxSizing: 'border-box', opacity: Math.min(sp(f, ln(9), soft) * 1.6, 1)}}>
        <span style={{fontSize: 30, fontWeight: 700, color: GREY}}>about the weekend away</span></div>
      <Float amp={5} period={80}><Duo him="happy" her={f >= ln(17) ? 'worried' : 'neutral'} changedAt={ln(17)}/></Float>
      <Under x={540 - 40 - hw / 2} y={1380}><Tag p={him} t="Nothing" size={36}/></Under>
      <Under x={540 + 40 + hw / 2} y={1380}><Tag p={her} t="All she has left" orange size={36}/></Under>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: three ways; number three is fifty-fifty ----------------
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft), slots = [0, 1, 2].map(i => sp(f, S2 + 6 + (2 - i) * 4, soft));
  return (
    <AbsoluteFill>
      <At y={650} p={card}><Ranking shown={[0, 0, f >= ln(37) ? 1 : 0]} values={[0, 0, 0]} slots={slots} hot={f >= ln(33) ? 2 : -1}/></At>
      <Pair y={1290} h={360} him="neutral" her="neutral" from={S2 + 4}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: fifty-fifty: she keeps $500 ----------------
const FiftyFifty: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, ln(38), soft), b = sp(f, ln(43), soft);
  const bills = interpolate(f, [ln(52), ln(52) + 12], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px 26px'}}>
        <RankHead n={3} t="Fifty-fifty" sub={f >= ln(48) ? 'Bills $6,000 · $3,000 each' : ' '}/>
        <Month who="He" pay={7000} bill={3000} pIn={a} pBill={bills} pLeft={sp(f, ln(56), bounce)}/>
        <div style={{height: 26}}/>
        <Month who="She" pay={3500} bill={3000} pIn={b} pBill={bills} pLeft={sp(f, ln(60), bounce)} alarm/>
      </Box></At>
      <Pair y={1330} h={340} him={f >= ln(56) ? 'happy' : 'neutral'} her={f >= ln(60) ? 'sad' : 'neutral'} from={S3 + 4} changedAt={ln(60)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: split by income: fairer, but he has twice the free money ----------------
const ByIncome: React.FC = () => {
  const f = useCurrentFrame();
  const hb = interpolate(f, [ln(68), ln(68) + 12], [0, 1], {...CL, easing: ease}), sb = interpolate(f, [ln(72), ln(72) + 12], [0, 1], {...CL, easing: ease});
  const fairer = sp(f, ln(84), bounce), twice = sp(f, ln(89), bounce);
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px 26px'}}>
        <RankHead n={2} t="Split by income" sub="Bills $6,000 · He pays 2/3 · She pays 1/3"/>
        <Month who="He" pay={7000} bill={4000} pIn={1} pBill={hb} pLeft={sp(f, ln(76), bounce)}/>
        <div style={{height: 26}}/>
        <Month who="She" pay={3500} bill={2000} pIn={1} pBill={sb} pLeft={sp(f, ln(80), bounce)}/>
      </Box></At>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1215, display: 'flex', justifyContent: 'space-between'}}>
        <Tag p={fairer} t="Fairer" size={34}/><Tag p={twice} t="He has 2× the free money" orange size={34}/>
      </div>
      <Pair y={1330} h={340} him="neutral" her={f >= ln(89) ? 'confused' : f >= ln(84) ? 'happy' : 'neutral'} from={S4 + 4} changedAt={ln(84)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: equal free money: pool, pay the bills, split what's left ----------------
const Seg: React.FC<{w: number; bg: string; color: string; t: string; o?: number}> = ({w, bg, color, t, o = 1}) => (
  <div style={{width: w, height: 56, background: bg, color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 700,
    whiteSpace: 'nowrap', overflow: 'hidden', opacity: o}}>{t}</div>
);
const Pays: React.FC<{p: number; who: string; pays: number}> = ({p, who, pays}) => (
  <div style={{flex: 1, background: WHITE, borderRadius: 24, padding: '14px 24px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <div style={{fontSize: 26, fontWeight: 600, color: GREY}}>{who} pays</div>
    <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: C.ink}}>{usd(pays)}</div>
    <div style={{fontSize: 26, fontWeight: 600, color: C.orange}}>keeps $2,250</div>
  </div>
);
const Equal: React.FC = () => {
  const f = useCurrentFrame();
  const pool = sp(f, ln(102), soft), bills = interpolate(f, [ln(108), ln(108) + 12], [0, 1], {...CL, easing: ease});
  const left = sp(f, ln(111), bounce), split = interpolate(f, [ln(117), ln(117) + 10], [0, 1], {...CL, easing: ease});
  const bw = BAR * 6000 / 10500, lw = BAR - bw;
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px 26px'}}>
        <RankHead n={1} t="Equal free money" sub="Bills come out first. What's left is split evenly."/>
        <div style={{opacity: Math.min(pool * 1.5, 1)}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <span style={{fontSize: 26, fontWeight: 600, color: GREY}}>Together they take home</span>
            <span style={{fontSize: 44, fontWeight: 700, letterSpacing: -1, color: C.ink}}>$10,500</span></div>
          <div style={{display: 'flex', marginTop: 10, borderRadius: 14, overflow: 'hidden', width: BAR * Math.min(pool * 1.2, 1), background: C.ink}}>
            <Seg w={bw * bills} bg={C.muted} color={C.ink} t={bills > 0.6 ? '$6,000 bills' : ''}/>
            {split < 0.5
              ? <Seg w={BAR - bw * bills} bg={C.ink} color={WHITE} t={left > 0.3 ? '$4,500 left' : ''}/>
              : <><Seg w={lw / 2} bg={C.ink} color={WHITE} t="He $2,250"/><div style={{width: 4, background: WHITE}}/><Seg w={lw / 2 - 4} bg={C.orange} color={WHITE} t="She $2,250"/></>}
          </div>
        </div>
      </Box></At>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1090, display: 'flex', gap: 20}}>
        <Pays p={sp(f, ln(121), bounce)} who="He" pays={4750}/><Pays p={sp(f, ln(128), bounce)} who="She" pays={1250}/>
      </div>
      <Pair y={1330} h={340} him="neutral" her={f >= ln(117) ? 'happy' : 'neutral'} from={S5 + 4} changedAt={ln(117)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: what each of them does with the $2,250 (same plan as C01) ----------------
const Cell: React.FC<{p: number; a: string; v: string; sub: string; first?: boolean; orange?: boolean}> = ({p, a, v, sub, first, orange}) => (
  <div style={{flex: 1, paddingLeft: first ? 0 : 18, marginLeft: first ? 0 : 18, borderLeft: first ? 'none' : '2px solid rgba(255,255,255,0.16)',
    opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 30}px)`}}>
    <div style={{fontSize: 28, fontWeight: 600, color: '#CFC6BC'}}>{a}</div>
    <div style={{fontSize: 56, fontWeight: 700, letterSpacing: -1.5, color: orange ? C.orange : WHITE}}>{v}</div>
    <div style={{fontSize: 26, fontWeight: 500, color: '#CFC6BC'}}>{sub}</div>
  </div>
);
const Plan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px 26px'}}>
        <RankHead n={1} t="Equal free money" sub="What each of them does with it, every month"/>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={{fontSize: 34, fontWeight: 600, color: C.ink}}>Each keeps</span>
          <span style={{fontSize: 56, fontWeight: 700, letterSpacing: -1.5, color: C.orange}}>$2,250</span></div>
        <div style={{display: 'flex', marginTop: 16, padding: '18px 22px', borderRadius: 20, background: C.ink}}>
          <Cell p={sp(f, ln(133), bounce)} a="Saves" v="$1,000" sub="shared goal" orange first/>
          <Cell p={sp(f, ln(136), bounce)} a="Living costs" v="$1,000" sub="groceries, gas"/>
          <Cell p={sp(f, ln(144), bounce)} a="Fun money" v="$250" sub="no questions"/>
        </div>
      </Box></At>
      <Pair y={1300} h={360} him="happy" her="happy" from={S6 + 4}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: the full ranking, held for a screenshot; one ask: send it ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650}><Ranking shown={[1, 1, 1]} values={[1, 1, 1]} hot={0}/></At>
      <Center y={1150}><Tag p={sp(f, ln(149), bounce)} t="Send this to your partner" size={36}/></Center>
      <Center y={1240}><Tag p={sp(f, ln(156), bounce)} t="Which one is fair?" orange size={36}/></Center>
      <Pair y={1340} h={320} him="happy" her="happy" from={S7 + 4}/>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2,
    opacity: interpolate(f, [S2, S2 + 8], [0, 1], CL)}}>ILLUSTRATIVE NUMBERS · TAKE-HOME PAY</div>;
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(13), 0.3], ['thud', ln(17), 0.4],
  ['whoosh', S2, 0.45], ['thud', ln(37), 0.4],
  ['whoosh', S3, 0.45], ['pop', ln(38), 0.3], ['pop', ln(43), 0.3], ['pop', ln(56), 0.3], ['thud', ln(60), 0.5],
  ['whoosh', S4, 0.45], ['pop', ln(76), 0.3], ['pop', ln(80), 0.3], ['pop', ln(84), 0.35], ['thud', ln(89), 0.4],
  ['whoosh', S5, 0.45], ['pop', ln(102), 0.3], ['pop', ln(111), 0.35], ['thud', ln(117), 0.45], ['pop', ln(121), 0.3], ['pop', ln(128), 0.3],
  ['whoosh', S6, 0.4], ['pop', ln(133), 0.35], ['pop', ln(136), 0.3], ['pop', ln(144), 0.3],
  ['whoosh', S7, 0.4], ['pop', ln(149), 0.35], ['pop', ln(156), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C02SplitRanked: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Intro/></Scene>
    <Scene from={S3} to={S4}><FiftyFifty/></Scene>
    <Scene from={S4} to={S5}><ByIncome/></Scene>
    <Scene from={S5} to={S6}><Equal/></Scene>
    <Scene from={S6} to={S7}><Plan/></Scene>
    <Scene from={S7} to={END_C02} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Audio src={staticFile('c02.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C02Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 80, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>3 ways couples split money.</div><div>Which one is <span style={{color: C.orange}}>fair</span>?</div>
    </div>
    <At y={560}><Ranking shown={[0, 1, 1]} values={[0, 1, 1]}/></At>
    <Pair y={1130} h={520} him="happy" her="worried"/>
  </AbsoluteFill>
);
