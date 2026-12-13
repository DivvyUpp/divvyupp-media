// Study Reel S203 (2026-12-13-s203-stocks): the same $30 bet, his screen says "stock market", hers "random draw".
// Who walks away?
// Source: Henkel, L. & Zimpelmann, C. (2026). "Proud to Not Own Stocks: How Identity Shapes Financial Decisions."
// Review of Financial Studies, doi 10.1093/rfs/hhag034 (read in full as ECONtribute Discussion Paper 206, updated June
// 2023; the RFS page returned 403). Description experiment (sec. 4.1-4.2): preregistered, US Prolific, 515 people who
// did not own stocks (136 stockholders excluded from 651). Each decision: $30, keep it or pay c for a 50-50 outcome
// (Table 1 example: pay $27.19, get $25.06 or $37.21), expected value shown. Risky option taken in 52% of decisions under
// the random-draw wording vs 38% under the stock wording: "27% less likely (p < 0.001)". Misreporting (sec. 6.3): Dutch
// LISS households linked to tax records: "30% of households with risky assets do not report their holdings"
// (intro: "30% of stock-owning households report not owning stocks in the survey").
// The Dutch misreporting beat was cut in the fix round (2026-12-13).
// Illustrative: the couple, his 401(k), the S&P 500 fund, "first job". The open-your-401(k) move is our tip, not the
// study's. Bars are true scale (0-100% of choices).
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap, Tap} from './reelkit';
import wordsJson from './words_s203s.json';
import {makeWords, makeHL, clock, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW, SHADOW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// shown as figures in the headline: "thirty dollars." -> "$30.", "twenty-seven percent" -> "27%",
// "four-oh-one-k:" -> "401(k):", "S and P five hundred" -> "S&P 500", "four-oh-one-k's" -> "401(k)s"
const W = makeWords(RAW, [[1, 2, '$30.'], [31, 32, '27%'], [45, 45, '401(k):'], [47, 51, 'S&P 500'], [61, 61, '401(k)s']]);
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
const HL = makeHL(W, ['$30.', 'stock', 'random', 'walks', 'away?', 'greedy', 'label', '27%', 'never', '401(k):', 'S&P 500', 'own', 'together', 'partner.']);
const {at, ln} = clock(RAW);
// all beats are anchored to RAW word indices
const w = (i: number) => ln(i);
const S2 = at(23) - 6, S3 = at(37) - 6, S5 = at(57) - 6, S6 = at(68) - 6;
const TAP = at(RAW.length - 1) + 4;
export const END_S203S = Math.round((RAW[RAW.length - 1].e + 1.3) * 30);

// ---------------- the couple (one persistent layer) ----------------
const H = 360, SW = H * 600 / 810, SY = 1262;
const HX = 300 - SW / 2, SX = 700 - SW / 2;
const mood = (f: number, steps: [number, Mood][]) => { let m = steps[0][1]; for (const [t, v] of steps) if (f >= t) m = v; return m; };
const lastChange = (f: number, steps: [number, Mood][]) => { let c = -99; for (const [t] of steps) if (f >= t && t > 0) c = t; return c; };
const HIM: [number, Mood][] = [[0, 'neutral'], [w(11), 'confused'], [w(14), 'frustrated'], [w(37), 'neutral'], [w(53), 'confused'], [w(57), 'happy']];
const HER: [number, Mood][] = [[0, 'neutral'], [w(11), 'confused'], [w(14), 'happy']];
const Figure: React.FC<{who: 'him' | 'her'; steps: [number, Mood][]; x: number; delay: number}> = ({who, steps, x, delay}) => {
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
const Couple: React.FC = () => (
  <AbsoluteFill>
    <Figure who="him" steps={HIM} x={HX} delay={0}/>
    <Figure who="her" steps={HER} x={SX} delay={3}/>
    <NameTag x={HX + SW / 2} t="him · stock market"/>
    <NameTag x={SX + SW / 2} t="her · random draw" orange/>
  </AbsoluteFill>
);

const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- scene 1: two screens, the same bet, one label different ----------------
const Line: React.FC<{k: string; v: string; hot?: boolean}> = ({k, v, hot}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '7px 0', borderTop: `2px solid ${DIV}`}}>
    <span style={{fontSize: 28, fontWeight: 700, color: GREY, whiteSpace: 'nowrap'}}>{k}</span>
    <span style={{fontSize: 30, fontWeight: 800, color: hot ? C.orange : C.ink, whiteSpace: 'nowrap'}}>{v}</span>
  </div>
);
const Screen: React.FC<{label: string; item: string; x: number; y?: number; pulse: number; shine: number; q: number; result: number; walked: boolean}> =
  ({label, item, x, y = 640, pulse, shine, q, result, walked}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 400, transform: `scale(${1 + 0.06 * pulse})`}}>
    <div style={{position: 'relative', background: WHITE, borderRadius: 30, boxShadow: SHADOW, overflow: 'hidden', border: `6px solid ${C.ink}`}}>
      <div style={{background: C.ink, color: WHITE, fontSize: 34, fontWeight: 800, letterSpacing: 1.5, padding: '14px 0 16px', textAlign: 'center'}}>{label}</div>
      <div style={{padding: '12px 22px 16px'}}>
        <div style={{fontSize: 30, fontWeight: 800, color: C.ink, lineHeight: 1.2}}>$30 is yours. Or:</div>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 2, marginBottom: 6}}>{item}</div>
        <Line k="Price" v="$27.19"/>
        <Line k="50-50" v="$25.06 or $37.21"/>
        <div style={{position: 'relative', height: 78, marginTop: 10}}>
          <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10,
            opacity: 1 - result}}>
            <span style={{fontSize: 30, fontWeight: 800, color: C.ink}}>Take it</span>
            <span style={{fontSize: 52, fontWeight: 800, color: C.orange, display: 'inline-block', transform: `scale(${q})`}}>?</span>
          </div>
          <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', opacity: result,
            transform: `scale(${0.8 + 0.2 * result})`}}>
            <span style={{fontSize: 32, fontWeight: 800, color: WHITE, background: walked ? C.ink : C.orange, borderRadius: 999, padding: '12px 28px'}}>
              {walked ? 'Keeps the $30' : 'Takes the bet'}</span>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 0, bottom: 0, width: 90, left: -120 + 600 * shine, transform: 'skewX(-20deg)',
        background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0) 100%)'}}/>
    </div>
  </div>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const shine = (a: number) => interpolate(f, [a, a + 16], [0, 1], CL);
  const q = 1 + 0.3 * pulseAt(f, w(11)) + 0.15 * pulseAt(f, w(3)) + 0.15 * pulseAt(f, 12);
  const res = interpolate(f, [w(14) + 2, w(14) + 8], [0, 1], CL);
  const cam = interpolate(f, [0, S2], [1, 1.035], CL);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '540px 860px'}}>
        <Screen label="STOCK MARKET" item="Buy a share" x={90} pulse={pulseAt(f, w(5))} shine={shine(0)} q={q} result={res} walked/>
        <Screen label="RANDOM DRAW" item="Buy a ticket" x={590} pulse={pulseAt(f, w(9))} shine={shine(w(7))} q={q} result={res} walked={false}/>
      </AbsoluteFill>
      <Center y={1112}><Tag p={(f < 3 ? 1 : 1 + 0.08 * pulseAt(f, 18)) * interpolate(f, [w(16) - 4, w(16)], [1, 0], CL)} t="same odds · same payouts · who walks away?" size={32}/></Center>
      <Say p={sp(f, w(16), bounce)} who="him" text="“Not me. Stocks are for greedy people.”" y={1095} size={38}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the study, bars to true scale ----------------
const Bar: React.FC<{label: string; v: number; p: number; hot?: boolean}> = ({label, v, p, hot}) => (
  <div style={{marginTop: 12}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
      <span style={{fontSize: 34, fontWeight: 800, color: hot ? C.orange : C.ink}}>{label}</span>
      <span style={{fontSize: 38, fontWeight: 800, color: hot ? C.orange : C.ink, opacity: Math.min(p * 2, 1)}}>{v}%</span>
    </div>
    <div style={{position: 'relative', height: 44, width: CW - 56, borderRadius: 12, background: ROW, marginTop: 6}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 44, borderRadius: 12, background: hot ? C.orange : C.ink, width: (CW - 56) * v / 100 * Math.min(Math.max(p, 0), 1)}}/>
    </div>
  </div>
);
const Study: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S2 + 2, soft)}>
        <Box w={CW} style={{padding: '20px 28px 22px'}}>
          <Cap t="Share of decisions taking the bet"/>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY, marginTop: 6, opacity: Math.min(sp(f, w(25), bounce) * 1.6, 1)}}>
            US experiment · 515 people · Prolific</div>
          <div style={{fontSize: 28, fontWeight: 700, color: GREY, marginTop: 2}}>none of them owned stocks</div>
          <div style={{height: 2, background: DIV, margin: '12px 0 0'}}/>
          <Bar label="Called a random draw" v={52} p={sp(f, w(26), soft)}/>
          <Bar label="Called the stock market" v={38} p={sp(f, w(27), soft)} hot/>
          <div style={{borderTop: `2px solid ${DIV}`, marginTop: 16, paddingTop: 10, fontSize: 40, fontWeight: 800, color: C.orange, lineHeight: 1.2, letterSpacing: -0.5,
            opacity: Math.min(sp(f, w(31), bounce) * 1.6, 1), transform: `scale(${0.9 + 0.1 * Math.min(sp(f, w(31), bounce), 1.05)})`, transformOrigin: 'left center'}}>
            27% less likely to bet</div>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: she opens his 401(k) ----------------
const Fund: React.FC = () => {
  const f = useCurrentFrame();
  const hot = interpolate(f, [w(47), w(47) + 6], [0, 1], CL);
  const rowP = sp(f, S3 + 8, bounce);
  const shown = f >= w(47);
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S3 + 2, soft)}>
        <div style={{position: 'relative', width: CW, background: WHITE, borderRadius: 30, border: `6px solid ${C.ink}`, boxShadow: SHADOW, overflow: 'hidden', boxSizing: 'border-box'}}>
          <div style={{background: C.ink, color: WHITE, padding: '14px 28px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <span style={{fontSize: 34, fontWeight: 800}}>His 401(k)</span><span style={{fontSize: 28, fontWeight: 700, color: '#CFC6BC'}}>Investments</span>
          </div>
          <div style={{padding: '16px 28px 22px'}}>
            <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>Set up at his first job · never opened</div>
            <div style={{marginTop: 12, padding: '16px 20px', borderRadius: 20, background: ROW,
              opacity: Math.min(rowP * 1.6, 1), transform: `scale(${0.92 + 0.08 * Math.min(rowP, 1.05)})`, transformOrigin: 'left center'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <span style={{fontSize: 38, fontWeight: 800, color: shown ? C.orange : C.muted, transform: `scale(${1 + 0.08 * pulseAt(f, w(47))})`, display: 'inline-block', transformOrigin: 'left center'}}>{shown ? 'S&P 500 Index Fund' : 'Fund: ?'}</span>
                <span style={{fontSize: 38, fontWeight: 800, color: C.ink, opacity: shown ? 1 : 0.2}}>100%</span>
              </div>
              <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 4, opacity: hot}}>stocks of 500 big US companies</div>
            </div>
          </div>
        </div>
        <Tap x={360} y={250} at={w(43) + 3}/>
      </At>
      <Say p={sp(f, w(53), bounce)} who="him" text="“Wait, I own stocks?”" y={1110} size={40}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: our tip ----------------
const Step: React.FC<{n: number; t: string; p: number; hot?: boolean}> = ({n, t, p, hot}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '12px 0', borderTop: `2px solid ${DIV}`, opacity: Math.min(p * 1.6, 1),
    transform: `translateX(${(1 - Math.min(p, 1)) * 30}px)`}}>
    <div style={{width: 52, height: 52, flexShrink: 0, borderRadius: 26, background: hot ? C.orange : C.ink, color: WHITE, fontSize: 28, fontWeight: 800,
      display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div style={{fontSize: 34, fontWeight: 800, color: C.ink, lineHeight: 1.2}}>{t}</div>
  </div>
);
const TipCard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S5 + 2, soft)}>
        <Box w={CW} style={{padding: '20px 28px 14px'}}>
          <Cap t="Our tip, not the study's" c={C.orange}/>
          <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1, lineHeight: 1.15, marginTop: 6, marginBottom: 10}}>Check your 401(k)s together tonight</div>
          <Step n={1} t="Open Investments" p={sp(f, S5 + 8, bounce)}/>
          <Step n={2} t="Tap each fund" p={sp(f, w(62), bounce)}/>
          <Step n={3} t="Any stock fund? You're both already in." p={sp(f, w(66), bounce)} hot/>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: send it to your partner; the citation comes in after the tap ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S6 + 2} tap={TAP} w={835} title="Same odds: “stock market” made people 27% less likely to bet than “random draw”" sub="Check our 401(k)s tonight?"
        thumbTop="same" thumbBottom="odds" who="Your partner" whoSub="401(k)s, tonight" initials="P"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1105, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY,
        opacity: interpolate(f, [TAP + 4, TAP + 9], [0, 1], CL)}}>Henkel &amp; Zimpelmann 2026 · Review of Financial Studies</div>
      <Center y={1155}><Tag p={sp(f, TAP + 6, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 580, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>
  ILLUSTRATIVE PAIR · REAL STUDY</div>;

const SFX: [string, number, number][] = ([
  ['pop', w(5), 0.3], ['pop', w(9), 0.35], ['thud', w(11), 0.35], ['pop', w(14) + 2, 0.4], ['pop', w(16), 0.35],
  ['whoosh', S2, 0.4], ['pop', w(26), 0.3], ['pop', w(27), 0.3], ['thud', w(31), 0.4],
  ['whoosh', S3, 0.4], ['pop', S3 + 8, 0.3], ['pop', w(43) + 3, 0.35], ['thud', w(47), 0.4], ['pop', w(53), 0.35],
  ['whoosh', S5, 0.4], ['pop', w(59), 0.3], ['pop', w(62), 0.3], ['pop', w(66), 0.3],
  ['whoosh', S6, 0.4], ['pop', TAP, 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S203Stocks: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Study/></Scene>
    <Scene from={S3} to={S5} cut><Fund/></Scene>
    <Scene from={S5} to={S6} cut><TipCard/></Scene>
    <Scene from={S6} to={END_S203S} last cut><End/></Scene>
    <Couple/>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL} size={64}/>
    <Label/>
    <Sequence from={END_S203S - 6}><AbsoluteFill><Background/><Hook/><Couple/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={64}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s203s.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: the hook, the stakes and the result, inside y 300-1600 ----------------
export const S203StocksCover: React.FC = () => {
  const h = 290, sw = h * 600 / 810;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 62, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
        <div>Same $30. Same odds.</div><div style={{color: C.orange}}>Who walks away?</div>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 455, width: CW, textAlign: 'center', fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PAIR · REAL STUDY</div>
      <Screen label="STOCK MARKET" item="Buy a share" x={90} y={515} pulse={0} shine={0} q={1} result={0} walked/>
      <Screen label="RANDOM DRAW" item="Buy a ticket" x={590} y={515} pulse={0} shine={0} q={1} result={0} walked={false}/>
      <At y={1010}>
        <Box w={CW} style={{padding: '14px 28px', textAlign: 'center'}}>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>US experiment · 515 people · Prolific · none owned stocks</div>
          <div style={{fontSize: 40, fontWeight: 800, color: C.ink, lineHeight: 1.2}}>“Stock market” label: <span style={{color: C.orange}}>27% less likely to bet</span></div>
        </Box>
      </At>
      <Img src={staticFile('couple/him_frustrated.png')} style={{position: 'absolute', left: 300 - sw / 2, top: 1215, height: h, width: sw}}/>
      <Img src={staticFile('couple/her_happy.png')} style={{position: 'absolute', left: 700 - sw / 2, top: 1215, height: h, width: sw}}/>
      <NameTag x={300} t="him · stock market" y={1500}/>
      <NameTag x={700} t="her · random draw" orange y={1500}/>
    </AbsoluteFill>
  );
};
