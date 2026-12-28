// Study Reel S383 (2026-12-28-s383-ask-me-friday): two sisters; one decides how much to save with the cash in her hand, one before
// she gets it. Result: the same savings.
// Source: Spantig, L. "Cash in hand and savings decisions", Journal of Economic Behavior and Organization 188 (2021) 1206-1220.
//   300 women, microfinance clients in Laguna, the Philippines, spring 2017; randomized who held the cash for ~15 minutes first.
//   Pooled savings: 42% of the average earnings; no difference between groups (rank-sum p = .792; can detect 10% of earnings).
//   Everyone was offered a 20% match on money still saved after four weeks.
// Illustrative: the sisters, the $20 bet and the Friday question (our tip, not the study's).
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s383f.json';
import {makeWords, clock, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[38, 39, '300'], [61, 61, '$20."']]);
const GROUPS = (() => {
  const g: [number, number][] = []; let a = 0;
  W.forEach((x, i) => { if (i === W.length - 1 || /[.?!:]["”]?$/.test(x.w) || x.w === 'cash,' || x.w === 'Friday,' || (x.w === 'hand,' && i > 10)) { g.push([a, i]); a = i + 1; } });
  return g;
})();
const KEYS = new Set(['cash', 'gone."', 'before', 'more?', 'holding', "hasn't", 'you', '300', 'hand,', 'before.', 'same.', '$20."', 'Friday,', 'hand."', 'what?"', 'saving."', 'ask.']);
const HL = new Set(W.map((x, i) => (KEYS.has(x.w) ? i : -1)).filter((i) => i >= 0));
const {ln: w} = clock(RAW);
const S2 = w(16) - 3, S3 = w(38) - 3, S4 = w(58) - 3, S5 = w(76) - 3;
const TAP = w(82) + 7;
export const END_S383 = Math.round((RAW[RAW.length - 1].e + 0.5) * 30);
const pulse = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);
const c01 = (x: number) => Math.min(Math.max(x, 0), 1);

// ---------------- the sisters, one persistent layer ----------------
const H = 380, SW = H * 600 / 810, SY = 1190, XA = 285, XS = 715;
const cur = (f: number, s: [number, Mood][]) => { let m = s[0][1], c = -99; for (const [t, v] of s) if (f >= t) { m = v; if (t > 0) c = t; } return {m, c}; };
const ANA: [number, Mood][] = [[0, 'worried'], [w(6), 'sad'], [w(10), 'confused'], [w(16), 'neutral'], [w(33), 'happy'], [w(38), 'neutral'], [w(55), 'confused'], [w(58), 'frustrated'], [w(63), 'happy'], [w(76), 'happy']];
const SIS: [number, Mood][] = [[0, 'neutral'], [w(6), 'confused'], [w(10), 'happy'], [w(16), 'neutral'], [w(33), 'confused'], [w(38), 'neutral'], [w(55), 'happy'], [w(63), 'confused'], [w(73), 'happy']];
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
const Bill: React.FC<{s?: number; t?: string}> = ({s = 200, t = '$'}) => (
  <svg width={s} height={s * 0.46} viewBox="0 0 200 92"><rect x={3} y={3} width={194} height={86} rx={12} fill={WHITE} stroke={C.ink} strokeWidth={6}/>
    <circle cx={100} cy={46} r={t === '$' ? 25 : 34} fill={C.orange}/><text x={100} y={57} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={32} fill={WHITE}>{t}</text>
    <circle cx={30} cy={46} r={7} fill={C.ink}/><circle cx={170} cy={46} r={7} fill={C.ink}/></svg>
);
const Envelope: React.FC<{s?: number}> = ({s = 230}) => (
  <svg width={s} height={s * 0.66} viewBox="0 0 230 152"><rect x={5} y={5} width={220} height={142} rx={16} fill={ROW} stroke={C.ink} strokeWidth={7} strokeDasharray="20 13"/>
    <path d="M10 14 L115 90 L220 14" fill="none" stroke={C.ink} strokeWidth={7} strokeDasharray="20 13" strokeLinejoin="round"/></svg>
);
const Say: React.FC<{p: number; t: string; dark?: boolean; top: number; left?: number; right?: number; tail: 'l' | 'r'; size?: number}> = ({p, t, dark, top, left, right, tail, size = 46}) => (
  <div style={{position: 'absolute', left, right, top, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(p, 1.06)})`, transformOrigin: tail === 'l' ? '80px bottom' : 'right bottom'}}>
    <div style={{position: 'relative', fontWeight: 800, fontSize: size, lineHeight: 1.15, padding: '20px 32px', borderRadius: 30, background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink, whiteSpace: 'nowrap',
      boxShadow: '0 10px 26px rgba(60,30,10,0.16)'}}>{t}
      <div style={{position: 'absolute', [tail === 'l' ? 'left' : 'right']: 70, bottom: -20, width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderTop: `22px solid ${dark ? C.ink : WHITE}`} as React.CSSProperties}/>
    </div>
  </div>
);

// ---------------- scenes 1 and 2: same payday, two ways to decide ----------------
const CH = 400;
const Hook: React.FC<{still?: boolean}> = ({still}) => {
  const f = still ? 0 : useCurrentFrame();
  const pop = (a: number) => pulse(f, a);
  const back = f >= S2 ? sp(f, S2, bounce) : 0;
  const onA = (f >= w(20) && f < w(25)) || f < w(8), onB = f >= w(25) && f < w(33);
  const card = (on: boolean, off: boolean) => ({height: CH, padding: '22px 26px', boxShadow: `0 14px 34px rgba(60,30,10,0.13), 0 0 0 ${on && f >= S2 ? 6 : 0}px ${C.orange}`, opacity: off ? 0.55 : 1}) as React.CSSProperties;
  return (
    <AbsoluteFill style={{transform: `scale(${interpolate(f, [0, S3], [1, 1.02], CL)})`, transformOrigin: '487px 860px'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 640, width: CW, display: 'flex', justifyContent: 'space-between'}}>
        <Box w={405} style={card(onA, onB)}>
          <Cap t="Cash in hand"/>
          <div style={{position: 'relative', height: 235, marginTop: 20}}>
            {f >= w(6) && f < S2 && <div style={{position: 'absolute', left: 42, top: 40, width: 270, height: 140, borderRadius: 18, border: `6px dashed ${C.muted}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 76, fontWeight: 800, letterSpacing: -2, color: C.orange, opacity: Math.min(sp(f, w(6), bounce) * 1.4, 1), transform: `scale(${0.8 + 0.2 * Math.min(sp(f, w(6), bounce), 1.06) + 0.05 * pop(w(13))})`}}>$0</div>}
            {[0, 1, 2, 3].map((k) => {
              const go = interpolate(f, [w(5) + k * 5, w(5) + k * 5 + 14], [0, 1], CL);
              const away = f >= S2 ? 1 - c01(back) : go;
              const wob = Math.sin((f + k * 14) / 16) * 3;
              return <div key={k} style={{position: 'absolute', left: 55 + k * 16, top: 118 - k * 34 + wob - away * 210, opacity: 1 - away, transform: `rotate(${-10 + k * 7 + away * 30}deg) scale(${1 + 0.05 * pop(w(1) + k * 3)})`}}><Bill s={215}/></div>;
            })}
          </div>
          <div style={{fontSize: 36, fontWeight: 800, letterSpacing: -0.5}}>{f >= w(7) && f < S2 ? 'Gone by Monday' : "She's holding it"}</div>
        </Box>
        <Box w={405} style={card(onB, onA && f >= S2)}>
          <Cap t="Not paid yet"/>
          <div style={{height: 235, marginTop: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.1 * pop(w(12)) + 0.1 * pop(w(29))}) rotate(${Math.sin(f / 18) * 2}deg)`}}><Envelope/></div>
          <div style={{fontSize: 36, fontWeight: 800, letterSpacing: -0.5}}>Decides first</div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 433, top: 785, width: 110, height: 110, borderRadius: 55, background: C.orange, color: WHITE, fontSize: 76, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
        transform: `scale(${1 + 0.25 * pop(12) + 0.35 * pop(w(18)) + 0.25 * pop(w(32))})`, boxShadow: '0 8px 20px rgba(60,30,10,0.2)'}}>?</div>
      {f >= w(10) && f < S2 && <Say p={sp(f, w(10), bounce)} t="Decide before you get it." top={1068} right={190} tail="r" size={44}/>}
      {f >= w(16) && f < w(33) && <Center y={1080}><Tag p={sp(f, w(16), bounce)} t="Who saves more?" size={44}/></Center>}
      {f >= w(33) && <Say p={sp(f, w(33), bounce)} t="$20 says you do." dark top={1068} left={110} tail="l" size={46}/>}
    </AbsoluteFill>
  );
};

// ---------------- scene 3: the study, bars to true scale (42% of the track) ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [w(54), w(57)], [0, 1], CL);
  const row = (label: string, sub: string, at: number, hot: boolean) => {
    const p = f >= at ? sp(f, at, soft) : 0;
    return (
      <div style={{marginTop: 20, opacity: 0.45 + 0.55 * c01(p)}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}><span style={{fontSize: 40, fontWeight: 800, letterSpacing: -0.5}}>{label}</span><span style={{fontSize: 30, fontWeight: 700, color: GREY}}>{sub}</span></div>
        <div style={{position: 'relative', width: 775, height: 62, background: ROW, borderRadius: 16, marginTop: 8}}>
          <div style={{width: 775 * 0.42 * fill, height: 62, borderRadius: 16, background: hot ? C.orange : C.ink}}/>
          <div style={{position: 'absolute', left: 775 * 0.42 + 22, top: 5, fontSize: 42, fontWeight: 800, letterSpacing: -1, color: hot ? C.orange : C.ink, opacity: f >= w(57) ? 1 : 0,
            transform: `scale(${1 + 0.15 * pulse(f, w(57))})`, transformOrigin: 'left center'}}>same</div>
        </div>
      </div>);
  };
  return (
    <At y={630} p={sp(f, S3 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 30px 20px', position: 'relative'}}>
        <Cap t="Field experiment, the Philippines" c={C.orange}/>
        <div style={{position: 'absolute', right: 26, top: 14, opacity: f >= w(41) ? Math.min(sp(f, w(41), bounce) * 1.5, 1) : 0, transform: `translateY(${(1 - c01(sp(f, w(41), bounce))) * -60}px) rotate(6deg)`}}><Bill s={120}/></div>
        <div style={{fontSize: 42, fontWeight: 800, letterSpacing: -1, marginTop: 6, transform: `scale(${1 + 0.03 * pulse(f, w(42))})`, transformOrigin: 'left center'}}>{f >= w(57) ? 'Saved 42% of their pay, overall' : 'How much of their pay they saved'}</div>
        {row('Cash in hand', '150 women', w(46), true)}
        {row('Chose before', '150 women', w(52), false)}
        <div style={{borderTop: `2px solid ${DIV}`, marginTop: 22, paddingTop: 12, fontSize: 30, fontWeight: 700, color: GREY}}>Tested saving, not spending. 20% match for all.</div>
      </Box>
    </At>
  );
};

// ---------------- scene 4: the bet is paid, and the question ----------------
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [w(62), w(62) + 14], [0, 1], CL);
  const strike = interpolate(f, [w(62) + 8, w(62) + 20], [0, 1], CL);
  const fri = f >= w(63) ? sp(f, w(63), bounce) : 0;
  const day = (d: string, k: number) => {
    const hot = d === 'Fri';
    const on = hot && f >= w(66);
    return <div key={d} style={{width: 138, height: 118, borderRadius: 20, background: on ? C.orange : ROW, color: on ? WHITE : hot ? C.ink : GREY, fontSize: 42, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
      transform: `scale(${1 + (hot ? 0.18 * pulse(f, w(66)) : 0) + 0.06 * pulse(f, w(63) + k * 2)})`}}>{d}</div>;
  };
  return (
    <AbsoluteFill>
      {f < w(63) && <At y={650} p={sp(f, S4 + 1, soft)}><Box w={CW} style={{height: 340, padding: '26px 34px'}}><Cap t="Ana's bet"/>
        <div style={{position: 'relative', display: 'inline-block', fontSize: 74, fontWeight: 800, letterSpacing: -2, marginTop: 16, color: strike > 0.6 ? GREY : C.ink}}>You save more
          <div style={{position: 'absolute', left: -6, top: 46, height: 10, borderRadius: 5, width: `${103 * strike}%`, background: C.orange}}/></div>
        <div style={{position: 'absolute', left: 40 + 490 * slide, top: 200, transform: `rotate(${-4 + 8 * slide}deg)`}}><Bill s={230} t="$20"/></div>
      </Box></At>}
      {f < w(62) && <Say p={sp(f, w(58), bounce)} t="You owe me $20." top={1040} right={190} tail="r" size={50}/>}
      {f >= w(62) && f < w(63) && <Say p={sp(f, w(62), bounce)} t="Fine." dark top={1040} left={110} tail="l" size={50}/>}
      {f >= w(63) && <At y={650} p={fri}><Box w={CW} style={{height: 340, padding: '26px 34px'}}><Cap t={f >= w(72) ? "Every Friday · our tip, not the study's" : 'Next payday'}/>
        {f < w(72)
          ? <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 46}}>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day)}</div>
          : <div style={{marginTop: 34, display: 'flex', alignItems: 'center', gap: 26, transform: `scale(${0.85 + 0.15 * Math.min(sp(f, w(72), bounce), 1.05)})`, transformOrigin: 'left center'}}>
              <div style={{width: 138, height: 138, flexShrink: 0, borderRadius: 24, background: C.orange, color: WHITE, fontSize: 50, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Fri</div>
              <div style={{fontSize: 64, fontWeight: 800, letterSpacing: -2, lineHeight: 1.1}}>How much are you saving?</div></div>}
      </Box></At>}
      {f >= w(63) && f < w(70) && <Say p={sp(f, w(63), bounce)} t="Ask me Friday, cash in hand." dark top={1040} left={110} tail="l" size={50}/>}
      {f >= w(70) && f < w(72) && <Say p={sp(f, w(70), bounce)} t="Ask what?" top={1040} right={190} tail="r" size={50}/>}
      {f >= w(72) && <Say p={sp(f, w(72), bounce)} t="How much I'm saving." dark top={1040} left={110} tail="l" size={50}/>}
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S5} tap={TAP} w={835} title="Ask me Friday, cash in hand: how much am I saving?" sub="I'll ask you too." thumbTop="Every" thumbBottom="Friday" who="Your sister" whoSub="or whoever would really ask" initials="S"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1090, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY, opacity: interpolate(f, [S5 + 10, S5 + 16], [0, 1], CL)}}>Full study in the caption · Spantig 2021</div>
      <Center y={1132}><Tag p={sp(f, S5 + 14, soft)} t="Our tip, not the study's" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 582, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE SISTERS · REAL STUDY</div>;
const SFX: [string, number, number][] = [['whoosh', w(5), 0.35], ['pop', w(10), 0.35], ['pop', S2, 0.35], ['pop', w(20), 0.3], ['pop', w(25), 0.3], ['pop', w(33), 0.35], ['whoosh', S3, 0.4], ['pop', w(46), 0.3], ['pop', w(52), 0.3],
  ['thud', w(57), 0.5], ['whoosh', S4, 0.35], ['whoosh', w(62), 0.3], ['thud', w(64), 0.35], ['pop', w(63), 0.35], ['pop', w(70), 0.3], ['pop', w(72), 0.35], ['whoosh', S5, 0.4], ['pop', TAP, 0.35]];

export const S383AskMeFriday: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S3} first><Hook/></Scene>
    <Scene from={S3} to={S4} cut><Study/></Scene>
    <Scene from={S4} to={S5} cut><Payoff/></Scene>
    <Scene from={S5} to={END_S383} last cut><End/></Scene>
    <People/>
    <Frost/><Headline W={W} groups={GROUPS} hl={HL} size={72}/><Label/>
    <Sequence from={END_S383 - 6}><AbsoluteFill><Background/><Hook/><People/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={72}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s383f.wav')}/>
    {SFX.map(([n, fr, v], i) => <Sequence key={i} from={fr}><Audio src={staticFile(`${n}.wav`)} volume={v}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover (shows the stakes, not the answer) ----------------
export const S383AskMeFridayCover: React.FC = () => {
  const h = 520, sw = h * 600 / 810;
  const P: React.FC<{n: string; x: number}> = ({n, x}) => <Img src={staticFile(`couple/${n}.png`)} style={{position: 'absolute', left: x - sw / 2, top: 870, height: h, width: sw}}/>;
  const tag = (a: string, b: string, x: number, hot: boolean) => <div style={{position: 'absolute', top: 1400, left: x - 235, width: 470, textAlign: 'center'}}>
    <span style={{display: 'inline-block', background: hot ? C.orange : C.ink, color: WHITE, fontSize: 50, fontWeight: 800, letterSpacing: -1.5, borderRadius: 26, padding: '14px 28px', lineHeight: 1.12}}>{a}<br/>{b}</span></div>;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 315, left: 50, right: 50, textAlign: 'center', fontWeight: 800, letterSpacing: -3, color: C.ink, fontSize: 98, lineHeight: 1.08}}>“Once cash is in<br/>my hand, <span style={{color: C.orange}}>it's gone.</span>”</div>
      <Say p={1} t="Who saves more?" top={660} right={70} tail="r" size={62}/>
      {[0, 1, 2].map((k) => <div key={k} style={{position: 'absolute', left: 80 + k * 50, top: 790 - k * 48, transform: `rotate(${-14 + k * 13}deg)`}}><Bill s={210}/></div>)}
      <P n="her_worried" x={290}/><P n="maya_happy" x={790}/>
      {tag('holding', 'the cash', 290, false)}{tag("hasn't", 'seen it yet', 790, true)}
    </AbsoluteFill>
  );
};
