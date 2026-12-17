// Study Reel S255 (2026-12-17-s255-noncompete): Priya and Dev both get a better offer from a competitor. Only Dev signed
// a non-compete. Who takes the money?
// Source: Cowgill, B., Freiberg, B. & Starr, E. (July 2026). "Clause and Effect: Theory and Field Experimental Evidence
// on Noncompete Clauses." IZA Discussion Paper 18820 (full text, docs.iza.org/dp18820.pdf). Randomized real job offers to
// 13,851 US freelance HR recruiters (2023): no non-compete, an up-front one, or one hidden on page 7. A rival firm then
// offered more work to everyone hired.
//   Before any reminder (2SLS on the 13,851 offers): "no evidence that noncompetes reduce mobility" (no-clause mean 0.64).
//   33 US experts predicted 35.5% would join the rival despite an up-front clause; actual 68.6% (Table D.1).
//   Median time on page 7: about 2 seconds; 33% skipped it.
//   After the old firm's reminder: a page-7 clause cut joining the rival by 20 points (no-clause mean 0.39 -> about 19%),
//   i.e. 52% less ("about half as many"); an up-front clause 12 points / 36% less.
// Bars are true scale (0-100%). Illustrative: Priya, Dev, their offer, Dev backing out. The search tip is ours.
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap, Tap} from './reelkit';
import wordsJson from './words_s255n.json';
import {makeWords, makeHL, clock, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[36, 37, '14,000']]);
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!:]["”]?$/.test(w), commaQ = (w: string) => /,["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i === W.length - 1 || (endQ(w.w) && n >= 2 && !/^(emails:|"Reminder:|tip:)$/.test(w.w)) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['better', 'non-compete.', 'money?', 'no.', 'yes.', 'most,', '"Reminder:', 'half', 'out.', 'search', '"non-compete"', 'coworker']);
const {at, ln} = clock(RAW);
const w = (i: number) => ln(i);
// raw word indices: 20 Experts, 28 So, 40 Then, 48 After, 62 Our, 70 Send
const S2 = at(20) - 6, S3 = at(28) - 6, S4 = at(40) - 6, S5 = at(48) - 6, S6 = at(62) - 6, S7 = at(70) - 6;
const TAP = at(RAW.length - 1) + 4;
export const END_S255N = Math.round((RAW[RAW.length - 1].e + 1.0) * 30);

// ---------------- the two coworkers (one persistent layer) ----------------
const H = 380, SW = H * 600 / 810, SY = 1180;
const PX = 292 - SW / 2, DX = 715 - SW / 2;
const mood = (f: number, steps: [number, Mood][]) => { let m = steps[0][1]; for (const [t, v] of steps) if (f >= t) m = v; return m; };
const lastChange = (f: number, steps: [number, Mood][]) => { let c = -99; for (const [t] of steps) if (f >= t && t > 0) c = t; return c; };
const PRIYA: [number, Mood][] = [[0, 'happy'], [w(6), 'neutral'], [w(16), 'confused'], [w(25), 'happy'], [w(48), 'neutral'], [w(59), 'happy'], [w(62), 'neutral'], [w(70), 'happy']];
const DEV: [number, Mood][] = [[0, 'worried'], [w(8), 'neutral'], [w(13), 'worried'], [w(20), 'confused'], [w(25), 'happy'], [w(44), 'worried'], [w(59), 'sad'], [w(62), 'neutral'], [w(70), 'happy']];
const Figure: React.FC<{who: 'him' | 'her'; steps: [number, Mood][]; x: number; delay: number}> = ({who, steps, x, delay}) => {
  const f = useCurrentFrame();
  const m = mood(f, steps), c = lastChange(f, steps), b = f - c;
  const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.07 : 0;
  const bob = Math.sin((f + delay * 9) / 46 * Math.PI) * 4;
  return <div style={{position: 'absolute', left: x, top: SY + bob}}>
    <Img src={staticFile(`couple/${who}_${m}.png`)} style={{height: H, width: SW, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/></div>;
};
const NameTag: React.FC<{x: number; t: string; orange?: boolean}> = ({x, t, orange}) => (
  <div style={{position: 'absolute', top: 1578, left: x - 220, width: 440, display: 'flex', justifyContent: 'center'}}>
    <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: 32, whiteSpace: 'nowrap', borderRadius: 999, padding: '10px 26px',
      background: orange ? C.orange : C.ink, color: WHITE}}>{t}</span>
  </div>
);
const People: React.FC<{still?: boolean}> = ({still}) => {
  const f = useCurrentFrame();
  const late = !still && f >= w(59) + 6;
  return (
    <AbsoluteFill>
      <Figure who="her" steps={PRIYA} x={PX} delay={0}/>
      <Figure who="him" steps={DEV} x={DX} delay={3}/>
      <NameTag x={292} t={late ? 'Priya · kept the work' : 'Priya · no clause'}/>
      <NameTag x={715} t={late ? 'Dev · backed out' : 'Dev · non-compete'} orange/>
    </AbsoluteFill>
  );
};

const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- an offer on a phone-like card, with the contract page under it ----------------
const PW = 445;
const Offer: React.FC<{who: string; clause: boolean; q: number; pulse: number; accepted?: number; declined?: number; clauseP?: number; ring?: number; glow?: number}> =
  ({who, clause, q, pulse, accepted = 0, declined = 0, clauseP = 1, ring = 0, glow = 0}) => (
  <Box w={PW} style={{position: 'relative', padding: '18px 20px 18px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <Cap t={who}/>
      <div style={{fontSize: 52, fontWeight: 800, color: C.orange, lineHeight: 1, transform: `scale(${q})`, transformOrigin: 'right center'}}>?</div>
    </div>
    <div style={{marginTop: 8, padding: '14px 16px', borderRadius: 18, background: ROW, transform: `scale(${1 + 0.05 * pulse})`}}>
      <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>RIVAL FIRM · NEW OFFER</div>
      <div style={{fontSize: 38, fontWeight: 800, color: C.ink, lineHeight: 1.1, marginTop: 4}}>More work,<br/>more pay</div>
      <div style={{display: 'flex', gap: 10, marginTop: 12}}>
        <div style={{flex: 1, textAlign: 'center', fontSize: 30, fontWeight: 800, borderRadius: 999, padding: '10px 0', transform: `scale(${1 + 0.1 * glow})`, boxShadow: glow > 0 ? `0 0 0 ${4 * glow}px ${C.orange}` : 'none',
          background: accepted > 0 && declined === 0 ? C.ink : WHITE, color: accepted > 0 && declined === 0 ? WHITE : C.ink}}>{accepted > 0 && declined === 0 ? 'Accepted' : 'Accept'}</div>
        <div style={{flex: 1, textAlign: 'center', fontSize: 30, fontWeight: 800, borderRadius: 999, padding: '10px 0',
          background: declined > 0 ? C.orange : WHITE, color: declined > 0 ? WHITE : C.ink}}>{declined > 0 ? 'Backed out' : 'Decline'}</div>
      </div>
    </div>
    <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 12, borderRadius: 14, boxShadow: ring > 0 ? `0 0 0 ${5 * ring}px ${C.orange}` : 'none', transform: `scale(${1 + 0.06 * ring})`}}>
      <div style={{width: 54, height: 68, flexShrink: 0, borderRadius: 8, border: `3px solid ${DIV}`, background: WHITE, position: 'relative'}}>
        {[14, 26, 38].map((y) => <div key={y} style={{position: 'absolute', left: 9, right: 9, top: y, height: 4, borderRadius: 2, background: DIV}}/>)}
      </div>
      <div>
        <div style={{fontSize: 30, fontWeight: 800, color: GREY}}>YOUR CONTRACT · PAGE 7</div>
        <div style={{fontSize: 32, fontWeight: 800, color: clause ? C.orange : C.ink, opacity: clause ? Math.min(clauseP * 1.6, 1) : 1}}>{clause ? 'Non-compete' : 'Nothing here'}</div>
      </div>
    </div>
  </Box>
);

// ---------------- scene 1: same offer, one clause ----------------
const Hook: React.FC<{still?: boolean}> = ({still}) => {
  const f = useCurrentFrame();
  const q = 1 + 0.3 * pulseAt(f, w(19)) + 0.15 * pulseAt(f, 14);
  const po = pulseAt(f, w(6)) + pulseAt(f, w(10));
  const cl = still ? 1 : sp(f, w(15), bounce);
  const cam = interpolate(f, [0, S2], [1, 1.03], CL);
  const in1 = still ? 1 : 0.6 + 0.4 * sp(f, w(2), bounce), in2 = still ? 1 : 0.6 + 0.4 * sp(f, w(2) + 4, bounce);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '540px 860px'}}>
        <div style={{position: 'absolute', left: GRID.l, top: 630, transform: `translateY(${(1 - Math.min(in1, 1)) * 30}px)`}}><Offer who="Priya's phone" clause={false} q={q} pulse={po} ring={pulseAt(f, w(11))} glow={pulseAt(f, w(17))}/></div>
        <div style={{position: 'absolute', left: GRID.r - PW, top: 630, transform: `translateY(${(1 - Math.min(in2, 1)) * 30}px)`}}><Offer who="Dev's phone" clause q={q} pulse={po} clauseP={Math.max(cl, f < w(15) ? 1 : 0)} ring={pulseAt(f, w(13)) + pulseAt(f, w(15))} glow={pulseAt(f, w(17) + 4)}/></div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the experts' bet, then Dev taps Accept ----------------
const Bet: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft);
  const no = sp(f, w(24), bounce);
  const acc = f >= w(27) ? 1 : 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 630, opacity: Math.min(card * 1.5, 1), transform: `translateY(${(1 - Math.min(card, 1)) * 40}px)`}}>
        <Box w={PW} style={{padding: '22px 24px'}}>
          <Cap t="Experts' bet"/>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY, marginTop: 6}}>33 US experts, asked before the test</div>
          <div style={{height: 2, background: DIV, margin: '14px 0'}}/>
          <div style={{fontSize: 46, fontWeight: 800, color: C.ink, lineHeight: 1.1}}>With the clause,</div>
          <div style={{fontSize: 64, fontWeight: 800, color: C.orange, lineHeight: 1.1, opacity: Math.min(no * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(no, 1.05)})`, transformOrigin: 'left center'}}>most say no</div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: GRID.r - PW, top: 630, opacity: Math.min(sp(f, S2 + 6, soft) * 1.5, 1)}}>
        <Offer who="Dev's phone" clause q={1} pulse={pulseAt(f, w(27))} accepted={acc}/>
        <Tap x={PW / 4 + 10} y={232} at={w(27)}/>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: the test, true scale ----------------
const TRACK = CW - 56;
const ResBar: React.FC<{label: string; v: number; p: number; hot?: boolean; txt: string}> = ({label, v, p, hot, txt}) => (
  <div style={{marginTop: 10}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
      <span style={{fontSize: 30, fontWeight: 800, color: hot ? C.orange : C.ink}}>{label}</span>
      <span style={{fontSize: 40, fontWeight: 800, color: hot ? C.orange : C.ink, opacity: Math.min(p * 2, 1)}}>{txt}</span>
    </div>
    <div style={{position: 'relative', height: 34, width: TRACK, borderRadius: 10, background: ROW, marginTop: 4}}>
      <div style={{position: 'absolute', left: 0, top: 0, height: 34, borderRadius: 10, background: hot ? C.orange : C.ink, width: TRACK * v / 100 * Math.min(Math.max(p, 0), 1)}}/>
    </div>
  </div>
);
const Test: React.FC = () => {
  const f = useCurrentFrame();
  const n = sp(f, S3 + 4, bounce);
  const a = sp(f, S3 + 10, soft), b = sp(f, w(30), soft);
  const foot = sp(f, w(38), bounce);
  return (
    <AbsoluteFill>
      <At y={625} p={sp(f, S3 + 2, soft)}>
        <Box w={CW} style={{padding: '18px 28px 20px'}}>
          <Cap t="The test · 2023 · US freelance recruiters"/>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 4, opacity: Math.min(n * 1.6, 1), transform: `scale(${0.9 + 0.1 * Math.min(n, 1.05)})`, transformOrigin: 'left center'}}>
            <span style={{fontSize: 80, fontWeight: 800, letterSpacing: -3, color: C.ink, lineHeight: 1}}>13,851</span>
            <span style={{fontSize: 32, fontWeight: 800, color: C.ink}}>job offers, randomized</span>
          </div>
          <div style={{height: 2, background: DIV, margin: '12px 0 2px'}}/>
          <div style={{fontSize: 30, fontWeight: 800, color: C.ink, marginTop: 6}}>Of those who signed one up front:<br/>took the rival's work anyway</div>
          <ResBar label="experts' guess" v={35.5} p={a} txt="35.5%"/>
          <ResBar label="what happened" v={68.6} p={b} hot txt="68.6%"/>
          <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 6}}>before any reminder · bars to scale</div>
          <div style={{marginTop: 10, paddingTop: 10, borderTop: `2px solid ${DIV}`, fontSize: 32, fontWeight: 800, color: C.ink, lineHeight: 1.2,
            opacity: Math.min(foot * 1.6, 1)}}>Median time on page 7: <span style={{color: C.orange}}>about 2 seconds</span></div>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: the reminder email ----------------
const Email: React.FC = () => {
  const f = useCurrentFrame();
  const n = sp(f, S4 + 4, {damping: 12, stiffness: 180, mass: 0.6});
  const subj = n;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 640, opacity: Math.min(sp(f, S4 + 2, soft) * 1.5, 1)}}>
        <Box w={CW} style={{padding: '22px 28px'}}>
          <Cap t="Dev's inbox"/>
          <div style={{marginTop: 14, padding: '20px 22px', borderRadius: 20, background: ROW, opacity: Math.min(n * 1.6, 1),
            transform: `translateY(${(1 - Math.min(n, 1)) * -60}px)`}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{width: 64, height: 64, flexShrink: 0, borderRadius: 32, background: C.ink, color: WHITE, fontSize: 26, fontWeight: 800,
                display: 'flex', alignItems: 'center', justifyContent: 'center'}}>HR</div>
              <div style={{minWidth: 0}}>
                <div style={{fontSize: 30, fontWeight: 800, color: C.ink}}>Your old firm</div>
                <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>to Dev · now</div>
              </div>
            </div>
            <div style={{fontSize: 46, fontWeight: 800, color: C.orange, marginTop: 14, letterSpacing: -1, opacity: Math.min(subj * 1.6, 1),
              transform: `scale(${0.9 + 0.1 * Math.min(subj, 1.05)})`, transformOrigin: 'left center'}}>Reminder: your agreement</div>
            <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 6, opacity: Math.min(subj * 1.6, 1)}}>Your contract includes a non-compete (page 7)...</div>
          </div>
        </Box>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: after the reminder, about half as many ----------------
const After: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, S5 + 10, soft), b = sp(f, w(52), soft);
  const foot = sp(f, w(55), bounce);
  return (
    <AbsoluteFill>
      <At y={625} p={sp(f, S5 + 2, soft)}>
        <Box w={CW} style={{padding: '18px 28px 20px'}}>
          <Cap t="After the reminder email"/>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY, marginTop: 4}}>randomized · 13,851 job offers · freelancers</div>
          <div style={{height: 2, background: DIV, margin: '12px 0 2px'}}/>
          <div style={{fontSize: 30, fontWeight: 800, color: C.ink, marginTop: 6}}>Took the rival's work</div>
          <ResBar label="no clause" v={39} p={a} txt="39%"/>
          <ResBar label="signed a page-7 clause" v={19} p={b} hot txt="19%"/>
          <div style={{fontSize: 34, fontWeight: 800, color: C.ink, marginTop: 8}}>20 points fewer</div><div style={{fontSize: 30, fontWeight: 700, color: GREY}}>bars to scale · IZA working paper</div>
          <div style={{marginTop: 10, paddingTop: 10, borderTop: `2px solid ${DIV}`, fontSize: 34, fontWeight: 800, color: C.orange, lineHeight: 1.2,
            opacity: Math.min(foot * 1.6, 1), transform: `scale(${0.92 + 0.08 * Math.min(foot, 1.05)})`, transformOrigin: 'left center'}}>
            The email did what the clause didn't.</div>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: our tip ----------------
const Step: React.FC<{n: number; t: string; sub: string; p: number; hot?: boolean}> = ({n, t, sub, p, hot}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 0', borderTop: `2px solid ${DIV}`, opacity: Math.min(p * 1.6, 1),
    transform: `translateX(${(1 - Math.min(p, 1)) * 30}px)`}}>
    <div style={{width: 52, height: 52, flexShrink: 0, borderRadius: 26, background: hot ? C.orange : C.ink, color: WHITE, fontSize: 28, fontWeight: 800,
      display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div><div style={{fontSize: 36, fontWeight: 800, color: C.ink, lineHeight: 1.15}}>{t}</div>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>{sub}</div></div>
  </div>
);
const TipCard: React.FC = () => {
  const f = useCurrentFrame();
  const typed = 'non-compete';
  const k = Math.round(interpolate(f, [w(64), w(68) + 8], [0, typed.length], CL));
  return (
    <AbsoluteFill>
      <At y={630} p={sp(f, S6 + 2, soft)}>
        <Box w={CW} style={{padding: '20px 28px 14px'}}>
          <Cap t="Our tip, not the study's" c={C.orange}/>
          <div style={{marginTop: 10, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderRadius: 18, background: ROW}}>
            <div style={{width: 30, height: 30, borderRadius: 15, border: `5px solid ${GREY}`, flexShrink: 0}}/>
            <div style={{fontSize: 40, fontWeight: 800, color: C.ink}}>{typed.slice(0, k)}<span style={{color: C.orange, opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>
          </div>
          <Step n={1} t="Search your contract tonight" sub="also: non-solicit" p={sp(f, w(64), bounce)} hot={f < w(69)}/>
          <Step n={2} t="Found one? Check if it holds" sub="the rules differ by state" p={sp(f, w(69), bounce)} hot={f >= w(69)}/>
        </Box>
      </At>
    </AbsoluteFill>
  );
};

// ---------------- send it to the coworker who just signed; citation after the tap ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S7 + 2} tap={TAP} w={835} title="Search yours for 'non-compete'?" sub="A reminder email cut it in half."
        thumbTop="Page 7" thumbBottom="?" who="Your coworker" whoSub="just signed a new contract" initials="C"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1010, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY, lineHeight: 1.25,
        opacity: interpolate(f, [TAP + 4, TAP + 9], [0, 1], CL)}}>Cowgill, Freiberg &amp; Starr 2026<br/>IZA working paper</div>
      <Center y={1100}><Tag p={sp(f, TAP + 6, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 580, fontFamily, fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>
  ILLUSTRATIVE PEOPLE · REAL STUDY</div>;

const SFX: [string, number, number][] = ([
  ['pop', w(6), 0.25], ['pop', w(15), 0.35], ['pop', w(19), 0.3],
  ['whoosh', S2, 0.4], ['thud', w(24), 0.4], ['pop', w(27), 0.35],
  ['whoosh', S3, 0.4], ['thud', w(36), 0.4], ['pop', S3 + 10, 0.3], ['pop', w(30), 0.3],
  ['whoosh', S4, 0.4], ['pop', w(44), 0.4], ['thud', w(45), 0.4],
  ['whoosh', S5, 0.4], ['pop', S5 + 10, 0.3], ['pop', w(52), 0.3], ['thud', w(59), 0.4],
  ['whoosh', S6, 0.4], ['pop', w(64), 0.3], ['pop', w(69), 0.3],
  ['whoosh', S7, 0.4], ['pop', TAP, 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S255Noncompete: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Bet/></Scene>
    <Scene from={S3} to={S4} cut><Test/></Scene>
    <Scene from={S4} to={S5} cut><Email/></Scene>
    <Scene from={S5} to={S6} cut><After/></Scene>
    <Scene from={S6} to={S7} cut><TipCard/></Scene>
    <Scene from={S7} to={END_S255N} last cut><End/></Scene>
    <People/>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL} size={62}/>
    <Label/>
    <Sequence from={END_S255N - 6}><AbsoluteFill><Background/><Hook still/><People still/><Frost/><Headline W={W} groups={GROUPS} hl={HL} size={62}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s255n.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: faces, the stakes and the question, inside y 300-1600 ----------------
export const S255NoncompeteCover: React.FC = () => {
  const h = 560, sw = h * 600 / 810;
  const bub = (orange?: boolean): React.CSSProperties => ({fontWeight: 800, fontSize: 56, letterSpacing: -1.2, padding: '18px 30px', borderRadius: 40,
    background: orange ? C.orange : WHITE, color: orange ? WHITE : C.ink, boxShadow: '0 14px 34px rgba(60,30,10,0.16)', whiteSpace: 'nowrap'});
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 300, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 58, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink}}>
        <div>Same better offer.</div><div>Only Dev signed a <span style={{color: C.orange, whiteSpace: 'nowrap'}}>non-compete</span>.</div>
        <div style={{color: C.orange}}>Who takes the money?</div>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 600, width: CW + 105, textAlign: 'center', fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE PEOPLE · REAL STUDY · 13,851 JOB OFFERS</div>
      <div style={{position: 'absolute', left: 80, top: 700}}><div style={bub()}>No clause</div></div>
      <div style={{position: 'absolute', right: 70, top: 700}}><div style={bub(true)}>Non-compete, p.7</div></div>
      <Img src={staticFile('couple/her_confused.png')} style={{position: 'absolute', left: 280 - sw / 2, top: 830, height: h, width: sw}}/>
      <Img src={staticFile('couple/him_worried.png')} style={{position: 'absolute', left: 790 - sw / 2, top: 830, height: h, width: sw}}/>
      <div style={{position: 'absolute', top: 1400, left: 80, width: 400, display: 'flex', justifyContent: 'center'}}>
        <span style={{fontWeight: 700, fontSize: 34, borderRadius: 999, padding: '10px 28px', background: C.ink, color: WHITE}}>Priya</span></div>
      <div style={{position: 'absolute', top: 1400, left: 590, width: 400, display: 'flex', justifyContent: 'center'}}>
        <span style={{fontWeight: 700, fontSize: 34, borderRadius: 999, padding: '10px 28px', background: C.orange, color: WHITE}}>Dev</span></div>
      <div style={{position: 'absolute', top: 1500, left: GRID.l, width: CW + 105, textAlign: 'center', fontSize: 40, fontWeight: 800, color: C.ink}}>
        The experts guessed wrong.</div>
    </AbsoluteFill>
  );
};
