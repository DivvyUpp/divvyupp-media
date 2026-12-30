// Study Reel S400 (2026-12-30-s400-savings-or-debt): her mom asks "savings first, or debt?"; nobody asks him. Who saves more?
// Source: Akana & Lee (2026), "Savings Versus Debt", Philadelphia Fed WP 26-60, doi 10.21799/frbp.wp.2026.60, Study 2:
// 2,406 US adults, January 2024, random question order, imagined $400 left over. Save all or most of it:
//   42.8% when asked straight away; 32.2% when a savings-vs-debt priorities statement came first (p < .001).
// Illustrative: the couple, the mom, the car loan and the example splits. Writing the split down first is our tip.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s400d.json';
import {makeWords, clock, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[13, 14, '$400'], [43, 44, '43%'], [52, 52, '32%.']]);
const GROUPS = (() => {
  const g: [number, number][] = []; let a = 0;
  W.forEach((x, i) => {
    const n = i - a + 1, end = /[.?!:]["”]?$/.test(x.w);
    if (i === W.length - 1 || end || n >= 9) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const KEYS = new Set(['"Savings', 'debt?"', 'not', 'him.', '$400', 'more?', '"Savings,', 'car', 'loan.', 'mom', 'savings!"', 'Fed', '43%', 'save', 'priorities', '32%.', 'write', 'split.', 'flip', 'partner', 'number."']);
const HL = new Set(W.map((x, i) => (KEYS.has(x.w) ? i : -1)).filter((i) => i >= 0));
const {at, ln} = clock(RAW);
const w = (i: number) => ln(i);
const S2 = at(21) - 6, S3 = at(36) - 6, S4 = at(53) - 6, S5 = at(64) - 6;
const TAP = at(RAW.length - 1) + 12;
export const END_S400 = Math.min(Math.round((RAW[RAW.length - 1].e + 1.0) * 30), 898);
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- the couple, one persistent layer ----------------
const H = 380, SW = H * 600 / 810, SY = 1180, XL = 270, XR = 700;
const cur = (f: number, s: [number, Mood][]) => { let m = s[0][1], c = -99; for (const [t, v] of s) if (f >= t) { m = v; if (t > 0) c = t; } return {m, c}; };
const HER: [number, Mood][] = [[0, 'confused'], [w(21), 'happy'], [w(31), 'worried'], [w(54), 'neutral'], [w(61), 'happy']];
const HIM: [number, Mood][] = [[0, 'neutral'], [w(31), 'confused'], [w(54), 'neutral'], [w(62), 'happy']];
const Figure: React.FC<{who: 'him' | 'her'; steps: [number, Mood][]; x: number; d: number}> = ({who, steps, x, d}) => {
  const f = useCurrentFrame(); const {m, c} = cur(f, steps); const b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.08 : 0;
  return <div style={{position: 'absolute', left: x - SW / 2, top: SY + Math.sin((f + d * 9) / 46 * Math.PI) * 4}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string; orange?: boolean; p?: number}> = ({x, t, orange, p = 0}) => (
  <div style={{position: 'absolute', top: 1572, left: x - 190, width: 380, display: 'flex', justifyContent: 'center'}}>
    <span style={{fontFamily, fontWeight: 700, fontSize: 34, whiteSpace: 'nowrap', borderRadius: 999, padding: '10px 28px', background: orange ? C.orange : C.ink, color: WHITE, transform: `scale(${1 + 0.12 * p})`}}>{t}</span>
  </div>
);
const People: React.FC = () => {
  const f = useCurrentFrame(); const late = f >= w(53), paid = f >= w(29);
  return (
  <AbsoluteFill>
    <Figure who="her" steps={HER} x={XL} d={0}/><Figure who="him" steps={HIM} x={XR} d={5}/>
    <NameTag x={XL} t={late ? 'Her' : paid ? 'Paid the loan' : 'Mom asked her'} orange={!late} p={pulseAt(f, w(7)) + pulseAt(f, w(29))}/>
    <NameTag x={XR} t={late ? 'Him' : paid ? 'Saved his' : 'Nobody asked'} p={pulseAt(f, w(8)) + pulseAt(f, w(29))}/>
  </AbsoluteFill>
  );
};

// ---------------- scenes 1 and 2: the same two leftovers, before and after ----------------
const BW = 407;
const Leftover: React.FC<{x: number; cap: string; amt: string; to: string; toP: number; orange?: boolean; pulse: number}> = ({x, cap, amt, to, toP, orange, pulse}) => (
  <div style={{position: 'absolute', left: x, top: 830}}>
    <Box w={BW} style={{padding: '20px 28px', height: 240}}>
      <Cap t={cap}/>
      <div style={{fontSize: 92, fontWeight: 800, letterSpacing: -4, lineHeight: 1.1, color: C.ink, transform: `scale(${1 + 0.08 * pulse})`, transformOrigin: 'left center'}}>{amt}</div>
      {toP > 0 ? <span style={{display: 'inline-block', marginTop: 8, fontSize: 32, fontWeight: 800, color: WHITE, background: orange ? C.orange : C.ink, borderRadius: 999, padding: '10px 24px', whiteSpace: 'nowrap',
        opacity: Math.min(toP * 1.6, 1), transform: `scale(${0.8 + 0.2 * Math.min(toP, 1.06)})`, transformOrigin: 'left center'}}>{to}</span>
        : <div style={{marginTop: 14, fontSize: 34, fontWeight: 700, color: GREY}}>left after bills</div>}
    </Box>
  </div>
);
const Bubble: React.FC<{cap: string; t: string; p?: number; dark?: boolean}> = ({cap, t, p = 1, dark}) => (
  <div style={{position: 'absolute', left: GRID.l, top: 635, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.9 + 0.1 * Math.min(p, 1.06)})`, transformOrigin: 'left top'}}>
    <Box w={CW} style={{padding: '18px 30px', height: 172, background: dark ? C.ink : WHITE}}>
      <Cap t={cap}/><div style={{fontSize: 58, fontWeight: 800, letterSpacing: -1.5, color: dark ? WHITE : C.ink, marginTop: 8, whiteSpace: 'nowrap'}}>{t}</div>
    </Box>
  </div>
);
const Q: React.FC<{s: number}> = ({s}) => (
  <div style={{position: 'absolute', left: 487 - 190, top: 1092, width: 380, height: 80, borderRadius: 40, background: C.orange, color: WHITE, fontSize: 40, fontWeight: 800,
    display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`}}>Who saves more?</div>
);
const Hook: React.FC<{still?: boolean}> = ({still}) => {
  const now = useCurrentFrame(); const f = still ? 0 : now;
  const cam = interpolate(f, [0, S2], [1, 1.02], CL);
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '487px 860px'}}>
      <Bubble cap="Mom, on the phone" t="Savings first, or debt?" p={1 + 0.5 * pulseAt(f, w(3))}/>
      <Leftover x={70} cap="Hers" amt="$400" to="" toP={0} pulse={pulseAt(f, w(7)) + pulseAt(f, w(13))}/>
      <Leftover x={498} cap="His" amt="$400" to="" toP={0} pulse={pulseAt(f, w(9)) + pulseAt(f, w(13) + 5)}/>
      <Q s={1 + 0.14 * (pulseAt(f, 14) + pulseAt(f, w(18)) + pulseAt(f, w(20)))}/>
    </AbsoluteFill>
  );
};
const Pays: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [w(27), w(30)], [0, 1], CL);
  const him = sp(f, w(31), bounce);
  return (
    <AbsoluteFill>
      <Bubble cap="She tells her mom" t="Savings, obviously." p={sp(f, S2 + 2, bounce)} dark/>
      <Leftover x={70} cap="Hers" amt={`$${Math.round(400 * (1 - k))}`} to="Car loan −$400" toP={sp(f, w(29), bounce)} orange pulse={pulseAt(f, w(27))}/>
      <Leftover x={498} cap="His" amt="$400" to="In savings" toP={sp(f, w(30) + 6, bounce)} pulse={pulseAt(f, w(30) + 6)}/>
      {f >= w(31) && <div style={{position: 'absolute', left: 300, top: 1086, zIndex: 3, opacity: Math.min(him * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(him, 1.06)})`, transformOrigin: '400px bottom'}}>
        <div style={{fontWeight: 800, fontSize: 40, lineHeight: 1.15, padding: '16px 28px', borderRadius: 34, borderBottomRightRadius: 8, background: C.orange, color: WHITE, whiteSpace: 'nowrap'}}>You told your mom savings!</div></div>}
    </AbsoluteFill>
  );
};

// ---------------- scene 3: the survey, bars on a true 0-100% track ----------------
const Bar: React.FC<{t: string; v: number; a: number; from: number; orange?: boolean}> = ({t, v, a, from, orange}) => {
  const f = useCurrentFrame(); const g = interpolate(f, [a, a + 16], [0, 1], CL), e = 1 - Math.pow(1 - g, 3);
  return (
    <div style={{marginTop: 20, opacity: interpolate(f, [from, from + 8], [0, 1], CL)}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', height: 76}}>
        <span style={{fontSize: 38, fontWeight: 800, color: C.ink}}>{t}</span>
        <span style={{fontSize: 66, fontWeight: 800, letterSpacing: -2, color: orange ? C.orange : C.ink, opacity: g > 0 ? 1 : 0, transform: `scale(${1 + 0.15 * pulseAt(f, a)})`, transformOrigin: 'right center'}}>{v}%</span>
      </div>
      <div style={{height: 44, borderRadius: 14, background: DIV, overflow: 'hidden'}}><div style={{height: 44, width: `${v * e}%`, borderRadius: 14, background: orange ? C.orange : C.ink}}/></div>
    </div>
  );
};
const Study: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <At y={635} p={sp(f, S3 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 34px', height: 440}}>
        <Cap t="Would save most of a leftover $400"/>
        <Bar t="Asked right away" v={42.8} a={w(43)} from={S3 + 3}/>
        <Bar t="Asked priorities first" v={32.2} a={w(52)} from={S3 + 14} orange/>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 24, whiteSpace: 'nowrap'}}>2,406 US adults · random order · imagined $400</div>
      </Box>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: 20, height: 62}}>
        {f >= w(52) + 8 && <Tag p={sp(f, w(52) + 8, bounce)} t="The drop: mostly people with no card debt" size={32}/>}</div>
    </At>
  );
};

// ---------------- scene 4: write it, face down, flip ----------------
const Phone: React.FC<{x: number; cap: string; save: number; debt: number; d: number}> = ({x, cap, save, debt, d}) => {
  const f = useCurrentFrame();
  const down = interpolate(f, [w(59) + d, w(59) + d + 10], [0, 1], CL), up = interpolate(f, [w(62) + d, w(62) + d + 12], [0, 1], CL);
  const t = down - up, back = t > 0.5, open = up > 0.5;
  const sx = Math.max(Math.abs(Math.cos(t * Math.PI)), 0.03);
  const row = (l: string, v: number, a: number) => { const p = sp(f, a, bounce); return (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 96, borderTop: `2px solid ${DIV}`}}>
      <span style={{fontSize: 36, fontWeight: 700, color: GREY}}>{l}</span>
      <span style={{fontSize: 48, fontWeight: 800, color: C.orange, opacity: Math.min(p * 1.6, 1)}}>{open ? `$${v}` : '•••'}</span></div>); };
  return (
    <div style={{position: 'absolute', left: x, top: 635, transform: `scaleX(${sx})`}}>
      <Box w={BW} style={{padding: '24px 30px', height: 340, background: back ? C.ink : WHITE}}>
        {back ? <div style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: 46, fontWeight: 800, color: WHITE, lineHeight: 1.2}}>Face down.<br/>No talking.</div>
          : <><Cap t={cap}/><div style={{fontSize: 46, fontWeight: 800, color: C.ink, margin: '6px 0 12px'}}>My $400</div>{row('Savings', save, w(56) + d)}{row('Debt', debt, w(58) + d)}</>}
      </Box>
    </div>
  );
};
const Flip: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{opacity: interpolate(f, [S4, S4 + 6], [0, 1], CL)}}>
      <Phone x={70} cap="Her phone" save={150} debt={250} d={0}/><Phone x={498} cap="His phone" save={300} debt={100} d={4}/>
      <Center y={1010}><Tag p={sp(f, w(55), bounce)} t="Our tip, not the study's" size={32}/></Center>
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S5 + 1} tap={TAP} w={835} title="Don't tell me your number." sub="Write yours down. We flip tonight." thumbTop="Split" thumbBottom="$400" who="Your partner" whoSub="no peeking" initials="P"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1092, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY, opacity: interpolate(f, [S5 + 14, S5 + 20], [0, 1], CL)}}>Akana &amp; Lee, Philadelphia Fed, 2026 · Study 2</div>
      <Center y={1138}><Tag p={sp(f, S5 + 18, soft)} t="Study details in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 583, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PEOPLE · REAL STUDY</div>;
const SFX: [string, number, number][] = [['pop', w(8), 0.3], ['pop', w(13), 0.35], ['thud', w(18), 0.35], ['whoosh', S2, 0.35], ['pop', w(29), 0.4], ['pop', w(31), 0.4],
  ['whoosh', S3, 0.4], ['pop', w(43), 0.4], ['thud', w(52), 0.45], ['whoosh', S4, 0.35], ['pop', w(56), 0.35], ['whoosh', w(59), 0.3], ['pop', w(62) + 6, 0.4], ['whoosh', S5, 0.35], ['pop', TAP, 0.35]];

export const S400SavingsOrDebt: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Pays/></Scene>
    <Scene from={S3} to={S4} cut><Study/></Scene>
    <Scene from={S4} to={S5} cut><Flip/></Scene>
    <Scene from={S5} to={END_S400} last cut><End/></Scene>
    <People/>
    <Frost/><Headline W={W} groups={GROUPS} hl={HL} size={68}/><Label/>
    <Sequence from={END_S400 - 6}><AbsoluteFill><Background/><Hook/><People/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={68}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s400d.wav')}/>
    {SFX.map(([n, fr, v], i) => <Sequence key={i} from={fr}><Audio src={staticFile(`${n}.wav`)} volume={v}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover ----------------
export const S400SavingsOrDebtCover: React.FC = () => {
  const h = 580, sw = h * 600 / 810;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 310, left: 50, right: 50, textAlign: 'center', fontWeight: 800, letterSpacing: -2, color: C.ink}}>
        <div style={{fontSize: 92, lineHeight: 1.08}}>She said <span style={{color: C.orange}}>savings.</span><br/>Then she did this:</div>
      </div>
      <div style={{position: 'absolute', left: 110, top: 560}}><Box w={860} style={{padding: '24px 34px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div><Cap t="Her leftover $400"/><div style={{fontSize: 56, fontWeight: 800, marginTop: 8}}>Car loan</div></div>
        <span style={{fontSize: 84, fontWeight: 800, letterSpacing: -3, color: C.orange}}>−$400</span></Box></div>
      <div style={{position: 'absolute', left: 330, top: 790, zIndex: 3, fontWeight: 800, fontSize: 50, padding: '18px 32px', borderRadius: 38, borderBottomRightRadius: 8, background: C.ink, color: WHITE, whiteSpace: 'nowrap'}}>You told Mom savings!</div>
      <Img src={staticFile('couple/her_worried.png')} style={{position: 'absolute', left: 290 - sw / 2, top: 850, height: h, width: sw}}/>
      <Img src={staticFile('couple/him_confused.png')} style={{position: 'absolute', left: 770 - sw / 2, top: 880, height: h - 30, width: sw * (h - 30) / h}}/>
      <div style={{position: 'absolute', top: 1450, left: 50, right: 50, textAlign: 'center', fontSize: 74, fontWeight: 800, letterSpacing: -2, color: C.orange, lineHeight: 1.1}}>Her mom only<br/>asked a question.</div>
    </AbsoluteFill>
  );
};
