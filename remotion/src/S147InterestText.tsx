// Study Reel S147 (2026-12-09-s147-interest-text). Source: Han (2025), "Cost Misperception: The Impact of Misunderstanding
// Credit Card Debt Expenses", HKUST working paper, ASSA 2026 program, AEARCTR-0010319. Text-alert RCT, Table 9:
// 5,000 randomly selected cardholders at one major Chinese bank (July 2024); three months after a text giving the
// interest cost in money terms, debt was $315.75 lower than controls (baseline $2,646.94, "a 12% decrease");
// luxury spending fell. A one-time information shock was transitory (debt began rising again four months later).
// The couple, the $2,600 and the ~$42 interest figure (19.6% APR, the rate in the paper's sample text) are an
// illustrative example; the monthly reminder is our tip, not the study's.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_s147.json';
import {makeWords, makeLines, makeHL, clock, Pair, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[22, 23, '$2,600'], [49, 52, '$315'], [54, 55, '12%.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['interest', 'dollars.', 'nothing.', '$2,600', 'difference?', 'expensive,"', 'no.', 'test,', '$315', 'less.', '12%.', 'luxuries.',
  'statement.', 'monthly.', '"interest', 'charged"', 'card', 'bill']);
const {at, ln, end} = clock(RAW);
export const END_S147 = end + 12;
const S2 = at(27) - 6, S3 = at(37) - 6, S4 = at(61) - 6, S5 = at(67) - 6, S6 = at(88) - 6;
const PY = 1250, PH = 380;   // one spot for the pair after the hook, so scene changes never double them
const HALF = (CW - 30) / 2;

// a card balance above each partner: his on the left, hers on the right
const Bal: React.FC<{p: number; who: string; value: string; sub?: string; orange?: boolean; q?: boolean}> = ({p, who, value, sub, orange, q}) => (
  <div style={{opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px) scale(${0.88 + 0.12 * Math.min(p, 1.05)})`}}>
    <Box w={HALF} style={{padding: '22px 26px'}}>
      <div style={{fontSize: 28, fontWeight: 800, letterSpacing: 1.4, color: GREY, textTransform: 'uppercase'}}>{who}</div>
      <div style={{fontSize: 76, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1.08, marginTop: 4, color: orange ? C.orange : C.ink, whiteSpace: 'nowrap'}}>
        {value}{q && <span style={{color: SOFT}}> ?</span>}</div>
      {sub && <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 2}}>{sub}</div>}
    </Box>
  </div>
);
const Row2: React.FC<{y: number; children: React.ReactNode}> = ({y, children}) => (
  <div style={{position: 'absolute', top: y, left: GRID.l, width: CW, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>{children}</div>
);

// ---------------- scene 1: her bank's text, his empty phone, the same balance ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const none = f >= ln(13);
  return (
    <AbsoluteFill>
      <Row2 y={650}>
        {none ? <Inbox p={sp(f, ln(13), bounce)}/> : <Bal p={1} who="His card" value="$2,600" sub="balance"/>}
        <Text p={f < 2 ? 1 : 1 + 0.05 * Math.sin(Math.min(1, Math.max(0, (f - ln(6)) / 10)) * Math.PI)}/>
      </Row2>
      <div style={{position: 'absolute', top: 925, left: GRID.l, width: CW, display: 'flex', justifyContent: 'space-between'}}>
        <div style={{width: HALF, display: 'flex', justifyContent: 'center'}}><Tag p={1 + 0.08 * Math.sin(Math.min(1, Math.max(0, (f - ln(22)) / 10)) * Math.PI)} t="His card: $2,600" size={32}/></div>
        <div style={{width: HALF, display: 'flex', justifyContent: 'center'}}><Tag p={1 + 0.08 * Math.sin(Math.min(1, Math.max(0, (f - ln(22) - 4) / 10)) * Math.PI)} t="Her card: $2,600" size={32}/></div>
      </div>
      <Center y={1060}><Tag p={sp(f, ln(16), bounce)} t="3 months later: any difference?" orange size={38}/></Center>
      <Pair y={PY} h={PH} him={none ? 'neutral' : 'happy'} her={f >= ln(9) ? 'worried' : 'neutral'} changedAt={none ? ln(13) : ln(9)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: her bank's text, his empty inbox ----------------
const Text: React.FC<{p: number}> = ({p}) => (
  <div style={{opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px) scale(${0.88 + 0.12 * Math.min(p, 1.05)})`, transformOrigin: 'right top'}}>
    <Box w={HALF} style={{padding: '20px 24px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: 40, height: 40, borderRadius: 12, background: C.ink, color: WHITE, fontSize: 24, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>B</div>
        <div style={{fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>HER BANK · NOW</div>
      </div>
      <div style={{fontSize: 34, fontWeight: 700, color: C.ink, marginTop: 12, lineHeight: 1.2}}>Your interest next month:</div>
      <div style={{fontSize: 70, fontWeight: 800, letterSpacing: -2, color: C.orange, lineHeight: 1.1}}>about $42</div>
    </Box>
  </div>
);
const Inbox: React.FC<{p: number}> = ({p}) => (
  <div style={{opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <Box w={HALF} style={{padding: '20px 24px', height: 250}}>
      <div style={{fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>HIS PHONE</div>
      <div style={{fontSize: 44, fontWeight: 800, color: SOFT, marginTop: 36, letterSpacing: -1}}>No new texts</div>
    </Box>
  </div>
);
// ---------------- scene 3: three months later, his bet ----------------
const Later: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Row2 y={650}>
        <Bal p={sp(f, S2 + 4, bounce)} who="He owes in 3 months" value="$" q/>
        <Bal p={sp(f, S2 + 8, bounce)} who="She owes in 3 months" value="$" q/>
      </Row2>
      <Say p={sp(f, ln(27), bounce)} who="him" text="“Everybody knows cards are expensive.”" y={920} size={38}/>
      <Center y={1080}><Tag p={sp(f, ln(35), bounce)} t="His bet: no difference" size={32}/></Center>
      <Pair y={PY} h={PH} him={f >= ln(27) ? 'happy' : 'neutral'} her="confused" changedAt={ln(27)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: the experiment and the result ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const r = sp(f, ln(49), bounce);
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S3 + 2, soft)}><Box w={CW} style={{padding: '22px 28px 22px'}}>
        <div style={{fontSize: 30, fontWeight: 800, letterSpacing: 1.4, color: GREY}}>REAL EXPERIMENT · ONE BANK</div>
        <div style={{fontSize: 46, fontWeight: 800, letterSpacing: -1, color: C.ink, marginTop: 6}}>
          <span style={{color: C.orange}}>5,000</span> cardholders</div>
        <div style={{display: 'flex', gap: 14, marginTop: 12}}>
          <Tag p={sp(f, S3 + 8, bounce)} t="Got the text, like her" orange size={30}/>
          <Tag p={sp(f, S3 + 13, bounce)} t="No text, like him" size={30}/>
        </div>
        <div style={{height: 2, background: DIV, margin: '18px 0 14px'}}/>
        <div style={{opacity: Math.min(sp(f, S3 + 16, bounce) * 1.6, 1)}}>
          <div style={{fontSize: 32, fontWeight: 700, color: GREY}}>Got the text, 3 months later:</div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}>
            {f < ln(49) ? <div style={{fontSize: 100, fontWeight: 800, letterSpacing: -4, color: SOFT, lineHeight: 1.05}}>$ ?</div> :
            <div style={{display: 'flex', alignItems: 'baseline', gap: 22, transform: `scale(${0.85 + 0.15 * Math.min(r, 1.05)})`, transformOrigin: 'left center'}}>
              <div style={{fontSize: 100, fontWeight: 800, letterSpacing: -4, color: C.orange, lineHeight: 1.05}}>$315.75</div>
              <div style={{fontSize: 44, fontWeight: 800, color: C.ink}}>less owed</div>
            </div>}
          </div>
        </div>
        <div style={{marginTop: 8, opacity: Math.min(sp(f, ln(54), bounce) * 1.6, 1), fontSize: 36, fontWeight: 800, color: C.ink}}>
          <span style={{color: C.orange}}>12%</span> of the average balance</div>
        <div style={{marginTop: 6, opacity: Math.min(sp(f, ln(57), bounce) * 1.6, 1), fontSize: 32, fontWeight: 700, color: GREY}}>They cut back on luxuries</div>
        <div style={{marginTop: 14, opacity: Math.min(sp(f, ln(49) + 10, bounce) * 1.6, 1)}}><Tag p={1} t="randomized · one bank, China · working paper" size={28}/></div>
      </Box></At>
      <Pair y={PY} h={PH} him={f >= ln(49) ? 'confused' : 'happy'} her={f >= ln(49) ? 'happy' : 'confused'} changedAt={ln(49)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: he opens his own statement ----------------
const Line: React.FC<{k: string; v: string; hot?: boolean; p?: number}> = ({k, v, hot, p = 1}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 18px', marginTop: 6, borderRadius: 16,
    background: hot ? C.tint : 'transparent', opacity: Math.min(p * 1.6, 1)}}>
    <div style={{fontSize: 36, fontWeight: hot ? 800 : 600, color: hot ? C.ink : GREY}}>{k}</div>
    <div style={{fontSize: 40, fontWeight: 800, color: hot ? C.orange : C.ink}}>{v}</div>
  </div>
);
const Statement: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S4 + 2, soft)}><Box w={CW} style={{padding: '24px 28px 22px'}}>
        <div style={{fontSize: 30, fontWeight: 800, letterSpacing: 1.4, color: GREY}}>HIS CARD STATEMENT</div>
        <div style={{height: 2, background: DIV, margin: '14px 0 4px'}}/>
        <Line k="New balance" v="$2,600"/>
        <Line k="Interest charged" v="$42" hot p={sp(f, ln(65), bounce)}/>
      </Box></At>
      <Pair y={PY} h={PH} him={f >= ln(65) ? 'worried' : 'confused'} her="happy" changedAt={ln(65)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: it wore off, so make it monthly ----------------
const Move: React.FC = () => {
  const f = useCurrentFrame();
  const rem = sp(f, S5 + 12, bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 650, left: GRID.l, width: CW, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22}}>
        <Tag p={sp(f, S5 + 2, bounce)} t="The effect began fading after 4 months" size={34}/>
        <div style={{opacity: Math.min(rem * 1.6, 1), transform: `translateY(${(1 - Math.min(rem, 1)) * 40}px)`}}>
          <Box w={CW} style={{padding: '22px 26px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={{fontSize: 28, fontWeight: 800, letterSpacing: 1.4, color: GREY}}>REMINDER · EVERY MONTH</div>
              <div style={{fontSize: 28, fontWeight: 800, color: WHITE, background: C.orange, borderRadius: 999, padding: '6px 18px'}}>Repeats</div>
            </div>
            <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, color: C.ink, marginTop: 10, lineHeight: 1.15}}>“My card cost me $42 in interest this month.”</div>
          </Box>
        </div>
        <Tag p={sp(f, ln(80), bounce)} t="Tonight: find “interest charged” together" orange size={34}/>
        <div style={{fontSize: 28, fontWeight: 700, color: GREY, opacity: Math.min(rem * 1.6, 1)}}>Our tip, not the study</div>
      </div>
      <Pair y={PY} h={PH} him={f >= ln(87) ? 'happy' : 'neutral'} her="happy" changedAt={ln(87)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: send it to whoever splits the card bill ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S6 + 2} tap={at(97)} w={835} title="One text, 12% less owed" sub="5,000 cardholders · one bank" thumbTop="Interest" thumbBottom="$42"
        who="Your partner" whoSub="“Let's set ours up tonight?”" initials="YP"/>
      <Pair y={PY} h={PH} him="happy" her="happy"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1110, textAlign: 'center', fontSize: 28, fontWeight: 600, color: GREY,
        opacity: interpolate(f, [at(97) + 6, at(97) + 14], [0, 1], CL)}}>Han · HKUST working paper, 2025</div>
      <Center y={1160}><Tag p={sp(f, at(97) + 10, soft)} t="Full study in the caption" size={28}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>REAL STUDY · ILLUSTRATIVE EXAMPLE</div>;

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(13), 0.35], ['pop', ln(16), 0.35], ['pop', ln(22), 0.25],
  ['whoosh', S2, 0.45], ['pop', S2 + 4, 0.3], ['pop', ln(27), 0.35], ['pop', ln(35), 0.3],
  ['whoosh', S3, 0.45], ['pop', S3 + 8, 0.3], ['thud', ln(49), 0.45], ['pop', ln(54), 0.3], ['pop', ln(57), 0.25],
  ['whoosh', S4, 0.45], ['pop', ln(65), 0.35],
  ['whoosh', S5, 0.45], ['pop', ln(75), 0.35], ['pop', ln(80), 0.3],
  ['whoosh', S6, 0.4], ['pop', at(97), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S147InterestText: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Later/></Scene>
    <Scene from={S3} to={S4} cut><Study/></Scene>
    <Scene from={S4} to={S5} cut><Statement/></Scene>
    <Scene from={S5} to={S6} cut><Move/></Scene>
    <Scene from={S6} to={END_S147} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Audio src={staticFile('s147.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S147Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Same <span style={{color: C.orange}}>$2,600</span> card balance.</div><div>One text from her bank.</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 490, fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>REAL STUDY · ILLUSTRATIVE EXAMPLE</div>
    <Row2 y={540}>
      <Bal p={1} who="His card" value="$2,600" sub="no text"/>
      <Text p={1}/>
    </Row2>
    <Center y={830}><Tag p={1} t="3 months later: $315.75 less owed (12%)" orange size={38}/></Center>
    <Center y={915}><Tag p={1} t="5,000 cardholders · one bank, China" size={28}/></Center>
    <Pair y={1030} h={470} him="confused" her="happy"/>
  </AbsoluteFill>
);
