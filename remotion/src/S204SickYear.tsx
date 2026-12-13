// Study Reel S204 (2026-12-13-s204-sick-year): same pay, even while Ben is out six weeks sick. Does each extra dollar
// mean more in his year, or his wife Maya's?
// Source: Kanninen, O., Böckerman, P. & Suoniemi, I. (2026). "Income-Well-Being Gradient in Sickness and Health."
// Health Economics 35(3): 409-422, doi 10.1002/hec.70063 (published open-access version, SSOAR 110557, read in full
// 2026-12-13). German SOEP, survey years 1993-2018, working-age "switchers" with both a sick year (more than 6 weeks of
// sickness absence) and a healthy year: 6,994 people, 67,229 person-years. Life satisfaction was lower in sick years
// (6.65 vs 6.97 of 10) but rose more steeply with income ("the marginal utility in the sick state is higher"); net income
// was only about 4% lower in sick years (45,656 vs 47,427 EUR, Table 1). Correlational; no individual fixed effects in
// the main model. Illustrative: Ben and his wife Maya, $6,500/mo, Ben paid through his six weeks, Maya's five paid sick days
// ($6,500 x 12 / 52 = $1,500 a week; weeks 2-6 = $7,500 unpaid) and her short-term disability. The check-both-your-sick-pay-together
// move is our tip, not the study's.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s204sy.json';
import {makeWords, makeHL, clock, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW, SHADOW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// RAW 29-30 "seven thousand" -> "7,000"
const W = makeWords(RAW, [[29, 30, '7,000']]);
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!:]["”]?$/.test(w), commaQ = (w: string) => /,["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i === W.length - 1 || (endQ(w.w) && n >= 2) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['pay,', 'sick:', 'more', "Maya's?", "can't", '7,000', 'steeply', 'one', 'number:', 'nothing?!"', 'disability.', 'both', 'together.', 'partner.']);
const {at, ln} = clock(RAW);
// scene starts (RAW indices): "Nearly" 28, "So" 46, "Our" 63, "Send" 72
const S2 = at(28) - 6, S3 = at(46) - 6, S4 = at(63) - 6, S5 = at(72) - 6;
const r = (i: number) => ln(i); // RAW-index clock
const TAP = at(RAW.length - 1) + 2;
export const END_S204SY = Math.round((RAW[RAW.length - 1].e + 1.6) * 30);

// ---------------- Ben and Maya (one persistent layer) ----------------
const H = 360, SW = H * 600 / 810, SY = 1262;
const BX = 300 - SW / 2, MX = 700 - SW / 2;
const mood = (f: number, steps: [number, Mood][]) => { let m = steps[0][1]; for (const [t, v] of steps) if (f >= t) m = v; return m; };
const lastChange = (f: number, steps: [number, Mood][]) => { let c = -99; for (const [t] of steps) if (f >= t && t > 0) c = t; return c; };
const BEN: [number, Mood][] = [[0, 'worried'], [r(22), 'sad'], [r(37), 'confused'], [r(42), 'happy'], [r(47), 'neutral'], [r(55), 'worried'], [r(60), 'happy']];
const MAYA: [number, Mood][] = [[0, 'neutral'], [r(22), 'worried'], [r(42), 'confused'], [r(47), 'neutral'], [r(55), 'frustrated'], [r(60), 'happy']];
const Person: React.FC<{who: 'him' | 'maya'; steps: [number, Mood][]; x: number; delay: number; pulse?: number}> = ({who, steps, x, delay, pulse = 0}) => {
  const f = useCurrentFrame();
  const m = mood(f, steps), c = lastChange(f, steps), b = f - c;
  const bo = (b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.07 : 0) + 0.06 * pulse;
  const bob = Math.sin((f + delay * 9) / 46 * Math.PI) * 4;
  return <div style={{position: 'absolute', left: x, top: SY + bob}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string; orange?: boolean; y?: number}> = ({x, t, orange, y = 1572}) => (
  <div style={{position: 'absolute', top: y, left: x - 260, width: 520, display: 'flex', justifyContent: 'center'}}><Tag p={1} t={t} orange={orange} size={32}/></div>
);
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);
const Siblings: React.FC = () => {
  const f = useCurrentFrame();
  const study = f >= S2 && f < S3;
  return (
    <AbsoluteFill>
      <Person who="him" steps={BEN} x={BX} delay={0} pulse={pulseAt(f, r(16)) + pulseAt(f, r(4))}/>
      <Person who="maya" steps={MAYA} x={MX} delay={3} pulse={pulseAt(f, r(21)) + pulseAt(f, r(47))}/>
      <NameTag x={BX + SW / 2} t={study ? 'Ben · sick year' : 'Ben'} orange/>
      <NameTag x={MX + SW / 2} t={study ? 'Maya · healthy year' : 'Maya'}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 1: same paycheck, six weeks out sick, the question ----------------
const Weeks: React.FC<{n: number; f: number; paid: boolean}> = ({n, f, paid}) => (
  <div style={{display: 'flex', gap: 8, marginTop: 10}}>
    {Array.from({length: 6}).map((_, k) => {
      const on = k < n;
      const tick = paid && on ? interpolate(f, [4 + k * 7, 10 + k * 7], [0, 1], CL) : 0;
      return <div key={k} style={{flex: 1, height: 58, borderRadius: 10, background: on ? C.orange : ROW, color: WHITE, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800, lineHeight: 1}}>
        <div style={{color: on ? WHITE : GREY}}>wk {k + 1}</div>
        {paid && on && <div style={{fontSize: 20, marginTop: 4, opacity: tick, transform: `scale(${0.6 + 0.4 * tick})`}}>paid</div>}
      </div>;
    })}
  </div>
);
const Pay: React.FC<{x: number; name: string; sick: boolean; pulse: number; shine: number; q: number; y?: number}> = ({x, name, sick, pulse, shine, q, y = 650}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 420, transform: `scale(${1 + 0.05 * pulse})`}}>
      <div style={{position: 'relative', background: WHITE, borderRadius: 24, boxShadow: SHADOW, overflow: 'hidden', padding: '0 0 18px'}}>
        <div style={{background: C.ink, color: WHITE, fontSize: 28, fontWeight: 800, letterSpacing: 2, padding: '12px 22px'}}>{name.toUpperCase()}'S PAYCHECK</div>
        <div style={{padding: '0 22px'}}>
          <div style={{fontSize: 70, fontWeight: 800, letterSpacing: -2.5, color: C.ink, lineHeight: 1.1, marginTop: 12}}>$6,500<span style={{fontSize: 34, color: GREY}}>/mo</span></div>
          <div style={{height: 2, background: DIV, margin: '12px 0 4px'}}/>
          <div style={{fontSize: 30, fontWeight: 800, color: sick ? C.orange : GREY}}>{sick ? '6 weeks out sick' : 'no sick leave'}</div>
          <Weeks n={sick ? 6 : 0} f={f} paid={sick}/>
          <div style={{fontSize: 28, fontWeight: 700, color: GREY, marginTop: 8}}>{sick ? 'still paid' : 'at work this year'}</div>
          <div style={{height: 2, background: DIV, margin: '12px 0 6px'}}/>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div style={{fontSize: 30, fontWeight: 700, color: C.ink}}>+$1 means</div>
            <div style={{fontSize: 56, fontWeight: 800, color: C.orange, lineHeight: 1, transform: `scale(${q})`}}>?</div>
          </div>
        </div>
        <div style={{position: 'absolute', top: 0, bottom: 0, width: 90, left: -120 + 620 * shine, transform: 'skewX(-20deg)',
          background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0) 100%)'}}/>
      </div>
    </div>
  );
};
const Coin: React.FC<{p: number; y: number}> = ({p, y}) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 9) * 6;
  return <div style={{position: 'absolute', left: 540 - 52, top: y + bob, width: 104, height: 104, borderRadius: 52, background: C.orange, color: WHITE,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 800, boxShadow: SHADOW, border: `6px solid ${WHITE}`,
    transform: `scale(${0.9 + 0.1 * Math.min(p, 1.1) + 0.12 * pulseAt(f, r(10))})`}}>+$1</div>;
};
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const shine = (a: number) => interpolate(f, [a, a + 16], [0, 1], CL);
  const q = 1 + 0.3 * pulseAt(f, r(14)) + 0.15 * pulseAt(f, r(13));
  const cam = interpolate(f, [0, S2], [1, 1.03], CL);
  const bubble = sp(f, r(22), bounce);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '540px 870px'}}>
        <Pay x={GRID.l} name="Ben" sick pulse={pulseAt(f, r(1)) + pulseAt(f, r(6))} shine={shine(r(1))} q={q}/>
        <Pay x={GRID.l + 465} name="Maya" sick={false} pulse={pulseAt(f, r(1)) + pulseAt(f, r(20))} shine={shine(r(1) + 6)} q={q}/>
      </AbsoluteFill>
      <div style={{opacity: 1 - Math.min(bubble * 1.6, 1)}}><Coin p={1} y={1122}/></div>
      <Say p={bubble} who="him" text="“Money can't fix this.”" y={1110} size={40}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the study (one white card) ----------------
const SRow: React.FC<{who: string; whoSub: string; what: string; on: boolean; hot?: boolean; first?: boolean}> = ({who, whoSub, what, on, hot, first}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 0 12px', borderTop: first ? 'none' : `2px solid ${DIV}`}}>
    <div style={{width: 270, flexShrink: 0}}>
      <div style={{fontSize: 36, fontWeight: 800, color: hot ? C.orange : C.ink, lineHeight: 1.1}}>{who}</div>
      <div style={{fontSize: 28, fontWeight: 700, color: GREY, marginTop: 2}}>{whoSub}</div>
    </div>
    <div style={{fontSize: on ? 36 : 56, fontWeight: 800, color: on ? (hot ? C.orange : C.ink) : C.muted, lineHeight: 1.2}}>{on ? what : '?'}</div>
  </div>
);
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const more = sp(f, r(43), bounce);
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S2 + 2, soft)}>
        <Box w={CW} style={{padding: '20px 28px 18px'}}>
          <Cap t="The same people: sick years vs healthy years"/>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY, marginTop: 8, opacity: Math.min(sp(f, r(29), bounce) * 1.6, 1)}}>
            Germany · 6,994 people · 25+ years of surveys</div>
          <div style={{fontSize: 28, fontWeight: 700, color: GREY, marginTop: 4, opacity: Math.min(sp(f, r(32), bounce) * 1.6, 1)}}>
            a correlation · net income ~4% lower in sick years</div>
          <div style={{height: 2, background: DIV, margin: '12px 0 0'}}/>
          <SRow first on={f >= r(35)} who="Healthy years" whoSub="6 weeks sick leave or less" what="life satisfaction rose with income"/>
          <SRow hot on={f >= r(41)} who="Sick years" whoSub="over 6 weeks sick leave" what="rose more steeply with income"/>
          <div style={{borderTop: `2px solid ${DIV}`, paddingTop: 10, fontSize: 36, fontWeight: 800, color: C.orange, lineHeight: 1.2, opacity: Math.min(more * 1.6, 1),
            transform: `scale(${0.9 + 0.1 * Math.min(more, 1.05)})`, transformOrigin: 'left center'}}>
            Each extra euro went with more life satisfaction in sick years</div>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: Maya checks her own sick pay (illustrative ledger) ----------------
const LRow: React.FC<{p: number; label: string; value: string; hot?: boolean; first?: boolean}> = ({p, label, value, hot, first}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0', borderTop: first ? 'none' : `2px solid ${DIV}`}}>
    <div style={{fontSize: 34, fontWeight: 700, color: C.ink}}>{label}</div>
    {p < 0.01 ? <div style={{fontSize: 44, fontWeight: 800, color: C.muted}}>?</div> :
      <div style={{fontSize: 38, fontWeight: 800, color: hot ? C.orange : C.ink, opacity: Math.min(p * 1.6, 1),
        transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'right center'}}>{value}</div>}
  </div>
);
const Check: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = r(57);
  const flips = [1, 2, 3, 4, 5].map(k => t0 + (k - 1) * 5);
  const nOff = flips.filter(t => f >= t).length;
  const fixed = sp(f, r(60), bounce);
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S3 + 2, soft)}>
        <Box w={CW} style={{padding: '20px 28px 18px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <Cap t="Maya's job · if she's out 6 weeks"/>
            <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>illustrative</div>
          </div>
          <div style={{height: 2, background: DIV, margin: '12px 0 0'}}/>
          <LRow first p={sp(f, r(55), bounce)} label="Paid sick days" value="5"/>
          <div style={{display: 'flex', gap: 8, marginTop: 6}}>
            {[0, 1, 2, 3, 4, 5].map(k => {
              const paid = k === 0 && f >= r(55) + 4, off = k > 0 && f >= flips[k - 1];
              const pp = k === 0 ? sp(f, r(55) + 4, bounce) : off ? sp(f, flips[k - 1], bounce) : 0;
              return <div key={k} style={{flex: 1, height: 84, borderRadius: 12, background: off ? C.orange : paid ? C.ink : ROW, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', lineHeight: 1.05, transform: `scale(${1 + 0.08 * Math.max(0, 1 - Math.abs(pp - 1) * 4) * (pp > 0 ? 1 : 0)})`}}>
                <div style={{fontSize: 24, fontWeight: 800, color: off || paid ? WHITE : GREY}}>wk {k + 1}</div>
                <div style={{fontSize: 28, fontWeight: 800, color: off || paid ? WHITE : C.muted}}>{paid ? '$1,500' : off ? '$0' : '?'}</div>
              </div>;
            })}
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 0 4px', marginTop: 10, borderTop: `2px solid ${DIV}`}}>
            <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>pay she'd miss{nOff ? `, weeks 2-${nOff + 1}` : ''}</div>
            <div style={{fontSize: 44, fontWeight: 800, color: nOff ? C.orange : C.muted}}>{nOff ? `−$${(nOff * 1500).toLocaleString('en-US')}` : '?'}</div>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, padding: '14px 18px', borderRadius: 16, background: ROW,
            opacity: Math.min(fixed * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(fixed, 1.05)})`, transformOrigin: 'left center'}}>
            <div style={{fontSize: 32, fontWeight: 800, color: C.ink}}>Short-term disability</div>
            <div style={{fontSize: 32, fontWeight: 800, color: WHITE, background: C.ink, borderRadius: 999, padding: '8px 22px'}}>added</div>
          </div>
        </Box>
      </At>
      <Say p={sp(f, r(55), bounce)} o={interpolate(f, [r(60) - 4, r(60)], [1, 0], CL)} who="her" text="“Five days, then nothing?!”" y={1150} size={38}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: our tip ----------------
const Tip: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S4 + 2, soft)}>
        <Box w={CW} style={{padding: '22px 28px 24px'}}>
          <Cap t="Our tip, not the study's" c={C.orange}/>
          <div style={{fontSize: 46, fontWeight: 800, color: C.ink, letterSpacing: -1, lineHeight: 1.15, marginTop: 8}}>Tonight, together: what does each of your jobs pay if you're out 6 weeks?</div>
          <div style={{height: 2, background: DIV, margin: '14px 0 6px'}}/>
          {['Paid sick days', 'Short-term disability', 'From which week, what % of pay'].map((t, k) => (
            <div key={t} style={{fontSize: 32, fontWeight: 700, color: GREY, marginTop: 8, opacity: Math.min(sp(f, S4 + 8 + 6 * k, bounce) * 1.6, 1)}}>{t}</div>
          ))}
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: send it to your partner; the citation comes in after the tap ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S5 + 2} tap={TAP} w={835} title="If one of us is out 6 weeks, what do our jobs pay?" sub="Let's check both tonight"
        thumbTop="sick" thumbBottom="pay" who="Partner" whoSub="check yours, I'll check mine" initials="P"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1105, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY,
        opacity: interpolate(f, [TAP + 4, TAP + 9], [0, 1], CL)}}>Kanninen et al. 2026 · Health Economics</div>
      <Center y={1155}><Tag p={sp(f, TAP + 6, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 580, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>
  ILLUSTRATIVE PAIR · REAL STUDY</div>;

const SFX: [string, number, number][] = ([
  ['pop', r(1), 0.3], ['pop', r(10), 0.35], ['thud', r(14), 0.35], ['pop', r(16), 0.3], ['pop', r(21), 0.3], ['pop', r(22), 0.35],
  ['whoosh', S2, 0.4], ['pop', r(29), 0.3], ['pop', r(35), 0.3], ['thud', r(41), 0.4], ['pop', r(43), 0.35],
  ['whoosh', S3, 0.4], ['pop', r(55), 0.3], ['pop', r(55) + 4, 0.3], ['thud', r(57), 0.4], ['pop', r(57) + 5, 0.25], ['pop', r(57) + 10, 0.25],
  ['pop', r(57) + 15, 0.25], ['pop', r(57) + 20, 0.25], ['pop', r(60), 0.35],
  ['whoosh', S4, 0.4], ['pop', S4 + 8, 0.25], ['pop', S4 + 14, 0.25], ['pop', S4 + 20, 0.25],
  ['whoosh', S5, 0.4], ['pop', TAP, 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S204SickYear: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Study/></Scene>
    <Scene from={S3} to={S4} cut><Check/></Scene>
    <Scene from={S4} to={S5} cut><Tip/></Scene>
    <Scene from={S5} to={END_S204SY} last cut><End/></Scene>
    <Siblings/>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL} size={64}/>
    <Label/>
    <Sequence from={END_S204SY - 6}><AbsoluteFill><Background/><Hook/><Siblings/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={64}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s204sy.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: the hook, the stakes and the result, inside y 300-1600 ----------------
export const S204SickYearCover: React.FC = () => {
  const h = 300, sw = h * 600 / 810;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 60, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
        <div>Same pay. Ben's out 6 weeks sick.</div><div style={{color: C.orange}}>Does each extra $1 mean more in his year, or his wife's?</div>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 530, width: CW, textAlign: 'center', fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PAIR · REAL STUDY</div>
      <Pay x={GRID.l} name="Ben" sick pulse={0} shine={0} q={1} y={600}/>
      <Pay x={GRID.l + 465} name="Maya" sick={false} pulse={0} shine={0} q={1} y={600}/>
      <At y={1085}>
        <Box w={CW} style={{padding: '14px 28px', textAlign: 'center'}}>
          <div style={{fontSize: 28, fontWeight: 800, color: GREY}}>Germany · 6,994 people · a correlation</div>
          <div style={{fontSize: 38, fontWeight: 800, color: C.ink, lineHeight: 1.2}}>In sick years, life satisfaction <span style={{color: C.orange}}>rose more steeply with income</span></div>
        </Box>
      </At>
      <Img src={staticFile('couple/him_worried.png')} style={{position: 'absolute', left: 300 - sw / 2, top: 1250, height: h, width: sw}}/>
      <Img src={staticFile('couple/maya_neutral.png')} style={{position: 'absolute', left: 700 - sw / 2, top: 1250, height: h, width: sw}}/>
      <NameTag x={300} t="Ben" orange y={1500}/>
      <NameTag x={700} t="Maya" y={1500}/>
    </AbsoluteFill>
  );
};
