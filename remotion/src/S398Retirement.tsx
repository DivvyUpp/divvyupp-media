// Study Reel S398 (2026-12-30-s398-retirement-questions): two sisters in their fifties. One spends an evening on
// what she'll need in retirement; the other watches TV. By December, who saved more?
// Source: Crossley, de Bresser, Delaney & Winter, "Can Survey Participation Alter Household Saving Behavior?", IFS
// Working Paper W14/06, doi 10.1920/wp.ifs.2014.1406. LISS panel (Netherlands): the retirement-needs module (~60
// items: spending wanted in retirement, housing costs then, trade-offs), January 2008, offered at random to 2,755 of
// 5,435 eligible people. Savings from linked tax-office records, 1,275 households. Taking part lowered 2008 saving by
// 1,683 euros, 3.5 percentage points of income (IV; sample mean -1%, SD 19). Driven by highly educated households;
// intention-to-treat -10/-15 points at 55+. Authors: a salience shock, possibly about lower housing costs in
// retirement. Illustrative: the two sisters and the quote. "Keep the transfer anyway" is our tip, not a tested arm.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s398r.json';
import {makeWords, clock, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[53, 56, '3.5']]);
const GROUPS = (() => {
  const g: [number, number][] = []; let a = 0;
  W.forEach((x, i) => {
    const n = i - a + 1, end = /[.?!:]["”]?$/.test(x.w);
    if (i === W.length - 1 || end || n >= 9) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const KEYS = new Set(['fifties.', 'evening', 'retirement.', 'TV.', 'December,', 'more?', 'thank', 'later,"', 'Dutch', 'random.', 'tax', 'records', 'answered', '3.5', 'less', 'reassure', 'fine?', 'Keep', 'transfer', 'anyway.', 'parent', 'numbers.']);
const HL = new Set(W.map((x, i) => (KEYS.has(x.w) ? i : -1)).filter((i) => i >= 0));
const {at, ln} = clock(RAW);
const w = (i: number) => ln(i);
const S2 = at(32) - 6, S3 = at(48) - 6, S4 = at(68) - 6, S5 = at(79) - 6;
const TAP = at(RAW.length - 1) + 4;
export const END_S398R = Math.min(Math.round((RAW[RAW.length - 1].e + 1.0) * 30), 930);
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- the two sisters, one persistent layer ----------------
const H = 380, SW = H * 600 / 810, SY = 1180, XL = 235, XR = 735;
const cur = (f: number, s: [number, Mood][]) => { let m = s[0][1], c = -99; for (const [t, v] of s) if (f >= t) { m = v; if (t > 0) c = t; } return {m, c}; };
const PLANNER: [number, Mood][] = [[0, 'neutral'], [w(25), 'happy'], [w(58), 'confused']];
const SISTER: [number, Mood][] = [[0, 'neutral'], [w(22), 'confused'], [w(58), 'happy']];
const Figure: React.FC<{who: 'her' | 'maya'; steps: [number, Mood][]; x: number; d: number}> = ({who, steps, x, d}) => {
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
    <Figure who="her" steps={PLANNER} x={XL} d={0}/><Figure who="maya" steps={SISTER} x={XR} d={5}/>
    <NameTag x={XL} t={f >= w(58) ? 'Saved less' : 'Did the questions'} orange p={pulseAt(f, w(8)) + pulseAt(f, w(58))}/><NameTag x={XR} t={f >= w(58) ? 'Kept saving' : 'Watched TV'} p={pulseAt(f, w(18)) + pulseAt(f, w(58))}/>
  </AbsoluteFill>
  );
};

// ---------------- scene 1: the evening of questions ----------------
const ITEMS: [string, number][] = [['Spending you want in retirement', 9], ['Housing costs by then', 11], ['Income you will need', 13]];
const Check: React.FC<{on: number}> = ({on}) => (
  <div style={{width: 52, height: 52, flexShrink: 0, borderRadius: 12, border: `4px solid ${C.ink}`, background: on > 0.5 ? C.ink : WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.9 + 0.1 * Math.min(on, 1.1)})`}}>
    {on > 0.5 && <div style={{width: 22, height: 12, borderLeft: `6px solid ${WHITE}`, borderBottom: `6px solid ${WHITE}`, transform: 'rotate(-45deg) translate(2px,-3px)'}}/>}
  </div>
);
const Form: React.FC<{still?: boolean}> = ({still}) => {
  const f = still ? 0 : useCurrentFrame();
  const cam = interpolate(f, [0, S2], [1, 1.03], CL);
  const q = pulseAt(f, w(22)) + pulseAt(f, w(24));
  const dec = still ? 0 : sp(f, w(21), bounce);
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '487px 860px'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 635}}>
        <Box w={CW} style={{padding: '24px 32px', height: 440, position: 'relative'}}>
          <Cap t="Retirement needs · 60 questions"/>
          {ITEMS.map(([t, i], k) => (
            <div key={k} style={{display: 'flex', alignItems: 'center', gap: 22, height: 90, borderTop: k ? `2px solid ${DIV}` : 'none', marginTop: k ? 0 : 6}}>
              <Check on={still ? 0 : sp(f, w(i), bounce)}/><span style={{fontSize: 38, fontWeight: 800, color: C.ink}}>{t}</span></div>))}
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
            <span style={{fontSize: 32, fontWeight: 800, color: GREY}}>Both save monthly · total by</span>
            <span style={{fontSize: 36, fontWeight: 800, color: WHITE, background: C.ink, borderRadius: 14, padding: '8px 22px', opacity: still ? 1 : Math.min(dec * 1.6, 1), transform: `scale(${0.8 + 0.2 * (still ? 1 : Math.min(dec, 1.06))})`}}>DECEMBER</span>
          </div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 487 - 58, top: 1110, width: 116, height: 116, borderRadius: 58, background: C.orange, color: WHITE, fontSize: 82, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: still ? 1 : interpolate(f, [w(25) - 4, w(25) + 2], [1, 0], CL), transform: `scale(${1 + 0.25 * q})`}}>?</div>
    </AbsoluteFill>
  );
};
const Said: React.FC = () => {
  const f = useCurrentFrame(); const p = sp(f, w(25), bounce);
  if (f < w(25)) return null;
  return <div style={{position: 'absolute', left: 70, top: 1094, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(p, 1.06)})`, transformOrigin: '160px bottom'}}>
    <div style={{fontWeight: 800, fontSize: 42, lineHeight: 1.15, padding: '16px 28px', borderRadius: 34, borderBottomLeftRadius: 8, background: C.ink, color: WHITE, whiteSpace: 'nowrap'}}>You'll thank me later.</div>
  </div>;
};

// ---------------- scene 2: the experiment ----------------
const Row: React.FC<{p: number; t: string; s: string; first?: boolean}> = ({p, t, s, first}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 104, borderTop: first ? 'none' : `2px solid ${DIV}`,
    opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 30}px)`}}>
    <span style={{fontSize: 38, fontWeight: 800, color: C.ink}}>{t}</span><span style={{fontSize: 38, fontWeight: 800, color: C.orange}}>{s}</span></div>
);
const Experiment: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <At y={635} p={sp(f, S2 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 36px', height: 430}}>
        <Cap t="Dutch experiment · 2008"/>
        <Row p={sp(f, S2 + 2, bounce)} t="Who got the questions" s="Random" first/>
        <Row p={sp(f, w(42), bounce)} t="Savings measured by" s="Tax records"/>
        <Row p={sp(f, w(45), bounce)} t="Households" s="1,275"/>
      </Box>
    </At>
  );
};

// ---------------- scene 3: the result ----------------
const Result: React.FC = () => {
  const f = useCurrentFrame();
  const big = sp(f, w(53), bounce);
  return (
    <At y={625} p={sp(f, S3 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 36px', height: 470, position: 'relative'}}>
        <Cap t="Effect of answering · saving that year"/>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 14, opacity: Math.min(big * 1.6, 1), transform: `scale(${0.8 + 0.2 * Math.min(big, 1.06)})`, transformOrigin: 'left center'}}>
          <span style={{fontSize: 150, fontWeight: 800, letterSpacing: -6, color: C.orange, lineHeight: 1}}>−3.5</span>
          <span style={{fontSize: 40, fontWeight: 800, color: C.ink, lineHeight: 1.15}}>points<br/>of income</span>
        </div>
        <div style={{fontSize: 32, fontWeight: 700, color: GREY, marginTop: 18, opacity: interpolate(f, [w(59), w(59) + 8], [0, 1], CL)}}>About €1,683 less per household</div>
        <div style={{display: 'flex', gap: 14, marginTop: 22, height: 62}}>
          {f >= w(62) && <Tag p={sp(f, w(62), bounce)} t="Researchers' reading: reassured" size={30}/>}
        </div>
      </Box>
      <div style={{marginTop: 14, fontSize: 30, fontWeight: 800, color: GREY, opacity: interpolate(f, [w(53), w(53) + 8], [0, 1], CL)}}>Random offer · 1,275 Dutch homes · most in 55+</div>
    </At>
  );
};

// ---------------- scene 4: the move (our tip) ----------------
const Move: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <At y={635} p={sp(f, S4 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 36px', height: 430}}>
        <Cap t="Our tip, not the study"/>
        <Row p={sp(f, w(70), bounce)} t="Retirement check" s="Looks fine" first/>
        <Row p={sp(f, w(75), bounce)} t="Monthly transfer" s="Keep it the same"/>
        <Row p={sp(f, w(78), bounce)} t="Change it" s="Only on purpose"/>
      </Box>
    </At>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S5 + 1} tap={TAP} w={835} title="Did the retirement math?" sub="Keep the transfer anyway." thumbTop="Saved" thumbBottom="−3.5" who="Mom or Dad" whoSub="just ran the numbers" initials="P"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1084, textAlign: 'center', fontSize: 28, fontWeight: 700, color: GREY, opacity: interpolate(f, [S5 + 14, S5 + 20], [0, 1], CL)}}>Crossley, de Bresser, Delaney &amp; Winter, IFS 2014</div>
      <Center y={1130}><Tag p={sp(f, S5 + 18, soft)} t="Study details in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 583, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PEOPLE · REAL STUDY</div>;
const SFX: [string, number, number][] = [['pop', w(9), 0.3], ['pop', w(11), 0.3], ['pop', w(13), 0.3], ['pop', w(21), 0.35], ['thud', w(24), 0.35], ['pop', w(25), 0.4],
  ['whoosh', S2, 0.4], ['pop', w(42), 0.35], ['pop', w(45), 0.3], ['whoosh', S3, 0.4], ['thud', w(53), 0.45], ['pop', w(62), 0.3], ['whoosh', S4, 0.35], ['pop', w(75), 0.3], ['whoosh', S5, 0.35], ['pop', TAP, 0.35]];

export const S398Retirement: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Form/></Scene>
    <Scene from={S2} to={S3} cut><Experiment/></Scene>
    <Scene from={S3} to={S4} cut><Result/></Scene>
    <Scene from={S4} to={S5} cut><Move/></Scene>
    <Scene from={S5} to={END_S398R} last cut><End/></Scene>
    <Sequence from={0} durationInFrames={S2 + 20}><Said/></Sequence>
    <People/>
    <Frost/><Headline W={W} groups={GROUPS} hl={HL} size={66}/><Label/>
    <Sequence from={END_S398R - 6}><AbsoluteFill><Background/><Form still/><People/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={66}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s398r.wav')}/>
    {SFX.map(([n, fr, v], i) => <Sequence key={i} from={fr}><Audio src={staticFile(`${n}.wav`)} volume={v}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover ----------------
export const S398RetirementCover: React.FC = () => {
  const h = 560, sw = h * 600 / 810;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 320, left: 60, right: 60, textAlign: 'center', fontWeight: 800, letterSpacing: -2, color: C.ink}}>
        <div style={{fontSize: 92, lineHeight: 1.1}}>Two sisters, <span style={{color: C.orange}}>50s</span></div>
        <div style={{fontSize: 54, lineHeight: 1.2, marginTop: 10}}>One plans her retirement. One watches TV.</div>
      </div>
      <div style={{position: 'absolute', left: 190, top: 590}}>
        <Box w={700} style={{padding: '26px 34px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div><Cap t="Retirement needs"/><div style={{fontSize: 44, fontWeight: 800, marginTop: 10}}>60 questions</div></div>
          <span style={{fontSize: 34, fontWeight: 800, color: WHITE, background: C.ink, borderRadius: 14, padding: '14px 26px'}}>DECEMBER</span>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 540 - 62, top: 960, width: 124, height: 124, borderRadius: 62, background: C.orange, color: WHITE, fontSize: 90, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div>
      <Img src={staticFile('couple/her_neutral.png')} style={{position: 'absolute', left: 285 - sw / 2, top: 830, height: h, width: sw}}/>
      <Img src={staticFile('couple/maya_neutral.png')} style={{position: 'absolute', left: 790 - sw / 2, top: 830, height: h, width: sw}}/>
      <div style={{position: 'absolute', top: 1420, left: 60, right: 60, textAlign: 'center', fontSize: 74, fontWeight: 800, letterSpacing: -2, color: C.orange, lineHeight: 1.1}}>Who saved more<br/>by December?</div>
    </AbsoluteFill>
  );
};
