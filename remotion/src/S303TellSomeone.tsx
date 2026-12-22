// Study Reel S303 (2026-12-22-s303-tell-someone): two sisters, same $5,000 goal. Ana told her husband; her sister told nobody.
// Source: Peetz, J., Buehler, R. & Wells, T. (2025). "Goals Out Loud." Personality and Social Psychology Bulletin,
// doi 10.1177/01461672251382271 (full text PMC13507492). Studies 2-4: three randomized experiments, 784 people in the
// final samples (263 + 427 + 94), asked to share a personal goal or not, one week later, self-reported.
//   Average effect of being asked to share: support d 0.20, effort d 0.20 (Table 7).
//   Progress: measured in two of the three, no difference (3.96 vs 3.98, p .920; 3.97 vs 3.56, p .276).
// Any personal goal, not only money. Illustrative: Ana, her husband, her sister, the $5,000 and the boots.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s303t.json';
import {makeWords, makeLines, clock, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[2, 4, '$5,000.'], [17, 17, '$200'], [24, 25, '$5,000?"']]);
const GROUPS = (() => {
  const g: [number, number][] = []; let a = 0;
  W.forEach((x, i) => {
    const n = i - a + 1, end = /[.?!]["”]?$/.test(x.w);
    if (i === W.length - 1 || end || x.w === 'experiments,' || (/^(goal|support|effort,)$/.test(x.w) && n >= 6) || (n >= 9)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const KEYS = new Set(['$5,000.', 'told', 'secret.', 'harder?', 'boots.', '$5,000?"', 'hate', 'back.', 'matter?', 'support', 'effort,', 'not', 'progress.', 'trade', 'yours']);
const HL = new Set(W.map((x, i) => (KEYS.has(x.w) ? i : -1)).filter((i) => i >= 0));
const {at, ln} = clock(RAW);
const w = (i: number) => ln(i);
const S2 = at(17) - 6, S3 = at(41) - 6, S4 = at(62) - 6, S5 = at(68) - 6;
const TAP = at(RAW.length - 1) + 4;
export const END_S303T = Math.round((RAW[RAW.length - 1].e + 1.0) * 30);
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- three people, one persistent layer ----------------
const H = 340, SW = H * 600 / 810, SY = 1215;
const XA = 185, XH = 415, XS = 745;
const cur = (f: number, s: [number, Mood][]) => { let m = s[0][1], c = -99; for (const [t, v] of s) if (f >= t) { m = v; if (t > 0) c = t; } return {m, c}; };
const ANA: [number, Mood][] = [[0, 'happy'], [w(14), 'neutral'], [w(17), 'happy'], [w(21), 'worried'], [w(26), 'frustrated'], [w(33), 'neutral'], [w(37), 'confused'], [w(50), 'happy']];
const HUB: [number, Mood][] = [[0, 'neutral'], [w(8), 'happy'], [w(17), 'neutral'], [w(20), 'happy'], [w(37), 'confused'], [w(50), 'happy']];
const SIS: [number, Mood][] = [[0, 'neutral'], [w(12), 'worried'], [w(17), 'happy'], [w(26), 'neutral'], [w(33), 'neutral'], [w(37), 'confused'], [w(50), 'neutral'], [w(62), 'happy']];
const Figure: React.FC<{who: 'him' | 'her' | 'maya'; steps: [number, Mood][]; x: number; d: number}> = ({who, steps, x, d}) => {
  const f = useCurrentFrame(); const {m, c} = cur(f, steps); const b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.07 : 0;
  return <div style={{position: 'absolute', left: x - SW / 2, top: SY + Math.sin((f + d * 9) / 46 * Math.PI) * 4}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string; orange?: boolean}> = ({x, t, orange}) => (
  <div style={{position: 'absolute', top: 1572, left: x - 160, width: 320, display: 'flex', justifyContent: 'center'}}>
    <span style={{fontFamily, fontWeight: 700, fontSize: 32, whiteSpace: 'nowrap', borderRadius: 999, padding: '10px 26px', background: orange ? C.orange : C.ink, color: WHITE}}>{t}</span>
  </div>
);
const People: React.FC = () => (
  <AbsoluteFill>
    <Figure who="her" steps={ANA} x={XA} d={0}/><Figure who="him" steps={HUB} x={XH} d={3}/><Figure who="maya" steps={SIS} x={XS} d={6}/>
    <NameTag x={XA} t="Ana"/><NameTag x={XH} t="Her husband"/><NameTag x={XS} t="Her sister" orange/>
  </AbsoluteFill>
);

// ---------------- drawn shapes (no emoji) ----------------
const Lock: React.FC<{p: number; s?: number}> = ({p, s = 58}) => (
  <svg width={s} height={s} viewBox="0 0 58 58"><path d={`M17 ${26 - 10 * (1 - p)} V17 a12 12 0 0 1 24 0 V26`} fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round"/>
    <rect x={9} y={25} width={40} height={29} rx={8} fill={C.ink}/><circle cx={29} cy={38} r={5} fill={WHITE}/></svg>
);
const Talk: React.FC<{s?: number}> = ({s = 58}) => (
  <svg width={s} height={s} viewBox="0 0 58 58"><path d="M10 8 h38 a7 7 0 0 1 7 7 v20 a7 7 0 0 1 -7 7 H26 L13 53 V42 h-3 a7 7 0 0 1 -7 -7 V15 a7 7 0 0 1 7 -7 z" fill={C.orange}/>
    <path d="M15 20 h28 M15 30 h18" stroke={WHITE} strokeWidth={5} strokeLinecap="round"/></svg>
);
const Boots: React.FC<{s?: number}> = ({s = 170}) => {
  const one = (x: number) => <g transform={`translate(${x} 0)`}>
    <path d="M12 8 h40 v66 c0 8 30 9 38 20 c4 6 4 14 4 18 H12 z" fill={C.orange}/><path d="M12 8 h40 v14 H12 z" fill={C.ink}/>
    <path d="M10 108 h88 v12 H10 z M10 118 h26 v12 h-26 z" fill={C.ink}/><path d="M40 48 h12 M40 60 h12" stroke={WHITE} strokeWidth={4} strokeLinecap="round"/></g>;
  return <svg width={s} height={s * 136 / 170} viewBox="0 0 170 136">{one(70)}{one(0)}</svg>;
};

// ---------------- scene 1: same goal, one tells ----------------
const PW = 455;
const GoalCard: React.FC<{who: string; tell: boolean; p: number; money: number}> = ({who, tell, p, money}) => (
  <Box w={PW} style={{padding: '24px 28px 26px', height: 372}}>
    <Cap t={who}/>
    <div style={{fontSize: 96, fontWeight: 800, letterSpacing: -4, lineHeight: 1.05, color: C.ink, marginTop: 8, transform: `scale(${1 + 0.07 * money})`, transformOrigin: 'left center'}}>$5,000</div>
    <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>to save in 2027</div>
    <div style={{marginTop: 24, borderRadius: 20, background: ROW, padding: '20px 20px', display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${1 + 0.07 * p})`}}>
      {tell ? <Talk/> : <Lock p={1 - 0.7 * p}/>}
      <div><div style={{fontSize: 36, fontWeight: 800, color: tell ? C.orange : C.ink, lineHeight: 1.1}}>{tell ? 'Told him' : 'Secret'}</div>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>{tell ? 'he knows' : 'nobody knows'}</div></div>
    </div>
  </Box>
);
const Hook: React.FC<{still?: boolean}> = ({still}) => {
  const f = still ? 0 : useCurrentFrame();
  const m = pulseAt(f, 5) + pulseAt(f, w(2)) + pulseAt(f, 34) + pulseAt(f, 62);
  const fly = Math.min(Math.max(sp(f, w(7), soft), 0), 1), lk = sp(f, w(11), bounce);
  const cam = interpolate(f, [0, S2], [1, 1.03], CL);
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '540px 860px'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 640}}><GoalCard who="Ana's goal" tell p={pulseAt(f, 20) + pulseAt(f, w(6)) + pulseAt(f, w(8)) + pulseAt(f, w(15))} money={m}/></div>
      <div style={{position: 'absolute', left: GRID.r - PW, top: 640}}><GoalCard who="Her sister's goal" tell={false} p={pulseAt(f, 48) + pulseAt(f, w(9)) + pulseAt(f, w(13)) + pulseAt(f, w(15) + 6)} money={m}/></div>
      {f >= w(6) && <div style={{position: 'absolute', left: XA - 75 + (XH - XA) * fly, top: 1138 - 45 * Math.sin(fly * Math.PI), width: 150, textAlign: 'center', fontSize: 34, fontWeight: 800, color: WHITE,
        background: C.orange, borderRadius: 999, padding: '10px 0', transform: `scale(${Math.min(sp(f, w(6), bounce), 1.08) + 0.12 * pulseAt(f, w(15))})`}}>$5,000</div>}
      {f >= w(11) && <div style={{position: 'absolute', left: XS - 45, top: 1090 - 60 * (1 - Math.min(lk, 1)), opacity: Math.min(lk * 2, 1), transform: `scale(${1 + 0.18 * pulseAt(f, w(13)) + 0.12 * pulseAt(f, w(15) + 6)})`}}><Lock p={Math.min(Math.max(sp(f, w(13), soft), 0), 1)} s={90}/></div>}
      <div style={{position: 'absolute', left: 540 - 55, top: 1010, width: 110, height: 110, borderRadius: 55, background: C.orange, color: WHITE, fontSize: 76, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.35 * pulseAt(f, w(14)) + 0.2 * pulseAt(f, w(16))})`}}>?</div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the same boots ----------------
const BootCard: React.FC<{who: string; back: number; p: number}> = ({who, back, p}) => (
  <Box w={PW} style={{padding: '20px 24px', height: 250, position: 'relative', opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <Cap t={who}/>
    <div style={{position: 'absolute', left: 24, top: 82, opacity: 1 - 0.75 * back, transform: `translateY(${-14 * back}px) scale(${1 - 0.12 * back})`}}><Boots/></div>
    <div style={{position: 'absolute', right: 26, top: 88, textAlign: 'right'}}>
      <div style={{fontSize: 68, fontWeight: 800, letterSpacing: -3, lineHeight: 1, color: back > 0.5 ? GREY : C.ink}}>$200</div>
      <div style={{marginTop: 16, fontSize: 34, fontWeight: 800, color: back > 0.3 ? C.orange : GREY}}>{back > 0.3 ? 'put back' : 'in hand'}</div>
    </div>
  </Box>
);
const Say: React.FC<{p: number; t: string; dark?: boolean; top: number; left: number; mw: number; tail: number}> = ({p, t, dark, top, left, mw, tail}) => (
  <div style={{position: 'absolute', left, top, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(p, 1.06)})`, transformOrigin: `${tail}px bottom`}}>
    <div style={{position: 'relative', maxWidth: mw, fontWeight: 800, fontSize: 42, lineHeight: 1.15, padding: '20px 28px', borderRadius: 30, background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink,
      boxShadow: '0 10px 26px rgba(60,30,10,0.13)'}}>{t}
      <div style={{position: 'absolute', left: tail - 14, bottom: -20, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `22px solid ${dark ? C.ink : WHITE}`}}/>
    </div>
  </div>
);
const Shop: React.FC = () => {
  const f = useCurrentFrame();
  const back = Math.min(Math.max(sp(f, w(34), soft), 0), 1);
  const his = sp(f, w(21), bounce), hers = sp(f, w(26), bounce), quiet = sp(f, w(23), bounce), so = sp(f, w(37), bounce);
  const talk = f < w(37);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 630}}><BootCard who="Ana" back={back} p={sp(f, S2 + 2, soft)}/></div>
      <div style={{position: 'absolute', left: GRID.r - PW, top: 630}}><BootCard who="Her sister" back={back} p={sp(f, S2 + 7, soft)}/></div>
      {talk && f < w(26) && <Say p={his} t="Boots, or the $5,000?" dark top={1060} left={80} mw={540} tail={335}/>}
      {talk && f >= w(26) && <Say p={hers} t="I hate that I told you." top={1060} left={80} mw={540} tail={105}/>}
      {talk && <div style={{position: 'absolute', left: 595, width: 300, top: 1085, textAlign: 'center', fontSize: 36, fontWeight: 800, color: GREY, opacity: Math.min(quiet * 1.4, 1)}}>nobody asks</div>}
      {!talk && <Center y={960}><div style={{opacity: Math.min(so * 1.6, 1), transform: `scale(${0.8 + 0.2 * Math.min(so, 1.06) + 0.06 * pulseAt(f, w(40))})`, textAlign: 'center'}}>
        <div style={{fontSize: 54, fontWeight: 800, letterSpacing: -1.2, color: C.ink, lineHeight: 1.12}}>Same boots, both put back.</div>
        <div style={{fontSize: 54, fontWeight: 800, letterSpacing: -1.2, color: C.orange, lineHeight: 1.2}}>Did telling matter?</div></div></Center>}
    </AbsoluteFill>
  );
};

// ---------------- scene 3: what the experiments found, in words (no bars: the paper's effect is an average) ----------------
const Res: React.FC<{k: string; v: string; sub?: string; p: number; hot?: boolean; now?: number}> = ({k, v, sub, p, hot, now = 0}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `2px solid ${DIV}`, minHeight: 104}}>
    <div><div style={{fontSize: 40, fontWeight: 800, color: C.ink, lineHeight: 1.1}}>{k}</div>{sub && <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>{sub}</div>}</div>
    <div style={{fontSize: 46, fontWeight: 800, letterSpacing: -1, color: hot ? C.orange : C.ink, whiteSpace: 'nowrap', opacity: Math.min(p * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(p, 1.06) + 0.08 * now})`, transformOrigin: 'right center'}}>{v}</div>
  </div>
);
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const n = sp(f, w(42), bounce);
  return (
    <At y={625} p={sp(f, S3 + 2, soft)}>
      <Box w={CW} style={{padding: '20px 30px 18px'}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16, transform: `scale(${0.94 + 0.06 * Math.min(n, 1.05)})`, transformOrigin: 'left center'}}>
          <span style={{fontSize: 72, fontWeight: 800, letterSpacing: -3, color: C.orange, lineHeight: 1.05}}>784</span>
          <span style={{fontSize: 34, fontWeight: 800, color: C.ink}}>people, 3 randomized experiments</span>
        </div>
        <div style={{fontSize: 32, fontWeight: 800, color: C.ink, margin: '4px 0 12px', opacity: interpolate(f, [w(44), w(45)], [0, 1], CL)}}>On average, vs people not asked to tell</div>
        <Res k="Support" sub="from other people" v="more" p={sp(f, w(51), bounce)} hot/>
        <Res k="Effort" v="a bit more" p={sp(f, w(55), bounce)} hot/>
        <Res k="Progress" sub="checked in 2 of the 3" v="no difference" p={sp(f, w(59), bounce)} now={pulseAt(f, w(61))}/>
        <div style={{borderTop: `2px solid ${DIV}`, paddingTop: 12, fontSize: 30, fontWeight: 700, color: GREY}}>Self-reported, 1 week. Any goal, not just money.</div>
      </Box>
    </At>
  );
};

// ---------------- scene 4: trade goals ----------------
const Trade: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [w(64), w(65) + 8], [0, 1], CL), e = k * k * (3 - 2 * k);
  const cw = 395, dx = CW - cw;
  const card = (t: string, v: string, x: number, y: number, hot: boolean, p: number) => (
    <div style={{position: 'absolute', left: GRID.l + x, top: 790 + y, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(p, 1.05)})`}}>
      <Box w={cw} style={{height: 250, padding: '26px 28px'}}><Cap t={t} c={hot ? C.orange : GREY}/>
        <div style={{fontSize: 80, fontWeight: 800, letterSpacing: -3, color: hot ? C.orange : C.ink, marginTop: 14, lineHeight: 1}}>{v}</div>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 14}}>said out loud</div></Box></div>);
  const arc = Math.sin(e * Math.PI) * 45;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 640, textAlign: 'center', fontSize: 46, fontWeight: 800, color: C.ink, opacity: Math.min(sp(f, S4 + 2, soft) * 1.5, 1)}}>One goal each, tonight</div>
      {card('Your goal', '$5,000', dx * e, -arc, true, sp(f, S4 + 3, bounce))}
      {card('Their goal', '$?', dx * (1 - e), arc, false, sp(f, S4 + 6, bounce))}
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S5 + 1} tap={TAP} w={835} title="My goal: $5,000. What's yours?" sub="Ask me about it Sunday." thumbTop="Goal" thumbBottom="$5K" who="Your partner" whoSub="trade one goal each" initials="P"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1090, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY,
        opacity: interpolate(f, [S5 + 14, S5 + 20], [0, 1], CL)}}>Peetz, Buehler &amp; Wells 2025 · Pers. Soc. Psychol. Bulletin</div>
      <Center y={1138}><Tag p={sp(f, S5 + 18, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 580, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PEOPLE · REAL STUDY</div>;
const SFX: [string, number, number][] = [
  ['pop', w(6), 0.3], ['pop', w(13), 0.3], ['thud', w(14), 0.35], ['whoosh', S2, 0.4], ['pop', w(21), 0.35], ['pop', w(26), 0.35], ['thud', w(34), 0.4], ['pop', w(37), 0.3],
  ['whoosh', S3, 0.4], ['pop', w(51), 0.35], ['pop', w(55), 0.35], ['thud', w(59), 0.45], ['whoosh', S4, 0.4], ['whoosh', w(64), 0.35], ['whoosh', S5, 0.4], ['pop', TAP, 0.35]];

export const S303TellSomeone: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Shop/></Scene>
    <Scene from={S3} to={S4} cut><Study/></Scene>
    <Scene from={S4} to={S5} cut><Trade/></Scene>
    <Scene from={S5} to={END_S303T} last cut><End/></Scene>
    <People/>
    <Frost/><Headline W={W} groups={GROUPS} hl={HL} size={66}/><Label/>
    <Sequence from={END_S303T - 6}><AbsoluteFill><Background/><Hook/><People/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={66}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s303t.wav')}/>
    {SFX.map(([n, fr, v], i) => <Sequence key={i} from={fr}><Audio src={staticFile(`${n}.wav`)} volume={v}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover ----------------
export const S303TellSomeoneCover: React.FC = () => {
  const h = 470, sw = h * 600 / 810;
  const P: React.FC<{n: string; x: number}> = ({n, x}) => <Img src={staticFile(`couple/${n}.png`)} style={{position: 'absolute', left: x - sw / 2, top: 960, height: h, width: sw}}/>;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 310, left: 60, right: 60, textAlign: 'center', fontWeight: 800, letterSpacing: -2, color: C.ink}}>
        <div style={{fontSize: 74, lineHeight: 1.12}}>Same goal: <span style={{color: C.orange}}>$5,000</span></div>
        <div style={{fontSize: 60, lineHeight: 1.18, marginTop: 8}}>She told him.<br/>Her sister kept it secret.</div>
      </div>
      <Say p={1} t="Boots, or the $5,000?" dark top={640} left={150} mw={560} tail={340}/>
      <Say p={1} t="I hate that I told you." top={790} left={70} mw={560} tail={150}/>
      <P n="her_frustrated" x={215}/><P n="him_happy" x={490}/><P n="maya_worried" x={860}/>
      <div style={{position: 'absolute', left: 805, top: 830}}><Lock p={1} s={110}/></div>
      <div style={{position: 'absolute', top: 1455, left: 60, right: 60, textAlign: 'center', fontSize: 78, fontWeight: 800, letterSpacing: -2, color: C.orange}}>Who tries harder?</div>
    </AbsoluteFill>
  );
};
