// Study Reel S210 (2026-12-13-s210-final-say): same paychecks ($2,800 him, $1,200 her), same apartment fight.
// Who gets the final say?
// Source: Pepin, J. R. & Scarborough, W. J. (2025). "What Makes a Decision Fair? Relative Earnings, Gender, and
// Justifications for Couples' Decision-Making." American Journal of Sociology, doi 10.1086/735618. Read in full as the
// OSF preprint (https://osf.io/download/n4bf3/, PDF of 2024-09-27); the published AJS version was not opened, so every
// number here is the preprint's. TESS / GfK survey experiment, July-August 2016, nationally representative US adults,
// n = 3,978. Vignette (randomised): he earns $2,800 a month and she $1,200, or the reverse, or $2,000 each; they "care
// equally" and can't agree on a big purchase (which house or apartment, which mattress, or where to vacation); he or she
// "ultimately decides". Figure 2, predicted % rating the high-stakes call fair (men / women respondents):
//   his paycheck bigger: he decided 55 / 55, she decided 58 / 56   (Table 02: +0.020, n.s.)  -> "a tie"
//   her paycheck bigger: he decided 43 / 43, she decided 62 / 60   (Table 02: +0.177***)     -> "nearly 18 points"
// 43% fair = the one case most respondents called unfair. Bars are true scale (0-100%); the light extension is the range
// between the two respondent groups.
// Illustrative: the couple, the lease, the pen, "I earn more", the coin. "Shortlist together, then take turns; flip a coin for who
// goes first" is our tip, not the study's. Fix round 2026-12-13: wording as ratings (fresh check 1), joint payoff, tags drop amounts after the study.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s210f.json';
import {makeWords, makeHL, clock, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW, SHADOW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// shown as figures in the headline: "twenty-eight hundred," -> "$2,800,", "twelve hundred." -> "$1,200.", "eighteen" -> "18"
const W = makeWords(RAW, [[2, 3, '$2,800,'], [6, 7, '$1,200.'], [40, 40, '18']]);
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
const HL = makeHL(W, ['$2,800,', 'final', 'say', 'grabs', '“I', 'earn', 'back.', 'equally', 'flip', '18', 'decides?”', 'shortlist', 'turns.', 'coin', 'first.', 'partner.']);
const {at, ln} = clock(RAW);
const w = (i: number) => ln(i);
const S2 = at(27) - 6, S3 = at(48) - 6, S4 = at(51) - 6, S5 = at(66) - 6;
const TAP = at(RAW.length - 1) + 4;
export const END_S210F = Math.round((RAW[RAW.length - 1].e + 1.3) * 30);

// ---------------- the couple (one persistent layer); paycheck tags swap on "flip" ----------------
const H = 360, SW = H * 600 / 810, SY = 1262;
const HX = 300 - SW / 2, SX = 700 - SW / 2;
const mood = (f: number, steps: [number, Mood][]) => { let m = steps[0][1]; for (const [t, v] of steps) if (f >= t) m = v; return m; };
const lastChange = (f: number, steps: [number, Mood][]) => { let c = -99; for (const [t] of steps) if (f >= t && t > 0) c = t; return c; };
const HIM: [number, Mood][] = [[0, 'frustrated'], [w(16), 'happy'], [w(23), 'confused'], [w(27), 'neutral'], [w(35), 'confused'], [w(48), 'confused'], [w(51), 'neutral'], [w(59), 'happy']];
const HER: [number, Mood][] = [[0, 'frustrated'], [w(16), 'confused'], [w(23), 'happy'], [w(27), 'neutral'], [w(35), 'confused'], [w(48), 'confused'], [w(51), 'neutral'], [w(59), 'happy']];
const Figure: React.FC<{who: 'him' | 'her'; steps: [number, Mood][]; x: number; delay: number}> = ({who, steps, x, delay}) => {
  const f = useCurrentFrame();
  const m = mood(f, steps), c = lastChange(f, steps), b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.07 : 0;
  const bob = Math.sin((f + delay * 9) / 46 * Math.PI) * 4;
  return <div style={{position: 'absolute', left: x, top: SY + bob}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
// a paycheck tag that flips (scaleY through 0) from one amount to the other
const PayTag: React.FC<{x: number; who: string; a: string; b: string; flipAt: number; y?: number; still?: boolean}> = ({x, who, a, b, flipAt, y = 1572, still}) => {
  const f = useCurrentFrame();
  const u = still ? 0 : interpolate(f, [flipAt, flipAt + 10], [0, 1], CL);
  const sy = Math.abs(Math.cos(u * Math.PI));
  const t = u < 0.5 ? a : b;
  return (
    <div style={{position: 'absolute', top: y, left: x - 260, width: 520, display: 'flex', justifyContent: 'center', transform: `scaleY(${Math.max(sy, 0.05)})`}}>
      <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: 32, whiteSpace: 'nowrap', borderRadius: 999, padding: '12px 28px',
        background: C.ink, color: WHITE}}>{who}{t ? <> · <span style={{color: '#FFB894'}}>{t}</span>/mo</> : null}</span>
    </div>
  );
};
const Couple: React.FC = () => (
  <AbsoluteFill>
    <Figure who="him" steps={HIM} x={HX} delay={0}/>
    <Figure who="her" steps={HER} x={SX} delay={3}/>
    <PayTag x={HX + SW / 2} who="him" a="$2,800" b="$1,200" flipAt={w(35)}/>
    <PayTag x={SX + SW / 2} who="her" a="$1,200" b="$2,800" flipAt={w(35)}/>
  </AbsoluteFill>
);
// the flip is "what if": after the study scene the tags drop the amounts (names only), so nothing silently reverts
const CoupleBack: React.FC = () => {
  const f = useCurrentFrame();
  if (f < S3) return <Couple/>;
  return (
    <AbsoluteFill>
      <Figure who="him" steps={HIM} x={HX} delay={0}/>
      <Figure who="her" steps={HER} x={SX} delay={3}/>
      <PayTag x={HX + SW / 2} who="him" a="$1,200" b="" flipAt={S3}/>
      <PayTag x={SX + SW / 2} who="her" a="$2,800" b="" flipAt={S3}/>
    </AbsoluteFill>
  );
};

const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- the lease card with the pen ----------------
const Pen: React.FC<{x: number; y: number; rot: number}> = ({x, y, rot}) => (
  <div style={{position: 'absolute', left: x - 90, top: y - 13, width: 180, height: 26, transform: `rotate(${rot}deg)`, transformOrigin: 'center'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 150, height: 26, borderRadius: 13, background: C.ink}}/>
    <div style={{position: 'absolute', left: 18, top: 0, width: 26, height: 26, background: C.orange}}/>
    <div style={{position: 'absolute', left: 146, top: 3, width: 0, height: 0, borderTop: '10px solid transparent', borderBottom: '10px solid transparent', borderLeft: `30px solid ${C.ink}`}}/>
  </div>
);
const Pick: React.FC<{who: string; t: string; orange?: boolean}> = ({who, t, orange}) => (
  <div style={{flex: 1, padding: '14px 18px', borderRadius: 20, background: ROW}}>
    <div style={{fontSize: 26, fontWeight: 800, color: orange ? C.orange : GREY, letterSpacing: 1.2}}>{who}</div>
    <div style={{fontSize: 34, fontWeight: 800, color: C.ink, lineHeight: 1.15, marginTop: 2}}>{t}</div>
  </div>
);
// pen: 0 = middle, -1 = his side, +1 = her side; drop = falls and lies flat in the middle
const Lease: React.FC<{side: number; drop: number; q: number; name: string; nameO: number}> = ({side, drop, q, name, nameO}) => {
  const px = CW / 2 + side * 230, py = 300 + drop * 6;
  return (
    <Box w={CW} style={{position: 'relative', padding: '22px 28px 24px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <Cap t="Lease · 12 months"/><span style={{fontSize: 28, fontWeight: 700, color: GREY}}>2 places, 1 signature</span>
      </div>
      <div style={{display: 'flex', gap: 16, marginTop: 14}}>
        <Pick who="HIS PICK" t="The bigger place"/>
        <Pick who="HER PICK" t="The shorter commute" orange/>
      </div>
      <div style={{position: 'relative', height: 150, marginTop: 16, borderTop: `2px solid ${DIV}`}}>
        <div style={{position: 'absolute', left: 0, top: 22, fontSize: 30, fontWeight: 800, color: GREY}}>Final say</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 118, height: 4, background: C.ink, borderRadius: 2}}/>
        <div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontSize: 46, fontWeight: 800, color: C.ink, opacity: nameO}}>{name}</div>
        <div style={{position: 'absolute', right: 0, top: 8, fontSize: 60, fontWeight: 800, color: C.orange, transform: `scale(${q})`, transformOrigin: 'right top'}}>?</div>
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: '100%', pointerEvents: 'none'}}>
        <Pen x={px} y={py} rot={-18 + 18 * drop + side * 6}/>
      </div>
    </Box>
  );
};
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const toHim = interpolate(f, [w(17), w(17) + 8], [0, -1], CL), toHer = interpolate(f, [w(24), w(24) + 8], [0, 2], CL);
  const side = toHim + toHer;
  const q = 1 + 0.3 * pulseAt(f, w(8)) + 0.2 * pulseAt(f, w(15)) + 0.15 * pulseAt(f, 14);
  const cam = interpolate(f, [0, S2], [1, 1.035], CL);
  const name = f < w(23) ? 'him?' : 'her?';
  const nameO = f < w(17) ? 0 : 1;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '540px 860px'}}>
        <At y={640}><Lease side={side} drop={0} q={q} name={name} nameO={nameO}/></At>
      </AbsoluteFill>
      <Center y={1122}><Tag p={(f < 3 ? 1 : 1 + 0.08 * pulseAt(f, 18)) * interpolate(f, [w(16) - 4, w(16)], [1, 0], CL)} t="two picks · one lease · who gets the final say?" size={32}/></Center>
      <Say p={sp(f, w(20), bounce) * interpolate(f, [w(23), w(23) + 5], [1, 0], CL)} who="him" text="“I earn more.”" y={1100} size={40}/>
      <Say p={sp(f, w(24), bounce)} who="her" text="“Nope.”" y={1100} size={40}/>
    </AbsoluteFill>
  );
};

// ---------------- the study: bars to true scale; the paychecks flip ----------------
const TRACK = CW - 56;
const Bar: React.FC<{label: string; lo: number; hi: number; p: number; hot?: boolean; note?: string; noteO?: number}> = ({label, lo, hi, p, hot, note, noteO = 0}) => {
  const pp = Math.min(Math.max(p, 0), 1);
  const txt = lo === hi ? `${Math.round(lo)}%` : `${Math.round(lo)}–${Math.round(hi)}%`;
  return (
    <div style={{marginTop: 12}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <span style={{fontSize: 34, fontWeight: 800, color: hot ? C.orange : C.ink}}>{label}
          {note && <span style={{fontSize: 28, fontWeight: 700, color: GREY, opacity: noteO}}> · {note}</span>}</span>
        <span style={{fontSize: 38, fontWeight: 800, color: hot ? C.orange : C.ink, opacity: Math.min(p * 2, 1)}}>{txt}</span>
      </div>
      <div style={{position: 'relative', height: 40, width: TRACK, borderRadius: 12, background: ROW, marginTop: 6}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: 40, borderRadius: 12, background: hot ? '#F3B79F' : '#B9B0A6', width: TRACK * hi / 100 * pp}}/>
        <div style={{position: 'absolute', left: 0, top: 0, height: 40, borderRadius: 12, background: hot ? C.orange : C.ink, width: TRACK * lo / 100 * pp}}/>
        <div style={{position: 'absolute', left: TRACK / 2 - 1, top: -6, width: 2, height: 52, background: '#CFC6BC'}}/>
      </div>
    </div>
  );
};
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const fl = interpolate(f, [w(35) + 4, w(35) + 18], [0, 1], CL);           // the paychecks flip
  const L = (a: number, b: number) => a + (b - a) * fl;
  const herP = sp(f, S2 + 10, soft), hisP = sp(f, S2 + 14, soft);
  const tie = sp(f, w(32), bounce) * (1 - fl);
  const gap = sp(f, w(40), bounce);
  return (
    <AbsoluteFill>
      <At y={625} p={sp(f, S2 + 2, soft)}>
        <Box w={CW} style={{padding: '20px 28px 22px'}}>
          <Cap t="% who called the final say fair"/>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY, marginTop: 6}}>US survey experiment · 3,978 adults · 2016</div>
          <div style={{fontSize: 27, fontWeight: 700, color: GREY, marginTop: 2}}>each judged one couple · home, mattress or trip</div>
          <div style={{height: 2, background: DIV, margin: '12px 0 4px'}}/>
          <div style={{position: 'relative', height: 50}}>
            <div style={{position: 'absolute', left: 0, top: 8, fontSize: 34, fontWeight: 800, color: C.ink, opacity: 1 - fl}}>When <span style={{color: C.ink}}>he</span> earns more</div>
            <div style={{position: 'absolute', left: 0, top: 8, fontSize: 34, fontWeight: 800, color: C.orange, opacity: fl}}>Flip it: <span>she</span> earns more</div>
          </div>
          <Bar label="She decided" lo={L(56, 60)} hi={L(58, 62)} p={herP} hot={fl > 0.5}/>
          <Bar label="He decided" lo={L(55, 43)} hi={L(55, 43)} p={hisP} note="most said unfair" noteO={interpolate(f, [w(44), w(44) + 8], [0, 1], CL)}/>
          <div style={{fontSize: 24, fontWeight: 700, color: GREY, marginTop: 8}}>ranges: men vs women surveyed (preprint)</div>
          <div style={{position: 'relative', height: 64, marginTop: 14, borderTop: `2px solid ${DIV}`}}>
            <div style={{position: 'absolute', left: 0, top: 12, fontSize: 40, fontWeight: 800, color: C.ink, opacity: Math.min(tie * 1.6, 1),
              transform: `scale(${0.9 + 0.1 * Math.min(tie, 1.05)})`, transformOrigin: 'left center'}}>About equally fair</div>
            <div style={{position: 'absolute', left: 0, top: 12, fontSize: 40, fontWeight: 800, color: C.orange, opacity: Math.min(gap * 1.6, 1),
              transform: `scale(${0.9 + 0.1 * Math.min(gap, 1.05)})`, transformOrigin: 'left center'}}>Nearly 18 points more called hers fair</div>
          </div>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- both drop the pen ----------------
const Drop: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [S3 + 6, S3 + 14], [0, 1], CL);
  const q = 1 + 0.3 * pulseAt(f, w(50));
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S3 + 2, soft)}><Lease side={interpolate(f, [S3 + 2, S3 + 12], [1, 0], CL)} drop={drop} q={q} name="" nameO={0}/></At>
      <Center y={1110}>
        <div style={{opacity: Math.min(sp(f, w(48), bounce) * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(sp(f, w(48), bounce), 1.05)})`,
          fontFamily, fontWeight: 800, fontSize: 42, padding: '20px 34px', borderRadius: 34, background: WHITE, color: C.ink, boxShadow: SHADOW}}>
          “So who decides?”</div>
      </Center>
    </AbsoluteFill>
  );
};

// ---------------- our tip: take turns, a coin for the first pick ----------------
const Coin: React.FC<{at: number}> = ({at: a}) => {
  const f = useCurrentFrame();
  const u = interpolate(f, [a, a + 24], [0, 1], CL);
  const spin = Math.abs(Math.cos(u * Math.PI * 5));
  const lift = Math.sin(u * Math.PI) * 26;
  return (
    <div style={{width: 110, height: 110, transform: `translateY(${-lift}px) scaleY(${Math.max(spin, 0.08)})`, borderRadius: 55, background: C.orange,
      border: `6px solid ${C.ink}`, boxSizing: 'border-box', color: WHITE, fontSize: 52, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {u <= 0 ? '?' : u >= 1 ? 'H' : Math.floor(u * 10) % 2 ? 'T' : 'H'}</div>
  );
};
const Step: React.FC<{n: number; t: string; sub: string; p: number; hot?: boolean}> = ({n, t, sub, p, hot}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '12px 0', borderTop: `2px solid ${DIV}`, opacity: Math.min(p * 1.6, 1),
    transform: `translateX(${(1 - Math.min(p, 1)) * 30}px)`}}>
    <div style={{width: 52, height: 52, flexShrink: 0, borderRadius: 26, background: hot ? C.orange : C.ink, color: WHITE, fontSize: 28, fontWeight: 800,
      display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div><div style={{fontSize: 34, fontWeight: 800, color: C.ink, lineHeight: 1.15}}>{t}</div>
      <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>{sub}</div></div>
  </div>
);
const TipCard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={630} p={sp(f, S4 + 2, soft)}>
        <Box w={CW} style={{position: 'relative', padding: '20px 28px 14px'}}>
          <Cap t="Our tip, not the study's" c={C.orange}/>
          <div style={{fontSize: 46, fontWeight: 800, color: C.ink, letterSpacing: -1, lineHeight: 1.1, marginTop: 6, marginBottom: 10, paddingRight: 140}}>Shortlist together, then take turns.</div>
          <Step n={1} t="Shortlist together" sub="only places you'd both sign" p={sp(f, S4 + 8, bounce)}/>
          <Step n={2} t="Tonight: flip a coin" sub="winner picks first, from the shortlist" p={sp(f, w(53), bounce)} hot={f >= w(59)}/>
          <Step n={3} t="Next big purchase: the other one" sub="then swap again" p={sp(f, w(54), bounce)}/>
          <div style={{position: 'absolute', right: 34, top: 48}}><Coin at={w(59)}/></div>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- send it to your partner; the citation comes in after the tap ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S5 + 2} tap={TAP} w={835} title="Shortlist together, then take turns?" sub="Flip a coin tonight for who goes first"
        thumbTop="final" thumbBottom="say?" who="Your partner" whoSub="next big purchase" initials="P"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1090, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY, lineHeight: 1.25,
        opacity: interpolate(f, [TAP + 4, TAP + 9], [0, 1], CL)}}>Pepin &amp; Scarborough 2025<br/>American Journal of Sociology</div>
      <Center y={1180}><Tag p={sp(f, TAP + 6, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 580, fontFamily, fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>
  ILLUSTRATIVE COUPLE · REAL STUDY</div>;

const SFX: [string, number, number][] = ([
  ['pop', w(8), 0.3], ['whoosh', w(17), 0.35], ['pop', w(20), 0.35], ['whoosh', w(24), 0.35], ['pop', w(24), 0.3],
  ['whoosh', S2, 0.4], ['pop', S2 + 10, 0.3], ['pop', S2 + 14, 0.3], ['thud', w(32), 0.4], ['whoosh', w(35) + 4, 0.4], ['thud', w(40), 0.4],
  ['whoosh', S3, 0.4], ['thud', S3 + 14, 0.4], ['pop', w(48), 0.35],
  ['whoosh', S4, 0.4], ['pop', w(53), 0.3], ['pop', w(54), 0.3], ['whoosh', w(59), 0.35], ['pop', w(59) + 24, 0.35],
  ['whoosh', S5, 0.4], ['pop', TAP, 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S210FinalSay: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Study/></Scene>
    <Scene from={S3} to={S4} cut><Drop/></Scene>
    <Scene from={S4} to={S5} cut><TipCard/></Scene>
    <Scene from={S5} to={END_S210F} last cut><End/></Scene>
    <CoupleBack/>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL} size={64}/>
    <Label/>
    <Sequence from={END_S210F - 6}><AbsoluteFill><Background/><Hook/><Couple/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={64}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s210f.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: the hook, the stakes and the result, inside y 300-1600 ----------------
export const S210FinalSayCover: React.FC = () => {
  const h = 290, sw = h * 600 / 810;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 62, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
        <div>He earns more. Same fight.</div><div style={{color: C.orange}}>Who gets the final say?</div>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 455, width: CW, textAlign: 'center', fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE COUPLE · REAL STUDY</div>
      <At y={515}><Lease side={0} drop={0} q={1} name="" nameO={0}/></At>
      <At y={1000}>
        <Box w={CW} style={{padding: '14px 28px', textAlign: 'center'}}>
          <div style={{fontSize: 28, fontWeight: 800, color: GREY}}>US survey experiment · 3,978 adults · 2016</div>
          <div style={{fontSize: 38, fontWeight: 800, color: C.ink, lineHeight: 1.2}}>He earns more: <span style={{color: C.orange}}>his call and hers, about equally fair.</span> Flip it: <span style={{color: C.orange}}>nearly 18 pts more called hers fair</span></div>
        </Box>
      </At>
      <Img src={staticFile('couple/him_frustrated.png')} style={{position: 'absolute', left: 300 - sw / 2, top: 1215, height: h, width: sw}}/>
      <Img src={staticFile('couple/her_frustrated.png')} style={{position: 'absolute', left: 700 - sw / 2, top: 1215, height: h, width: sw}}/>
      <PayTag x={300} who="him" a="$2,800" b="$2,800" flipAt={0} y={1500} still/>
      <PayTag x={700} who="her" a="$1,200" b="$1,200" flipAt={0} y={1500} still/>
    </AbsoluteFill>
  );
};
