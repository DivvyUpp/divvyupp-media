// Study Reel S166 (2026-12-10-s166-counter): a brother and sister, same MBA, two offers. Who's more likely to ask?
// Source: Kray, L. J., Kennedy, J. A., & Lee, M. (2024). Now, Women Do Ask: A Call to Update Beliefs about the Gender
// Pay Gap. Academy of Management Discoveries 10(1): 7-33 (author copy, eScholarship, read in full 2026-12-10).
// Study 2A: exit survey, graduating MBA students at one top US business school, classes 2015-2019; analysed n = 990
// (596 men, 394 women; the abstract says 1,435, the method section 990, so the claim carries 990): 54% of women vs 44%
// of men reported they had negotiated their offer (chi2(1) = 11.21, p = .001). Study 1: 296 US adults estimated women
// 46.80% vs men 63.99%. Study 2B: 1,939 alumni: asking (for a raise or promotion) went with about 7% higher pay
// (b = 0.07, log pay); correlational. Self-reported; one elite school. The pair, the $150,000 offers and the counters
// are illustrative; the counter-number pact is our tip, not the study's. Bars are drawn to true scale (100% = track).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s166.json';
import {makeWords, makeHL, clock, Pair, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT, ROW, SHADOW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
// RAW 28-29 "fifty-four percent" -> "54%", RAW 35 "forty-four." -> "44%.", RAW 48-49 "seven percent" -> "7%"
const W = makeWords(RAW, [[28, 29, '54%'], [35, 35, '44%.'], [48, 49, '7%']]);
const Q_END = 13;   // the opening question is one headline group, readable from frame 0
const GROUPS = ((): [number, number][] => {
  const g: [number, number][] = [[0, Q_END]]; let a = Q_END + 1;
  const endR = /[.?!:]["”]?$/;
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endR.test(W[j].w)) break; } return n; };
  for (let i = a; i < W.length; i++) {
    const w = W[i], n = i - a + 1, end = endR.test(w.w), comma = /,$/.test(w.w);
    if (i === W.length - 1 || end || (comma && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  }
  return g;
})();
const HL = makeHL(W, ['MBA:', 'better?"', 'obviously."', 'text.', '54%', 'women', '44%.', 'worth', '7%', 'higher', 'rule:', 'counter."', 'sibling']);
const {at, ln} = clock(RAW);
export const END_S166 = Math.round((RAW[RAW.length - 1].e + 1.2) * 30);
const S2 = at(14) - 6, S5 = at(42) - 6, S6 = at(52) - 6, S7 = at(68) - 6;
const PY = 1190, PH = 400;   // the pair: same spot until the chat
const hw = PH * 600 / 810;
const LX = 540 - 40 - hw, RX = 540 + 40;
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- pieces ----------------
// an offer letter above each sibling: same base for both (illustrative)
const Offer: React.FC<{p: number; who: string; x: number; y: number; pulse?: number}> = ({p, who, x, y, pulse = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 400, display: 'flex', justifyContent: 'center', opacity: Math.min(p * 1.6, 1),
    transform: `scale(${(0.8 + 0.2 * Math.min(p, 1.05)) * (1 + 0.07 * pulse)})`}}>
    <div style={{background: WHITE, borderRadius: 22, padding: '14px 30px 16px', boxShadow: SHADOW, textAlign: 'center', borderTop: `8px solid ${C.ink}`}}>
      <div style={{fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.4}}>{who}</div>
      <div style={{fontSize: 60, fontWeight: 800, letterSpacing: -1.5, color: C.ink, lineHeight: 1.05}}>$150,000</div>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>base salary</div>
    </div>
  </div>
);
// one bar row: the dashed outline is the guess, the solid bar is what grads reported; both to true scale
const TW = 420;
const BarRow: React.FC<{label: string; guess: number; gText: string; actual: number; aText: string; aP: number; hot?: boolean; first?: boolean}> =
  ({label, guess, gText, actual, aText, aP, hot, first}) => {
  const a = Math.min(Math.max(aP, 0), 1);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '10px 0 6px', borderTop: first ? 'none' : `2px solid ${DIV}`}}>
      <div style={{width: 150, fontSize: 38, fontWeight: 800, color: C.ink}}>{label}</div>
      <div style={{width: TW}}>
        <div style={{position: 'relative', height: 56}}>
          <div style={{position: 'absolute', left: 0, top: 0, height: 56, width: TW, borderRadius: 12, background: ROW}}/>
          <div style={{position: 'absolute', left: 0, top: 0, height: 56, width: TW * guess / 100, borderRadius: 12, border: `4px dashed ${GREY}`, boxSizing: 'border-box'}}/>
          <div style={{position: 'absolute', left: 0, top: 8, height: 40, width: TW * actual / 100 * a, borderRadius: 10, background: hot ? C.orange : C.ink}}/>
        </div>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 6}}>guessed {gText}</div>
      </div>
      <div style={{marginLeft: 'auto', fontSize: 64, fontWeight: 800, letterSpacing: -2, color: aP > 0.05 ? (hot ? C.orange : C.ink) : SOFT,
        transform: `scale(${aP > 0.05 ? 0.85 + 0.15 * Math.min(aP, 1.08) : 1})`}}>{aP > 0.05 ? aText : '?'}</div>
    </div>
  );
};
// a phone notification teaser: a text is coming between them
const Ping: React.FC<{p: number}> = ({p}) => (
  <div style={{position: 'absolute', left: 520, top: 1095, width: 380, background: WHITE, borderRadius: 24, padding: '14px 20px', boxShadow: SHADOW, boxSizing: 'border-box',
    opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * -40}px) scale(${0.85 + 0.15 * Math.min(p, 1.05)})`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: 38, height: 38, borderRadius: 11, background: C.orange, flexShrink: 0}}/>
      <div style={{fontSize: 30, fontWeight: 800, color: C.ink}}>Sis · 1 new text</div>
    </div>
    <div style={{display: 'flex', gap: 8, marginTop: 10}}>
      {[150, 90, 120].map((w, k) => <div key={k} style={{width: w, height: 14, borderRadius: 7, background: DIV}}/>)}
    </div>
  </div>
);

// the question everyone asks a recruiter, as an orange bubble
const Ask: React.FC<{p: number}> = ({p}) => (
  <div style={{opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.8 + 0.2 * Math.min(p, 1.05)})`}}>
    <div style={{fontSize: 46, fontWeight: 800, letterSpacing: -0.5, padding: '20px 34px', borderRadius: 34, borderBottomLeftRadius: 8, background: C.orange, color: WHITE, boxShadow: SHADOW}}>
      “Can you do better?”</div>
  </div>
);

// ---------------- scene 1: same MBA, same offer, who asks? ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Center y={672}><Tag p={sp(f, ln(3), bounce)} t="Same MBA · same offer" size={36}/></Center>
      <Center y={790}><Ask p={sp(f, ln(10), bounce)}/></Center>
      <Offer p={1} who="HIS OFFER" x={LX + hw / 2 - 200} y={930} pulse={pulseAt(f, 0)}/>
      <Offer p={1} who="HER OFFER" x={RX + hw / 2 - 200} y={930} pulse={pulseAt(f, ln(2))}/>
      <Pair y={PY} h={PH} him="neutral" her="neutral"/>
      <div style={{position: 'absolute', left: 540 - 40, top: PY + 120, width: 80, textAlign: 'center', fontSize: 96, fontWeight: 800, color: C.orange,
        opacity: Math.min(sp(f, ln(5), bounce) * 1.6, 1), transform: `scale(${0.6 + 0.4 * Math.min(sp(f, ln(5), bounce), 1.1)})`}}>?</div>
    </AbsoluteFill>
  );
};

// ---------------- scenes 2-4: the guess, the reveal, "Was it worth it?" (one card, built in place) ----------------
const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft);
  const wP = sp(f, ln(28), soft), mP = sp(f, ln(35), soft);
  const him = f >= ln(37) ? 'frustrated' : f >= ln(35) ? 'confused' : f >= S2 ? 'happy' : 'neutral';
  const her = f >= ln(28) ? 'happy' : 'neutral';
  const changed = f >= ln(37) ? ln(37) : f >= ln(35) ? ln(35) : f >= ln(28) ? ln(28) : S2;
  return (
    <AbsoluteFill>
      <At y={650} p={card}>
        <Box w={CW} style={{padding: '20px 28px 18px'}}>
          <Cap t="Who negotiated their job offer?"/>
          <BarRow first label="Women" guess={46.8} gText="46.8%" actual={54} aText="54%" aP={wP} hot/>
          <BarRow label="Men" guess={63.99} gText="63.99%" actual={44} aText="44%" aP={mP + 0.12 * pulseAt(f, ln(37))}/>
          <div style={{fontSize: 30, fontWeight: 700, color: GREY, lineHeight: 1.3, marginTop: 6, opacity: interpolate(f, [ln(16), ln(16) + 6], [0, 1], CL)}}>Guesses: 296 US adults</div>
          <div style={{fontSize: 30, fontWeight: 800, color: C.ink, lineHeight: 1.3, opacity: interpolate(f, [ln(25), ln(25) + 6], [0, 1], CL)}}>
            Reported: 990 MBA grads, one top US school</div>
          <div style={{fontSize: 30, fontWeight: 800, color: C.ink, lineHeight: 1.3, opacity: interpolate(f, [ln(32), ln(32) + 6], [0, 1], CL)}}>
            Self-reported exit survey</div>
        </Box>
      </At>
      <Say p={sp(f, S2 + 2, bounce) * interpolate(f, [ln(19) - 4, ln(19)], [1, 0], CL)} who="him" text="“Me, obviously.”" y={1100} size={38}/>
      <Ping p={sp(f, ln(19), bounce) * interpolate(f, [ln(25) - 4, ln(25)], [1, 0], CL)}/>
      <Say p={sp(f, ln(38), bounce)} who="him" text="“Was it worth it?”" y={1100} size={38}/>
      <Pair y={PY} h={PH} him={him} her={her} changedAt={changed}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: asking went with about 7% higher pay ----------------
const Worth: React.FC = () => {
  const f = useCurrentFrame();
  const n = interpolate(f, [ln(48), ln(48) + 12], [0, 7], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S5, soft)}>
        <Box w={CW} style={{padding: '22px 30px 24px'}}>
          <Cap t="Alumni who asked for a raise or promotion"/>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 22, marginTop: 6}}>
            <div style={{fontSize: 40, fontWeight: 800, color: GREY}}>about</div>
            <div style={{fontSize: 120, fontWeight: 800, letterSpacing: -4, color: f >= ln(48) ? C.orange : SOFT, lineHeight: 1.05}}>{f >= ln(48) ? `${Math.round(n)}%` : '?%'}</div>
            <div style={{fontSize: 44, fontWeight: 800, color: C.ink, opacity: interpolate(f, [ln(50), ln(50) + 6], [0, 1], CL)}}>higher pay</div>
          </div>
          <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 6, opacity: interpolate(f, [ln(44), ln(44) + 6], [0, 1], CL)}}>
            1,939 alumni of the same school · correlational</div>
        </Box>
      </At>
      <Say p={1} o={interpolate(f, [S5, S5 + 8], [1, 0], CL)} who="him" text="“Was it worth it?”" y={1100} size={38}/>
      <Pair y={PY} h={PH} him={f >= ln(50) ? 'happy' : 'frustrated'} her="happy" changedAt={ln(50)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: her deal (our tip) ----------------
const Msg: React.FC<{p: number; mine?: boolean; text: string; size?: number}> = ({p, mine, text, size = 38}) => p < 0.01 ? null : (
  <div style={{display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', marginTop: 14, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.85 + 0.15 * Math.min(p, 1.05)})`, transformOrigin: mine ? 'right bottom' : 'left bottom'}}>
    <div style={{maxWidth: 600, fontSize: size, fontWeight: 800, lineHeight: 1.2, letterSpacing: -0.4, padding: '16px 24px', borderRadius: 28,
      borderBottomLeftRadius: mine ? 28 : 8, borderBottomRightRadius: mine ? 8 : 28, background: mine ? C.ink : ROW, color: mine ? WHITE : C.ink}}>{text}</div>
  </div>
);
const Deal: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S6, soft)}>
        <Box w={CW} style={{padding: '20px 28px 24px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Cap t="Our tip, not the study's" c={C.orange}/>
            <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>Sis</div>
          </div>
          <Msg p={sp(f, ln(53), bounce)} text="New rule: before either of us answers an offer, we text each other our counter."/>
          {f >= ln(56) && f < ln(61) && <Msg p={sp(f, ln(56), bounce)} mine text="typing ..."/>}
          <Msg p={sp(f, ln(61), bounce)} mine text="Mine: $162,000"/>
          <Msg p={sp(f, ln(65), bounce)} text="Mine: $165,000"/>
          <Msg p={sp(f, ln(67), bounce)} mine text="Deal."/>
        </Box>
      </At>
      <Pair y={1190} h={270} him={f >= ln(67) ? 'happy' : 'neutral'} her="happy" changedAt={ln(67)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: send it to your sibling ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S7 + 2} tap={at(75)} w={835} title="Text me your counter before you answer them. Deal?" sub="54% of women, 44% of men reported negotiating"
        thumbTop="MBA" thumbBottom="?" who="Sis" whoSub="has an offer" initials="S"/>
      <Pair y={1190} h={270} him="happy" her="happy"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1468, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY, lineHeight: 1.3,
        opacity: interpolate(f, [S7 + 4, S7 + 10], [0, 1], CL)}}>Kray, Kennedy &amp; Lee 2024<br/>Academy of Management Discoveries</div>
      <Center y={1562}><Tag p={sp(f, S7 + 8, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

// the evidence label sits under the headline the whole time
const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 580, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>
  ILLUSTRATIVE PAIR · REAL STUDY</div>;

const SFX: [string, number, number][] = ([
  ['pop', ln(3), 0.3], ['pop', ln(5), 0.35], ['pop', ln(10), 0.35],
  ['whoosh', S2, 0.4], ['pop', ln(16), 0.3], ['pop', ln(19), 0.35], ['pop', ln(25), 0.25],
  ['thud', ln(28), 0.4], ['thud', ln(35), 0.35], ['pop', ln(38), 0.35],
  ['whoosh', S5, 0.4], ['pop', ln(48), 0.35],
  ['whoosh', S6, 0.4], ['pop', ln(53), 0.3], ['pop', ln(61), 0.3], ['pop', ln(65), 0.3], ['pop', ln(67), 0.3],
  ['whoosh', S7, 0.4], ['pop', at(75), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S166Counter: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S5} cut><Reveal/></Scene>
    <Scene from={S5} to={S6} cut><Worth/></Scene>
    <Scene from={S6} to={S7} cut><Deal/></Scene>
    <Scene from={S7} to={END_S166} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL} size={64}/>
    <Label/>
    <Sequence from={END_S166 - 8}><AbsoluteFill><Background/><Hook/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={64}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s166.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S166CounterCover: React.FC = () => {
  const h = 560, w = h * 600 / 810;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 66, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink}}>
        <div>Brother and sister, same MBA:</div><div>who's more likely to say</div><div style={{color: C.orange}}>“Can you do better?”</div>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 590, width: CW, textAlign: 'center', fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PAIR · REAL STUDY</div>
      <div style={{position: 'absolute', left: 90, top: 690}}><div style={{fontSize: 50, fontWeight: 800, padding: '22px 34px', borderRadius: 36, borderBottomLeftRadius: 8,
        background: C.ink, color: WHITE, boxShadow: SHADOW}}>“Me, obviously.”</div></div>
      <div style={{position: 'absolute', left: 540 + 40 + w / 2 + 40, top: 700, fontSize: 150, fontWeight: 800, color: C.orange}}>?</div>
      <Pair y={880} h={h} him="happy" her="confused"/>
      <div style={{position: 'absolute', left: GRID.l, top: 1460, width: CW, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: WHITE, borderRadius: 26, boxShadow: SHADOW, padding: '14px 30px', textAlign: 'center'}}>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>990 MBA grads, self-reported</div>
          <div style={{fontSize: 42, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>women <span style={{color: C.orange}}>54%</span> · men 44% negotiated</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
