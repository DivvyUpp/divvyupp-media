// Gate-test Reel "house ladder" (2026-11-29), polish pass 2 (Srini: no house emoji, cleaner chart, cards that fit).
// $650K, 20% down ($130K), 30-year fixed at 7.28% (Freddie Mac PMMS, Nov 19 2026): principal + interest $3,558;
// property tax at an assumed 1.1% $596; insurance assumed $150; total $4,304 a month. 30% of $150K / 12 = $3,750;
// over by $554; the bill is 30% of gross income at about $172K a year. Estimates, not a quote.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, Sequence} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Scene, Person} from './S10Person';
import {Headline, Frost, Box, Cap, Stat, Pop, Chip, ShareSheet, sp, timing, Word} from './reelkit';
import wordsJson from './words_gthl.json';

const W = wordsJson as Word[];
const {at, end} = timing(W);
export const END_HL = end;
const S2 = at(25) - 6, S3 = at(46) - 6, S4 = at(72) - 6, S5 = at(87) - 6;

const GROUPS: [number, number][] = [[0, 5], [6, 15], [16, 24], [25, 35], [36, 40], [41, 45], [46, 52], [53, 63], [64, 71], [72, 80], [81, 86], [87, 94]];
const HL = new Set([1, 2, 3, 8, 10, 11, 12, 17, 18, 21, 22, 25, 27, 28, 31, 35, 36, 37, 39, 40, 42, 43, 44, 45, 46, 47, 50, 52, 60, 61, 65, 70, 73, 76, 78, 79, 83, 85, 86, 92, 94]);

// a flat drawn house in brand colours (no emoji, no green)
const House: React.FC<{w: number; h: number}> = ({w, h}) => (
  <svg width={w} height={h} viewBox="0 0 510 220" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FCE2D4"/><stop offset="1" stopColor="#FFF4EC"/></linearGradient></defs>
    <rect width="510" height="220" fill="url(#sky)"/>
    <circle cx="420" cy="58" r="26" fill="#F6B89A"/>
    <rect x="0" y="196" width="510" height="24" fill={C.line}/>
    <rect x="318" y="44" width="22" height="40" rx="3" fill={C.ink}/>
    <rect x="168" y="96" width="184" height="102" rx="4" fill="#fff" stroke={C.ink} strokeWidth="5"/>
    <polygon points="150,102 260,34 370,102" fill={C.ink}/>
    <rect x="240" y="140" width="40" height="58" rx="4" fill={C.orange}/>
    <circle cx="272" cy="172" r="3" fill="#fff"/>
    <rect x="188" y="118" width="36" height="30" rx="3" fill="#D9E6EE" stroke={C.ink} strokeWidth="4"/>
    <rect x="296" y="118" width="36" height="30" rx="3" fill="#D9E6EE" stroke={C.ink} strokeWidth="4"/>
  </svg>
);

const Listing: React.FC<{w: number; struck?: number}> = ({w, struck = 0}) => (
  <Box w={w} style={{padding: 0}}>
    <House w={w} h={190}/>
    <div style={{padding: '14px 26px 20px', position: 'relative'}}>
      <div style={{fontSize: 66, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1}}>$650,000</div>
      <div style={{fontSize: 24, fontWeight: 700, color: C.grey}}>3 bed · 2 bath · listing</div>
      <div style={{position: 'absolute', left: 20, top: 52, height: 8, borderRadius: 4, background: C.orange, width: 340 * struck}}/>
    </div>
  </Box>
);

const Couple2: React.FC<{mood: 'happy' | 'neutral' | 'worried'; from?: number; changedAt?: number; h?: number}> = ({mood, from = 0, changedAt, h = 220}) => (
  <div style={{position: 'absolute', left: 70, top: 1630 - h, display: 'flex'}}>
    <Person who="him" mood={mood} h={h} from={from} changedAt={changedAt}/><Person who="her" mood={mood} h={h} from={from ? from + 4 : 0} changedAt={changedAt}/>
  </div>
);

// ---------------- scene 1: the hook ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const cam = interpolate(f, [0, S2], [1, 1.04], CL);
  const q = sp(f, 6, {damping: 10, stiffness: 220, mass: 0.6});
  const mo = sp(f, at(5), {damping: 11, stiffness: 220, mass: 0.6});
  const rule = sp(f, at(17) - 2, {damping: 14, stiffness: 160, mass: 0.7});
  const fill = interpolate(f, [at(21), at(24)], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 60%'}}>
      <div style={{position: 'absolute', left: 70, top: 640}}><Stat label="Household income" value="$150K" sub="a year, before tax" w={440}/></div>
      <div style={{position: 'absolute', left: 540, top: 640}}><Listing w={470}/></div>
      <Chip p={mo} t="= $12,500 a month" x={70} y={880} size={28}/>
      <Chip p={q} t="Could they afford it?" x={70} y={960} orange size={36}/>
      <Pop p={rule} x={70} y={1060}>
        <Box w={835} style={{padding: '22px 28px'}}>
          <Cap t="The 30% rule"/>
          <div style={{fontSize: 32, fontWeight: 800, marginTop: 6}}>Spend up to 30% of income on housing</div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 4}}>
            <div style={{fontSize: 60, fontWeight: 800, color: C.orange, letterSpacing: -1.5}}>$3,750</div><div style={{fontSize: 30, fontWeight: 800, color: C.grey}}>a month</div>
          </div>
          <div style={{height: 12, borderRadius: 6, background: C.line, marginTop: 14}}><div style={{height: 12, borderRadius: 6, width: `${30 * fill}%`, background: C.orange}}/></div>
        </Box>
      </Pop>
      <Couple2 mood="happy" from={1}/>
    </AbsoluteFill>
  );
};

// ---------------- scenes 2-3: the monthly bill stacks against the 30% line ----------------
const PX = 0.12, BASE = 1560, LINE_Y = BASE - 3750 * PX;
const BLOCKS = [{t: 'Principal + interest', a: 3558, c: C.ink}, {t: 'Property tax (assumed)', a: 596, c: C.orange}, {t: 'Insurance (assumed)', a: 150, c: '#F4A27E'}];
const Chart: React.FC<{f: number; starts: number[]; over: number}> = ({f, starts, over}) => {
  let y = BASE;
  const leg = (i: number) => Math.min(sp(f, starts[i], {damping: 12, stiffness: 220, mass: 0.6}), 1);
  return (<>
    {BLOCKS.map((b, i) => {
      const p = interpolate(f, [starts[i], starts[i] + 16], [0, 1], {...CL, easing: ease});
      const h = b.a * PX * p; y -= h;
      const top = i === BLOCKS.length - 1 || interpolate(f, [starts[i + 1], starts[i + 1] + 1], [1, 0], CL) > 0.5;
      return <div key={i} style={{position: 'absolute', left: 90, top: y, width: 230, height: h, background: b.c,
        borderRadius: top ? '14px 14px 0 0' : 0, borderBottomLeftRadius: i === 0 ? 14 : 0, borderBottomRightRadius: i === 0 ? 14 : 0}}/>;
    })}
    {/* the part above the line */}
    <div style={{position: 'absolute', left: 78, top: BASE - 4304 * PX - 6, width: 254, height: (4304 - 3750) * PX + 6, border: `5px solid ${C.orange}`, borderRadius: 16, opacity: over}}/>
    <div style={{position: 'absolute', left: 70, top: LINE_Y, width: 940, borderTop: `5px dashed ${C.ink}`}}/>
    <div style={{position: 'absolute', left: 360, top: LINE_Y + 14, fontFamily, fontWeight: 800, fontSize: 26, color: C.ink}}>30% line · $3,750 a month</div>
    {BLOCKS.map((b, i) => (
      <div key={i} style={{position: 'absolute', left: 360, top: LINE_Y + 70 + i * 88, display: 'flex', alignItems: 'center', gap: 18, opacity: leg(i),
        transform: `translateX(${(1 - leg(i)) * 40}px)`, fontFamily, fontWeight: 800, width: 545}}>
        <div style={{width: 26, height: 26, borderRadius: 6, background: b.c, flexShrink: 0}}/>
        <div style={{flex: 1, fontSize: 26, color: C.grey}}>{b.t}</div>
        <div style={{fontSize: 40, color: C.ink}}>+${b.a.toLocaleString('en-US')}</div>
      </div>))}
  </>);
};

const Bill: React.FC = () => {
  const f = useCurrentFrame();
  const head = sp(f, S2 + 2);
  const r = (k: number) => Math.min(sp(f, [at(25), at(27), at(29), at(31)][k], {damping: 12, stiffness: 220, mass: 0.6}), 1);
  const total = sp(f, at(43), {damping: 10, stiffness: 200, mass: 0.6});
  const toOver = interpolate(f, [S3 - 4, S3 + 6], [0, 1], {...CL, easing: ease});
  const over = interpolate(f, [at(46), at(46) + 10], [0, 1], CL);
  const inc = interpolate(f, [at(55), at(61) + 6], [150, 172], {...CL, easing: ease});
  const incP = sp(f, at(53), {damping: 12, stiffness: 160, mass: 0.7});
  const gap = sp(f, S3 - 2, {damping: 10, stiffness: 220, mass: 0.6});
  const note = sp(f, at(65), {damping: 10, stiffness: 220, mass: 0.6});
  const TERMS: [string, string][] = [['Term', '30-year fixed'], ['Down payment', '20% · $130,000'], ['Loan', '$520,000'], ['Rate', '7.28%']];
  return (
    <AbsoluteFill>
      {/* top row, part 1: loan terms + the monthly total */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - toOver}}>
        <Pop p={head} x={70} y={640}>
          <Box w={500} style={{padding: '22px 26px'}}>
            <Cap t="The loan"/>
            {TERMS.map(([k, v], i) => <div key={k} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 10, opacity: r(i), gap: 12}}>
              <div style={{fontSize: 24, fontWeight: 800, color: C.grey, whiteSpace: 'nowrap'}}>{k}</div>
              <div style={{fontSize: 30, fontWeight: 800, textAlign: 'right'}}>{v}</div></div>)}
            <div style={{fontSize: 20, fontWeight: 700, color: C.grey, textAlign: 'right', marginTop: 4, opacity: r(3)}}>Freddie Mac 30-year average, Nov 19</div>
          </Box>
        </Pop>
        <Pop p={total} x={600} y={640}><Stat label="Every month" value="$4,304" sub="before anything else" w={410} accent size={84}/></Pop>
      </div>
      {/* top row, part 2: over the line, and the income where it fits */}
      <div style={{position: 'absolute', inset: 0, opacity: toOver}}>
        <Pop p={gap} x={70} y={640}><Stat label="Over the 30% line" value="+$554" sub="every month" w={440} accent size={84}/></Pop>
        <Pop p={incP} x={540} y={640}><Stat label="Income where it's 30%" value={`$${Math.round(inc)}K`} sub="a year, before tax" w={470} size={84}/></Pop>
        <Chip p={note} t="A budgeting rule, not a lender approval" x={360} y={1500} size={24}/>
      </div>
      <Chart f={f} starts={[at(36) - 6, at(39), at(42)]} over={over}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: the math for any listing ----------------
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  const list = sp(f, S4 + 4), strike = interpolate(f, [at(74), at(76) + 6], [0, 1], {...CL, easing: ease});
  const bill = sp(f, at(78), {damping: 11, stiffness: 200, mass: 0.6});
  const card = sp(f, at(81), {damping: 14, stiffness: 150, mass: 0.8});
  const STEPS = ['Loan = price − your down payment', 'Payment at today’s 30-year rate', '+ property tax + insurance + HOA', '× 12 ÷ 0.3 = the income where it’s 30%'];
  const step = (i: number) => Math.min(sp(f, at(81) + 6 + i * 9, {damping: 12, stiffness: 220, mass: 0.6}), 1);
  const shot = sp(f, at(86), {damping: 10, stiffness: 220, mass: 0.6});
  return (
    <AbsoluteFill>
      <Pop p={list} x={70} y={640}><Listing w={470} struck={strike}/></Pop>
      <Pop p={bill} x={570} y={640}><Stat label="The real number" value="$4,304" sub="every month" w={440} accent size={84}/></Pop>
      <Pop p={card} x={70} y={1000}>
        <Box w={835} style={{padding: '24px 30px'}}>
          <Cap t="Check any listing" c={C.orange}/>
          {STEPS.map((s, i) => <div key={i} style={{display: 'flex', gap: 20, alignItems: 'center', marginTop: 18, opacity: step(i), transform: `translateX(${(1 - step(i)) * 50}px)`}}>
            <div style={{width: 52, height: 52, flexShrink: 0, borderRadius: 26, background: C.ink, color: '#fff', fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
            <div style={{fontSize: 34, fontWeight: 800}}>{s}</div></div>)}
        </Box>
      </Pop>
      <Chip p={shot} t="Screenshot this" x={70} y={1460} orange size={30}/>
    </AbsoluteFill>
  );
};

const Close: React.FC = () => (
  <AbsoluteFill>
    <ShareSheet start={S5 + 4} tap={at(94) + 4} title="Could $150K afford a $650K house?" sub="$4,304 a month vs $3,750"
      thumbTop="$650K" thumbBottom="$4,304" who="Whoever keeps sending you listings" whoSub="house hunting" initials="MK"/>
    <Couple2 mood="happy" from={S5 + 8} h={220}/>
  </AbsoluteFill>
);

const SFX: [string, number, number][] = ([
  ['pop', 6, 0.3], ['pop', at(5), 0.25], ['whoosh', at(17) - 2, 0.3], ['pop', at(21), 0.3],
  ['whoosh', S2, 0.45], ...[25, 27, 29, 31].map(i => ['pop', at(i), 0.2]), ['thud', at(36) - 6, 0.45], ['thud', at(39), 0.4], ['thud', at(42), 0.35], ['pop', at(43), 0.5],
  ['whoosh', S3, 0.35], ['thud', at(47), 0.55], ['pop', at(53), 0.35], ['pop', at(65), 0.3],
  ['whoosh', S4, 0.45], ['whoosh', at(74), 0.3], ['thud', at(78), 0.5], ...[0, 1, 2, 3].map(i => ['pop', at(81) + 6 + i * 9, 0.3]), ['pop', at(86), 0.35],
  ['whoosh', S5, 0.4], ['pop', at(94) + 4, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const HouseLadder: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S4}><Bill/></Scene>
    <Scene from={S4} to={S5}><Payoff/></Scene>
    <Scene from={S5} to={END_HL} last><Close/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL} size={64}/>
    <Audio src={staticFile('gthl.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

const Mk: React.FC<{t: string}> = ({t}) => (
  <span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
    <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>{t}</span>
);
export const HouseLadderCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 310, left: 50, right: 50, textAlign: 'center', fontWeight: 800, fontSize: 76, lineHeight: 1.18, letterSpacing: -1.5, color: C.ink}}>
      <Mk t="$150K"/> a year.<br/>Can they afford a <Mk t="$650K"/> house?</div>
    <div style={{position: 'absolute', left: 70, top: 640}}><Listing w={470}/></div>
    <div style={{position: 'absolute', left: 570, top: 640}}><Stat label="Every month" value="$4,304" sub="vs $3,750 (30% rule)" w={440} accent size={84}/></div>
    <div style={{position: 'absolute', left: 570, top: 900}}><span style={{display: 'inline-block', fontWeight: 800, fontSize: 38, color: '#fff', background: C.ink, borderRadius: 999, padding: '14px 30px', whiteSpace: 'nowrap'}}>$554 a month over</span></div>
    <div style={{position: 'absolute', left: 70, top: 1250, display: 'flex'}}><Person who="him" mood="worried" h={280}/><Person who="her" mood="worried" h={280}/></div>
  </AbsoluteFill>
);
