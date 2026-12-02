// Artifact Reel 2026-12-02-a-no-questions (backlog #1, content-playbook concept 03): the couples "no-questions number",
// follow-up to 2026-12-01-c01-fair-split-r2 on the same package (two-person opening + a card held for a screenshot).
// Insight, not a study. Every number is illustrative: $9,000 take-home = bills $5,600 + savings $1,500 + shared fun
// $1,100 + $400 each personal. The $400 and the $150 cutoff are our example.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_a01.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY, TopLabel,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[8, 8, '$40'], [21, 21, '$200'], [49, 50, '$40'], [71, 72, '$5,600'], [75, 76, '$9,000'], [83, 84, '$1,500,'],
  [91, 92, '$1,100:'], [104, 105, '$400'], [116, 118, '$150,']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$40', 'okay?', '$200', 'one.', 'half', 'asking', 'vote', '$5,600', '$9,000', '$1,500,', '$1,100:', 'fix', '$400', 'asking.', '$150,', 'fight.', 'partner,']);
const {at, ln, end} = clock(RAW);
export const END_A01 = end + 96;
const S2 = at(16) - 6, S3 = at(27) - 6, S4 = at(37) - 6, S5 = at(58) - 6, S6 = at(97) - 6, S7 = at(122) - 6, S8 = at(136) - 6;

const ROWS: RowSpec[] = [
  {label: 'Shared bills first', value: '$5,600', sub: 'rent, groceries, gas'},
  {label: 'Shared savings next', value: '$1,500', sub: 'before anyone spends'},
  {label: 'Shared fun', value: '$1,100', sub: 'dates, gifts, the house'},
  {label: 'Your no-questions number', value: '$400 each, no asking', sub: 'over $150 shared? Talk first'},
];
const TITLE = 'The No-Questions Number';

// a price tag or receipt line: what was bought, the amount, and whether anyone was asked
const Buy: React.FC<{p: number; what: string; amt: string; note: string; orange?: boolean}> = ({p, what, amt, note, orange}) => (
  <div style={{flex: 1, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.9 + 0.1 * Math.min(p, 1.05)})`}}>
    <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{what}</div>
    <div style={{fontSize: 72, fontWeight: 700, letterSpacing: -1.5, color: orange ? C.orange : C.ink, lineHeight: 1.08}}>{amt}</div>
    <div style={{fontSize: 30, fontWeight: 600, color: orange ? C.orange : C.ink}}>{note}</div>
  </div>
);

// 0-6 s: both of them in frame 0 with her $40 sweater; her text "is this okay?" lands as she says it
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Float amp={4} period={80}><div style={{display: 'flex', gap: 24}}>
        <Buy p={sp(f, -6, bounce)} what="Her sweater" amt="$40" note={f >= ln(13) ? 'Texts him first' : 'At the checkout'} orange/>
        <div style={{flex: 1}}/>
      </div></Float></At>
      <Say p={sp(f, ln(11), bounce)} who="her" text="“Is this okay?”" y={700}/>
      <Duo him="neutral" her={f >= ln(13) ? 'worried' : 'neutral'} changedAt={ln(13)} y0={960} h0={560}/>
    </AbsoluteFill>
  );
};
// 6-10 s: his $200 drill, asked no one
const Drill: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 24}}>
        <Buy p={1} what="Her sweater" amt="$40" note="Texts him first" orange/>
        <Buy p={sp(f, ln(21), bounce)} what="His drill, last week" amt="$200" note={f >= ln(24) ? 'Asked no one' : ''}/>
      </div></At>
      <Duo him="happy" her="worried" changedAt={ln(21)} y0={960} h0={560}/>
    </AbsoluteFill>
  );
};
// 10-13 s: the fight
const Fight: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Say p={sp(f, ln(33), bounce)} who="him" text="“You started it.”" y={680}/>
      <Center y={860}><Tag p={sp(f, ln(30), bounce)} t="That night: a fight" orange/></Center>
      <Duo him="frustrated" her="frustrated" changedAt={ln(30)} y0={980} h0={540}/>
    </AbsoluteFill>
  );
};
// 13-22 s: the turn. The asking started it: each "is this okay?" becomes a vote
const Turn: React.FC = () => {
  const f = useCurrentFrame();
  const vote = sp(f, ln(53), bounce);
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S4 + 4, soft)}><div style={{background: WHITE, borderRadius: 28, padding: '26px 30px', boxShadow: SHADOW}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>What started the fight</div>
        <div style={{fontSize: 56, fontWeight: 700, color: C.ink, letterSpacing: -1, lineHeight: 1.15, marginTop: 6}}>{f >= ln(38) ? 'Half right: ' : ''}<span style={{color: C.orange, opacity: f >= ln(40) ? 1 : 0}}>the asking.</span></div>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 20}}>
          <span style={{fontSize: 36, fontWeight: 700, color: C.ink, background: '#F6F2ED', borderRadius: 999, padding: '10px 24px', opacity: Math.min(sp(f, ln(45), soft) * 1.6, 1)}}>“Is this okay?”</span>
          <span style={{fontSize: 40, fontWeight: 700, color: GREY, opacity: Math.min(vote * 1.6, 1)}}>→</span>
          <span style={{fontSize: 36, fontWeight: 700, color: WHITE, background: C.orange, borderRadius: 999, padding: '10px 24px', opacity: Math.min(vote * 1.6, 1),
            transform: `scale(${0.7 + 0.3 * Math.min(vote, 1.08)})`}}>a vote</span>
        </div>
      </div></At>
      <Duo him={f >= ln(40) ? 'confused' : 'frustrated'} her={f >= ln(53) ? 'neutral' : 'frustrated'} changedAt={ln(40)} y0={1100} h0={500}/>
    </AbsoluteFill>
  );
};
// 22-42 s: the card builds row by row as each amount is said
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, S5 + 6 + i * 4, soft));
  return (
    <AbsoluteFill>
      <TopLabel t={f >= ln(75) ? 'ILLUSTRATIVE · $9,000 A MONTH TAKE-HOME' : 'ILLUSTRATIVE EXAMPLE'}/>
      <At y={640}><Formula title={TITLE} rows={ROWS} tight slots={slots} fills={[f >= ln(71) ? 1 : f >= ln(63) ? 0.6 : 0, f >= ln(83) ? 1 : f >= ln(80) ? 0.6 : 0, f >= ln(91) ? 1 : f >= ln(88) ? 0.6 : 0, 0]}
        hot={f >= ln(88) ? 2 : f >= ln(80) ? 1 : 0} hints={[undefined, undefined, undefined, 'the fix']} hintO={[0, 0, 0, 1]}/></At>
      <Duo him="neutral" her="neutral" y0={1300} h0={320}/>
    </AbsoluteFill>
  );
};
// 42-53 s: the last number, the fix
const Fix: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE · $9,000 A MONTH TAKE-HOME"/>
      <At y={640}><Formula title={TITLE} rows={f >= ln(113) ? ROWS : ROWS.map((r, i) => (i === 3 ? {...r, sub: undefined} : r))} tight fills={[1, 1, 1, f >= ln(104) ? 1 : f >= ln(97) ? 0.6 : 0]} hot={3}
        hints={[undefined, undefined, undefined, 'the fix']} hintO={[0, 0, 0, 1]} tags={[undefined, undefined, undefined, 'our example']} tagO={[0, 0, 0, sp(f, ln(113), soft)]}/></At>
      <Duo him={f >= ln(104) ? 'happy' : 'neutral'} her={f >= ln(104) ? 'happy' : 'neutral'} changedAt={ln(104)} y0={1300} h0={320}/>
    </AbsoluteFill>
  );
};
// 53-60 s: next Saturday. Same sweater, no text, no fight
const Next: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 24}}>
        <Buy p={sp(f, S7 + 4, bounce)} what="Next Saturday: her sweater" amt="$40" note="From her $400" orange/>
        <Buy p={sp(f, S7 + 10, bounce)} what="Texts to him" amt="0" note="Nobody asked"/>
      </div></At>
      <Center y={920}><div style={{display: 'flex', gap: 18}}>
        <Tag p={sp(f, ln(129), bounce)} t="No text."/><Tag p={sp(f, ln(131), bounce)} t="No fight."/>
      </div></Center>
      <Duo him="happy" her="happy" changedAt={S7 + 4} y0={1040} h0={540}/>
    </AbsoluteFill>
  );
};
// 60 s to the end: the finished card, held for a screenshot
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={600}><Formula title={TITLE} rows={ROWS} tight fills={[1, 1, 1, 1]} side="your numbers">
        <Strip title="Out of $9,000 a month (illustrative)" cells={[['$5,600', 'bills'], ['$1,500', 'saved'], ['$1,100', 'fun'], ['$400 ×2', 'yours']]} firstOrange={false}/>
      </Formula></At>
      <Center y={1440}><Tag p={sp(f, ln(136), bounce)} t="Send this to your partner" orange/></Center>
      <Center y={1540}><div style={{fontSize: 28, fontWeight: 600, color: GREY, opacity: Math.min(sp(f, ln(142), soft) * 1.6, 1)}}>Pick your number together · our example, not a study</div></Center>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(13), 0.35], ['whoosh', S2, 0.35], ['thud', ln(21), 0.4], ['whoosh', S3, 0.35], ['thud', ln(30), 0.4], ['whoosh', S4, 0.35],
  ['pop', ln(40), 0.35], ['pop', ln(53), 0.4], ['whoosh', S5, 0.4], ['pop', ln(71), 0.35], ['pop', ln(83), 0.35], ['pop', ln(91), 0.35],
  ['thud', ln(97), 0.4], ['pop', ln(104), 0.4], ['whoosh', S7, 0.35], ['pop', ln(129), 0.35], ['pop', ln(131), 0.35], ['whoosh', S8, 0.35], ['pop', ln(136), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const A01NoQuestions: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first keep><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Drill/></Scene>
    <Scene from={S3} to={S4}><Fight/></Scene>
    <Scene from={S4} to={S5}><Turn/></Scene>
    <Scene from={S5} to={S6} keep><Build/></Scene>
    <Scene from={S6} to={S7} cut><Fix/></Scene>
    <Scene from={S7} to={S8}><Next/></Scene>
    <Scene from={S8} to={END_A01} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('a01.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const A01Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 72, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>She asks before every <span style={{color: C.orange}}>$40</span>.</div><div>He never asks.</div><div style={{fontSize: 56, marginTop: 10}}>Who starts the fights?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 640, display: 'flex', gap: 24}}>
      <Buy p={1} what="Her sweater" amt="$40" note="Texts him first" orange/>
      <Buy p={1} what="His drill" amt="$200" note="Asked no one"/>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 900, display: 'flex', justifyContent: 'center'}}>
      <span style={{fontSize: 40, fontWeight: 700, color: WHITE, background: C.ink, borderRadius: 999, padding: '12px 30px'}}>The fix: <span style={{color: C.orange}}>one number</span>, no asking</span></div>
    <div style={{position: 'absolute', left: GRID.l, top: 990, fontSize: 26, fontWeight: 700, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
    <Duo him="neutral" her="worried" y0={1060} h0={520}/>
  </AbsoluteFill>
);
