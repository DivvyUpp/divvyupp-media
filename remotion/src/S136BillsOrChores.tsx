// Study Reel S136 (2026-12-08-s136-bills-or-chores). Source: Gillespie, Peterson & Lever (2019), PLoS ONE 14(3) e0214204.
// 10,236 US adults in married or cohabiting different-gender relationships, 2008 online survey (NBCNews.com readers).
// Standardized coefficients on relationship satisfaction: feeling shortchanged on shared expenses -0.25 / -0.26,
// on housework -0.16 / -0.18 (two models; bars use model 1, true scale). Correlational, one partner's view.
// Maya, Jess and the evening scene are an illustrative example; the question is our tip, not the study's.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_s136.json';
import {makeWords, makeLines, makeHL, clock, Pair, One, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[30, 31, '10,000']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['cleaning."', 'bills."', 'unhappier', 'guess.', '10,000', 'bills', 'chores.', 'less', 'happy.', 'unfair.', 'fair', 'partner,']);
const {at, ln, end} = clock(RAW);
export const END_S136 = end + 12;
const S2 = at(21) - 6, S3 = at(27) - 6, S4 = at(52) - 6, S5 = at(72) - 6, S6 = at(95) - 6;

// two friends side by side: Maya on the left (mirrored), Jess on the right, with name chips
const H = 380, HW = H * 600 / 810;
const Friends: React.FC<{maya: Mood; jess: Mood; y?: number; changedAt?: number; jessHot?: boolean}> = ({maya, jess, y = 1250, changedAt, jessHot}) => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: 'absolute', left: 540 - 50 - HW, top: y, width: HW, height: H, transform: 'scaleX(-1)'}}><One who="her" mood={maya} x={0} y={0} h={H} changedAt={changedAt}/></div>
      <div style={{position: 'absolute', left: 540 + 50, top: y}}><One who="her" mood={jess} x={0} y={0} h={H} changedAt={changedAt}/></div>
      <div style={{position: 'absolute', left: 540 - 50 - HW / 2 - 100, width: 200, top: y - 66, display: 'flex', justifyContent: 'center'}}><Tag p={1} t="Maya" size={32}/></div>
      <div style={{position: 'absolute', left: 540 + 50 + HW / 2 - 100, width: 200, top: y - 66, display: 'flex', justifyContent: 'center'}}><Tag p={1} t="Jess" orange={jessHot && f > 0} size={32}/></div>
    </>
  );
};

// the brunch group chat: Maya's line, then Jess's
const Msg: React.FC<{p: number; who: string; text: string; right?: boolean}> = ({p, who, text, right}) => (
  <div style={{display: 'flex', justifyContent: right ? 'flex-end' : 'flex-start', marginTop: 14, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.85 + 0.15 * Math.min(p, 1.05)})`, transformOrigin: right ? 'right bottom' : 'left bottom'}}>
    <div style={{maxWidth: 640}}>
      <div style={{fontSize: 28, fontWeight: 700, color: GREY, textAlign: right ? 'right' : 'left', marginBottom: 4}}>{who}</div>
      <div style={{fontSize: 42, fontWeight: 800, letterSpacing: -0.5, padding: '18px 28px', borderRadius: 30, borderBottomLeftRadius: right ? 30 : 8,
        borderBottomRightRadius: right ? 8 : 30, background: right ? C.ink : '#F2ECE6', color: right ? WHITE : C.ink}}>{text}</div>
    </div>
  </div>
);
const Chat: React.FC<{a: number; b: number}> = ({a, b}) => (
  <Box w={CW} style={{padding: '20px 26px 26px'}}>
    <div style={{fontSize: 30, fontWeight: 800, color: C.ink}}>Brunch</div>
    <div style={{height: 2, background: DIV, margin: '12px 0 4px'}}/>
    <Msg p={a} who="Maya" text="“I do all the cleaning.”"/>
    <Msg p={b} who="Jess" text="“I pay all the bills.”" right/>
  </Box>
);

// ---------------- scene 1: the two complaints, then the question ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Chat a={1} b={sp(f, ln(9) - 6, bounce)}/></At>
      <Float amp={4} period={80}><Friends maya={f >= ln(14) ? 'confused' : 'frustrated'} jess={f >= ln(7) ? 'frustrated' : 'neutral'} changedAt={f >= ln(14) ? ln(14) : ln(7)}/></Float>
      <Center y={1080}><Tag p={sp(f, ln(14), bounce)} t="Who's unhappier at home?" orange size={38}/></Center>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: chores or bills? ----------------
const Pick: React.FC<{p: number; t: string; who: string}> = ({p, t, who}) => (
  <div style={{width: 400, background: WHITE, borderRadius: 26, padding: '22px 26px', boxShadow: '0 10px 26px rgba(60,30,10,0.12)', opacity: Math.min(p * 1.6, 1),
    transform: `scale(${0.8 + 0.2 * Math.min(p, 1.05)})`}}>
    <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{who}</div>
    <div style={{fontSize: 46, fontWeight: 800, letterSpacing: -1, color: C.ink}}>{t}</div>
    <div style={{fontSize: 56, fontWeight: 800, color: SOFT, marginTop: 4}}>?</div>
  </div>
);
const Guess: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 650, left: GRID.l, width: CW, display: 'flex', justifyContent: 'space-between'}}>
        <Pick p={sp(f, S2, bounce)} who="Maya" t="Chores"/>
        <Pick p={sp(f, S2 + 5, bounce)} who="Jess" t="Bills"/>
      </div>
      <Center y={1020}><Tag p={sp(f, ln(23), bounce)} t="Not the one you'd guess" size={36}/></Center>
      <Friends maya="confused" jess="confused"/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: the survey, two bars drawn to true scale ----------------
const BAR = CW - 52, MAX = 0.26;
const Bar: React.FC<{label: string; v: number; p: number; orange?: boolean}> = ({label, v, p, orange}) => (
  <div style={{marginTop: 18}}>
    <div style={{fontSize: 34, fontWeight: 700, color: C.ink}}>{label}</div>
    <div style={{height: 48, marginTop: 10, width: BAR * v / MAX * p, borderRadius: 14, background: orange ? C.orange : C.ink}}/>
  </div>
);
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const pb = interpolate(f, [ln(39), ln(39) + 18], [0, 1], {...CL, easing: ease}), pc = interpolate(f, [ln(51), ln(51) + 18], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S3, soft)}><Box w={CW} style={{padding: '24px 26px 28px'}}>
        <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -0.8, color: C.ink}}>Link to a less happy relationship</div>
        <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 6}}>Survey · 10,236 people in couples · 2008</div>
        <div style={{height: 2, background: DIV, margin: '16px 0 4px'}}/>
        <Bar label="Felt shortchanged on the bills" v={0.25} p={pb} orange/>
        <Bar label="Felt shortchanged on the chores" v={0.16} p={pc}/>
        <div style={{marginTop: 20, opacity: Math.min(sp(f, ln(43), bounce) * 1.6, 1)}}><Tag p={1} t="correlation · one partner's view" size={28}/></div>
      </Box></At>
      <Friends maya="neutral" jess={f >= ln(43) ? 'worried' : 'neutral'} y={1260} changedAt={ln(43)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: people in Jess's shoes; it's the feeling, not the amount ----------------
const Shoes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 660, left: GRID.l, width: CW, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 20}}>
        <Tag p={sp(f, ln(56), bounce)} t="People in Jess's shoes: less happy" orange size={38}/>
        <Tag p={sp(f, ln(63), bounce)} t="Not the amount she paid" size={36}/>
        <Tag p={sp(f, ln(68), bounce)} t="The feeling that it's unfair" orange size={36}/>
      </div>
      <Friends maya="neutral" jess={f >= ln(71) ? 'sad' : 'worried'} jessHot changedAt={ln(71)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: that night she asks one question ----------------
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const fixed = f >= ln(92);
  return (
    <AbsoluteFill>
      <Say p={sp(f, ln(77), bounce)} who="her" text="“Does the way we split the bills feel fair to you?”" y={650} size={40}/>
      <Say p={sp(f, ln(90), bounce)} who="him" text="“Honestly? No. Let's fix it.”" y={900} size={40}/>
      <Pair y={1270} h={360} him={fixed ? 'happy' : f >= ln(88) ? 'confused' : 'neutral'} her={fixed ? 'happy' : 'worried'} changedAt={fixed ? ln(92) : ln(88)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: send it to your partner, ask them too ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S6 + 2} tap={at(103)} w={835} title="Bills or chores?" sub="10,236 people · 2008 survey" thumbTop="Fair?" thumbBottom="ask"
        who="Your partner" whoSub="“Does our split feel fair to you?”" initials="YP"/>
      <Pair y={1170} h={330} him="happy" her="happy"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1540, textAlign: 'center', fontSize: 28, fontWeight: 600, color: GREY,
        opacity: interpolate(f, [S6 + 10, S6 + 18], [0, 1], CL)}}>Gillespie, Peterson & Lever · PLoS ONE 2019</div>
      <Center y={1585}><Tag p={sp(f, S6 + 14, soft)} t="Full study in the caption" size={28}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>REAL STUDY · ILLUSTRATIVE EXAMPLE</div>;

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(9) - 6, 0.35], ['pop', ln(14), 0.35],
  ['whoosh', S2, 0.45], ['pop', ln(23), 0.35],
  ['whoosh', S3, 0.45], ['pop', ln(39), 0.3], ['pop', ln(51), 0.3],
  ['whoosh', S4, 0.45], ['pop', ln(56), 0.35], ['pop', ln(63), 0.3], ['thud', ln(68), 0.4],
  ['whoosh', S5, 0.45], ['pop', ln(77), 0.35], ['pop', ln(90), 0.35],
  ['whoosh', S6, 0.4], ['pop', at(103), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S136BillsOrChores: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Guess/></Scene>
    <Scene from={S3} to={S4} cut><Study/></Scene>
    <Scene from={S4} to={S5} cut><Shoes/></Scene>
    <Scene from={S5} to={S6} cut><Ask/></Scene>
    <Scene from={S6} to={END_S136} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Audio src={staticFile('s136.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S136Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 72, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Chores or bills:</div><div>which complaint goes with</div><div>the <span style={{color: C.orange}}>unhappier</span> couple?</div>
    </div>
    <At y={640}><Chat a={1} b={1}/></At>
    <Friends maya="frustrated" jess="frustrated" y={1160}/>
  </AbsoluteFill>
);
