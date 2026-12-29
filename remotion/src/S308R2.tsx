// Study Reel S308, round 2 (2026-12-29-s308-owes-her-20-r2, from 2026-12-22-s308-owes-her-20): the answer now waits for the borrower number: he owes her $20 for lunch, unpaid for three months. Who is still bothered?
// Source: Morvinski, C. & Shani, Y. (2022). "Misaligned mindsets between borrowers and lenders of small interpersonal
// loans." Organizational Behavior and Human Decision Processes 169, 104117, doi 10.1016/j.obhdp.2022.104117, Study 5.
// Numbers are our tallies of the authors' posted data (osf.io/x2mz8): people randomly assigned to imagine owing a friend
// $5, or being owed $5, still unpaid after three months. Unease 4 or 5 on a 5-point scale:
//   borrowers 155 of 200 = 77.5%; lenders 30 of 199 = 15.1%.
// Illustrative: the two friends, the $20 lunch and the texts. Paying it back tonight is our tip, not a tested arm.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s308r.json';
import {makeWords, clock, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[3, 4, '$20,'], [36, 37, '15%']]);
const GROUPS = (() => {
  const g: [number, number][] = []; let a = 0;
  W.forEach((x, i) => {
    const n = i - a + 1, end = /[.?!:]["”]?$/.test(x.w);
    if (i === W.length - 1 || end || n >= 9) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const KEYS = new Set(['$20,', 'stop', 'thinking', '"Dinner', 'Friday?"', 'mentions', 'bothered?', 'dinner.', 'imagined', '15%', 'lenders', 'Borrowers?', 'three', 'four.', 'pays', 'back.', 'lunch?', 'money.']);
const HL = new Set(W.map((x, i) => (KEYS.has(x.w) ? i : -1)).filter((i) => i >= 0));
const {at, ln} = clock(RAW);
const w = (i: number) => ln(i);
const S2 = at(16) - 6, S3 = at(27) - 6, S4 = at(49) - 6, S5 = at(64) - 6;
const TAP = at(RAW.length - 1) + 4;
export const END_S308R = Math.min(Math.round((RAW[RAW.length - 1].e + 1.0) * 30), 896);
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- the two friends, one persistent layer ----------------
const H = 380, SW = H * 600 / 810, SY = 1180, XM = 235, XF = 735;
const cur = (f: number, s: [number, Mood][]) => { let m = s[0][1], c = -99; for (const [t, v] of s) if (f >= t) { m = v; if (t > 0) c = t; } return {m, c}; };
const HIM: [number, Mood][] = [[0, 'neutral'], [w(44), 'worried'], [w(55), 'confused'], [w(58), 'happy']];
const HER: [number, Mood][] = [[0, 'neutral'], [w(44), 'happy']];
const Figure: React.FC<{who: 'him' | 'maya'; steps: [number, Mood][]; x: number; d: number}> = ({who, steps, x, d}) => {
  const f = useCurrentFrame(); const {m, c} = cur(f, steps); const b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.08 : 0;
  return <div style={{position: 'absolute', left: x - SW / 2, top: SY + Math.sin((f + d * 9) / 46 * Math.PI) * 4}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string; orange?: boolean}> = ({x, t, orange}) => (
  <div style={{position: 'absolute', top: 1572, left: x - 170, width: 340, display: 'flex', justifyContent: 'center'}}>
    <span style={{fontFamily, fontWeight: 700, fontSize: 34, whiteSpace: 'nowrap', borderRadius: 999, padding: '10px 28px', background: orange ? C.orange : C.ink, color: WHITE}}>{t}</span>
  </div>
);
const People: React.FC = () => {
  const paid = useCurrentFrame() >= w(60) + 6;
  return (
  <AbsoluteFill>
    <Figure who="him" steps={HIM} x={XM} d={0}/><Figure who="maya" steps={HER} x={XF} d={5}/>
    <NameTag x={XM} t={paid ? 'Paid her back' : 'Owes $20'} orange={!paid}/><NameTag x={XF} t={paid ? 'Got her $20' : 'Is owed $20'}/>
  </AbsoluteFill>
  );
};
const Dots: React.FC<{x: number; from: number; y?: number}> = ({x, from, y = 1100}) => {
  const f = useCurrentFrame(); const p = sp(f, from, bounce);
  return <div style={{position: 'absolute', left: x - 75, top: y, width: 150, height: 74, borderRadius: 37, background: WHITE, boxShadow: '0 10px 26px rgba(60,30,10,0.13)', display: 'flex',
    alignItems: 'center', justifyContent: 'center', gap: 12, opacity: Math.min(p * 1.5, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`}}>
    {[0, 1, 2].map((k) => <div key={k} style={{width: 18, height: 18, borderRadius: 9, background: C.ink, opacity: 0.35 + 0.65 * Math.max(0, Math.sin((f - k * 5) / 9 * Math.PI))}}/>)}</div>;
};

// ---------------- scene 1: the unpaid lunch ----------------
const MONTHS = ['SEP', 'OCT', 'NOV', 'DEC'];
const Hook: React.FC<{still?: boolean}> = ({still}) => {
  const f = still ? 0 : useCurrentFrame();
  const cam = interpolate(f, [0, S2], [1, 1.03], CL);
  const steps = [0, w(5), w(6), w(7)];
  const q = pulseAt(f, w(8)) + pulseAt(f, w(12)) + pulseAt(f, w(13));
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '487px 860px'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 635}}>
        <Box w={CW} style={{padding: '26px 32px', height: 400}}>
          <Cap t="Lunch, she paid his half"/>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4}}>
            <div style={{fontSize: 128, fontWeight: 800, letterSpacing: -6, lineHeight: 1.1, color: C.ink, transform: `scale(${1 + 0.08 * (pulseAt(f, 6) + pulseAt(f, w(3)))})`, transformOrigin: 'left center'}}>$20</div>
            <span style={{fontSize: 38, fontWeight: 800, color: WHITE, background: C.orange, borderRadius: 999, padding: '14px 30px', transform: `scale(${1 + 0.12 * (pulseAt(f, 16) + pulseAt(f, w(7)))})`}}>Not paid back</span>
          </div>
          <div style={{display: 'flex', gap: 14, marginTop: 22}}>
            {MONTHS.map((m, i) => { const p = i === 0 ? 1 : sp(f, steps[i], bounce); return (
              <div key={m} style={{flex: 1, height: 104, borderRadius: 18, background: ROW, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', fontSize: 38, fontWeight: 800,
                color: i === 3 && p > 0.5 ? C.orange : p > 0.5 ? C.ink : '#B9B0A6', transform: `scale(${0.96 + 0.04 * Math.min(p, 1.6) + 0.06 * pulseAt(f, steps[i])})`}}>{m}
                {i < 3 && sp(f, steps[i + 1], soft) > 0.05 && <div style={{position: 'absolute', left: 22, right: 22, top: 50, height: 6, borderRadius: 3, background: C.ink, transform: `scaleX(${Math.min(sp(f, steps[i + 1], soft), 1)})`, transformOrigin: 'left center'}}/>}
              </div>); })}
          </div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 487 - 58, top: 1110, width: 116, height: 116, borderRadius: 58, background: C.orange, color: WHITE, fontSize: 82, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.3 * q})`}}>?</div>
      {f >= w(10) && <Dots x={XM} from={w(10)}/>}{f >= w(11) && <Dots x={XF} from={w(11)}/>}
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the text thread ----------------
const Msg: React.FC<{p: number; t: string; me?: boolean; y: number; big?: boolean}> = ({p, t, me, y, big}) => (
  <div style={{position: 'absolute', top: y, [me ? 'right' : 'left']: 32, maxWidth: 560, padding: '18px 28px', borderRadius: 32, borderBottomRightRadius: me ? 8 : 32, borderBottomLeftRadius: me ? 32 : 8,
    background: me ? C.ink : ROW, color: me ? WHITE : C.ink, fontSize: big ? 50 : 44, fontWeight: 800, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.8 + 0.2 * Math.min(p, 1.06)})`, transformOrigin: me ? 'right bottom' : 'left bottom'}}>{t}</div>
);
const Thread: React.FC<{h: number; children: React.ReactNode}> = ({h, children}) => (
  <Box w={CW} style={{height: h, position: 'relative', padding: '22px 32px'}}><Cap t="Messages, his phone"/>{children}</Box>
);
const Thought: React.FC<{p: number; t: string; x: number; left: number; orange?: boolean}> = ({p, t, x, left, orange}) => (
  <div style={{position: 'absolute', left, top: 1035, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(p, 1.06)})`, transformOrigin: `${x - left}px bottom`}}>
    <div style={{fontWeight: 800, fontSize: 44, lineHeight: 1.15, padding: '18px 30px', borderRadius: 40, background: orange ? C.orange : WHITE, color: orange ? WHITE : C.ink, boxShadow: '0 10px 26px rgba(60,30,10,0.13)', whiteSpace: 'nowrap'}}>{t}</div>
    <div style={{position: 'absolute', left: x - left - 13, top: 100, width: 26, height: 26, borderRadius: 13, background: orange ? C.orange : WHITE}}/>
    <div style={{position: 'absolute', left: x - left - 4, top: 132, width: 14, height: 14, borderRadius: 7, background: orange ? C.orange : WHITE}}/>
  </div>
);
const Texts: React.FC = () => {
  const f = useCurrentFrame();
  const q = pulseAt(f, w(25)) + pulseAt(f, w(26));
  return (
    <AbsoluteFill>
      <At y={635} p={sp(f, S2 + 1, soft)}><Thread h={375}>
        <Msg p={sp(f, w(17), bounce)} t="Dinner Friday?" y={72} big/>
        {f >= w(21) && <div style={{position: 'absolute', left: 32, right: 32, top: 218, height: 100, borderRadius: 24, border: `3px dashed ${DIV}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px',
          opacity: Math.min(sp(f, w(21), bounce) * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(sp(f, w(21), bounce), 1.06)})`}}>
          <span style={{fontSize: 52, fontWeight: 800, color: C.orange}}>$20</span><span style={{fontSize: 40, fontWeight: 800, color: C.ink}}>Not mentioned</span></div>}
      </Thread></At>
      <div style={{position: 'absolute', left: 487 - 58, top: 1110, width: 116, height: 116, borderRadius: 58, background: C.orange, color: WHITE, fontSize: 82, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(sp(f, w(24), bounce) * 1.6, 1), transform: `scale(${Math.min(sp(f, w(24), bounce), 1.08) + 0.25 * q})`}}>?</div>
      {f >= w(25) && <Dots x={XM} from={w(25)}/>}{f >= w(26) && <Dots x={XF} from={w(26)}/>}
    </AbsoluteFill>
  );
};

// ---------------- scene 3: 100 people a side, true to the numbers (15 and 78 of 100 dots; labels carry the exact share) ----------------
const Crowd: React.FC<{n: number; a: number; f: number}> = ({n, a, f}) => (
  <div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 9, width: 351}}>
    {Array.from({length: 100}).map((_, i) => { const on = i < n && f >= a + i * 0.32; const q = Math.min(sp(f, S3 + 6 + Math.floor(i / 10) * 8, soft), 1); return <div key={i} style={{width: 25, height: 25, borderRadius: 13, background: on ? C.orange : DIV, opacity: q, transform: `scale(${q})`}}/>; })}
  </div>
);
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const col = (t: string, v: string, n: number, a: number, x: number) => (
    <div style={{width: 351, opacity: interpolate(f, [S3 + 4 + x, S3 + 12 + x], [0, 1], CL)}}>
      <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', height: 82}}>
        <span style={{fontSize: 32, fontWeight: 800, color: C.ink}}>{t}</span>
        <span style={{fontSize: 52, fontWeight: 800, letterSpacing: -2, color: C.orange, opacity: Math.min(sp(f, a, bounce) * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(sp(f, a, bounce), 1.08)})`, transformOrigin: 'right center'}}>{v}</span>
      </div>
      <Crowd n={n} a={a} f={f}/>
    </div>);
  return (
    <At y={625} p={sp(f, S3 + 1, soft)}>
      <Box w={CW} style={{padding: '20px 40px 16px', height: 548}}>
        <div style={{fontSize: 32, fontWeight: 800, color: C.ink}}>Imagined $5 loan, 3 months unpaid</div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 2}}>
          {col('Lenders', '15%', 15, w(36), 0)}{col('Borrowers', '77.5%', 77, w(44), 5)}
        </div>
        <div style={{fontSize: 31, fontWeight: 700, color: GREY, marginTop: 10}}>Uneasy = 4 or 5 out of 5. 399 people, our count.</div>
      </Box>
    </At>
  );
};

// ---------------- scene 4: paid ----------------
const Paid: React.FC = () => {
  const f = useCurrentFrame();
  const k = interpolate(f, [w(58), w(60) + 6], [0, 1], CL), e = k * k * (3 - 2 * k);
  return (
    <AbsoluteFill>
      <At y={635} p={sp(f, S4 + 1, soft)}><Thread h={375}>
        <Msg p={1} t="Dinner Friday?" y={72} big/>
        {f >= w(58) && <Msg p={sp(f, w(58), bounce)} t="Sent you $20 for lunch" me y={176}/>}
        {f >= w(61) && <Msg p={sp(f, w(61), bounce)} t="See you Friday" me y={270}/>}
      </Thread></At>
      {f >= w(52) && f < w(57) && <Thought p={sp(f, w(55), bounce)} t="Just dinner." x={XF} left={600}/>}
      {f >= w(57) && <div style={{position: 'absolute', left: XM - 80 + (XF - XM) * e, top: 1080 - 40 * Math.sin(e * Math.PI), width: 160, textAlign: 'center', fontSize: 46, fontWeight: 800, color: WHITE, background: C.orange, borderRadius: 999, padding: '12px 0',
        opacity: Math.min(sp(f, w(57), soft) * 1.6, 1), transform: `scale(${1 + 0.18 * pulseAt(f, w(60) + 6)})`}}>$20</div>}
    </AbsoluteFill>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S5 + 1} tap={TAP} w={835} title="Me, about your $20." sub="Just sent it. Thanks for lunch." thumbTop="Lunch" thumbBottom="$20" who="The friend who paid" whoSub="send the money first" initials="F"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1084, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY, opacity: interpolate(f, [S5 + 14, S5 + 20], [0, 1], CL)}}>Morvinski &amp; Shani, OBHDP 2022 · Study 5 data, our count</div>
      <Center y={1134}><Tag p={sp(f, S5 + 18, soft)} t="Study details in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 583, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PEOPLE · REAL STUDY</div>;
const SFX: [string, number, number][] = [['pop', w(5), 0.3], ['pop', w(6), 0.3], ['pop', w(7), 0.3], ['thud', w(12), 0.35], ['whoosh', S2, 0.35], ['pop', w(17), 0.4], ['pop', w(21), 0.35], ['pop', w(24), 0.35],
  ['whoosh', S3, 0.4], ['pop', w(36), 0.35], ['thud', w(44), 0.45], ['whoosh', S4, 0.35], ['pop', w(55), 0.4], ['pop', w(60) + 6, 0.4], ['whoosh', S5, 0.35], ['pop', TAP, 0.35]];

export const S308R2: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Texts/></Scene>
    <Scene from={S3} to={S4} cut><Study/></Scene>
    <Scene from={S4} to={S5} cut><Paid/></Scene>
    <Scene from={S5} to={END_S308R} last cut><End/></Scene>
    <People/>
    <Frost/><Headline W={W} groups={GROUPS} hl={HL} size={68}/><Label/>
    <Sequence from={END_S308R - 6}><AbsoluteFill><Background/><Hook/><Sequence from={0}><People/></Sequence><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={68}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s308r.wav')}/>
    {SFX.map(([n, fr, v], i) => <Sequence key={i} from={fr}><Audio src={staticFile(`${n}.wav`)} volume={v}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover ----------------
export const S308R2Cover: React.FC = () => {
  const h = 560, sw = h * 600 / 810;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 320, left: 60, right: 60, textAlign: 'center', fontWeight: 800, letterSpacing: -2, color: C.ink}}>
        <div style={{fontSize: 104, lineHeight: 1.1}}>He owes her <span style={{color: C.orange}}>$20</span></div>
        <div style={{fontSize: 56, lineHeight: 1.2, marginTop: 10}}>3 months. Nobody's said a word.</div>
      </div>
      <div style={{position: 'absolute', left: 190, top: 560}}>
        <Box w={700} style={{padding: '26px 34px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div><Cap t="Lunch, she paid his half"/><div style={{fontSize: 44, fontWeight: 800, marginTop: 10}}>SEP to DEC</div></div>
          <span style={{fontSize: 34, fontWeight: 800, color: WHITE, background: C.orange, borderRadius: 999, padding: '14px 26px'}}>Not paid</span>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 540 - 62, top: 960, width: 124, height: 124, borderRadius: 62, background: C.orange, color: WHITE, fontSize: 90, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div>
      <Img src={staticFile('couple/him_neutral.png')} style={{position: 'absolute', left: 285 - sw / 2, top: 830, height: h, width: sw}}/>
      <Img src={staticFile('couple/maya_neutral.png')} style={{position: 'absolute', left: 790 - sw / 2, top: 830, height: h, width: sw}}/>
      <div style={{position: 'absolute', top: 1420, left: 60, right: 60, textAlign: 'center', fontSize: 74, fontWeight: 800, letterSpacing: -2, color: C.orange, lineHeight: 1.1}}>Who can't stop<br/>thinking about it?</div>
    </AbsoluteFill>
  );
};
