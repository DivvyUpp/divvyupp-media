// Study Reel S357 (2026-12-26-s357-never-sold): two sisters, same income; one worth $1M, one worth $50K; both save 7%.
// Source: Fagereng, A., Holm, M. B., Moll, B. & Natvik, G. "Saving Behavior Across the Wealth Distribution: The Importance of
// Capital Gains", June 2025 version (NBER w26588, 2019). Norwegian administrative tax data 2006-15, 33.4 million person-years.
//   Median saving rate leaving out price gains: 6-8% of income from the 25th wealth percentile up (sec. 4.1, fig. 4);
//   rises steeply once price gains count, because wealthier households own more that appreciates and hold on to it.
// Illustrative: Ana, her sister, their amounts and the dinner.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s357n.json';
import {makeWords, clock, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[9, 10, '$1 million.'], [13, 14, '$50,000.'], [26, 26, '"7%.'], [30, 30, '7%.']]);
const GROUPS = (() => {
  const g: [number, number][] = []; let a = 0;
  W.forEach((x, i) => { if (i === W.length - 1 || /[.?!]["”]?$/.test(x.w) || x.w === 'records,' || x.w === 'households') { g.push([a, i]); a = i + 1; } });
  return g;
})();
const KEYS = new Set(['$1 million.', '$50,000.', 'scared', 'percent', '"7%.', '7%.', 'how?!"', 'house.', 'stocks.', 'up.', 'never', 'same', 'saves.', 'sold.']);
const HL = new Set(W.map((x, i) => (KEYS.has(x.w) ? i : -1)).filter((i) => i >= 0));
const {ln: w} = clock(RAW);
const S2 = w(20) - 3, S3 = w(31) - 3, S4 = w(43) - 3, S5 = w(56) - 3, S6 = w(61) - 3;
const TAP = w(65) + 7;
export const END_S357N = Math.round((RAW[RAW.length - 1].e + 1.0) * 30);
const pulse = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);
const c01 = (x: number) => Math.min(Math.max(x, 0), 1);

// ---------------- the sisters, one persistent layer ----------------
const H = 380, SW = H * 600 / 810, SY = 1190, XA = 285, XS = 715;
const cur = (f: number, s: [number, Mood][]) => { let m = s[0][1], c = -99; for (const [t, v] of s) if (f >= t) { m = v; if (t > 0) c = t; } return {m, c}; };
const ANA: [number, Mood][] = [[0, 'worried'], [w(6), 'neutral'], [w(11), 'sad'], [w(16), 'worried'], [w(21), 'neutral'], [w(28), 'worried'], [w(30), 'confused'], [w(31), 'frustrated'], [w(37), 'confused'], [w(43), 'neutral'], [w(51), 'happy'], [w(56), 'neutral'], [w(61), 'happy']];
const SIS: [number, Mood][] = [[0, 'neutral'], [w(8), 'happy'], [w(16), 'neutral'], [w(24), 'confused'], [w(26), 'happy'], [w(31), 'neutral'], [w(33), 'happy'], [w(43), 'neutral'], [w(51), 'happy'], [w(56), 'neutral'], [w(62), 'happy']];
const Figure: React.FC<{who: 'her' | 'maya'; steps: [number, Mood][]; x: number; d: number}> = ({who, steps, x, d}) => {
  const f = useCurrentFrame(); const {m, c} = cur(f, steps); const b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.07 : 0;
  return <div style={{position: 'absolute', left: x - SW / 2, top: SY + Math.sin((f + d * 9) / 46 * Math.PI) * 4}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string; orange?: boolean}> = ({x, t, orange}) => (
  <div style={{position: 'absolute', top: 1580, left: x - 160, width: 320, display: 'flex', justifyContent: 'center'}}>
    <span style={{fontFamily, fontWeight: 700, fontSize: 34, whiteSpace: 'nowrap', borderRadius: 999, padding: '9px 28px', background: orange ? C.orange : C.ink, color: WHITE}}>{t}</span>
  </div>
);
const People: React.FC = () => (
  <AbsoluteFill><Figure who="her" steps={ANA} x={XA} d={0}/><Figure who="maya" steps={SIS} x={XS} d={6}/>
    <NameTag x={XA} t="Ana"/><NameTag x={XS} t="Her sister" orange/></AbsoluteFill>
);

// ---------------- drawn shapes ----------------
const House: React.FC<{s?: number}> = ({s = 96}) => (
  <svg width={s} height={s} viewBox="0 0 96 96"><path d="M6 46 L48 10 L90 46" fill="none" stroke={C.orange} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M18 46 V86 H78 V46 L48 21 Z" fill={C.ink}/><rect x={40} y={58} width={17} height={28} rx={3} fill={WHITE}/></svg>
);
const Stocks: React.FC<{s?: number}> = ({s = 96}) => (
  <svg width={s} height={s} viewBox="0 0 96 96"><rect x={8} y={56} width={17} height={30} rx={4} fill={C.ink}/><rect x={33} y={42} width={17} height={44} rx={4} fill={C.ink}/>
    <rect x={58} y={24} width={17} height={62} rx={4} fill={C.orange}/></svg>
);
const Say: React.FC<{p: number; t: string; dark?: boolean; top: number; left?: number; right?: number; tail: 'l' | 'r'; size?: number}> = ({p, t, dark, top, left, right, tail, size = 44}) => (
  <div style={{position: 'absolute', left, right, top, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(p, 1.06)})`, transformOrigin: tail === 'l' ? '80px bottom' : 'right bottom'}}>
    <div style={{position: 'relative', fontWeight: 800, fontSize: size, lineHeight: 1.15, padding: '20px 32px', borderRadius: 30, background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink, whiteSpace: 'nowrap',
      boxShadow: '0 10px 26px rgba(60,30,10,0.13)'}}>{t}
      <div style={{position: 'absolute', [tail === 'l' ? 'left' : 'right']: 70, bottom: -20, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `22px solid ${dark ? C.ink : WHITE}`} as React.CSSProperties}/>
    </div>
  </div>
);

// ---------------- scene 1: same income, very different net worth (bars to true scale, 1 : 20) ----------------
const BH = 330;
const Hook: React.FC<{still?: boolean}> = ({still}) => {
  const f = still ? 0 : useCurrentFrame();
  const col = (v: number, hot: boolean, p: number) => (
    <div style={{width: 250, height: BH, display: 'flex', alignItems: 'flex-end'}}>
      <div style={{width: '100%', height: BH * v / 1000000, background: hot ? C.orange : C.ink, borderRadius: v > 100000 ? '16px 16px 0 0' : '6px 6px 0 0', transform: `scaleY(${1 + 0.05 * p})`, transformOrigin: 'bottom'}}/>
    </div>);
  const cam = interpolate(f, [0, S2], [1, 1.02], CL);
  const pa = pulse(f, w(11)) + pulse(f, w(13)), ps = pulse(f, w(6)) + pulse(f, w(9)), pi = pulse(f, 6) + pulse(f, w(1)) + pulse(f, w(5));
  const how = sp(f, w(15), bounce);
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '487px 860px'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 640}}>
        <Box w={CW} style={{padding: '22px 30px 0', height: 535}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Cap t="What each is worth"/>
            <span style={{fontSize: 32, fontWeight: 800, color: WHITE, background: C.ink, borderRadius: 999, padding: '8px 24px', transform: `scale(${1 + 0.14 * pi})`}}>Same income</span>
          </div>
          <div style={{position: 'absolute', left: 90, bottom: 0}}>{col(50000, false, pa)}</div>
          <div style={{position: 'absolute', left: 90, bottom: 34, width: 250, textAlign: 'center', fontSize: 62, fontWeight: 800, letterSpacing: -2, color: C.ink, transform: `scale(${1 + 0.16 * pa})`}}>$50,000</div>
          <div style={{position: 'absolute', left: 520, bottom: 0}}>{col(1000000, true, ps)}</div>
          <div style={{position: 'absolute', left: 465, bottom: BH + 14, width: 350, textAlign: 'center', fontSize: 56, fontWeight: 800, letterSpacing: -2, color: C.orange, transform: `scale(${1 + 0.12 * ps})`}}>$1,000,000</div>
          <div style={{position: 'absolute', left: 365, bottom: 90, width: 116, height: 116, borderRadius: 58, background: C.orange, color: WHITE, fontSize: 80, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: `scale(${1 + 0.25 * pulse(f, 14) + 0.3 * pulse(f, w(19))})`}}>?</div>
        </Box>
      </div>
      {f >= w(15) && <Say p={how} t="How do I ask her?" top={815} left={90} tail="l" size={42}/>}
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the question, and two sevens ----------------
const Rate: React.FC<{who: string; p: number; hot?: boolean; wait: string; now: number}> = ({who, p, hot, wait, now}) => (
  <Box w={405} style={{padding: '22px 28px', height: 300}}>
    <Cap t={who}/>
    <div style={{fontSize: 150, fontWeight: 800, letterSpacing: -7, lineHeight: 1.08, marginTop: 4, color: p > 0 ? (hot ? C.orange : C.ink) : C.muted, transform: `scale(${p > 0 ? 0.7 + 0.3 * Math.min(p, 1.08) + 0.07 * now : 1})`, transformOrigin: 'left center'}}>{p > 0 ? '7%' : '?'}</div>
    <div style={{fontSize: 32, fontWeight: 700, color: GREY}}>{p > 0 ? 'of her income saved' : wait}</div>
  </Box>
);
const Dinner: React.FC = () => {
  const f = useCurrentFrame();
  const s = f >= w(26) ? sp(f, w(26), bounce) : 0, a = f >= w(30) ? sp(f, w(30), bounce) : 0;
  const same = pulse(f, w(30) + 12) + pulse(f, w(30) + 22);
  const chk = f >= w(28) && f < w(30);
  return (
    <AbsoluteFill>
      <At y={635} p={sp(f, S2 + 1, soft)}><div style={{display: 'flex', justifyContent: 'space-between'}}>
        <Rate who="Ana saves" p={a} wait={chk ? 'checking her app' : 'she has to check'} now={same + 0}/><Rate who="Her sister saves" p={s} hot wait="not told Ana yet" now={same}/></div></At>
      {f >= w(20) + 6 && f < w(26) && <Say p={sp(f, w(20) + 6, bounce)} t={f < w(21) - 2 ? 'So...' : 'What percent do you save?'} dark top={1000} left={110} tail="l"/>}
      {f >= w(26) && f < w(28) && <Say p={sp(f, w(26), bounce)} t={f < w(27) ? 'Seven.' : 'Seven. You?'} top={1000} right={200} tail="r"/>}
      {f >= w(28) && f < w(30) && <Center y={1010}><Tag p={sp(f, w(28), bounce)} t="Checking last year" size={38}/></Center>}
      {f >= w(30) && <Center y={1000}><Tag p={sp(f, w(30) + 5, bounce)} t="The exact same share" orange size={46}/></Center>}
    </AbsoluteFill>
  );
};

// ---------------- scene 3: what she owns ----------------
const Own: React.FC<{p: number; up: number; name: string; icon: React.ReactNode; held: number; d: string}> = ({p, up, name, icon, held, d}) => (
  <div style={{opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 50}px) scale(${0.9 + 0.1 * Math.min(p, 1.05)})`}}>
    <Box w={CW} style={{height: 178, padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 26}}>
      {icon}
      <div style={{width: 235}}><div style={{fontSize: 46, fontWeight: 800, letterSpacing: -1}}>{name}</div>
        <div style={{fontSize: 32, fontWeight: 800, color: held > 0 ? C.orange : GREY}}>{held > 0 ? 'never sold' : 'bought it'}</div></div>
      <svg width={360} height={130} viewBox="0 0 360 130"><path d="M4 124 H356" stroke={DIV} strokeWidth={4}/>
        <path d={d} fill="none" stroke={C.orange} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - (0.14 + 0.86 * up)}/></svg>
    </Box>
  </div>
);
const Owned: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [w(37), w(39) + 10], [0, 1], CL), held = f >= w(41) ? 1 : 0;
  return (
    <AbsoluteFill>
      {f < w(33) - 6 && <>
        <At y={640} p={sp(f, S3 + 1, soft)}><Box w={CW} style={{height: 300, padding: '26px 30px'}}><Cap t="Same income. Same share saved."/>
          <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 34}}><span style={{fontSize: 66, fontWeight: 800, letterSpacing: -3}}>$50,000</span>
            <span style={{fontSize: 44, fontWeight: 800, color: GREY}}>vs</span><span style={{fontSize: 66, fontWeight: 800, letterSpacing: -3, color: C.orange, transform: `scale(${1 + 0.05 * pulse(f, w(32))})`, transformOrigin: 'right center'}}>$1,000,000</span></div>
          <div style={{fontSize: 34, fontWeight: 700, color: GREY, marginTop: 22}}>So where did the rest come from?</div></Box></At>
        <Say p={sp(f, w(31), bounce)} t="Then how?!" dark top={1005} left={110} tail="l" size={54}/></>}
      {f >= w(33) - 6 && <div style={{position: 'absolute', left: GRID.l, top: 635, display: 'flex', flexDirection: 'column', gap: 20}}>
        <Own p={sp(f, w(33) - 6, bounce)} up={up} held={held} name="A house" icon={<House/>} d="M4 112 L80 100 L150 84 L220 60 L290 38 L352 10"/>
        <Own p={f >= w(35) ? sp(f, w(35), bounce) : 0} up={up} held={held} name="Stocks" icon={<Stocks/>} d="M4 114 L60 90 L110 102 L170 62 L215 78 L280 34 L352 12"/></div>}
      {f >= w(40) && <Say p={sp(f, w(40), bounce)} t="I never sold." top={1050} right={200} tail="r" size={48}/>}
    </AbsoluteFill>
  );
};

// ---------------- scene 4: the study ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const bar = (label: string, p: number, hot: boolean) => (
    <div style={{marginTop: 20, display: 'flex', alignItems: 'center', gap: 20}}>
      <div style={{width: 160, fontSize: 40, fontWeight: 800, opacity: 0.35 + 0.65 * c01(p)}}>{label}</div>
      <div style={{width: 410, height: 74, background: ROW, borderRadius: 16}}><div style={{width: `${100 * c01(p)}%`, height: 74, borderRadius: 16, background: hot ? C.orange : C.ink}}/></div>
      <div style={{fontSize: 52, fontWeight: 800, letterSpacing: -2, whiteSpace: 'nowrap', color: hot ? C.orange : C.ink, opacity: f >= w(54) ? 1 : 0, transform: `scale(${1 + 0.12 * pulse(f, w(54))})`}}>6–8%</div>
    </div>);
  return (
    <At y={630} p={sp(f, S4 + 1, soft)}>
      <Box w={CW} style={{padding: '24px 30px 22px'}}>
        <Cap t="Norway's tax records, 2006-2015" c={C.orange}/>
        <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, lineHeight: 1.15, marginTop: 8, transform: `scale(${1 + 0.03 * pulse(f, w(45))})`, transformOrigin: 'left center'}}>Share of income saved</div>
        <div style={{fontSize: 32, fontWeight: 700, color: GREY}}>not counting gains on homes and stocks</div>
        {bar('Rich', f >= w(47) ? sp(f, w(47), soft) : 0, true)}
        {bar('Middle', f >= w(49) ? sp(f, w(49), soft) : 0, false)}
        <div style={{borderTop: `2px solid ${DIV}`, marginTop: 24, paddingTop: 14, fontSize: 32, fontWeight: 700, color: GREY}}>Typical household. In the US, it's less clear.</div>
      </Box>
    </At>
  );
};

// ---------------- scene 5: the better question ----------------
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [w(57), w(60)], [0, 1], CL);
  return (
    <At y={690} p={sp(f, S5 + 1, soft)}><Box w={CW} style={{padding: '34px 36px', height: 215}}><Cap t="The question Ana asked"/>
      <div style={{position: 'relative', display: 'inline-block', marginTop: 34, fontSize: 60, fontWeight: 800, letterSpacing: -2, color: x > 0.6 ? GREY : C.ink}}>What do you save?
        <div style={{position: 'absolute', left: -8, top: 38, height: 9, borderRadius: 5, width: `${102 * x}%`, background: C.orange}}/></div>
    </Box></At>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S6} tap={TAP} w={835} title="What do you own that you never sold?" sub="I'll tell you mine." thumbTop="Saved" thumbBottom="7%" who="Your sister" whoSub="or whoever you talk money with" initials="S"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1090, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY, opacity: interpolate(f, [S6 + 10, S6 + 16], [0, 1], CL)}}>Full study in the caption · Fagereng et al. 2025</div>
      <Center y={1132}><Tag p={sp(f, S6 + 14, soft)} t="Our question, not the study's" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 582, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE SISTERS · REAL STUDY</div>;
const SFX: [string, number, number][] = [['pop', w(9), 0.3], ['pop', w(13), 0.3], ['pop', w(15), 0.35], ['whoosh', S2, 0.4], ['pop', w(21), 0.3], ['pop', w(26), 0.35], ['thud', w(30), 0.5], ['whoosh', S3, 0.35],
  ['pop', w(33), 0.35], ['pop', w(35), 0.35], ['whoosh', w(38), 0.3], ['thud', w(41), 0.4], ['whoosh', S4, 0.4], ['pop', w(47), 0.3], ['pop', w(49), 0.3], ['thud', w(54), 0.4], ['whoosh', S5, 0.35], ['whoosh', S6, 0.4], ['pop', TAP, 0.35]];

export const S357NeverSold: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Dinner/></Scene>
    <Scene from={S3} to={S4} cut><Owned/></Scene>
    <Scene from={S4} to={S5} cut><Study/></Scene>
    <Scene from={S5} to={S6} cut><Ask/></Scene>
    <Scene from={S6} to={END_S357N} last cut><End/></Scene>
    <People/>
    <Frost/><Headline W={W} groups={GROUPS} hl={HL} size={72}/><Label/>
    <Sequence from={END_S357N - 6}><AbsoluteFill><Background/><Hook/><People/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={72}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s357n.wav')}/>
    {SFX.map(([n, fr, v], i) => <Sequence key={i} from={fr}><Audio src={staticFile(`${n}.wav`)} volume={v}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover (shows the stakes, not the answer) ----------------
export const S357NeverSoldCover: React.FC = () => {
  const h = 540, sw = h * 600 / 810;
  const P: React.FC<{n: string; x: number}> = ({n, x}) => <Img src={staticFile(`couple/${n}.png`)} style={{position: 'absolute', left: x - sw / 2, top: 830, height: h, width: sw}}/>;
  const amt = (t: string, x: number, hot: boolean) => <div style={{position: 'absolute', top: 1385, left: x - 235, width: 470, textAlign: 'center'}}>
    <span style={{display: 'inline-block', background: hot ? C.orange : C.ink, color: WHITE, fontSize: 64, fontWeight: 800, letterSpacing: -2, borderRadius: 26, padding: '12px 26px', lineHeight: 1.1}}><span style={{display: 'block', fontSize: 34, letterSpacing: 0}}>worth</span>{t}</span></div>;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 320, left: 60, right: 60, textAlign: 'center', fontWeight: 800, letterSpacing: -3, color: C.ink}}>
        <div style={{fontSize: 104, lineHeight: 1.08}}>Two sisters.<br/>Same income.</div>
      </div>
      <Say p={1} t="How?!" dark top={650} left={170} tail="l" size={96}/>
      <P n="her_frustrated" x={290}/><P n="maya_happy" x={790}/>
      {amt('$50,000', 290, false)}{amt('$1,000,000', 790, true)}
    </AbsoluteFill>
  );
};
