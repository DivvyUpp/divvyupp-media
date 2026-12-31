// Study Reel S407 (2026-12-31-s407-two-schedules): same extra cash, two sisters, one paid twice a month, one in a big chunk every three months.
// Source: Constantino, Chaudry & Morduch (2026), "Guaranteed Income Programs: Single Parents, Spending, and Debt", RSF: The Russell Sage
// Foundation Journal of the Social Sciences 12(1):220-46, doi 10.7758/rsf.2026.12.1.09, Table 2 (households with minors, N = 813).
// Compton, CA guaranteed-income pilot, randomized: twice-monthly or quarterly, same yearly total (about $6,204 a year on average).
// Non-housing assets vs controls: twice-monthly +$4,791.55 (p < .05); quarterly -$3,107.91 (not significant). Between arms p = .02.
// Debt fell in both arms (-$3,578 n.s., -$3,793 p < .05; p = .94 between them). Assets include the estimated value of durable goods.
// Illustrative: the sisters, the grin, the bills and the refund. Splitting a refund into paycheck-sized transfers is our tip, not the study.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s407s.json';
import {makeWords, clock, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[38, 38, '18'], [45, 47, '813'], [53, 55, '$4,800']]);
const GROUPS = (() => {
  const g: [number, number][] = []; let a = 0;
  W.forEach((x, i) => {
    const n = i - a + 1, end = /[.?!:]["”]?$/.test(x.w);
    if (i === W.length - 1 || end || n >= 9) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const KEYS = new Set(['cash,', 'way', 'ahead.', 'twice', 'month.', 'big', 'chunk', 'saving', 'money."', 'bills.', 'trial', '813', 'owned.', '$4,800', 'assets', 'none.', 'No', 'gain.', 'splits', 'paycheck-sized', 'file']);
const HL = new Set(W.map((x, i) => (KEYS.has(x.w) ? i : -1)).filter((i) => i >= 0));
const {at, ln} = clock(RAW);
const w = (i: number) => ln(i);
const S2 = at(33) - 6, S3 = at(38) - 6, S4 = at(50) - 6, S5 = at(67) - 6, S6 = at(76) - 6;
const TAP = at(RAW.length - 1) + 4;
export const END_S407 = Math.min(Math.round((RAW[RAW.length - 1].e + 0.9) * 30), 898);
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- the two sisters, one persistent layer ----------------
const H = 380, SW = H * 600 / 810, SY = 1180, XL = 235, XR = 735;
const cur = (f: number, s: [number, Mood][]) => { let m = s[0][1], c = -99; for (const [t, v] of s) if (f >= t) { m = v; if (t > 0) c = t; } return {m, c}; };
const LEFT: [number, Mood][] = [[0, 'neutral'], [w(36), 'worried'], [w(56), 'happy']];
const RIGHT: [number, Mood][] = [[0, 'neutral'], [w(28), 'happy'], [w(63), 'confused'], [w(69), 'happy']];
const Figure: React.FC<{who: 'her' | 'maya'; steps: [number, Mood][]; x: number; d: number}> = ({who, steps, x, d}) => {
  const f = useCurrentFrame(); const {m, c} = cur(f, steps); const b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.08 : 0;
  return <div style={{position: 'absolute', left: x - SW / 2, top: SY + Math.sin((f + d * 9) / 46 * Math.PI) * 4}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string; orange?: boolean}> = ({x, t, orange}) => (
  <div style={{position: 'absolute', top: 1572, left: x - 200, width: 400, display: 'flex', justifyContent: 'center'}}>
    <span style={{fontFamily, fontWeight: 700, fontSize: 34, whiteSpace: 'nowrap', borderRadius: 999, padding: '10px 28px', background: orange ? C.orange : C.ink, color: WHITE}}>{t}</span>
  </div>
);
const People: React.FC = () => {
  const f = useCurrentFrame();
  const won = f >= w(56), split = f >= w(70);
  return (
    <AbsoluteFill>
      <Figure who="maya" steps={LEFT} x={XL} d={0}/><Figure who="her" steps={RIGHT} x={XR} d={5}/>
      <NameTag x={XL} t={won ? '+$4,792 in assets' : 'Twice a month'}/><NameTag x={XR} t={split ? 'Splits her refund' : 'Every 3 months'} orange={!split}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 1: same money, two schedules ----------------
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
const Drops: React.FC<{f: number; big?: boolean; from: number}> = ({f, big, from}) => (
  <div style={{display: 'flex', gap: 10, marginTop: 8}}>
    {MONTHS.map((m, i) => {
      const show = big ? i % 3 === 2 : true; const p = sp(f, from + i * 3, bounce);
      return (
        <div key={m} style={{flex: 1, height: 92, borderRadius: 16, background: ROW, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8}}>
          {show && (big
            ? <div style={{width: 74, height: 74, borderRadius: 37, background: C.ink, opacity: Math.min(p * 1.6, 1), transform: `scale(${Math.min(p, 1.08)})`}}/>
            : [0, 1].map((k) => <div key={k} style={{width: 30, height: 30, borderRadius: 15, background: C.ink, opacity: Math.min(p * 1.6, 1), transform: `scale(${Math.min(p, 1.08)})`}}/>))}
        </div>);
    })}
  </div>
);
const Hook: React.FC<{still?: boolean}> = ({still}) => {
  const f = still ? 0 : useCurrentFrame();
  const cam = interpolate(f, [0, S2], [1, 1.03], CL);
  const q = pulseAt(f, w(10)) + pulseAt(f, w(11));
  const first = still ? -99 : 0;
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '487px 860px'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 635}}>
        <Box w={CW} style={{padding: '22px 30px', height: 420}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Cap t="Same extra cash · 2 years"/>
            <span style={{fontSize: 30, fontWeight: 800, color: WHITE, background: C.orange, borderRadius: 999, padding: '8px 22px', transform: `scale(${1 + 0.12 * q})`}}>Same total</span>
          </div>
          <div style={{fontSize: 32, fontWeight: 800, color: C.ink, marginTop: 14, transform: `scale(${1 + 0.1 * pulseAt(f, w(15))})`, transformOrigin: 'left center'}}>Twice a month</div>
          <Drops f={f} from={-99}/>
          <div style={{fontSize: 32, fontWeight: 800, color: C.orange, marginTop: 16, transform: `scale(${1 + 0.1 * pulseAt(f, w(22))})`, transformOrigin: 'left center'}}>Every 3 months</div>
          <Drops f={f} big from={-99}/>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 487 - 58, top: 1100, width: 116, height: 116, borderRadius: 58, background: C.orange, color: WHITE, fontSize: 82, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: !still && f >= w(28) ? 0 : 1, transform: `scale(${1 + 0.3 * q})`}}>?</div>
      {!still && f >= w(28) && <Bubble p={sp(f, w(28), bounce)} t="Mine's the saving money." x={XR} left={430}/>}
    </AbsoluteFill>
  );
};
const Bubble: React.FC<{p: number; t: string; x: number; left: number}> = ({p, t, x, left}) => (
  <div style={{position: 'absolute', left, top: 1066, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(p, 1.06)})`, transformOrigin: `${x - left}px bottom`}}>
    <div style={{fontWeight: 800, fontSize: 38, padding: '12px 24px', borderRadius: 34, background: WHITE, color: C.ink, boxShadow: '0 10px 26px rgba(60,30,10,0.13)', whiteSpace: 'nowrap'}}>{t}</div>
  </div>
);

// ---------------- scene 2: the twice-a-month sister pays bills ----------------
const LINES: [string, string, number][] = [['Deposit', '+ extra cash', 33], ['Electric', '− bill', 35], ['Phone', '− bill', 36], ['Car insurance', '− bill', 37]];
const Bills: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <At y={635} p={sp(f, S2 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 32px', height: 420}}>
        <Cap t="Her account, twice a month"/>
        {LINES.map(([a, b, i], k) => { const p = sp(f, S2 + 2 + k * 9, bounce); return (
          <div key={a} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 78, marginTop: 6, borderBottom: k < 3 ? `2px solid ${DIV}` : 'none',
            opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 40}px)`}}>
            <span style={{fontSize: 40, fontWeight: 800, color: C.ink}}>{a}</span>
            <span style={{fontSize: 40, fontWeight: 800, color: k === 0 ? C.ink : C.orange}}>{b}</span>
          </div>); })}
      </Box>
    </At>
  );
};

// ---------------- scene 3: the trial ----------------
const Trial: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [S3 + 2, w(48)], [0, 813], CL));
  return (
    <At y={635} p={sp(f, S3 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 32px', height: 420}}>
        <Cap t="18 months in · what families owned"/>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 10}}>
          <span style={{fontSize: 150, fontWeight: 800, letterSpacing: -6, color: C.ink, lineHeight: 1.05}}>{n}</span>
          <span style={{fontSize: 44, fontWeight: 800, color: C.ink}}>families</span>
        </div>
        <div style={{display: 'flex', gap: 12, marginTop: 12, flexWrap: 'wrap'}}>
          {['Randomized', 'With kids', 'Compton, CA'].map((t, i) => <span key={t} style={{fontSize: 32, fontWeight: 800, color: C.ink, background: ROW, borderRadius: 999, padding: '10px 24px',
            opacity: Math.min(sp(f, S3 + 8 + i * 5, bounce) * 1.6, 1)}}>{t}</span>)}
        </div>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 18}}>Half got it twice a month, half every 3 months.</div>
      </Box>
    </At>
  );
};

// ---------------- scene 4: assets vs families with no extra cash, true to scale ----------------
const SCALE = 170 / 4792; // px per dollar
const Result: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.min(sp(f, w(53), soft), 1), b = Math.min(sp(f, w(63), soft), 1);
  const ZERO = 260;
  const col = (label: string, v: number, p: number, text: string, sub: string, x: number, orange?: boolean) => (
    <div style={{position: 'absolute', left: x, width: 330, top: 0, height: 520}}>
      {v > 0
        ? <div style={{position: 'absolute', left: 70, width: 190, top: ZERO - v * SCALE * p, height: v * SCALE * p, background: C.ink, borderRadius: '14px 14px 0 0'}}/>
        : <div style={{position: 'absolute', left: 70, width: 190, top: ZERO, height: -v * SCALE * p, background: DIV, borderRadius: '0 0 14px 14px'}}/>}
      <div style={{position: 'absolute', left: 0, width: 330, textAlign: 'center', top: v > 0 ? ZERO - v * SCALE - 72 : ZERO - 72, fontSize: 52, fontWeight: 800, letterSpacing: -2,
        color: orange ? C.orange : C.ink, opacity: p}}>{text}</div>
      <div style={{position: 'absolute', left: 0, width: 330, textAlign: 'center', top: ZERO + 3108 * SCALE + 14, fontSize: 32, fontWeight: 800, color: C.ink, opacity: p}}>{label}</div>
      <div style={{position: 'absolute', left: 0, width: 330, textAlign: 'center', top: ZERO + 3108 * SCALE + 56, fontSize: 28, fontWeight: 700, color: GREY, opacity: p}}>{sub}</div>
    </div>);
  return (
    <At y={625} p={sp(f, S4 + 1, soft)}>
      <Box w={CW} style={{padding: '18px 32px', height: 596, position: 'relative'}}>
        <Cap t="Assets* vs. families with no extra cash"/>
        <div style={{position: 'relative', height: 500, marginTop: 6}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 260, height: 3, background: C.ink, opacity: 0.25}}/>
          {col('Twice a month', 4792, a, '+$4,792', 'randomized, p < .05', 20, false)}
          {col('Every 3 months', -3108, b, 'No gain', '−$3,108, not significant', 420, true)}
        </div>
        <div style={{fontSize: 27, fontWeight: 700, color: GREY, opacity: interpolate(f, [w(65), w(66)], [0, 1], CL)}}>*Incl. cars and appliances. Debt fell in both groups.</div>
      </Box>
    </At>
  );
};

// ---------------- scene 5: the refund, split into paydays (our tip) ----------------
const Split: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(sp(f, w(70), soft), 1);
  return (
    <At y={635} p={sp(f, S5 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 32px', height: 420}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <Cap t="Her tax refund"/>
          <span style={{fontSize: 28, fontWeight: 800, color: GREY}}>OUR TIP, NOT THE STUDY</span>
        </div>
        <div style={{height: 120, marginTop: 18, borderRadius: 20, background: C.ink, color: WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, fontWeight: 800,
          opacity: 1 - k, transform: `scaleX(${1 - 0.3 * k})`}}>One big chunk</div>
        <div style={{display: 'flex', gap: 12, marginTop: -120 + 0}}>
          {[0, 1, 2, 3, 4, 5].map((i) => { const p = sp(f, w(72) + i * 3, bounce); return (
            <div key={i} style={{flex: 1, height: 120, borderRadius: 18, background: ROW, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              opacity: f >= w(70) ? Math.min(p * 1.6, 1) : 0, transform: `scale(${0.7 + 0.3 * Math.min(p, 1.06)})`}}>
              <div style={{width: 40, height: 40, borderRadius: 20, background: C.ink}}/>
              <div style={{fontSize: 26, fontWeight: 800, color: C.ink, marginTop: 8}}>Payday {i + 1}</div>
            </div>); })}
        </div>
        <div style={{fontSize: 40, fontWeight: 800, color: C.ink, marginTop: 34, opacity: interpolate(f, [w(74), w(75)], [0, 1], CL)}}>Paycheck-sized transfers to savings</div>
      </Box>
    </At>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S6 + 1} tap={TAP} w={835} title="Our refund this year" sub="Paycheck-sized transfers?" thumbTop="Refund" thumbBottom="split" who="Whoever you file with" whoSub="plan it together" initials="P"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1084, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY, opacity: interpolate(f, [S6 + 14, S6 + 20], [0, 1], CL)}}>Constantino, Chaudry &amp; Morduch, RSF 2026</div>
      <Center y={1134}><Tag p={sp(f, S6 + 18, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 583, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PEOPLE · REAL STUDY</div>;
const SFX: [string, number, number][] = [['pop', 4, 0.3], ['thud', w(10), 0.35], ['pop', w(21), 0.3], ['pop', w(28), 0.4], ['whoosh', S2, 0.35], ['pop', w(35), 0.3], ['pop', w(37), 0.3],
  ['whoosh', S3, 0.4], ['pop', w(48), 0.35], ['whoosh', S4, 0.35], ['thud', w(53), 0.45], ['pop', w(65), 0.35], ['whoosh', S5, 0.35], ['pop', w(72), 0.35], ['whoosh', S6, 0.35], ['pop', TAP, 0.35]];

export const S407TwoSchedules: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Bills/></Scene>
    <Scene from={S3} to={S4} cut><Trial/></Scene>
    <Scene from={S4} to={S5} cut><Result/></Scene>
    <Scene from={S5} to={S6} cut><Split/></Scene>
    <Scene from={S6} to={END_S407} last cut><End/></Scene>
    <People/>
    <Frost/><Headline W={W} groups={GROUPS} hl={HL} size={68}/><Label/>
    <Sequence from={END_S407 - 6}><AbsoluteFill><Background/><Hook still/><Sequence from={0}><StillPeople/></Sequence><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={68}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s407s.wav')}/>
    {SFX.map(([n, fr, v], i) => <Sequence key={i} from={fr}><Audio src={staticFile(`${n}.wav`)} volume={v}/></Sequence>)}
  </AbsoluteFill>
);
const StillPeople: React.FC = () => (
  <AbsoluteFill>
    <Figure who="maya" steps={[[0, 'neutral']]} x={XL} d={0}/><Figure who="her" steps={[[0, 'neutral']]} x={XR} d={5}/>
    <NameTag x={XL} t="Twice a month"/><NameTag x={XR} t="Every 3 months" orange/>
  </AbsoluteFill>
);

// ---------------- designed cover ----------------
export const S407TwoSchedulesCover: React.FC = () => {
  const h = 540, sw = h * 600 / 810;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 320, left: 60, right: 60, textAlign: 'center', fontWeight: 800, letterSpacing: -2, color: C.ink}}>
        <div style={{fontSize: 96, lineHeight: 1.1}}>Same extra cash.</div>
        <div style={{fontSize: 60, lineHeight: 1.2, marginTop: 10}}>Twice a month <span style={{color: C.orange}}>vs</span> every 3 months</div>
      </div>
      <div style={{position: 'absolute', left: 150, top: 590}}>
        <Box w={780} style={{padding: '24px 34px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div><Cap t="Assets vs. no extra cash"/><div style={{fontSize: 46, fontWeight: 800, marginTop: 8}}>Twice a month: <span style={{color: C.orange}}>+$4,792</span></div></div>
        </Box>
      </div>
      <Img src={staticFile('couple/maya_neutral.png')} style={{position: 'absolute', left: 285 - sw / 2, top: 850, height: h, width: sw}}/>
      <Img src={staticFile('couple/her_happy.png')} style={{position: 'absolute', left: 790 - sw / 2, top: 850, height: h, width: sw}}/>
      <div style={{position: 'absolute', left: 540 - 62, top: 990, width: 124, height: 124, borderRadius: 62, background: C.orange, color: WHITE, fontSize: 90, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div>
      <div style={{position: 'absolute', top: 1420, left: 60, right: 60, textAlign: 'center', fontSize: 70, fontWeight: 800, letterSpacing: -2, color: C.orange, lineHeight: 1.1}}>Big chunks?<br/>No gain.</div>
    </AbsoluteFill>
  );
};
