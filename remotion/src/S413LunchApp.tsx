// Study Reel S413 (2026-12-31-s413-lunch-app): two coworkers, one lunch app; he loads $100 for $10 free, she pays each time.
// Source: Liu, Zhang & Zou (February 2026), "Pay Now, Buy Never: The Economics of Consumer Prepayment Schemes", NBER WP 34918 (open author copy read).
// About 40% of prepaid value never used: merchants still operating, at least 12 months to use it (section 3.2, Figure 4 lower right).
// Data: 4,616,004 consumers, 96,829 merchants (mostly restaurants), China, 2023-2024. Descriptive, not an experiment.
// Script v2 after the fresh check. Illustrative: the coworkers, the $44 (40% of the $110 credit) and the $51. "Bigger balance buys lunch" is our tip, not the study.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap, Tap} from './reelkit';
import wordsJson from './words_s413l.json';
import {makeWords, clock, Scene, Tag, Center, At, CW, WHITE, GREY, ROW, DIV,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[3, 4, '$100'], [10, 10, '$10'], [25, 26, '"$44'], [36, 37, '40%'], [55, 56, '$51.']]);
const GROUPS = (() => {
  const g: [number, number][] = []; let a = 0;
  W.forEach((x, i) => {
    const n = i - a + 1, end = i !== 1 && /[.?!:]["”]?$/.test(x.w);
    if (i === W.length - 1 || end || x.w === 'China,' || x.w === 'app,' || x.w === 'does,' || n >= 9) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const KEYS = new Set(['lunch', '$100', 'free?', 'does,', "doesn't.", 'forgot', 'year', 'counted.', '"$44', 'left?"', 'howling.', '40%', 'never', 'spent.', 'too', 'soon.', '$51.', 'more', 'stuck', 'buys', 'lunch.', 'buddy.']);
const HL = new Set(W.map((x, i) => (KEYS.has(x.w) ? i : -1)).filter((i) => i >= 0));
const {at, ln} = clock(RAW);
const w = (i: number) => ln(i);
const S2 = at(21) - 6, S3 = at(30) - 6, S4 = at(44) - 6, S5 = at(57) - 6, S6 = at(68) - 6;
const TAP = at(RAW.length - 1) + 4;
export const END_S413 = Math.min(Math.round((RAW[RAW.length - 1].e + 0.9) * 30), 898);
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- the two coworkers, one persistent layer ----------------
const H = 380, SW = H * 600 / 810, SY = 1180, XL = 235, XR = 735;
const cur = (f: number, s: [number, Mood][]) => { let m = s[0][1], c = -99; for (const [t, v] of s) if (f >= t) { m = v; if (t > 0) c = t; } return {m, c}; };
const HIM: [number, Mood][] = [[0, 'neutral'], [w(25), 'confused'], [w(35), 'worried'], [w(55), 'happy']];
const HER: [number, Mood][] = [[0, 'neutral'], [w(28), 'happy'], [w(50), 'neutral'], [w(55), 'confused'], [w(66), 'happy']];
const Figure: React.FC<{who: 'him' | 'her'; steps: [number, Mood][]; x: number; d: number}> = ({who, steps, x, d}) => {
  const f = useCurrentFrame(); const {m, c} = cur(f, steps); const b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.08 : 0;
  const hop = f < w(5) ? -34 * pulseAt(f, who === 'him' ? 3 : 11) : 0;
  const laugh = who === 'her' && f >= w(28) && f < w(32) ? Math.sin(f * 1.1) * 7 : who === 'him' && f >= w(55) && f < w(59) ? Math.sin(f * 1.1) * 7 : 0;
  return <div style={{position: 'absolute', left: x - SW / 2, top: SY + Math.sin((f + d * 9) / 46 * Math.PI) * 4 + laugh + hop}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string; orange?: boolean}> = ({x, t, orange}) => (
  <div style={{position: 'absolute', top: 1572, left: x - 200, width: 400, display: 'flex', justifyContent: 'center'}}>
    <span style={{fontFamily, fontWeight: 700, fontSize: 34, whiteSpace: 'nowrap', borderRadius: 999, padding: '10px 28px', background: orange ? C.orange : C.ink, color: WHITE}}>{t}</span>
  </div>
);
const People: React.FC = () => {
  const f = useCurrentFrame();
  const his = f >= w(25), hers = f >= w(55);
  return (
    <AbsoluteFill>
      <Figure who="him" steps={HIM} x={XL} d={0}/><Figure who="her" steps={HER} x={XR} d={5}/>
      {f >= w(13) && <NameTag x={XL} t={his ? '$44 stuck' : 'Loads $100'} orange={his && !hers}/>}{f >= w(15) && <NameTag x={XR} t={hers ? '$51 stuck' : 'Skips the deal'} orange={hers}/>}
    </AbsoluteFill>
  );
};

// ---------------- scene 1: the offer ----------------
const Bubble: React.FC<{p: number; t: string; x: number; dark?: boolean}> = ({p, t, x, dark}) => (
  <div style={{position: 'absolute', left: x - 90, width: 180, top: 1078, display: 'flex', justifyContent: 'center', opacity: Math.min(p * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(p, 1.06)})`, transformOrigin: 'center bottom'}}>
    <div style={{fontWeight: 800, fontSize: 44, padding: '10px 32px', borderRadius: 34, background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink, boxShadow: '0 10px 26px rgba(60,30,10,0.13)', whiteSpace: 'nowrap'}}>{t}</div>
  </div>
);
const Btn: React.FC<{t: string; on: boolean; s: number}> = ({t, on, s}) => (
  <div style={{flex: 1, height: 96, borderRadius: 24, background: on ? C.ink : ROW, color: on ? WHITE : C.ink, fontSize: 40, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`}}>{t}</div>
);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const Hook: React.FC<{still?: boolean}> = ({still}) => {
  const f0 = useCurrentFrame(); const f = still ? 0 : f0;
  const year = f >= w(16);
  const k = Math.floor(interpolate(f, [w(16), w(19)], [0, 12], CL));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 635, transform: `scale(${1 + 0.025 * pulseAt(f, w(7))})`}}>
        <Box w={CW} style={{padding: '22px 32px', height: 420}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Cap t="Lunch app"/>
            <span style={{fontSize: 30, fontWeight: 800, color: GREY}}>{year ? '1 year later' : 'Today'}</span>
          </div>
          {!year ? <>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 16}}>
              <span style={{fontSize: 118, fontWeight: 800, letterSpacing: -5, lineHeight: 1.05, color: C.ink, transform: `scale(${1 + 0.08 * pulseAt(f, w(4))})`, transformOrigin: 'left bottom'}}>Load $100</span>
            </div>
            <div style={{fontSize: 62, fontWeight: 800, letterSpacing: -2, color: C.orange, marginTop: 4, opacity: Math.min(sp(f, 14, bounce) * 1.6, 1), transform: `scale(${(0.7 + 0.3 * Math.min(sp(f, 14, bounce), 1.08)) * (1 + 0.12 * pulseAt(f, w(10)))})`, transformOrigin: 'left center'}}>get $10 free</div>
            <div style={{display: 'flex', gap: 18, marginTop: 22, opacity: Math.min(sp(f, 38, bounce) * 1.6, 1), transform: `translateY(${(1 - Math.min(sp(f, 38, bounce), 1)) * 40}px)`}}>
              <Btn t="Yes" on={f >= w(13)} s={1 + 0.07 * pulseAt(f, w(13))}/><Btn t="No thanks" on={f >= w(15)} s={1 + 0.07 * pulseAt(f, w(15))}/>
            </div>
          </> : <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14, marginTop: 34}}>
            {MON.map((m, i) => <div key={m} style={{height: 122, borderRadius: 20, background: i < k ? C.ink : ROW, color: i < k ? WHITE : GREY, fontSize: 36, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: `scale(${i === k - 1 ? 1.06 : 1})`}}>{m}</div>)}
          </div>}
        </Box>
      </div>
      <div style={{position: 'absolute', left: 487 - 58, top: 1100, width: 116, height: 116, borderRadius: 58, background: C.orange, color: WHITE, fontSize: 82, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(sp(f, w(11), bounce), 1.1) * (1 + 0.3 * pulseAt(f, w(20)))})`}}>?</div>
      {f >= w(13) && !year && <Bubble p={sp(f, w(13), bounce)} t="Yes!" x={XL} dark/>}
      {f >= w(15) && !year && <Bubble p={sp(f, w(15), bounce)} t="No." x={XR - 20}/>}
      {!still && <><Tap x={280} y={982} at={w(13)}/><Tap x={690} y={982} at={w(15)}/></>}
    </AbsoluteFill>
  );
};

// ---------------- scenes 2 and 4: an app balance ----------------
const Balance: React.FC<{from: number; app: string; rows: [string, string][]; left: string; show: number}> = ({from, app, rows, left, show}) => {
  const f = useCurrentFrame(); const p = sp(f, show, bounce);
  return (
    <At y={635} p={sp(f, from + 1, soft)}>
      <Box w={CW} style={{padding: '22px 32px', height: 420}}>
        <div style={{display: 'flex', justifyContent: 'space-between'}}><Cap t={app}/><span style={{fontSize: 28, fontWeight: 800, color: GREY}}>EXAMPLE</span></div>
        {rows.map(([a, b], i) => { const q = sp(f, from + 2 + i * 6, bounce); return (
          <div key={a} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 70, borderBottom: `2px solid ${DIV}`, opacity: Math.min(q * 1.6, 1), transform: `translateX(${(1 - Math.min(q, 1)) * 40}px)`}}>
            <span style={{fontSize: 38, fontWeight: 700, color: C.ink}}>{a}</span><span style={{fontSize: 38, fontWeight: 800, color: C.ink}}>{b}</span></div>); })}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 16}}>
          <span style={{fontSize: 44, fontWeight: 800, color: C.ink}}>Still in here</span>
          <span style={{fontSize: 140, fontWeight: 800, letterSpacing: -6, lineHeight: 1.05, color: f >= show ? C.orange : DIV, transform: f >= show ? `scale(${0.8 + 0.2 * Math.min(p, 1.06)})` : 'none', transformOrigin: 'right center'}}>{f >= show ? left : '$ ?'}</span></div>
      </Box>
    </At>
  );
};
const His: React.FC = () => <Balance from={S2} app="His lunch app" rows={[['Loaded + bonus', '$110'], ['Spent in a year', '−$66']]} left="$44" show={w(25)}/>;
const Hers: React.FC = () => <Balance from={S4} app="Her forgotten coffee app" rows={[['Loaded + bonus', '$80'], ['Spent in a year', '−$29']]} left="$51" show={w(55)}/>;

// ---------------- scene 3: the study, one bar to true scale ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const a = f >= w(36) ? 1 : 0, b = Math.min(sp(f, w(36), soft), 1), full = CW - 64;
  return (
    <At y={635} p={sp(f, S3 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 32px', height: 420}}>
        <Cap t="Money prepaid for a bonus"/>
        <div style={{position: 'relative', height: 128, marginTop: 18, borderRadius: 24, overflow: 'hidden', background: ROW}}>
          <div style={{position: 'absolute', left: 0, top: 0, height: 128, width: full * a, background: C.ink}}/>
          <div style={{position: 'absolute', right: 0, top: 0, height: 128, width: full * 0.4 * b, background: C.orange, color: WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', whiteSpace: 'nowrap'}}>
            <span style={{fontSize: 72, fontWeight: 800, letterSpacing: -2}}>~40%</span></div>
          <div style={{position: 'absolute', left: 30, top: 0, height: 128, display: 'flex', alignItems: 'center', fontSize: 44, fontWeight: 800, color: a ? WHITE : C.ink}}>{a ? 'Spent' : 'All the money loaded'}</div>
        </div>
        <div style={{textAlign: 'right', fontSize: 46, fontWeight: 800, color: C.orange, marginTop: 10, opacity: b}}>never spent</div>
        <div style={{display: 'flex', gap: 12, marginTop: 10, flexWrap: 'wrap'}}>
          {['Mostly restaurants', 'China, 2023-2024'].map((t, i) => <span key={t} style={{fontSize: 30, fontWeight: 800, color: C.ink, background: ROW, borderRadius: 999, padding: '10px 22px',
            opacity: Math.min(sp(f, S3 + 2 + i * 9, bounce) * 1.6, 1)}}>{t}</span>)}
        </div>
        <div style={{fontSize: 29, fontWeight: 700, color: GREY, marginTop: 14, opacity: interpolate(f, [w(38), w(39)], [0, 1], CL)}}>Places still open, a year or more to use it</div>
      </Box>
    </At>
  );
};

// ---------------- scene 5: the rule (our tip) ----------------
const Rule: React.FC = () => {
  const f = useCurrentFrame();
  const cell = (n: string, v: string, p: number, hot: boolean) => (
    <div style={{flex: 1, height: 190, borderRadius: 22, background: hot ? C.orange : ROW, color: hot ? WHITE : C.ink, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: Math.min(p * 1.6, 1), transform: `scale(${(0.8 + 0.2 * Math.min(p, 1.06)) * (hot ? 1.03 : 1)})`}}>
      <div style={{fontSize: 32, fontWeight: 800}}>{n}</div><div style={{fontSize: 96, fontWeight: 800, letterSpacing: -4, lineHeight: 1.05}}>{v}</div></div>);
  const win = f >= w(66);
  const q = sp(f, w(66), bounce);
  return (
    <At y={635} p={sp(f, S5 + 1, soft)}>
      <Box w={CW} style={{padding: '22px 32px', height: 420}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><Cap t="Stuck in your apps"/><span style={{fontSize: 28, fontWeight: 800, color: GREY}}>OUR TIP, NOT THE STUDY</span></div>
        <div style={{display: 'flex', gap: 18, marginTop: 20}}>{cell('Him', '$44', sp(f, S5 - 14, bounce), false)}{cell('Her', '$51', sp(f, S5 - 10, bounce), win)}</div>
        <div style={{marginTop: 22, height: 92, borderRadius: 22, background: win ? C.ink : ROW, color: win ? WHITE : GREY, fontSize: 44, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `scale(${win ? 0.85 + 0.15 * Math.min(q, 1.05) : 1})`}}>{win ? 'Bigger balance buys lunch' : 'Who buys lunch?'}</div>
      </Box>
    </At>
  );
};
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S6 + 1} tap={TAP} w={835} title="Bigger balance buys lunch" sub="Check your apps" thumbTop="$44" thumbBottom="$51" who="Your lunch buddy" whoSub="lunch is on one of us" initials="L"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1098, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY, opacity: interpolate(f, [S6 + 10, S6 + 16], [0, 1], CL)}}>Liu, Zhang &amp; Zou, NBER working paper, 2026</div>
      <Center y={1146}><Tag p={sp(f, S6 + 14, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 583, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PEOPLE · REAL STUDY</div>;
const SFX: [string, number, number][] = [['pop', 4, 0.3], ['pop', w(10), 0.35], ['pop', w(13), 0.4], ['pop', w(15), 0.4], ['whoosh', w(16), 0.4], ['whoosh', S2, 0.35], ['thud', w(25), 0.45], ['pop', w(28), 0.35],
  ['whoosh', S3, 0.4], ['thud', w(36), 0.45], ['whoosh', S4, 0.35], ['thud', w(55), 0.45], ['whoosh', S5, 0.35], ['pop', w(66), 0.4], ['whoosh', S6, 0.35], ['pop', TAP, 0.35]];

const StillPeople: React.FC = () => (
  <AbsoluteFill>
    <Figure who="him" steps={[[0, 'neutral']]} x={XL} d={0}/><Figure who="her" steps={[[0, 'neutral']]} x={XR} d={5}/>
  </AbsoluteFill>
);
export const S413LunchApp: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><His/></Scene>
    <Scene from={S3} to={S4} cut><Study/></Scene>
    <Scene from={S4} to={S5} cut><Hers/></Scene>
    <Scene from={S5} to={S6} cut><Rule/></Scene>
    <Scene from={S6} to={END_S413} last cut><End/></Scene>
    <People/>
    <Frost/><Headline W={W} groups={GROUPS} hl={HL} size={68}/><Label/>
    <Sequence from={END_S413 - 6}><AbsoluteFill><Background/><Hook still/><StillPeople/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={68}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s413l.wav')}/>
    {SFX.map(([n, fr, v], i) => <Sequence key={i} from={fr}><Audio src={staticFile(`${n}.wav`)} volume={v}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover ----------------
export const S413LunchAppCover: React.FC = () => {
  const h = 560, sw = h * 600 / 810;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 320, left: 60, right: 60, textAlign: 'center', fontWeight: 800, letterSpacing: -3, color: C.ink}}>
        <div style={{fontSize: 104, lineHeight: 1.08}}>Load $100,<br/><span style={{color: C.orange}}>get $10 free?</span></div>
      </div>
      <div style={{position: 'absolute', left: 150, top: 590}}>
        <Box w={780} style={{padding: '22px 34px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between'}}>
          <div><Cap t="Example: a year later"/><div style={{fontSize: 46, fontWeight: 800, marginTop: 6}}>Still not spent</div></div>
          <div style={{fontSize: 130, fontWeight: 800, letterSpacing: -6, color: C.orange, lineHeight: 1}}>$44</div>
        </Box>
      </div>
      <Img src={staticFile('couple/him_confused.png')} style={{position: 'absolute', left: 290 - sw / 2, top: 840, height: h, width: sw}}/>
      <Img src={staticFile('couple/her_happy.png')} style={{position: 'absolute', left: 790 - sw / 2, top: 840, height: h, width: sw}}/>
      <div style={{position: 'absolute', top: 1440, left: 60, right: 60, textAlign: 'center', fontSize: 66, fontWeight: 800, letterSpacing: -2, color: C.ink, lineHeight: 1.1}}>Bigger balance<br/>buys lunch.</div>
    </AbsoluteFill>
  );
};
