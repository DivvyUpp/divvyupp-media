// Artifact Reel 2026-12-02-c-money-date (content-playbook concept 05, "The 10-Minute Money Date"; couples topic,
// backlog #1 package). Insight, not a study. Illustrative story: the coffee amounts and the $300 wedding are our example.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_c05.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY, TopLabel,
  bounce, soft, sp, useCurrentFrame, C, fontFamily, GRID, Word, Float} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[15, 16, '$6.50.'], [17, 18, '$6.50.'], [19, 20, '$7.20.'], [59, 59, '10-minute'], [80, 82, '$300.'], [155, 156, '10 minutes.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['coffee', '$6.50.', '$7.20.', 'laptop.', 'two', 'hiding', "isn't.", 'already', 'spent,', 'last', 'week.', '10-minute', 'date.', 'none',
  "what's", '$300.', 'comfortably', 'track', 'most', 'calculator.', 'anxious?', 'bill.', 'job.', 'blame.', 'decision.', "she's", 'partner.', '10 minutes.']);
const {at, ln, end} = clock(RAW);
export const END_C05 = end + 96;
const S2 = at(21) - 6, S3 = at(39) - 6, S4 = at(55) - 6, S5 = at(72) - 6, S6 = at(102) - 6, S7 = at(116) - 6, S8 = at(134) - 6, S9 = at(148) - 6;

const ROWS: RowSpec[] = [
  {label: '2 min', value: "What's coming up?", sub: "His brother's wedding: $300"},
  {label: '2 min', value: 'How much can we comfortably spend this week?'},
  {label: '2 min', value: 'Are we on track for our goals?', sub: 'The trip'},
  {label: '4 min', value: 'Is anything about money making you anxious?', sub: 'Her: the card bill · Him: his job'},
];
const TITLE = 'The 10-Minute Money Date';

// the card statement he reads from: one line per coffee, landing as each amount is said
const Statement: React.FC<{lines: [string, string, number][]; dim?: boolean}> = ({lines, dim}) => (
  <div style={{background: WHITE, borderRadius: 28, padding: '22px 30px 18px', boxShadow: SHADOW, width: 560, opacity: dim ? 0.55 : 1}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
      <div style={{fontSize: 30, fontWeight: 800, color: C.ink}}>Card statement</div>
      <div style={{fontSize: 26, fontWeight: 600, color: GREY}}>last week</div>
    </div>
    {lines.map(([what, amt, p], i) => (
      <div key={i} style={{display: 'flex', justifyContent: 'space-between', borderTop: `2px solid #EEE7DF`, padding: '10px 0', marginTop: i === 0 ? 10 : 0,
        opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 40}px)`}}>
        <span style={{fontSize: 34, fontWeight: 600, color: GREY}}>{what}</span>
        <span style={{fontSize: 40, fontWeight: 700, color: C.orange}}>{amt}</span>
      </div>
    ))}
  </div>
);

// 0-10 s: Sunday night, he reads her coffee runs out loud; frame 0 shows both and the statement
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const lines: [string, string, number][] = [['Coffee', '$6.50', f < ln(15) ? 0.7 : sp(f, ln(15), bounce)], ['Coffee', '$6.50', Math.max(0.25, sp(f, ln(17), bounce))], ['Coffee', '$7.20', Math.max(0.25, sp(f, ln(19), bounce))]];
  return (
    <AbsoluteFill>
      <At y={630}><Float amp={4} period={80}><Statement lines={lines}/></Float></At>
      <div style={{position: 'absolute', left: 660, top: 650}}><Tag p={sp(f, -4, bounce)} t="Sunday night" orange/></div>
      <Say p={sp(f, ln(8), bounce)} who="him" text="“Six fifty. Again.”" y={960} o={f >= ln(15) ? 1 : 0}/>
      <Duo him="frustrated" her={f >= ln(11) ? 'worried' : 'neutral'} changedAt={ln(11)} y0={1060} h0={540}/>
    </AbsoluteFill>
  );
};
// 10-18 s: she closes the laptop; the talk is over in two minutes; he thinks she's hiding something
const Closed: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 20}}>
        <Tag p={sp(f, ln(22), bounce)} t="Laptop: closed"/>
        <Tag p={sp(f, ln(30), bounce)} t="Money talk: 2 minutes" orange/>
      </div></At>
      <Say p={sp(f, ln(33), bounce)} who="him" text="“What is she hiding?”" y={800} o={f >= ln(37) ? 0 : 1}/>
      <Say p={sp(f, ln(37), bounce)} who="her" text="Nothing." y={800}/>
      <Duo him={f >= ln(33) ? 'confused' : 'frustrated'} her="frustrated" changedAt={ln(33)} y0={1000} h0={560}/>
    </AbsoluteFill>
  );
};
// 18-24 s: the turn. Every talk starts with last week, and nobody can change last week
const Past: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S3 + 4, soft)}><div style={{background: WHITE, borderRadius: 28, padding: '26px 30px', boxShadow: SHADOW}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Where every money talk starts</div>
        <div style={{fontSize: 58, fontWeight: 700, color: C.ink, letterSpacing: -1, lineHeight: 1.15, marginTop: 6}}>What she <span style={{color: C.orange}}>already spent</span></div>
        <div style={{display: 'flex', gap: 16, marginTop: 18, opacity: Math.min(sp(f, S3 + 12, soft) * 1.6, 1)}}>
          <span style={{fontSize: 36, fontWeight: 700, color: WHITE, background: C.ink, borderRadius: 999, padding: '10px 24px'}}>Last week can't change</span>
        </div>
      </div></At>
      <Duo him="neutral" her="neutral" y0={1080} h0={520}/>
    </AbsoluteFill>
  );
};
// 24-30 s: the empty card appears: four questions, none about last week
const Empty: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, ln(62) + i * 4, soft));
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640} p={sp(f, S4 + 4, soft)}><Formula title={TITLE} rows={ROWS} tight slots={slots} fills={[0, 0, 0, 0]} hints={[undefined, undefined, undefined, 'none about last week']} hintO={[0, 0, 0, sp(f, ln(65), soft)]}/></At>
      <Duo him="neutral" her="neutral" y0={1300} h0={320}/>
    </AbsoluteFill>
  );
};
// 30-47 s: the first three questions fill in as they are asked; the rehook marks row 4
const Fill: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [f >= ln(74) ? 1 : f >= ln(72) ? 0.6 : 0, f >= ln(85) ? 1 : f >= ln(83) ? 0.6 : 0, f >= ln(95) ? 1 : f >= ln(93) ? 0.6 : 0, 0];
  const hot = f >= ln(102) ? -1 : f >= ln(93) ? 2 : f >= ln(83) ? 1 : 0;
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={ROWS} tight fills={fills} hot={hot}
        hints={[undefined, undefined, undefined, f >= ln(110) ? 'the most time · no calculator' : f >= ln(106) ? 'the most time' : '']} hintO={[0, 0, 0, f >= ln(106) ? 1 : 0]}/></At>
      <Duo him="neutral" her="neutral" y0={1300} h0={320}/>
    </AbsoluteFill>
  );
};
// 47-56 s: the fourth question gets four minutes; her answer, his answer
const Fourth: React.FC = () => {
  const f = useCurrentFrame();
  const rows = ROWS.map((r, i) => (i === 3 ? {...r, sub: f >= ln(130) ? r.sub : f >= ln(125) ? 'Her: the card bill' : undefined} : r));
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={rows} tight fills={[1, 1, 1, f >= ln(118) ? 1 : 0.6]} hot={3}/></At>
      <Duo him={f >= ln(130) ? 'worried' : 'neutral'} her={f >= ln(125) ? 'worried' : 'neutral'} changedAt={ln(125)} y0={1300} h0={320}/>
    </AbsoluteFill>
  );
};
// 56-62 s: no blame, one shared decision; next Sunday she opens the laptop
const Next: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 18}}>
        <Tag p={sp(f, ln(134), bounce)} t="No blame."/><Tag p={sp(f, ln(136), bounce)} t="One shared decision."/>
      </div></At>
      <At y={780}><Tag p={sp(f, ln(139), bounce)} t="Next Sunday: she opens the laptop" orange/></At>
      <Duo him={f >= ln(139) ? 'happy' : 'neutral'} her={f >= ln(139) ? 'happy' : 'neutral'} changedAt={ln(139)} y0={1000} h0={560}/>
    </AbsoluteFill>
  );
};
// 62 s to the end: the finished card, held for a screenshot
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={600}><Formula title={TITLE} rows={ROWS} tight fills={[1, 1, 1, 1]} side="Sundays">
        <Strip title="The rules" cells={[['No blame', 'not about last week'], ['One decision', 'made together']]} firstOrange={false}/>
      </Formula></At>
      <Center y={1505}><Tag p={sp(f, ln(148), bounce)} t="Send this to your partner" orange/></Center>
      <Center y={1595}><div style={{fontSize: 28, fontWeight: 600, color: GREY, opacity: Math.min(sp(f, ln(153), soft) * 1.6, 1)}}>Sunday night, 10 minutes · illustrative example</div></Center>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(15), 0.35], ['pop', ln(17), 0.35], ['pop', ln(19), 0.35], ['whoosh', S2, 0.35], ['thud', ln(22), 0.4], ['pop', ln(33), 0.35],
  ['whoosh', S3, 0.35], ['pop', ln(50), 0.35], ['whoosh', S4, 0.4], ['pop', ln(80), 0.35], ['pop', ln(85), 0.35], ['pop', ln(95), 0.35], ['thud', ln(106), 0.4],
  ['pop', ln(118), 0.4], ['pop', ln(125), 0.3], ['pop', ln(130), 0.3], ['whoosh', S8, 0.35], ['pop', ln(134), 0.35], ['pop', ln(136), 0.35], ['pop', ln(139), 0.4],
  ['whoosh', S9, 0.35], ['pop', ln(148), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C05MoneyDate: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first keep><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Closed/></Scene>
    <Scene from={S3} to={S4}><Past/></Scene>
    <Scene from={S4} to={S5} keep><Empty/></Scene>
    <Scene from={S5} to={S7} cut keep><Fill/></Scene>
    <Scene from={S7} to={S8} cut><Fourth/></Scene>
    <Scene from={S8} to={S9}><Next/></Scene>
    <Scene from={S9} to={END_C05} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c05.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C05Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Sunday night. He reads</div><div>her <span style={{color: C.orange}}>coffee runs</span> out loud.</div><div style={{fontSize: 54, marginTop: 10}}>She stops talking.</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 640}}><Statement lines={[['Coffee', '$6.50', 1], ['Coffee', '$6.50', 1], ['Coffee', '$7.20', 1]]}/></div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 985, display: 'flex', justifyContent: 'center'}}>
      <span style={{fontSize: 40, fontWeight: 700, color: WHITE, background: C.ink, borderRadius: 999, padding: '12px 30px'}}>The fix: <span style={{color: C.orange}}>4 questions</span>, 10 minutes</span></div>
    <div style={{position: 'absolute', left: GRID.l, top: 1070, fontSize: 26, fontWeight: 700, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
    <Duo him="frustrated" her="worried" y0={1120} h0={480}/>
  </AbsoluteFill>
);
