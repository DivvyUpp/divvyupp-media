// Artifact Reel 2026-12-08-c06-raise-rule (content-playbook concept 06, "The danger of your first $100K", calc).
// Told as one person's scene: Priya hits $100,000, gets $1,500 more a month after tax, and six months later has nothing
// extra saved: a bigger apartment (+$800) and a new car payment ($700) took all of it. Her sister texts back the
// Raise Rule as written: 1 the after-tax raise $1,500; 2 savings or debt first, $750; 3 enjoy the rest, $750; 4 savings
// move on payday automatically and the fun money never becomes a bill. $750 x 12 = $9,000 a year. Illustrative.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_c06raise.json';
import {makeWords, makeLines, makeHL, clock, One, Scene, Tag, At, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY, DIV,
  bounce, soft, sp, useCurrentFrame, Float, C, fontFamily, GRID, Word, interpolate, CL} from './artifactkit';

const Label30: React.FC<{y?: number}> = ({y = 572}) => <div style={{position: 'absolute', left: GRID.l, top: y, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>;

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[3, 5, '$100,000.'], [6, 7, '$1,500'], [63, 64, '$1,500'], [74, 75, '$750.'], [78, 79, '$750'], [120, 121, '$750'], [124, 125, '$9,000']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$100,000.', '$1,500', 'nothing', 'saved.', 'apartment.', 'car', 'due', 'date.', 'stuck?"', 'four."', 'skipped', '$750.', '$750',
  'enjoy.', 'never', 'stop."', 'payday', 'bill.', '$9,000', 'Screenshot', 'promoted.']);
const {at, ln, end} = clock(RAW);
const TAP = ln(139) + 6;
export const END_RAISE = TAP + 45;   // end ~1.5 s after the Send tap (C04 fresh check)
const S2 = at(19) - 6, S3 = at(37) - 6, S4 = at(58) - 6, S5 = at(116) - 6, S6 = at(128) - 6;

const TITLE = 'The Raise Rule';
const ROWS: RowSpec[] = [
  {label: 'The raise, after tax', value: '$1,500 a month'},
  {label: 'First cut: savings or debt', value: '$750 a month'},
  {label: 'Yours to enjoy', value: '$750 a month'},
  {label: 'Savings move on payday, by themselves', value: 'Fun money: never a bill'},
];

// a white card: grey line, big value, a note
const Card: React.FC<{p: number; what: string; amt: string; note?: string; orange?: boolean}> = ({p, what, amt, note, orange}) => (
  <div style={{flex: 1, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.9 + 0.1 * Math.min(p, 1.05)})`}}>
    <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{what}</div>
    <div style={{fontSize: 72, fontWeight: 700, letterSpacing: -1.5, color: orange ? C.orange : C.ink, lineHeight: 1.08}}>{amt}</div>
    {note && <div style={{fontSize: 30, fontWeight: 600, color: orange ? C.orange : C.ink}}>{note}</div>}
  </div>
);

// a text message: hers on the right (white), her sister's on the left (ink), with a small name line
const Msg: React.FC<{p: number; who: 'her' | 'sister'; text: string; y: number; size?: number; o?: number}> = ({p, who, text, y, size = 44, o = 1}) => {
  const left = who === 'sister';
  return (
    <div style={{position: 'absolute', top: y, left: GRID.l, width: CW, display: 'flex', flexDirection: 'column', alignItems: left ? 'flex-start' : 'flex-end',
      opacity: Math.min(p * 1.6, 1) * o, transform: `translateY(${(1 - Math.min(p, 1)) * 40}px) scale(${0.85 + 0.15 * Math.min(p, 1.05)})`, transformOrigin: left ? 'left bottom' : 'right bottom'}}>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY, margin: '0 12px 8px'}}>{left ? 'Her sister' : 'Priya'}</div>
      <div style={{maxWidth: 720, fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.2, letterSpacing: -0.5, padding: '22px 32px', borderRadius: 34,
        borderBottomLeftRadius: left ? 8 : 34, borderBottomRightRadius: left ? 34 : 8, background: left ? C.ink : WHITE, color: left ? WHITE : C.ink, boxShadow: SHADOW}}>{text}</div>
    </div>
  );
};

// one ledger line: what, when it's due, the amount
const Line: React.FC<{p: number; what: string; sub?: string; amt: string; orange?: boolean; first?: boolean; big?: boolean}> = ({p, what, sub, amt, orange, first, big}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderTop: first ? 'none' : `2px solid ${DIV}`,
    opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 50}px)`}}>
    <div><div style={{fontSize: big ? 40 : 38, fontWeight: 800, color: C.ink}}>{what}</div>{sub && <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{sub}</div>}</div>
    <div style={{fontSize: big ? 64 : 52, fontWeight: 700, letterSpacing: -1, color: orange ? C.orange : C.ink}}>{amt}</div>
  </div>
);

// 0-7.5 s: her raise, then six months later, nothing saved
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={640}><Float amp={4} period={80}>
        <div style={{display: 'flex', gap: 24}}>
          <Card p={sp(f, -6, bounce)} what="Her raise, after tax" amt="+$1,500" note="every month"/>
          <Card p={sp(f, ln(6), bounce)} what={f >= ln(11) ? '6 months later, saved' : 'Saved from it'} amt={f >= ln(16) ? '$0' : '?'} note={f >= ln(16) ? 'nothing extra' : 'so far'} orange/>
        </div>
      </Float></At>
      <One who="her" mood={f >= ln(16) ? 'confused' : 'happy'} changedAt={ln(16)} y={960} h={640}/>
    </AbsoluteFill>
  );
};
// 7.5-14.5 s: where it went: two new bills, each with a due date, until nothing is left
const Bills: React.FC = () => {
  const f = useCurrentFrame();
  const due = f >= ln(35);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={640}><div style={{background: WHITE, borderRadius: 30, boxShadow: SHADOW, padding: '22px 32px 18px'}}>
        <Line first p={1} what="Her raise, after tax" sub="every month" amt="+$1,500"/>
        <Line p={sp(f, ln(20), bounce)} what="Bigger apartment" sub={due ? 'Due the 1st, every month' : 'Rent, every month'} amt="−$800" orange/>
        <Line p={sp(f, ln(23), bounce)} what="New car payment" sub={due ? 'Due the 15th, every month' : 'Every month'} amt="−$700" orange/>
        <Line p={sp(f, ln(28), bounce)} what="Left to save" sub="by June" amt="$0" big orange/>
      </div></At>
      <One who="her" mood={f >= ln(28) ? 'worried' : 'confused'} changedAt={ln(28)} y={1230} h={420}/>
    </AbsoluteFill>
  );
};
// 14.5-22 s: she texts her sister; the answer
const Chat: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label30/>
      <Msg p={sp(f, ln(37), bounce)} who="her" text="I got a raise. So why am I more stuck?" y={650}/>
      <Msg p={sp(f, ln(53), bounce)} who="sister" text="Because you skipped step four." y={900}/>
      <One who="her" mood={f >= ln(53) ? 'worried' : 'confused'} changedAt={ln(53)} y={1120} h={520}/>
    </AbsoluteFill>
  );
};
// 22-43.5 s: the rule builds step by step; step three is where she went wrong; step four lands last
const Rule: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [f >= ln(63) ? 1 : f >= ln(58) ? 0.6 : 0, f >= ln(74) ? 1 : f >= ln(67) ? 0.6 : 0, f >= ln(78) ? 1 : f >= ln(76) ? 0.6 : 0,
    f >= ln(110) ? 1 : f >= ln(100) ? 0.6 : 0];
  const hot = f >= ln(100) ? 3 : f >= ln(76) ? 2 : f >= ln(67) ? 1 : 0;
  const talkOut = interpolate(f, [ln(100) - 6, ln(100) + 2], [1, 0], CL);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={615}><Formula title={TITLE} rows={ROWS} fills={fills} hot={hot} ph="Step"
        tags={[undefined, undefined, 'hers became bills', undefined]} tagO={[0, 0, f >= ln(96) ? sp(f, ln(96), bounce) : 0, 0]}
        hints={[undefined, undefined, undefined, 'the one she skipped']} hintO={[0, 0, 0, sp(f, S4 + 8, soft)]}/></At>
      <div style={{position: 'absolute', inset: 0, opacity: interpolate(f, [ln(84) - 6, ln(84)], [1, 0], CL)}}><One who="her" mood={f >= ln(63) ? 'neutral' : 'worried'} changedAt={ln(63)} y={1330} h={320}/></div>
      <Msg p={sp(f, ln(84), bounce)} who="her" text="I did enjoy it!" y={1290} size={40} o={talkOut}/>
      <Msg p={sp(f, ln(90), bounce)} who="sister" text="You turned all of it into bills that never stop." y={1450} size={40} o={talkOut}/>
      {f >= ln(100) - 2 && <At y={1400} p={sp(f, ln(102), soft)}><div style={{display: 'flex', gap: 14, flexWrap: 'wrap'}}>
        <Tag p={sp(f, ln(105), bounce)} t="Savings: automatic, on payday" size={32}/>
        <Tag p={sp(f, ln(112), bounce)} t="Fun money: never a bill" size={32} orange/>
      </div></At>}
    </AbsoluteFill>
  );
};
// 43.5-48 s: the result, next raise
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={615}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, 1]} hot={1} ph="Step">
        <Strip title="Next raise, Priya keeps:" cells={[['$750', 'every month'], [f >= ln(124) ? '$9,000' : '…', 'a year']]} p={sp(f, ln(116), soft)}/>
      </Formula></At>
      <One who="her" mood="happy" changedAt={S5 + 4} y={1425} h={230} x={GRID.l}/>
    </AbsoluteFill>
  );
};
// 48 s to the end: the finished rule held for a screenshot; the share sheet slides up under it, Send tapped on "promoted"
const End: React.FC = () => (
  <AbsoluteFill>
    <Label30/>
    <At y={615}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, 1]} hot={1} ph="Step"/></At>
    <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 1655, overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', transform: 'translateY(572px)'}}>
      <ShareSheet start={ln(132)} tap={TAP} w={835} title="The Raise Rule" sub="$1,500 raise · $750 saved · $750 to enjoy" thumbTop="Raise" thumbBottom="Rule"
        who="Friend who just got promoted" whoSub="“Do step four first!”" initials="J"/>
    </div></div>
  </AbsoluteFill>
);

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(11), 0.35], ['thud', ln(16), 0.4], ['whoosh', S2, 0.35], ['pop', ln(20), 0.3], ['pop', ln(23), 0.3], ['thud', ln(28), 0.4],
  ['whoosh', S3, 0.35], ['pop', ln(37), 0.35], ['pop', ln(53), 0.35], ['whoosh', S4, 0.35], ['pop', ln(63), 0.3], ['pop', ln(74), 0.3], ['pop', ln(78), 0.3],
  ['pop', ln(84), 0.3], ['thud', ln(90), 0.35], ['pop', ln(105), 0.3], ['pop', ln(112), 0.3], ['whoosh', S5, 0.35], ['thud', ln(124), 0.4],
  ['whoosh', S6, 0.35], ['whoosh', ln(132), 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const RaiseRule: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Bills/></Scene>
    <Scene from={S3} to={S4}><Chat/></Scene>
    <Scene from={S4} to={S5} keep><Rule/></Scene>
    <Scene from={S5} to={S6} keep cut><Payoff/></Scene>
    <Scene from={S6} to={END_RAISE} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c06raise.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const RaiseRuleCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>A $1,500 raise.</div><div>6 months later: <span style={{color: C.orange}}>$0 saved</span>.</div>
      <div style={{fontSize: 46, marginTop: 12, color: GREY}}>The 4-step raise rule</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 590}}>
      <Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, 1]} hot={3} ph="Step"/>
    </div>
    <One who="her" mood="confused" y={1290} h={330}/>
  </AbsoluteFill>
);
