// Study Reel S397 (2026-12-30-s397-overtime-phone): two coworkers, the same $600 phone, $630 each: his from a giveaway,
// hers from two weekends of overtime. Whose money goes first?
// Source: Teng, Zhang, Qi et al. (2026), "Revisiting the psychology of windfall gains: replication and extensions
// Registered Report of Arkes et al. (1994)'s studies 1, 2 and 3", Royal Society Open Science, doi 10.1098/rsos.262099
// (open copy PMC13823358), Study 1. 703 US adults (Prolific), one version each; earn $1,200 a week, shopping for a
// ~$600 phone; $630 won in a store's online giveaway (n = 350) or earned by overtime on two weekends (n = 353).
// Chose "buy the phone now": 245/350 = 70% vs 270/353 = 76.5% (chi2 p = .052; 1-7 scale 4.91 vs 5.20, p = .040,
// g = -0.15, small). The 1994 original found the opposite. Authors suspect winners felt the money was undeserved.
// Illustrative: the two coworkers and his line. "Give overtime a job before it lands" is our tip, not a tested arm.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s397o.json';
import {makeWords, clock, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[3, 3, '$600'], [7, 7, '$630'], [32, 33, '700'], [41, 42, '70%'], [46, 49, '76.5%.']]);
const GROUPS = (() => {
  const g: [number, number][] = []; let a = 0;
  W.forEach((x, i) => {
    const n = i - a + 1, end = /[.?!:]["”]?$/.test(x.w);
    if (i === W.length - 1 || end || n >= 9) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const KEYS = new Set(['$600', '$630', 'giveaway.', 'overtime', 'first?', '"Free', 'buying."', 'replication,', '700', '70%', '76.5%.', 'Small', 'wrong', 'earned', "hadn't.", 'job', 'lands.', 'shift', 'buddy.']);
const HL = new Set(W.map((x, i) => (KEYS.has(x.w) ? i : -1)).filter((i) => i >= 0));
const {at, ln} = clock(RAW);
const w = (i: number) => ln(i);
const S2 = at(23) - 6, S3 = at(29) - 6, S4 = at(63) - 6, S5 = at(70) - 6;
const TAP = at(RAW.length - 1) + 4;
export const END_S397O = Math.min(Math.round((RAW[RAW.length - 1].e + 1.0) * 30), 960);
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- the two coworkers, one persistent layer ----------------
const H = 380, SW = H * 600 / 810, SY = 1180, XM = 235, XF = 735;
const cur = (f: number, s: [number, Mood][]) => { let m = s[0][1], c = -99; for (const [t, v] of s) if (f >= t) { m = v; if (t > 0) c = t; } return {m, c}; };
const HIM: [number, Mood][] = [[0, 'neutral'], [w(24), 'happy'], [w(46), 'confused']];
const HER: [number, Mood][] = [[0, 'neutral'], [w(19), 'confused'], [w(56), 'happy']];
const Figure: React.FC<{who: 'him' | 'maya'; steps: [number, Mood][]; x: number; d: number}> = ({who, steps, x, d}) => {
  const f = useCurrentFrame(); const {m, c} = cur(f, steps); const b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.08 : 0;
  return <div style={{position: 'absolute', left: x - SW / 2, top: SY + Math.sin((f + d * 9) / 46 * Math.PI) * 4}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string; orange?: boolean; p?: number}> = ({x, t, orange, p = 1}) => (
  <div style={{position: 'absolute', top: 1572, left: x - 190, width: 380, display: 'flex', justifyContent: 'center'}}>
    <span style={{fontFamily, fontWeight: 700, fontSize: 34, whiteSpace: 'nowrap', borderRadius: 999, padding: '10px 28px', background: orange ? C.orange : C.ink, color: WHITE,
      transform: `scale(${1 + 0.1 * p})`}}>{t}</span>
  </div>
);
const People: React.FC = () => {
  const f = useCurrentFrame();
  return (
  <AbsoluteFill>
    <Figure who="him" steps={HIM} x={XM} d={0}/><Figure who="maya" steps={HER} x={XF} d={5}/>
    <NameTag x={XM} t="Won $630" orange p={pulseAt(f, w(7))}/><NameTag x={XF} t={f >= w(56) ? 'Bought the phone' : 'Earned $630'} p={pulseAt(f, w(16)) + pulseAt(f, w(56))}/>
  </AbsoluteFill>
  );
};

// ---------------- scene 1-2: the cart and the two $630s ----------------
const Note: React.FC<{p: number; y: number; t: string; s: string}> = ({p, y, t, s}) => (
  <div style={{position: 'absolute', left: 32, right: 32, top: y, height: 92, borderRadius: 22, background: ROW, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px',
    opacity: Math.min(p * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(p, 1.06)})`}}>
    <span style={{fontSize: 36, fontWeight: 800, color: C.ink}}>{t}</span><span style={{fontSize: 46, fontWeight: 800, color: C.orange}}>{s}</span>
  </div>
);
const Days: React.FC<{f: number}> = ({f}) => (
  <div style={{display: 'flex', gap: 10, position: 'absolute', left: 32, top: 362}}>
    {['SAT', 'SUN', 'SAT', 'SUN'].map((d, i) => { const p = sp(f, w(13) + i * 4, bounce); return (
      <div key={i} style={{width: 112, height: 56, borderRadius: 14, background: C.ink, color: WHITE, fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: Math.min(p * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.06)})`}}>{d}</div>); })}
    <div style={{height: 56, display: 'flex', alignItems: 'center', fontSize: 28, fontWeight: 800, color: GREY, marginLeft: 8, opacity: interpolate(f, [w(16), w(16) + 6], [0, 1], CL)}}>overtime</div>
  </div>
);
const Cart: React.FC<{still?: boolean}> = ({still}) => {
  const f = still ? 0 : useCurrentFrame();
  const cam = interpolate(f, [0, S3], [1, 1.03], CL);
  const q = pulseAt(f, w(19)) + pulseAt(f, w(22));
  const buy = pulseAt(f, w(25)) + pulseAt(f, w(28));
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '487px 860px'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 635}}>
        <Box w={CW} style={{padding: '24px 32px', height: 440, position: 'relative'}}>
          <Cap t="Cart"/>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{width: 62, height: 104, borderRadius: 14, border: `6px solid ${C.ink}`, position: 'relative'}}><div style={{position: 'absolute', left: 18, right: 18, bottom: 6, height: 5, borderRadius: 3, background: C.ink}}/></div>
              <div><div style={{fontSize: 40, fontWeight: 800, color: C.ink}}>New phone</div><div style={{fontSize: 30, fontWeight: 700, color: GREY}}>mid-range</div></div>
            </div>
            <div style={{fontSize: 96, fontWeight: 800, letterSpacing: -4, color: C.ink, transform: `scale(${1 + 0.08 * (pulseAt(f, 4) + pulseAt(f, w(3)))})`, transformOrigin: 'right center'}}>$600</div>
          </div>
          <Note p={still || f >= w(6) ? (still ? 1 : sp(f, w(6), bounce)) : 0.25} y={168} t="His giveaway win" s="+$630"/>
          <Note p={still || f >= w(11) ? (still ? 1 : sp(f, w(11), bounce)) : 0.25} y={268} t="Her overtime pay" s="+$630"/>
          {!still && <Days f={f}/>}
          <div style={{position: 'absolute', right: 32, top: 30, fontSize: 32, fontWeight: 800, color: WHITE, background: C.orange, borderRadius: 999, padding: '10px 26px',
            transform: `scale(${1 + 0.12 * buy})`}}>Buy now</div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 487 - 58, top: 1110, width: 116, height: 116, borderRadius: 58, background: C.orange, color: WHITE, fontSize: 82, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: still ? 1 : Math.min(sp(f, w(19), bounce) * 1.6, 1) * interpolate(f, [w(25) - 4, w(25) + 2], [1, 0], CL), transform: `scale(${(still ? 1 : Math.min(sp(f, w(19), bounce), 1.08)) + 0.25 * q})`}}>?</div>
    </AbsoluteFill>
  );
};
const Said: React.FC = () => {
  const f = useCurrentFrame(); const p = sp(f, w(25), bounce);
  if (f < w(25)) return null;
  return <div style={{position: 'absolute', left: 70, top: 1094, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(p, 1.06)})`, transformOrigin: '160px bottom'}}>
    <div style={{fontWeight: 800, fontSize: 42, lineHeight: 1.15, padding: '16px 28px', borderRadius: 34, borderBottomLeftRadius: 8, background: C.ink, color: WHITE, whiteSpace: 'nowrap'}}>
      Free money. {f >= w(27) ? "I'm buying." : ''}</div>
  </div>;
};

// ---------------- scene 3: the replication, bars to true scale (0-100%) ----------------
const Bar: React.FC<{t: string; v: number; label: string; a: number; f: number; orange?: boolean}> = ({t, v, label, a, f, orange}) => {
  const p = Math.min(sp(f, a, soft), 1);
  return (
    <div style={{marginTop: 22}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <span style={{fontSize: 34, fontWeight: 800, color: C.ink}}>{t}</span>
        <span style={{fontSize: 56, fontWeight: 800, letterSpacing: -2, color: orange ? C.orange : C.ink, opacity: Math.min(sp(f, a, bounce) * 1.6, 1)}}>{label}</span>
      </div>
      <div style={{height: 48, borderRadius: 12, background: DIV, marginTop: 8, overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${v * p}%`, background: orange ? C.orange : C.ink, borderRadius: 12}}/>
      </div>
    </div>
  );
};
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const gap = sp(f, w(50), bounce), wrong = sp(f, w(52), bounce);
  return (
    <At y={625} p={sp(f, S3 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 36px 22px', height: 500, position: 'relative'}}>
        <Cap t="Chose to buy the phone now"/>
        <Bar t="Giveaway winners" v={70} label="70%" a={w(41)} f={f}/>
        <Bar t="Overtime earners" v={76.5} label="76.5%" a={w(46)} f={f} orange/>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 16, fontSize: 26, fontWeight: 700, color: GREY}}><span>0%</span><span>100%</span></div>
        <div style={{display: 'flex', gap: 14, marginTop: 14, height: 60}}>
          {f >= w(50) && <Tag p={gap} t="Gap: 6.5 points" size={30}/>}
          {f >= w(52) && <Tag p={wrong} t="A 1994 study found the reverse" orange size={30}/>}
        </div>
      </Box>
      <div style={{marginTop: 14, fontSize: 30, fontWeight: 800, color: GREY, opacity: interpolate(f, [w(32), w(32) + 8], [0, 1], CL)}}>Replication · 703 US adults · imagined choice</div>
    </At>
  );
};

// ---------------- scene 4: the move (our tip) ----------------
const Move: React.FC = () => {
  const f = useCurrentFrame();
  const r = (i: number, a: number, t: string, s: string, o?: boolean) => { const p = sp(f, a, bounce); return (
    <div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 104, borderTop: i ? `2px solid ${DIV}` : 'none',
      opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 30}px)`}}>
      <span style={{fontSize: 38, fontWeight: 800, color: C.ink}}>{t}</span><span style={{fontSize: 40, fontWeight: 800, color: o ? C.orange : C.ink}}>{s}</span></div>); };
  return (
    <At y={635} p={sp(f, S4 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 36px', height: 430}}>
        <Cap t="Our tip, not the study"/>
        {r(0, w(63) + 2, 'Overtime pay', '$630', true)}
        {r(1, w(66), 'Its job', 'Savings first')}
        {r(2, w(67), 'Set the transfer', 'Before payday')}
      </Box>
    </At>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S5 + 1} tap={TAP} w={835} title="Overtime money goes first?" sub="Let's give ours a job." thumbTop="Phone" thumbBottom="$630" who="Shift buddy" whoSub="works the weekends too" initials="S"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1084, textAlign: 'center', fontSize: 28, fontWeight: 700, color: GREY, opacity: interpolate(f, [S5 + 14, S5 + 20], [0, 1], CL)}}>Teng et al., Royal Society Open Science 2026</div>
      <Center y={1130}><Tag p={sp(f, S5 + 18, soft)} t="Study details in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 583, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PEOPLE · REAL STUDY</div>;
const SFX: [string, number, number][] = [['pop', w(6), 0.35], ['pop', w(11), 0.35], ['pop', w(13), 0.25], ['pop', w(14) + 4, 0.25], ['pop', w(19), 0.35], ['pop', w(25), 0.4],
  ['whoosh', S3, 0.4], ['pop', w(41), 0.35], ['thud', w(46), 0.45], ['pop', w(50), 0.3], ['pop', w(52), 0.3], ['whoosh', S4, 0.35], ['pop', w(66), 0.3], ['whoosh', S5, 0.35], ['pop', TAP, 0.35]];

export const S397Overtime: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S3} first><Cart/></Scene>
    <Scene from={S3} to={S4} cut><Study/></Scene>
    <Scene from={S4} to={S5} cut><Move/></Scene>
    <Scene from={S5} to={END_S397O} last cut><End/></Scene>
    {/* S2 keeps the cart on screen; his line pops beside him */}
    <Sequence from={0} durationInFrames={S3}><Said/></Sequence>
    <People/>
    <Frost/><Headline W={W} groups={GROUPS} hl={HL} size={66}/><Label/>
    <Sequence from={END_S397O - 6}><AbsoluteFill><Background/><Cart still/><People/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={66}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s397o.wav')}/>
    {SFX.map(([n, fr, v], i) => <Sequence key={i} from={fr}><Audio src={staticFile(`${n}.wav`)} volume={v}/></Sequence>)}
  </AbsoluteFill>
);
export const _S2 = S2;

// ---------------- designed cover (round 2: faces mid-reaction, his line, the two $630s) ----------------
export const S397OvertimeCover: React.FC = () => {
  const h = 600, sw = h * 600 / 810;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 310, left: 60, right: 60, textAlign: 'center', fontWeight: 800, letterSpacing: -2, color: C.ink}}>
        <div style={{fontSize: 92, lineHeight: 1.08}}>He <span style={{color: C.orange}}>won</span> $630.</div>
        <div style={{fontSize: 92, lineHeight: 1.08}}>She <span style={{color: C.orange}}>worked</span> for $630.</div>
      </div>
      <div style={{position: 'absolute', left: 90, top: 560, display: 'flex', gap: 30}}>
        <Box w={430} style={{padding: '20px 26px'}}><Cap t="Giveaway win"/><div style={{fontSize: 64, fontWeight: 800, color: C.orange}}>+$630</div></Box>
        <Box w={430} style={{padding: '20px 26px'}}><Cap t="2 weekends overtime"/><div style={{fontSize: 64, fontWeight: 800, color: C.orange}}>+$630</div></Box>
      </div>
      <div style={{position: 'absolute', left: 80, top: 800}}>
        <div style={{fontWeight: 800, fontSize: 48, padding: '18px 32px', borderRadius: 38, borderBottomLeftRadius: 8, background: C.ink, color: WHITE, whiteSpace: 'nowrap'}}>Free money. I'm buying.</div>
      </div>
      <Img src={staticFile('couple/him_happy.png')} style={{position: 'absolute', left: 280 - sw / 2, top: 900, height: h, width: sw}}/>
      <Img src={staticFile('couple/maya_confused.png')} style={{position: 'absolute', left: 800 - sw / 2, top: 900, height: h, width: sw}}/>
      <div style={{position: 'absolute', left: 540 - 62, top: 1080, width: 124, height: 124, borderRadius: 62, background: C.orange, color: WHITE, fontSize: 90, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div>
      <div style={{position: 'absolute', top: 1495, left: 40, right: 40, textAlign: 'center', fontSize: 62, fontWeight: 800, letterSpacing: -2, color: C.orange, lineHeight: 1.1}}>Same $600 phone. Who buys it?</div>
    </AbsoluteFill>
  );
};
