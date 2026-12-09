// Study Reel S149 (2026-12-09-s149-better-job). Source: Etheridge & Yumoto, "Mental Health and Firm Pay Premiums",
// ISER Working Paper 2026-3 (University of Essex, July 2026). Dutch employer-employee records linked to prescriptions,
// 2006-2022; 186,983 workers who changed employer once, job to job, 2011-2017. Moving to a higher-paying firm reduced
// anti-anxiety and anti-depressant medication use vs moves that raised pay less, and "the benefit builds over three to
// four years rather than fades"; five years after a move a 10% higher firm pay premium cut anti-depressant use by around
// 4% of mean usage. Observational mover design; working paper; Netherlands.
// Priya and Marcus are an illustrative example; the tip is ours, not the study's. No magnitude chart: the paper's
// event-study coefficients aren't on hand, so the year track shows timing only (grew for 3-4 years), never a size.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s149.json';
import {makeWords, makeLines, makeHL, clock, Pair, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[23, 24, '10%'], [44, 48, '187,000'], [82, 83, '4%']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['wears', 'raise', 'right?', '10%', 'same', 'survey.', 'prescriptions', '187,000', 'fewer', 'year?', "didn't.", 'growing', '4%', 'fading.', 'title', "friend's.", 'offer.']);
const {at, ln, end} = clock(RAW);
export const END_S149 = end + 12;
const S2 = at(35) - 6, S3 = at(52) - 6, S4 = at(80) - 6, S5 = at(91) - 6, S6 = at(108) - 6;

// ---------------- pieces ----------------
// an offer card: who, "New job", and the pay change
const Offer: React.FC<{p: number; who: string; pay: string; hot?: boolean; pulse?: number}> = ({p, who, pay, hot, pulse = 0}) => (
  <div style={{width: 400, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: '0 10px 26px rgba(60,30,10,0.12)', opacity: Math.min(p * 1.6, 1),
    transform: `scale(${(0.8 + 0.2 * Math.min(p, 1.05)) * (1 + 0.06 * pulse)})`, transformOrigin: 'center'}}>
    <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>{who} · new job</div>
    <div style={{fontSize: 52, fontWeight: 800, letterSpacing: -1.2, color: hot ? C.orange : C.ink, lineHeight: 1.15}}>{pay}</div>
  </div>
);
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// years 1-5 after the move; `fill` (0-1) sweeps across, `upTo` (in years) marks the span the benefit kept growing
const YearTrack: React.FC<{fill: number; upTo?: number; upP?: number; hot?: boolean}> = ({fill, upTo = 0, upP = 0, hot}) => {
  const Wd = CW - 52;
  return (
    <div style={{position: 'relative', height: 120, marginTop: 10}}>
      <div style={{position: 'absolute', left: 0, top: 30, width: Wd, height: 18, borderRadius: 9, background: DIV}}/>
      <div style={{position: 'absolute', left: 0, top: 30, width: Wd * fill, height: 18, borderRadius: 9, background: C.ink}}/>
      {upP > 0 && <div style={{position: 'absolute', left: 0, top: 22, width: Wd * (upTo / 5) * Math.min(upP, 1), height: 34, borderRadius: 17, background: hot ? C.orange : C.ink}}/>}
      {[0, 1, 2, 3, 4, 5].map(y => (
        <div key={y} style={{position: 'absolute', left: Math.min(Math.max(Wd * y / 5 - 40, 0), Wd - 80), width: 80, top: 66, textAlign: y === 0 ? 'left' : y === 5 ? 'right' : 'center', fontSize: 28, fontWeight: 700,
          color: fill >= y / 5 - 0.001 ? C.ink : SOFT}}>{y === 0 ? 'Move' : `Yr ${y}`}</div>
      ))}
    </div>
  );
};

// a prescription bottle, drawn
const Bottle: React.FC<{p: number}> = ({p}) => (
  <div style={{width: 150, height: 210, position: 'relative', opacity: Math.min(p * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.06)}) rotate(${(1 - Math.min(p, 1)) * -12}deg)`}}>
    <div style={{position: 'absolute', left: 10, top: 0, width: 130, height: 46, borderRadius: 12, background: C.orange}}/>
    <div style={{position: 'absolute', left: 0, top: 40, width: 150, height: 170, borderRadius: 22, background: '#F2C9A8'}}/>
    <div style={{position: 'absolute', left: 16, top: 82, width: 118, height: 90, borderRadius: 10, background: WHITE, display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontSize: 44, fontWeight: 800, color: C.ink}}>Rx</div>
  </div>
);

const Names: React.FC<{p1: number; p2: number; y: number}> = ({p1, p2, y}) => {
  const h = 420, hw = h * 600 / 810;
  return (
    <>
      <div style={{position: 'absolute', left: 540 - 40 - hw / 2 - 110, width: 220, top: y, display: 'flex', justifyContent: 'center'}}><Tag p={p1} t="Marcus" size={32}/></div>
      <div style={{position: 'absolute', left: 540 + 40 + hw / 2 - 110, width: 220, top: y, display: 'flex', justifyContent: 'center'}}><Tag p={p2} t="Priya" size={32}/></div>
    </>
  );
};

// ---------------- scene 1: his line, the two offers, year five ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [ln(14), ln(16) + 10], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <Say p={f < 2 ? 1 : 1} who="him" text="“A raise wears off in a year.”" y={640} size={44}/>
      <div style={{position: 'absolute', top: 800, left: GRID.l, width: CW, display: 'flex', justifyContent: 'space-between'}}>
        <Offer p={1} who="Marcus" pay="About the same pay" pulse={pulseAt(f, 30) + pulseAt(f, ln(28)) + pulseAt(f, ln(33))}/>
        <Offer p={1} who="Priya" pay="+10% pay" hot pulse={pulseAt(f, 22) + pulseAt(f, ln(12)) + pulseAt(f, ln(23))}/>
      </div>
      <At y={960}><div style={{opacity: Math.min(sp(f, 48, soft) * 1.6, 1)}}><YearTrack fill={fill}/></div></At>
      <Float amp={4} period={80}><Pair y={1150} h={400} him="neutral" her="neutral"/></Float>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1098, display: 'flex', justifyContent: 'center'}}><Tag p={sp(f, ln(27), bounce)} t="Coworkers" orange size={26}/></div>
      <Names p1={sp(f, 8, bounce)} p2={sp(f, 16, bounce)} y={1092}/>
      <Center y={1572}><Tag p={1} t={f >= ln(14) ? 'Was he right?' : 'Wears off in a year?'} orange={f >= ln(14)} size={34}/></Center>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: not a survey; prescriptions; 186,983 switchers ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [ln(38), ln(38) + 8], [0, 1], {...CL, easing: ease});
    return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S2, soft)}>
        <div style={{display: 'flex', gap: 24, alignItems: 'center'}}>
          <Box w={420} style={{position: 'relative', padding: '22px 26px'}}>
            <Cap t="Survey"/>
            <div style={{fontSize: 38, fontWeight: 800, color: SOFT, marginTop: 8, lineHeight: 1.2}}>“How do you feel, 1 to 5?”</div>
            <div style={{position: 'absolute', left: 20, top: '52%', height: 8, borderRadius: 4, background: C.orange, width: 380 * strike}}/>
          </Box>
          <Bottle p={sp(f, ln(41), bounce)}/>
          <div style={{fontSize: 36, fontWeight: 800, color: C.ink, opacity: Math.min(sp(f, ln(41) + 6, bounce) * 1.6, 1), lineHeight: 1.2}}>Real<br/>prescriptions</div>
        </div>
      </At>
      <At y={940} p={sp(f, ln(43), soft)}>
        <Box w={CW} style={{padding: '22px 28px'}}>
          <Cap t="Dutch workers who changed jobs once"/>
          <div style={{fontSize: 104, fontWeight: 800, letterSpacing: -3, color: C.ink, lineHeight: 1.05}}>186,983</div>
          <div style={{display: 'flex', gap: 14, marginTop: 12, opacity: Math.min(sp(f, ln(49), bounce) * 1.6, 1)}}>
            <Tag p={1} t="moves 2011-2017" size={28}/><Tag p={1} t="working paper" size={28}/>
          </div>
        </Box>
      </At>
      <Pair y={1290} h={340} him="neutral" her="neutral"/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: fewer meds; it didn't wear off, it kept growing ----------------
const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [ln(71), ln(71) + 8], [0, 1], {...CL, easing: ease});
  const up = interpolate(f, [ln(73), ln(79) + 8], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S3, soft)}>
        <Box w={CW} style={{padding: '22px 28px'}}>
          <Cap t="Moved to a better-paying employer"/>
          <div style={{fontSize: 46, fontWeight: 800, letterSpacing: -1, color: C.ink, marginTop: 6}}>
            <span style={{display: 'inline-block', color: f >= ln(57) ? C.orange : SOFT, transform: `scale(${1 + 0.12 * pulseAt(f, ln(57))})`}}>{f >= ln(57) ? 'Fewer' : 'More or fewer?'}</span> anxiety & depression meds</div>
          <div style={{fontSize: 30, fontWeight: 600, color: GREY, marginTop: 4}}>than switchers whose pay rose less</div>
        </Box>
      </At>
      <At y={930} p={sp(f, ln(62), soft)}>
        <Box w={CW} style={{padding: '20px 26px 10px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{position: 'relative', fontSize: 34, fontWeight: 800, color: f >= ln(71) ? SOFT : C.ink}}>Wears off in a year?
              <div style={{position: 'absolute', left: -4, top: '50%', height: 7, borderRadius: 4, background: C.orange, width: 340 * strike}}/></div>
            <div style={{opacity: Math.min(sp(f, ln(82), bounce) * 1.6, 1)}}><Tag p={1} t="Kept growing" orange size={32}/></div>
          </div>
          <YearTrack fill={1} upTo={3.5} upP={up} hot/>
          <div style={{fontSize: 28, fontWeight: 700, color: GREY, marginBottom: 8, opacity: Math.min(sp(f, ln(76), soft) * 1.6, 1)}}>the benefit grew for 3 to 4 years</div>
        </Box>
      </At>
      <Pair y={1300} h={330} him={f >= ln(71) ? 'confused' : 'neutral'} her="neutral" changedAt={ln(71)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: small, but growing ----------------
const Small: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S4, soft)}>{/* the line is there with the card; the 4% lands on its word */}
        <Box w={CW} style={{padding: '24px 28px'}}>
          <Cap t="Five years after the move"/>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 4}}>
            <div style={{fontSize: 140, fontWeight: 800, letterSpacing: -5, color: C.orange, lineHeight: 1, opacity: 0.25 + 0.75 * Math.min(sp(f, ln(82), bounce), 1), transform: `scale(${0.85 + 0.15 * Math.min(sp(f, ln(82), bounce), 1.05)})`, transformOrigin: 'left bottom'}}>{f >= ln(82) ? '4%' : '?%'}</div>
            <div style={{fontSize: 40, fontWeight: 800, color: C.ink, lineHeight: 1.15}}>less<br/>antidepressant use</div>
          </div>
          <div style={{fontSize: 30, fontWeight: 600, color: GREY, marginTop: 10}}>vs average use, for a 10% higher-paying employer</div>
        </Box>
      </At>
      <div style={{position: 'absolute', top: 1010, left: GRID.l, width: CW, display: 'flex', gap: 18}}>
        <Tag p={sp(f, ln(80), bounce)} t="Small" size={36}/>
        <Tag p={sp(f, ln(88), bounce)} t="But growing, not fading" orange size={36}/>
      </div>
      <Pair y={1270} h={360} him="confused" her="neutral"/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: our tip ----------------
const Row: React.FC<{p: number; n: number; done: boolean}> = ({p, n, done}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, padding: '16px 20px', borderRadius: 20, background: ROW, opacity: Math.min(p * 1.6, 1),
    transform: `translateX(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <div style={{width: 50, height: 50, borderRadius: 25, background: done ? C.ink : WHITE, border: `3px solid ${C.ink}`, color: WHITE, fontSize: 30, fontWeight: 800,
      display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{done ? '✓' : ''}</div>
    <div style={{fontSize: 36, fontWeight: 800, color: C.ink}}>Employer {n}</div>
    <div style={{marginLeft: 'auto', fontSize: 30, fontWeight: 700, color: GREY}}>posted pay range</div>
  </div>
);
const Tip: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S5, soft)}>
        <Box w={CW} style={{padding: '22px 26px 26px'}}>
          <Cap t="Our tip, not the study" c={C.orange}/>
          <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, marginTop: 6}}>Your exact title, then your friend's</div>
          <Row p={1} n={1} done={f >= ln(95)}/>
          <Row p={1} n={2} done={f >= ln(96)}/>
          <Row p={1} n={3} done={f >= ln(98)}/>
        </Box>
      </At>
      <Pair y={1270} h={360} him={f >= ln(104) ? 'happy' : 'neutral'} her={f >= ln(104) ? 'happy' : 'neutral'} changedAt={ln(104)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: send it to the friend with the offer ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S6 + 2} tap={at(117)} w={835} title="Does a raise wear off?" sub="186,983 Dutch job switchers" thumbTop="Raise" thumbBottom="lasts?"
        who="Your friend" whoSub="“Still sitting on that offer?”" initials="YF"/>
      <Pair y={1170} h={330} him="happy" her="happy"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1530, textAlign: 'center', fontSize: 28, fontWeight: 600, color: GREY,
        opacity: interpolate(f, [S6 + 10, S6 + 18], [0, 1], CL)}}>Etheridge & Yumoto · ISER Working Paper 2026-3</div>
      <Center y={1580}><Tag p={sp(f, S6 + 14, soft)} t="Full study in the caption" size={28}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>REAL STUDY · ILLUSTRATIVE EXAMPLE</div>;

const SFX: [string, number, number][] = ([
  ['pop', 8, 0.3], ['pop', 16, 0.3], ['pop', 22, 0.3], ['pop', 30, 0.3], ['pop', ln(14), 0.35], ['pop', ln(23), 0.3], ['pop', ln(27), 0.3],
  ['whoosh', S2, 0.45], ['thud', ln(38), 0.35], ['pop', ln(41), 0.35], ['pop', ln(43), 0.3],
  ['whoosh', S3, 0.45], ['pop', ln(57), 0.35], ['pop', ln(62), 0.3], ['thud', ln(71), 0.4], ['pop', ln(73), 0.35],
  ['whoosh', S4, 0.45], ['pop', ln(80), 0.3], ['pop', ln(82), 0.35], ['pop', ln(88), 0.35],
  ['whoosh', S5, 0.45], ['pop', ln(95), 0.3], ['pop', ln(96), 0.3], ['pop', ln(98), 0.3],
  ['whoosh', S6, 0.4], ['pop', at(117), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S149BetterJob: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Study/></Scene>
    <Scene from={S3} to={S4} cut><Twist/></Scene>
    <Scene from={S4} to={S5} cut><Small/></Scene>
    <Scene from={S5} to={S6} cut><Tip/></Scene>
    <Scene from={S6} to={END_S149} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Sequence from={END_S149 - 8}><AbsoluteFill><Background/><Hook/><Frost/><Headline W={W} groups={GROUPS} hl={HL}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s149.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S149Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>“A raise wears off</div><div>in a year.”</div><div style={{fontSize: 56, marginTop: 10}}><span style={{color: C.orange}}>Was he right?</span></div><div style={{fontSize: 40, marginTop: 14, color: GREY}}>186,983 job switchers' prescriptions answer it</div>
    </div>
    <div style={{position: 'absolute', top: 700, left: GRID.l, width: CW, display: 'flex', justifyContent: 'space-between'}}>
      <Offer p={1} who="Marcus" pay="About the same pay"/>
      <Offer p={1} who="Priya" pay="+10% pay" hot/>
    </div>
    <Pair y={1060} h={460} him="neutral" her="neutral"/>
    <Names p1={1} p2={1} y={1000}/>
  </AbsoluteFill>
);
