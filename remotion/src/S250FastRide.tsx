// Study Reel S250 (2026-12-17-s250-fast-ride): same ride home. Maya sees $12 or $19. Jo also sees a $38 fast ride.
// Who books the $12?
// Source: Gennaioli, N., List, J. A., Rodemeier, M. & Sun, G. (November 2026). "Irregular Demand: The Anti-Compromise
// Effect in the Field." NBER Working Paper 36013 (read in full as the co-author's posted PDF). Natural field experiment
// with Lyft, Nov 5 2020 - Jan 20 2021: 7,242,942 riders randomized, 47,616,543 sessions. Control riders saw Wait & Save
// and Standard; treated riders also saw a pricier Fast Pass (Low / Medium / High markup).
// Table 1, first session (6,587,607 riders):
//   Wait & Save (cheapest): baseline 10.7%; Medium +0.2 pts, High +0.3 pts, Low no effect   -> 10.7% -> 11.0% at High
//   Overall request rate: baseline 59.4%; Medium and High -0.2 pts  -> no ride 40.6% -> 40.8%
//   Standard: -2.4 / -1.8 / -1.4 pts; Fast Pass took 2.5 / 1.5 / 1.0 pts (so never claim people spent less overall)
// Authors: "the premium tier did not move riders up the menu: it moved them down"; bigger at higher Fast Pass prices.
// Bars are true scale (0-50%). Illustrative: Maya, Jo, the $12 / $19 / $38 prices, the wait times and their choices.
// "Check the top price first, then ask if the cheapest is enough" is our tip, not the study's.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap, Tap} from './reelkit';
import wordsJson from './words_s250f.json';
import {makeWords, makeHL, clock, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// money reads as figures in the headline
const W = makeWords(RAW, [[5, 5, '$12'], [7, 8, '$19.'], [11, 11, '$12,'], [12, 12, '$19,'], [14, 14, '$38.'], [18, 18, '$12?'],
  [22, 22, '$38'], [24, 24, '$19'], [31, 32, '7 million'], [41, 41, '$19.”'], [43, 43, '“$38?'], [45, 45, '$12.”']]);
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!:]["”]?$/.test(w), commaQ = (w: string) => /,["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i === W.length - 1 || (endQ(w.w) && n >= 2 && !/^(Maya:|Jo:|tip:)$/.test(w.w)) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['$12', '$38.', '$12?', 'sensible.', 'opposite.', 'Nope.', '$12.”', 'cheapest', 'no', 'top', 'enough?', 'split']);
const {at, ln} = clock(RAW);
const w = (i: number) => ln(i);
// raw word indices: 19 Most, 27 A (Lyft test), 37 Maya:, 46 A (few more), 57 Our, 68 Send
const S2 = at(27) - 6, S3 = at(37) - 6, S4 = at(46) - 6, S5 = at(57) - 6, S6 = at(68) - 6;
const TAP = at(RAW.length - 1) + 4;
export const END_S250F = Math.round((RAW[RAW.length - 1].e + 1.0) * 30);

// ---------------- the two riders (one persistent layer) ----------------
const H = 380, SW = H * 600 / 810, SY = 1180;
const MX = 292 - SW / 2, JX = 760 - SW / 2;
const mood = (f: number, steps: [number, Mood][]) => { let m = steps[0][1]; for (const [t, v] of steps) if (f >= t) m = v; return m; };
const lastChange = (f: number, steps: [number, Mood][]) => { let c = -99; for (const [t] of steps) if (f >= t && t > 0) c = t; return c; };
const MAYA: [number, Mood][] = [[0, 'worried'], [w(19), 'neutral'], [w(38), 'happy'], [w(46), 'confused'], [w(57), 'neutral'], [w(68), 'happy']];
const JO: [number, Mood][] = [[0, 'worried'], [w(14), 'confused'], [w(43), 'frustrated'], [w(45), 'happy'], [w(46), 'happy'], [w(57), 'neutral'], [w(68), 'happy']];
const Figure: React.FC<{who: 'maya' | 'her'; steps: [number, Mood][]; x: number; delay: number}> = ({who, steps, x, delay}) => {
  const f = useCurrentFrame();
  const m = mood(f, steps), c = lastChange(f, steps), b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.07 : 0;
  const bob = Math.sin((f + delay * 9) / 46 * Math.PI) * 4;
  return <div style={{position: 'absolute', left: x, top: SY + bob}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string}> = ({x, t}) => (
  <div style={{position: 'absolute', top: 1578, left: x - 200, width: 400, display: 'flex', justifyContent: 'center'}}>
    <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: 32, whiteSpace: 'nowrap', borderRadius: 999, padding: '10px 26px',
      background: C.ink, color: WHITE}}>{t}</span>
  </div>
);
const Riders: React.FC<{still?: boolean}> = ({still}) => {
  const f = useCurrentFrame();
  // the result card is tall: the riders step aside while it is on screen
  const o = still ? 1 : 1 - interpolate(f, [S4 - 4, S4 + 2], [0, 1], CL) + interpolate(f, [S5 - 2, S5 + 6], [0, 1], CL);
  return (
  <AbsoluteFill style={{opacity: Math.min(Math.max(o, 0), 1)}}>
    <Figure who="maya" steps={MAYA} x={MX} delay={0}/>
    <Figure who="her" steps={JO} x={JX} delay={3}/>
    <NameTag x={292} t="Maya · 2 options"/>
    <NameTag x={760} t="Jo · 3 options"/>
  </AbsoluteFill>
  );
};

const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- a ride menu on a phone-like card ----------------
type RideRow = {name: string; wait: string; price: string; key: 'ws' | 'std' | 'fast'};
const ROWS: RideRow[] = [
  {name: 'Wait & save', wait: '~15 min', price: '$12', key: 'ws'},
  {name: 'Standard', wait: '~6 min', price: '$19', key: 'std'},
  {name: 'Fast', wait: '~2 min', price: '$38', key: 'fast'},
];
const PW = 445;
const Menu: React.FC<{who: string; rows: RideRow[]; pulse: Record<string, number>; booked?: string; bookedP?: number; guess?: string; guessO?: number; q: number}> =
  ({who, rows, pulse, booked, bookedP = 0, guess, guessO = 0, q}) => (
  <Box w={PW} style={{position: 'relative', padding: '18px 20px 16px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <Cap t={who}/>
      <div style={{fontSize: 52, fontWeight: 800, color: C.orange, lineHeight: 1, transform: `scale(${q})`, transformOrigin: 'right center'}}>?</div>
    </div>
    <div style={{fontSize: 26, fontWeight: 700, color: GREY, marginTop: 2}}>Home · 1:12 am</div>
    {rows.map((r) => {
      const isB = booked === r.key && bookedP > 0;
      const isG = guess === r.key && guessO > 0;
      const s = 1 + 0.06 * (pulse[r.key] || 0);
      return (
        <div key={r.key} style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, padding: '14px 16px',
          borderRadius: 18, background: isB ? C.ink : ROW, color: isB ? WHITE : C.ink, transform: `scale(${s})`, transformOrigin: 'center'}}>
          {isG && <div style={{position: 'absolute', inset: -5, borderRadius: 22, border: `4px dashed ${GREY}`, opacity: guessO}}/>}
          <div>
            <div style={{fontSize: 32, fontWeight: 800, lineHeight: 1.1}}>{r.name}</div>
            <div style={{fontSize: 24, fontWeight: 700, color: isB ? '#CFC6BC' : GREY}}>{isB ? 'Booked' : r.wait}</div>
          </div>
          <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, color: isB ? WHITE : r.key === 'fast' ? C.orange : C.ink}}>{r.price}</div>
        </div>
      );
    })}
  </Box>
);

// ---------------- scene 1: the two menus; the usual guess ----------------
const Hook: React.FC<{still?: boolean}> = ({still}) => {
  const f = useCurrentFrame();
  const q = 1 + 0.3 * pulseAt(f, w(15)) + 0.15 * pulseAt(f, 14);
  const pm = {ws: pulseAt(f, w(5)), std: pulseAt(f, w(7))};
  const pj = {ws: pulseAt(f, w(11)), std: pulseAt(f, w(12)), fast: pulseAt(f, w(14)) + pulseAt(f, w(22))};
  const guessO = still ? 0 : interpolate(f, [w(24), w(24) + 6], [0, 1], CL);
  const cam = interpolate(f, [0, S2], [1, 1.03], CL);
  const chip = still ? 1 : interpolate(f, [w(19) - 4, w(19)], [1, 0], CL);
  const guessChip = still ? 0 : sp(f, w(24), bounce);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '540px 860px'}}>
        <div style={{position: 'absolute', left: GRID.l, top: 630}}><Menu who="Maya's app" rows={ROWS.slice(0, 2)} pulse={pm} q={q}/></div>
        <div style={{position: 'absolute', left: GRID.r - PW, top: 630}}><Menu who="Jo's app" rows={ROWS} pulse={pj} q={q} guess="std" guessO={guessO}/></div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 1000, width: PW}}>
        <div style={{fontSize: 28, fontWeight: 800, color: GREY, lineHeight: 1.25, opacity: chip}}>Same trip.<br/>Same prices.<br/>No fast ride.</div>
      </div>
      <div style={{position: 'absolute', left: GRID.r - PW, top: 1060, width: PW, display: 'flex', justifyContent: 'center'}}>
        <Tag p={guessChip} t="the usual guess: the middle" size={28}/>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the test, and which way riders moved ----------------
const MiniMenu: React.FC<{marker: number; mo: number; down: number}> = ({marker, mo, down}) => {
  // marker: 0 = on Wait & save, 1 = on Standard (the guess)
  const rows = [{t: 'Fast', c: C.orange}, {t: 'Standard', c: C.ink}, {t: 'Wait & save', c: C.ink}];
  const RH = 72;
  return (
    <div style={{position: 'relative', width: 400}}>
      {rows.map((r, i) => (
        <div key={r.t} style={{height: RH - 10, marginBottom: 10, borderRadius: 16, background: ROW, display: 'flex', alignItems: 'center', paddingLeft: 22,
          fontSize: 32, fontWeight: 800, color: r.c}}>{r.t}</div>
      ))}
      <div style={{position: 'absolute', right: -6, top: RH * (2 - marker) + 6, width: 50, height: 50, borderRadius: 25, background: down > 0.5 ? C.orange : '#B9B0A6',
        opacity: mo, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{width: 0, height: 0, borderLeft: '12px solid transparent', borderRight: '12px solid transparent', borderTop: `16px solid ${WHITE}`,
          transform: `rotate(${down > 0.5 ? 0 : 180}deg)`}}/>
      </div>
    </div>
  );
};
const Test: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft);
  const n = sp(f, S2 + 8, bounce);
  const down = interpolate(f, [w(34), w(34) + 10], [0, 1], CL);
  const marker = 1 - down;
  const opp = sp(f, w(36), bounce);
  return (
    <AbsoluteFill>
      <At y={630} p={card}>
        <Box w={CW} style={{padding: '20px 28px 22px'}}>
          <Cap t="The test · Lyft · Nov 2020 - Jan 2021"/>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 6, opacity: Math.min(n * 1.6, 1), transform: `scale(${0.9 + 0.1 * Math.min(n, 1.05)})`, transformOrigin: 'left center'}}>
            <span style={{fontSize: 96, fontWeight: 800, letterSpacing: -3, color: C.ink, lineHeight: 1}}>7.2M</span>
            <span style={{fontSize: 34, fontWeight: 800, color: C.ink}}>riders, randomized</span>
          </div>
          <div style={{fontSize: 28, fontWeight: 700, color: GREY, marginTop: 4}}>some also saw a pricier Fast ride</div>
          <div style={{height: 2, background: DIV, margin: '14px 0 16px'}}/>
          <div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
            <MiniMenu marker={marker} mo={1} down={down}/>
            <div style={{flex: 1, position: 'relative', height: 200}}>
              <div style={{position: 'absolute', top: 10, fontSize: 34, fontWeight: 800, color: GREY, lineHeight: 1.2, opacity: 1 - down}}>The guess:<br/>up to the middle</div>
              <div style={{position: 'absolute', top: 10, fontSize: 40, fontWeight: 800, color: C.orange, lineHeight: 1.15, opacity: Math.min(opp * 1.6, 1) * down,
                transform: `scale(${0.9 + 0.1 * Math.min(opp, 1.05)})`, transformOrigin: 'left top'}}>The opposite:<br/>down the menu</div>
            </div>
          </div>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: Maya books $19, Jo books $12 ----------------
const Book: React.FC = () => {
  const f = useCurrentFrame();
  const mB = f >= w(41) + 6 ? 1 : 0, jB = f >= w(45) + 6 ? 1 : 0;
  const pm = {std: pulseAt(f, w(41))};
  const pj = {fast: pulseAt(f, w(43)), ws: pulseAt(f, w(45))};
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 630, opacity: Math.min(sp(f, S3 + 2, soft) * 1.5, 1)}}>
        <Menu who="Maya's app" rows={ROWS.slice(0, 2)} pulse={pm} q={1} booked="std" bookedP={mB}/>
        <Tap x={PW / 2} y={268} at={w(41) + 6}/>
      </div>
      <div style={{position: 'absolute', left: GRID.r - PW, top: 630, opacity: Math.min(sp(f, S3 + 4, soft) * 1.5, 1)}}>
        <Menu who="Jo's app" rows={ROWS} pulse={pj} q={1} booked="ws" bookedP={jB}/>
        <Tap x={PW / 2} y={170} at={w(45) + 6}/>
      </div>
      <Say p={sp(f, w(38), bounce)} who="him" text="“Just get the $19.”" y={1050} size={36}/>
      <Say p={sp(f, w(43), bounce)} who="her" text={f < w(44) ? '“$38?”' : '“$38? Nope. $12.”'} y={1050} size={36}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: the result, true scale ----------------
const MAXP = 50, TRACK = CW - 56;
const ResBar: React.FC<{label: string; v: number; p: number; hot?: boolean; txt: string}> = ({label, v, p, hot, txt}) => (
  <div style={{marginTop: 8}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
      <span style={{fontSize: 30, fontWeight: 800, color: hot ? C.orange : C.ink}}>{label}</span>
      <span style={{fontSize: 36, fontWeight: 800, color: hot ? C.orange : C.ink, opacity: Math.min(p * 2, 1)}}>{txt}</span>
    </div>
    <div style={{position: 'relative', height: 30, width: TRACK, borderRadius: 10, background: ROW, marginTop: 4}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 30, borderRadius: 10, background: hot ? C.orange : C.ink, width: TRACK * v / MAXP * Math.min(Math.max(p, 0), 1)}}/>
    </div>
  </div>
);
const Result: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, S4 + 8, soft), b = sp(f, S4 + 12, soft), c = sp(f, w(54), soft), d = sp(f, w(54) + 4, soft);
  const foot = sp(f, w(56) + 6, bounce);
  return (
    <AbsoluteFill>
      <At y={625} p={sp(f, S4 + 2, soft)}>
        <Box w={CW} style={{padding: '18px 28px 20px'}}>
          <Cap t="First trip after the test began"/>
          <div style={{fontSize: 28, fontWeight: 800, color: GREY, marginTop: 4}}>randomized · 7.2M Lyft riders · small effect</div>
          <div style={{height: 2, background: DIV, margin: '12px 0 4px'}}/>
          <div style={{fontSize: 30, fontWeight: 800, color: C.ink, marginTop: 6}}>Took the cheapest ride</div>
          <ResBar label="no fast ride" v={10.7} p={a} txt="10.7%"/>
          <ResBar label="priciest fast ride" v={11.0} p={b} hot txt="11.0%"/>
          <div style={{fontSize: 30, fontWeight: 800, color: C.ink, marginTop: 14}}>Booked no ride</div>
          <ResBar label="no fast ride" v={40.6} p={c} txt="40.6%"/>
          <ResBar label="priciest fast ride" v={40.8} p={d} hot txt="40.8%"/>
          <div style={{fontSize: 24, fontWeight: 700, color: GREY, marginTop: 6}}>bars to scale, 0-50% · NBER working paper</div>
          <div style={{marginTop: 10, paddingTop: 10, borderTop: `2px solid ${DIV}`, fontSize: 34, fontWeight: 800, color: C.orange, lineHeight: 1.2,
            opacity: Math.min(foot * 1.6, 1), transform: `scale(${0.92 + 0.08 * Math.min(foot, 1.05)})`, transformOrigin: 'left center'}}>
            +3 per 1,000 took the cheapest ride.<br/><span style={{color: C.ink}}>The pricier the fast ride, the bigger the shift.</span></div>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: our tip ----------------
const Step: React.FC<{n: number; t: string; sub: string; p: number; hot?: boolean}> = ({n, t, sub, p, hot}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 0', borderTop: `2px solid ${DIV}`, opacity: Math.min(p * 1.6, 1),
    transform: `translateX(${(1 - Math.min(p, 1)) * 30}px)`}}>
    <div style={{width: 52, height: 52, flexShrink: 0, borderRadius: 26, background: hot ? C.orange : C.ink, color: WHITE, fontSize: 28, fontWeight: 800,
      display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div><div style={{fontSize: 36, fontWeight: 800, color: C.ink, lineHeight: 1.15}}>{t}</div>
      <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>{sub}</div></div>
  </div>
);
const TipCard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={630} p={sp(f, S5 + 2, soft)}>
        <Box w={CW} style={{padding: '20px 28px 14px'}}>
          <Cap t="Our tip, not the study's" c={C.orange}/>
          <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1, lineHeight: 1.1, marginTop: 6, marginBottom: 10}}>Before you book anything sold in tiers</div>
          <Step n={1} t="Look at the top price first" sub="even if you'd never pick it" p={sp(f, S5 + 8, bounce)} hot={f >= w(59) && f < w(64)}/>
          <Step n={2} t="Is the cheapest enough?" sub="rides, phone plans, streaming" p={sp(f, w(64), bounce)} hot={f >= w(64)}/>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- send it to whoever you split rides with; citation after the tap ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S6 + 2} tap={TAP} w={835} title="Check the top price first?" sub="Then: is the cheapest enough?"
        thumbTop="$12 or" thumbBottom="$38?" who="Your roommate" whoSub="you split rides home" initials="R"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1090, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY, lineHeight: 1.25,
        opacity: interpolate(f, [TAP + 4, TAP + 9], [0, 1], CL)}}>Gennaioli, List, Rodemeier &amp; Sun 2026<br/>NBER working paper</div>
      <Center y={1180}><Tag p={sp(f, TAP + 6, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 580, fontFamily, fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>
  ILLUSTRATIVE RIDERS · REAL STUDY</div>;

// riders stay on screen, except behind the share sheet's citation (they sit lower, so no overlap)
const SFX: [string, number, number][] = ([
  ['pop', w(5), 0.25], ['pop', w(7), 0.25], ['pop', w(14), 0.35], ['pop', w(15), 0.3], ['whoosh', w(24), 0.3],
  ['whoosh', S2, 0.4], ['thud', w(31), 0.4], ['whoosh', w(34), 0.4], ['thud', w(36), 0.4],
  ['whoosh', S3, 0.4], ['pop', w(38), 0.35], ['pop', w(41) + 6, 0.3], ['pop', w(43), 0.35], ['pop', w(45) + 6, 0.3],
  ['whoosh', S4, 0.4], ['pop', S4 + 8, 0.3], ['pop', S4 + 12, 0.3], ['thud', w(56) + 6, 0.4],
  ['whoosh', S5, 0.4], ['pop', S5 + 8, 0.3], ['pop', w(64), 0.3],
  ['whoosh', S6, 0.4], ['pop', TAP, 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S250FastRide: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Test/></Scene>
    <Scene from={S3} to={S4} cut><Book/></Scene>
    <Scene from={S4} to={S5} cut><Result/></Scene>
    <Scene from={S5} to={S6} cut><TipCard/></Scene>
    <Scene from={S6} to={END_S250F} last cut><End/></Scene>
    <Riders/>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL} size={62}/>
    <Label/>
    <Sequence from={END_S250F - 6}><AbsoluteFill><Background/><Hook still/><Riders still/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={62}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s250f.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: faces mid-reaction, the stakes and the question, inside y 300-1600 ----------------
// (fix round 2026-12-17: Gate 3 read 46.5 with visual hook 2/5 on the menus-first cover)
export const S250FastRideCover: React.FC = () => {
  const h = 560, sw = h * 600 / 810;
  const bub = (t: string, orange?: boolean): React.CSSProperties => ({fontWeight: 800, fontSize: 64, letterSpacing: -1.5, padding: '18px 34px', borderRadius: 40,
    background: orange ? C.orange : WHITE, color: orange ? WHITE : C.ink, boxShadow: '0 14px 34px rgba(60,30,10,0.16)', whiteSpace: 'nowrap'});
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink}}>
        <div>Same ride home.</div><div>Only Jo sees the <span style={{color: C.orange}}>$38</span> one.</div>
        <div style={{color: C.orange}}>Who books the $12?</div>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 568, width: CW + 105, textAlign: 'center', fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE RIDERS · REAL STUDY · 7.2M LYFT RIDERS</div>
      <div style={{position: 'absolute', left: 90, top: 680}}><div style={bub('')}>$12 or $19</div></div>
      <div style={{position: 'absolute', right: 70, top: 680}}><div style={bub('', true)}>$12, $19 or $38?!</div></div>
      <Img src={staticFile('couple/maya_confused.png')} style={{position: 'absolute', left: 280 - sw / 2, top: 830, height: h, width: sw}}/>
      <Img src={staticFile('couple/her_frustrated.png')} style={{position: 'absolute', left: 790 - sw / 2, top: 830, height: h, width: sw}}/>
      <div style={{position: 'absolute', top: 1400, left: 80, width: 400, display: 'flex', justifyContent: 'center'}}>
        <span style={{fontWeight: 700, fontSize: 34, borderRadius: 999, padding: '10px 28px', background: C.ink, color: WHITE}}>Maya · 2 options</span></div>
      <div style={{position: 'absolute', top: 1400, left: 590, width: 400, display: 'flex', justifyContent: 'center'}}>
        <span style={{fontWeight: 700, fontSize: 34, borderRadius: 999, padding: '10px 28px', background: C.ink, color: WHITE}}>Jo · 3 options</span></div>
      <div style={{position: 'absolute', top: 1500, left: GRID.l, width: CW + 105, textAlign: 'center', fontSize: 40, fontWeight: 800, color: C.ink}}>
        Most people guess wrong.</div>
    </AbsoluteFill>
  );
};
