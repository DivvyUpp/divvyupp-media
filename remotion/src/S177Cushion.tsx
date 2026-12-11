// Study Reel S177 (2026-12-11-s177-cushion): her bank app spells out what her card costs her; his says nothing.
// Who pays more off the card? Source: Batista, Mao, Sussman, Mahoney & Min (2026), "Disclosing the costs of co-holding
// liquid assets and high-interest debt has limited impact on behavior", PNAS Nexus 5(8) pgag256 (full text PMC13436428,
// read 2026-12-11). Pre-registered three-arm field RCT at the Commonwealth Bank of Australia, Feb-Mar 2020: 124,251
// co-holders analysed (>= AUD$500 card debt and >= AUD$500 cash for three billing periods). Notice + Cost message:
// "Every $100 you pay off could reduce your interest charges by about $20 per year. Saving $100 only earns about $1 in
// interest per year." The two message arms did not differ and were pooled: repaid AUD$1,383 vs AUD$1,364 without a
// message (diff AUD$19.63, p = 0.162). The couple, their $3,000 balances and the $2,000 cushion are illustrative; the
// cushion number is our tip, not the study's. Bars are drawn to true scale from zero.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s177.json';
import {makeWords, makeHL, clock, Pair, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT, ROW, SHADOW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
// RAW 24-27 "a hundred twenty-four thousand" -> "124,000"; 29-30 -> "A$1,383"; 35-36 -> "A$1,364"; 60-61 -> "$2,000"
const W = makeWords(RAW, [[24, 27, '124,000'], [29, 30, 'A$1,383'], [35, 36, 'A$1,364'], [60, 61, '$2,000']]);
const Q_END = 8;   // "Her app spells out what her card costs her." is readable from frame 0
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
const HL = makeHL(W, ['spells', 'costs', 'nothing.', 'more', 'decides', '124,000', 'A$1,383', 'A$1,364', 'same.', 'kept', 'just-in-case',
  'tip,', '$2,000', 'stays,', 'partner.']);
const {at, ln} = clock(RAW);
export const END_S177 = Math.round((RAW[RAW.length - 1].e + 1.2) * 30);
const S3 = at(22) - 6, S4 = at(41) - 6, S5 = at(54) - 6, S6 = at(69) - 6;
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);
const COLW = 450, LX = GRID.l, RX = GRID.l + COLW + 40;   // two columns: 70-520 and 560-1010

// ---------------- pieces ----------------
const Line: React.FC<{k: string; v: string; hot?: boolean; pulse?: number; first?: boolean}> = ({k, v, hot, pulse = 0, first}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '10px 0', borderTop: first ? 'none' : `2px solid ${DIV}`}}>
    <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>{k}</div>
    <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, color: hot ? C.orange : C.ink, transform: `scale(${1 + 0.1 * pulse})`, transformOrigin: 'right center'}}>{v}</div>
  </div>
);
// one person's bank app: same savings, same card (illustrative); hers carries the study's cost message, his nothing
const App: React.FC<{who: string; x: number; msg?: boolean; pulseCard?: number; pulseBox?: number; hl20?: number}> = ({who, x, msg, pulseCard = 0, pulseBox = 0, hl20 = 0}) => (
  <div style={{position: 'absolute', left: x, top: 640, transform: `scale(${1 + 0.03 * pulseBox})`, transformOrigin: 'center top'}}>
    <Box w={COLW} style={{padding: '20px 26px 22px'}}>
      <Cap t={who}/>
      <Line first k="Savings" v="$3,000"/>
      <Line k="Card balance" v="$3,000" hot pulse={pulseCard}/>
      {msg ? (
        <div style={{marginTop: 12, background: C.ink, color: WHITE, borderRadius: 20, padding: '16px 20px', fontSize: 29, fontWeight: 700, lineHeight: 1.28}}>
          <div style={{fontSize: 24, fontWeight: 800, color: '#CFC6BC', letterSpacing: 1.2, marginBottom: 6}}>YOUR BANK · NOW</div>
          Every $100 you pay off could cut your interest by about{' '}
          <span style={{color: hl20 > 0 ? C.orange : WHITE}}>$20 a year</span>. Saving $100 only earns about $1.
        </div>
      ) : (
        <div style={{marginTop: 12, height: 232, borderRadius: 20, border: `3px dashed ${C.muted}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 32, fontWeight: 800, color: SOFT}}>No new messages</div>
      )}
    </Box>
  </div>
);
// one repayment bar, true scale from zero (track = A$1,400)
const TW = 430;
const Bar: React.FC<{label: string; value: number; text: string; p: number; hot?: boolean; first?: boolean}> = ({label, value, text, p, hot, first}) => {
  const a = Math.min(Math.max(p, 0), 1);
  return (
    <div style={{padding: '14px 0 10px', borderTop: first ? 'none' : `2px solid ${DIV}`}}>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>{label}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 6}}>
        <div style={{position: 'relative', width: TW, height: 54}}>
          <div style={{position: 'absolute', left: 0, top: 0, height: 54, width: TW, borderRadius: 12, background: ROW}}/>
          <div style={{position: 'absolute', left: 0, top: 0, height: 54, width: TW * value / 1400 * a, borderRadius: 12, background: hot ? C.orange : C.ink}}/>
        </div>
        <div style={{fontSize: 62, fontWeight: 800, letterSpacing: -2, color: p > 0.05 ? (hot ? C.orange : C.ink) : SOFT,
          transform: `scale(${p > 0.05 ? 0.85 + 0.15 * Math.min(p, 1.08) : 1})`, transformOrigin: 'left center'}}>{p > 0.05 ? text : 'A$?'}</div>
      </div>
    </div>
  );
};
const QMark: React.FC<{p: number; y: number}> = ({p, y}) => (
  <div style={{position: 'absolute', left: 540 - 50, top: y, width: 100, textAlign: 'center', fontSize: 110, fontWeight: 800, color: C.orange,
    opacity: Math.min(p * 1.6, 1), transform: `scale(${0.6 + 0.4 * Math.min(p, 1.1)})`}}>?</div>
);

// ---------------- scene 1: same savings, same card; only her app shows the cost ----------------
const PY = 1090, PH = 430;
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const him = f >= ln(18) ? 'happy' : f >= ln(9) ? 'confused' : 'neutral';
  const her = f >= ln(12) ? 'worried' : 'neutral';
  return (
    <AbsoluteFill>
      <App who="His bank app" x={LX} pulseBox={pulseAt(f, ln(9))} pulseCard={pulseAt(f, ln(16))}/>
      <App who="Her bank app" x={RX} msg pulseBox={pulseAt(f, 0)} pulseCard={pulseAt(f, ln(6))} hl20={f >= ln(2) ? 1 : 0}/>
      <Pair y={PY} h={PH} him={him} her={her} changedAt={f >= ln(18) ? ln(18) : f >= ln(12) ? ln(12) : ln(9)}/>
      <QMark p={sp(f, ln(12), bounce)} y={PY + 150}/>
      <Center y={1548}><Tag p={sp(f, ln(18), bounce)} t="One number decides it" orange size={38}/></Center>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the study ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const him = f >= ln(38) ? 'confused' : 'neutral';
  const her = f >= ln(38) ? 'neutral' : 'worried';
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S3, soft)}>
        <Box w={CW} style={{padding: '20px 30px 22px'}}>
          <Cap t="Paid off the card that month"/>
          <Bar first label="Shown a message about the cost" value={1383} text="A$1,383" p={sp(f, ln(29), soft)} hot/>
          <Bar label="No message" value={1364} text="A$1,364" p={sp(f, ln(35), soft)}/>
          <div style={{marginTop: 10, padding: '12px 18px', borderRadius: 16, background: C.ink, color: WHITE, fontSize: 32, fontWeight: 700,
            opacity: Math.min(sp(f, ln(38), soft) * 1.6, 1), transform: `scale(${0.92 + 0.08 * Math.min(sp(f, ln(38), soft), 1)})`, transformOrigin: 'left center'}}>
            A$19 apart · not statistically significant</div>
        </Box>
      </At>
      <Center y={1128}><Tag p={sp(f, ln(23), bounce)} t="one Australian bank · 124,251 customers · randomized" size={29}/></Center>
      <Pair y={1215} h={330} him={him} her={her} changedAt={ln(38)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: "You saw that and kept the cash?" ----------------
const Why: React.FC = () => {
  const f = useCurrentFrame();
  const tagP = sp(f, ln(52), bounce);
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S4, soft)}>
        <Box w={CW} style={{padding: '20px 30px 22px'}}>
          <Cap t="Her savings"/>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4}}>
            <div style={{fontSize: 96, fontWeight: 800, letterSpacing: -3, color: C.ink, lineHeight: 1.05}}>$3,000</div>
            <div style={{fontSize: 36, fontWeight: 800, color: WHITE, background: C.ink, borderRadius: 999, padding: '12px 26px',
              opacity: Math.min(tagP * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(tagP, 1.08)})`}}>just in case</div>
          </div>
        </Box>
      </At>
      <Say p={sp(f, ln(41), bounce)} who="him" text="“You saw that and kept the cash?”" y={900} size={40}/>
      <Say p={sp(f, ln(48), bounce)} who="her" text="“Of course, it's our just-in-case money.”" y={1030} size={40}/>
      <Pair y={1215} h={330} him={f >= ln(41) ? 'confused' : 'neutral'} her={f >= ln(48) ? 'happy' : 'neutral'} changedAt={f >= ln(48) ? ln(48) : ln(41)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: our tip, one number ----------------
const BW = 560;   // $3,000 fills the track
const Tip: React.FC = () => {
  const f = useCurrentFrame();
  const mark = sp(f, ln(57), bounce);                                       // "one number": the line at $2,000
  const move = interpolate(f, [ln(63), ln(68)], [0, 1], {...CL, easing: ease});   // "the rest goes to the card"
  const done = move > 0.5;   // figures snap from $3,000 to $2,000 (never an in-between value on screen)
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S5, soft)}>
        <Box w={CW} style={{padding: '20px 30px 24px'}}>
          <Cap t="Our tip, not the study's" c={C.orange}/>
          <div style={{fontSize: 46, fontWeight: 800, letterSpacing: -1, marginTop: 6, opacity: interpolate(f, [ln(60), ln(60) + 6], [0.25, 1], CL)}}>
            Our number: <span style={{color: C.orange}}>$2,000</span> stays</div>
          <div style={{marginTop: 18}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 30, fontWeight: 700, color: GREY}}><span>Savings</span><span style={{color: C.ink, fontWeight: 800}}>{done ? '$2,000' : '$3,000'}</span></div>
            <div style={{position: 'relative', height: 54, marginTop: 8, width: BW}}>
              <div style={{position: 'absolute', left: 0, top: 0, height: 54, width: BW, borderRadius: 12, background: ROW}}/>
              <div style={{position: 'absolute', left: 0, top: 0, height: 54, width: BW * 2000 / 3000, borderRadius: '12px 0 0 12px', background: C.ink}}/>
              <div style={{position: 'absolute', left: BW * 2000 / 3000, top: 0, height: 54, width: BW / 3, borderRadius: '0 12px 12px 0', background: f >= ln(57) ? C.orange : C.ink,
                transform: `translateY(${move * 150}px)`, opacity: 1 - move}}/>
              <div style={{position: 'absolute', left: BW * 2000 / 3000 - 3, top: -12, width: 6, height: 78, background: C.orange, borderRadius: 3,
                opacity: Math.min(mark * 1.6, 1), transform: `scaleY(${Math.min(mark, 1.1)})`}}/>
            </div>
          </div>
          <div style={{marginTop: 26}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 30, fontWeight: 700, color: GREY}}><span>Card balance</span>
              <span style={{color: C.orange, fontWeight: 800}}>{done && <span style={{color: GREY, marginRight: 14}}>−$1,000</span>}{done ? '$2,000' : '$3,000'}</span></div>
            <div style={{position: 'relative', height: 54, marginTop: 8, width: BW}}>
              <div style={{position: 'absolute', left: 0, top: 0, height: 54, width: BW, borderRadius: 12, background: ROW}}/>
              <div style={{position: 'absolute', left: 0, top: 0, height: 54, width: BW * (3000 - 1000 * move) / 3000, borderRadius: 12, background: C.orange}}/>
            </div>
          </div>
        </Box>
      </At>
      <Pair y={1215} h={330} him={f >= ln(68) ? 'happy' : 'neutral'} her="happy" changedAt={ln(68)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: send it to your partner ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S6 + 2} tap={at(73)} w={835} title="Pick our number tonight? $2,000 stays, the rest goes to the card."
        sub="Knowing the cost didn't move 124,251 people" thumbTop="A$19" thumbBottom="apart" who="Sam" whoSub="partner · shares the card" initials="S"/>
      <Pair y={1190} h={270} him="happy" her="happy"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1468, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY, lineHeight: 1.3,
        opacity: interpolate(f, [S6 + 4, S6 + 10], [0, 1], CL)}}>Batista, Mao, Sussman, Mahoney &amp; Min 2026<br/>PNAS Nexus</div>
      <Center y={1562}><Tag p={sp(f, S6 + 8, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 580, fontFamily, fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>
  ILLUSTRATIVE PAIR · REAL STUDY</div>;

const SFX: [string, number, number][] = ([
  ['pop', ln(2), 0.3], ['pop', ln(9), 0.35], ['pop', ln(12), 0.35], ['pop', ln(18), 0.35],
  ['whoosh', S3, 0.4], ['pop', ln(23), 0.3], ['thud', ln(29), 0.4], ['thud', ln(35), 0.35], ['pop', ln(38), 0.35],
  ['whoosh', S4, 0.4], ['pop', ln(41), 0.3], ['pop', ln(48), 0.3], ['pop', ln(52), 0.3],
  ['whoosh', S5, 0.4], ['pop', ln(57), 0.3], ['pop', ln(60), 0.3], ['whoosh', ln(63), 0.3],
  ['whoosh', S6, 0.4], ['pop', at(73), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S177Cushion: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S3} first><Hook/></Scene>
    <Scene from={S3} to={S4} cut><Study/></Scene>
    <Scene from={S4} to={S5} cut><Why/></Scene>
    <Scene from={S5} to={S6} cut><Tip/></Scene>
    <Scene from={S6} to={END_S177} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL} size={64}/>
    <Label/>
    <Sequence from={END_S177 - 8}><AbsoluteFill><Background/><Hook/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={64}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s177.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S177CushionCover: React.FC = () => {
  const h = 400;
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 56, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink}}>
        <div>Her app shows what her card costs.</div><div>His says nothing.</div><div style={{color: C.orange}}>Who pays more off the card?</div>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 520, width: CW + 105, textAlign: 'center', fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PAIR · REAL STUDY</div>
      <div style={{position: 'absolute', left: 0, top: -20}}>
        <App who="His bank app" x={LX}/>
      </div>
      <div style={{position: 'absolute', left: 0, top: -20}}>
        <App who="Her bank app" x={RX} msg hl20={1}/>
      </div>
      <Pair y={1060} h={h} him="confused" her="worried"/>
      <div style={{position: 'absolute', left: 540 - 50, top: 1160, width: 100, textAlign: 'center', fontSize: 110, fontWeight: 800, color: C.orange}}>?</div>
      <div style={{position: 'absolute', left: GRID.l, top: 1468, width: CW + 105, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: WHITE, borderRadius: 26, boxShadow: SHADOW, padding: '14px 30px', textAlign: 'center'}}>
          <div style={{fontSize: 28, fontWeight: 800, color: GREY}}>one Australian bank · 124,251 customers · randomized</div>
          <div style={{fontSize: 40, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>paid off: <span style={{color: C.orange}}>A$1,383</span> with it · A$1,364 without</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
