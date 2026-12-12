// Study Reel S193 (2026-12-12-s193-windfall): two sisters, both well off. Kate wins a month's pay on a scratch-off,
// Jess wins a year's. Who spends a bigger share?
// Source: Andreolli, M. & Surico, P. (2026). "'Less Is More': Consumer Spending and the Size of Economic Stimulus
// Payments." American Economic Journal: Macroeconomics 18(1): 34-68 (author copy, LBS Research Online, read in full
// 2026-12-12). Italian SHIW: 4,524 households answered both hypothetical questions (2010: a surprise one-off gain worth
// a month of household income; 2012: one worth a year). Table 2 by 2010 cash-on-hand decile (cash on hand = disposable
// income + financial assets): the within-household difference (month share minus year share) is positive for the bottom
// 60% (+0.229 in decile I to +0.050 in decile VI) and negative for the top 20% (-0.087 decile IX, -0.082 decile X: "below
// -0.08 in the top quintile"), so the most comfortable fifth said they'd spend a significantly bigger share of the
// year-sized gain. Hypothetical answers; Italy; questions two years apart. No decile figure is shown as a group figure.
// Illustrative: the sisters, $8,000 / $96,000, Kate's plan ($2,000 = a quarter of $8,000, keeps $6,000), Jess's list
// ($18,000 + $9,000 + $5,000 = $32,000 = a third of $96,000, keeps $64,000), and the 20% (Kate spends $1,600 keeps
// $6,400; Jess spends $19,200 keeps $76,800). The agree-on-one-share move is our tip, not the study's. Bars are true
// scale (each bar's track = that sister's own win).
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s193w.json';
import {makeWords, makeHL, clock, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW, SHADOW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// RAW 22-23 "forty-five hundred" -> "4,500"
const W = makeWords(RAW, [[22, 23, '4,500']]);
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
const HL = makeHL(W, ["month's", "year's.", 'blow', 'bigger', 'share?', '4,500', 'twist?', 'comfortable', 'fifth', "year's", 'quarter.', 'third!', 'one', 'before', 'sister.']);
const {at, ln} = clock(RAW);
// W index -> RAW index (after the 4,500 merge, W indices from 23 on are RAW - 1)
const R = (i: number) => (i >= 23 ? i + 1 : i);
const w = (i: number) => ln(R(i));
const S2 = at(R(21)) - 6, S3 = at(R(44)) - 6, S4 = at(R(62)) - 6, S5 = at(R(71)) - 6;
const TAP = at(RAW.length - 1) + 2;
export const END_S193W = Math.round((RAW[RAW.length - 1].e + 0.8) * 30);

// ---------------- the two sisters (one persistent layer) ----------------
const H = 360, SW = H * 600 / 810, SY = 1262;
const KX = 300 - SW / 2, JX = 700 - SW / 2;
const mood = (f: number, steps: [number, Mood][]) => { let m = steps[0][1]; for (const [t, v] of steps) if (f >= t) m = v; return m; };
const lastChange = (f: number, steps: [number, Mood][]) => { let c = -99; for (const [t] of steps) if (f >= t && t > 0) c = t; return c; };
const KATE: [number, Mood][] = [[0, 'happy'], [w(11), 'confused'], [w(16), 'frustrated'], [w(21), 'neutral'], [w(36), 'confused'], [w(46), 'happy'],
  [w(55), 'confused'], [w(57), 'frustrated'], [w(64), 'happy']];
const JESS: [number, Mood][] = [[0, 'happy'], [w(11), 'neutral'], [w(16), 'happy'], [w(21), 'neutral'], [w(49), 'happy'], [w(57), 'worried'], [w(64), 'happy']];
const Sister: React.FC<{who: 'maya' | 'her'; steps: [number, Mood][]; x: number; delay: number}> = ({who, steps, x, delay}) => {
  const f = useCurrentFrame();
  const m = mood(f, steps), c = lastChange(f, steps), b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.07 : 0;
  const bob = Math.sin((f + delay * 9) / 46 * Math.PI) * 4;
  return <div style={{position: 'absolute', left: x, top: SY + bob}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string; orange?: boolean; y?: number}> = ({x, t, orange, y = 1572}) => (
  <div style={{position: 'absolute', top: y, left: x - 260, width: 520, display: 'flex', justifyContent: 'center'}}><Tag p={1} t={t} orange={orange} size={32}/></div>
);
const Sisters: React.FC = () => (
  <AbsoluteFill>
    <Sister who="maya" steps={KATE} x={KX} delay={0}/>
    <Sister who="her" steps={JESS} x={JX} delay={3}/>
    <NameTag x={KX + SW / 2} t="Kate"/>
    <NameTag x={JX + SW / 2} t="Jess" orange/>
  </AbsoluteFill>
);

const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- scene 1: two scratch-off wins, the question, the tease ----------------
const Ticket: React.FC<{amount: string; sub: string; x: number; y?: number; pulse: number; shine: number; q: number}> = ({amount, sub, x, y = 690, pulse, shine, q}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 390, transform: `scale(${1 + 0.07 * pulse})`}}>
    <div style={{position: 'relative', background: WHITE, borderRadius: 24, boxShadow: SHADOW, overflow: 'hidden', textAlign: 'center', padding: '0 0 18px'}}>
      <div style={{background: C.ink, color: WHITE, fontSize: 28, fontWeight: 800, letterSpacing: 2, padding: '12px 0'}}>SCRATCH-OFF WIN</div>
      <div style={{fontSize: 78, fontWeight: 800, letterSpacing: -2.5, color: C.orange, lineHeight: 1.1, marginTop: 14}}>{amount}</div>
      <div style={{fontSize: 34, fontWeight: 800, color: C.ink, marginTop: 2}}>{sub}</div>
      <div style={{height: 2, background: DIV, margin: '14px 24px 10px'}}/>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>share she'll spend</div>
      <div style={{fontSize: 64, fontWeight: 800, color: C.orange, lineHeight: 1.05, transform: `scale(${q})`}}>?</div>
      <div style={{position: 'absolute', top: 0, bottom: 0, width: 90, left: -120 + 560 * shine, transform: 'skewX(-20deg)',
        background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0) 100%)'}}/>
    </div>
  </div>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const shine = (a: number) => interpolate(f, [a, a + 16], [0, 1], CL);
  const q = 1 + 0.25 * pulseAt(f, w(15)) + 0.12 * pulseAt(f, w(14));
  const cam = interpolate(f, [0, S2], [1, 1.04], CL);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '540px 870px'}}>
      <Ticket amount="$8,000" sub="1 month's pay" x={95} pulse={pulseAt(f, w(3))} shine={shine(0)} q={q}/>
      <Ticket amount="$96,000" sub="1 year's pay" x={595} pulse={pulseAt(f, w(10))} shine={shine(w(7))} q={q}/>
      </AbsoluteFill>
      <Center y={1095}><Tag p={(f < 3 ? 1 : 1 + 0.08 * pulseAt(f, 20)) * interpolate(f, [w(16) - 4, w(16)], [1, 0], CL)} t="both well paid · both with savings" size={32}/></Center>
      <Say p={sp(f, w(16), bounce)} who="her" text="“You'll blow yours.”" y={1095} size={40}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the study and the flip (one white card) ----------------
const FlipRow: React.FC<{who: string; whoSub: string; what: string; on: boolean; hot?: boolean; first?: boolean}> = ({who, whoSub, what, on, hot, first}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 0 12px', borderTop: first ? 'none' : `2px solid ${DIV}`}}>
    <div style={{width: 290, flexShrink: 0}}>
      <div style={{fontSize: 36, fontWeight: 800, color: hot ? C.orange : C.ink, lineHeight: 1.1}}>{who}</div>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 2}}>{whoSub}</div>
    </div>
    <div style={{fontSize: on ? 36 : 56, fontWeight: 800, color: on ? (hot ? C.orange : C.ink) : C.muted, lineHeight: 1.2}}>{on ? what : '?'}</div>
  </div>
);
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const gap = sp(f, w(43), bounce);
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S2 + 2, soft)}>
        <Box w={CW} style={{padding: '20px 28px 18px'}}>
          <Cap t="A surprise gain: how much would you spend?"/>
          <div style={{fontSize: 32, fontWeight: 700, color: C.ink, lineHeight: 1.25, marginTop: 6}}>The same households, asked about a month's pay, then a year's</div>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY, marginTop: 8, opacity: Math.min(sp(f, w(22), bounce) * 1.6, 1)}}>
            Italy · about 4,500 households · survey answers</div>
          <div style={{height: 2, background: DIV, margin: '12px 0 0'}}/>
          <FlipRow first on={f >= w(26)} who="Bottom 60%" whoSub="by income + financial assets" what="bigger share of a month's pay"/>
          <FlipRow hot on={f >= w(36)} who="Top fifth" whoSub="the most comfortable" what="bigger share of a year's pay"/>
          <div style={{borderTop: `2px solid ${DIV}`, paddingTop: 10, fontSize: 32, fontWeight: 800, color: C.orange, lineHeight: 1.25, opacity: Math.min(gap * 1.6, 1)}}>
            Top fifth: 8+ cents more of every $1 for a year's pay than a month's</div>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: their plans (illustrative), drawn to true scale ----------------
const TW = 779;
const PlanBar: React.FC<{share: number; p: number; hot?: boolean}> = ({share, p, hot}) => (
  <div style={{position: 'relative', height: 40, width: TW, borderRadius: 12, background: ROW, marginTop: 8}}>
    <div style={{position: 'absolute', left: 0, top: 0, height: 40, width: TW * share * Math.min(Math.max(p, 0), 1), borderRadius: 12, background: hot ? C.orange : C.ink}}/>
  </div>
);
const Item: React.FC<{p: number; t: string}> = ({p, t}) => p < 0.01 ? null : (
  <span style={{display: 'inline-block', fontSize: 30, fontWeight: 700, color: C.ink, background: ROW, borderRadius: 999, padding: '8px 20px', marginRight: 10,
    opacity: Math.min(p * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`}}>{t}</span>
);
const money = (n: number) => `$${n.toLocaleString('en-US')}`;
const Plans: React.FC = () => {
  const f = useCurrentFrame();
  const kP = sp(f, w(47), soft);
  const jSpent = f < w(51) ? 0 : f < w(52) ? 18000 : f < w(54) ? 27000 : 32000;
  const jP = sp(f, f < w(52) ? w(51) : f < w(54) ? w(52) : w(54), soft);
  const prev = f < w(52) ? 0 : f < w(54) ? 18000 : 27000;
  const jShown = prev + (jSpent - prev) * Math.min(jP, 1);
  const third = f >= w(56);
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S3 + 2, soft)}>
        <Box w={CW} style={{padding: '20px 28px 20px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <Cap t="What they plan to spend"/>
            <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>illustrative</div>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 10}}>
            <div style={{fontSize: 36, fontWeight: 800, color: C.ink}}>Kate <span style={{color: GREY, fontWeight: 700, fontSize: 30}}>of $8,000</span></div>
            <div style={{fontSize: 38, fontWeight: 800, color: C.ink}}>{f >= w(47) ? '$2,000 · a quarter' : '?'}</div>
          </div>
          <PlanBar share={0.25} p={kP}/>
          <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 6, opacity: f >= w(47) ? 1 : 0}}>keeps $6,000</div>
          <div style={{height: 2, background: DIV, margin: '12px 0 0'}}/>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 12}}>
            <div style={{fontSize: 36, fontWeight: 800, color: C.orange}}>Jess <span style={{color: GREY, fontWeight: 700, fontSize: 30}}>of $96,000</span></div>
            <div style={{fontSize: 38, fontWeight: 800, color: third ? C.orange : C.ink,
              transform: `scale(${third ? 1 + 0.1 * Math.max(0, 1 - (f - w(56)) / 8) : 1})`, transformOrigin: 'right center'}}>
              {jSpent ? money(jSpent) : '?'}{third ? ' · a third' : ''}</div>
          </div>
          <div style={{marginTop: 8, minHeight: 50}}>
            <Item p={sp(f, w(51), bounce)} t="Kitchen $18,000"/>
            <Item p={sp(f, w(52), bounce)} t="Japan $9,000"/>
            <Item p={sp(f, w(54), bounce)} t="Car $5,000"/>
          </div>
          <PlanBar share={jShown / 96000} p={1} hot/>
          <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 6, opacity: jSpent ? 1 : 0}}>keeps {money(96000 - jSpent)}</div>
        </Box>
      </At>
      <Say p={sp(f, w(57), bounce)} who="him" text="“You said I'd blow mine!”" y={1150} size={38}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: our tip, one share agreed before it lands ----------------
const Tip: React.FC = () => {
  const f = useCurrentFrame();
  const p20 = sp(f, w(67), soft);
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S4 + 2, soft)}>
        <Box w={CW} style={{padding: '20px 28px 22px'}}>
          <Cap t="Our tip, not the study's" c={C.orange}/>
          <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1, lineHeight: 1.15, marginTop: 6}}>Agree on one share before it lands. Same share, any size.</div>
          <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 6}}>Example share: 20%</div>
          <div style={{height: 2, background: DIV, margin: '12px 0 4px'}}/>
          {([['Kate', 8000, 1600], ['Jess', 96000, 19200]] as [string, number, number][]).map(([n, of, s], k) => (
            <div key={n} style={{marginTop: 8, opacity: Math.min(sp(f, S4 + 6 + 5 * k, bounce) * 1.6, 1)}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <div style={{fontSize: 34, fontWeight: 800, color: k ? C.orange : C.ink}}>{n} <span style={{color: GREY, fontWeight: 700, fontSize: 30}}>of {money(of)}</span></div>
                <div style={{fontSize: 34, fontWeight: 800, color: C.ink}}>spends {money(s)} <span style={{color: GREY, fontWeight: 700, fontSize: 30}}>· keeps {money(of - s)}</span></div>
              </div>
              <PlanBar share={0.2} p={p20} hot={!!k}/>
            </div>
          ))}
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: send it to your sister; the citation comes in after the tap ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S5 + 2} tap={TAP} w={835} title="Agree on our share before the money lands?" sub="The most comfortable fifth said they'd spend a bigger share of a year's pay"
        thumbTop="month" thumbBottom="year" who="Sis" whoSub="has money coming" initials="S"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1105, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY,
        opacity: interpolate(f, [TAP + 4, TAP + 9], [0, 1], CL)}}>Andreolli &amp; Surico 2026 · AEJ: Macroeconomics</div>
      <Center y={1155}><Tag p={sp(f, TAP + 6, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 580, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>
  ILLUSTRATIVE PAIR · REAL STUDY</div>;

const SFX: [string, number, number][] = ([
  ['pop', w(3), 0.3], ['pop', w(10), 0.35], ['thud', w(15), 0.35], ['pop', w(16), 0.35],
  ['whoosh', S2, 0.4], ['pop', w(22), 0.3], ['pop', w(26), 0.3], ['thud', w(36), 0.4], ['pop', w(43), 0.35],
  ['whoosh', S3, 0.4], ['pop', w(47), 0.3], ['pop', w(51), 0.3], ['pop', w(52), 0.3], ['pop', w(54), 0.3], ['thud', w(56), 0.45], ['pop', w(57), 0.35],
  ['whoosh', S4, 0.4], ['pop', S4 + 6, 0.3], ['pop', S4 + 11, 0.3], ['pop', w(67), 0.3],
  ['whoosh', S5, 0.4], ['pop', TAP, 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S193Windfall: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Study/></Scene>
    <Scene from={S3} to={S4} cut><Plans/></Scene>
    <Scene from={S4} to={S5} cut><Tip/></Scene>
    <Scene from={S5} to={END_S193W} last cut><End/></Scene>
    <Sisters/>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL} size={64}/>
    <Label/>
    <Sequence from={END_S193W - 6}><AbsoluteFill><Background/><Hook/><Sisters/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={64}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s193w.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: the hook, the stakes and the result, inside y 300-1600 ----------------
export const S193WindfallCover: React.FC = () => {
  const h = 300, sw = h * 600 / 810;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 62, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
        <div>Kate wins a month's pay.</div><div>Jess wins a year's.</div><div style={{color: C.orange}}>Who spends a bigger share?</div>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 530, width: CW, textAlign: 'center', fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PAIR · REAL STUDY</div>
      <Ticket amount="$8,000" sub="1 month's pay" x={95} y={600} pulse={0} shine={0} q={1}/>
      <Ticket amount="$96,000" sub="1 year's pay" x={595} y={600} pulse={0} shine={0} q={1}/>
      <At y={985}>
        <Box w={CW} style={{padding: '16px 28px', textAlign: 'center'}}>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>Italy · about 4,500 households · survey answers</div>
          <div style={{fontSize: 38, fontWeight: 800, color: C.ink, lineHeight: 1.2}}>The most comfortable fifth: <span style={{color: C.orange}}>a bigger share of the year's pay</span></div>
        </Box>
      </At>
      <Img src={staticFile('couple/maya_confused.png')} style={{position: 'absolute', left: 300 - sw / 2, top: 1210, height: h, width: sw}}/>
      <Img src={staticFile('couple/her_happy.png')} style={{position: 'absolute', left: 700 - sw / 2, top: 1210, height: h, width: sw}}/>
      <NameTag x={300} t="Kate" y={1470}/>
      <NameTag x={700} t="Jess" orange y={1470}/>
    </AbsoluteFill>
  );
};
