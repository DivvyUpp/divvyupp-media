// Explore Reel 2026-12-07-x01-paying-to-feel-bad (budgeting-app complaint mirror, Srini 2026-12-07).
// One person (Style C "her", annoyed) mutters at her budget app; then the turn: set your savings goal first, and
// tomorrow's number adjusts. Illustrative numbers: $45 safe today, $60 dinner, tomorrow $41, a quiet day brings it to $45.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_x01.json';
import {makeWords, makeLines, makeHL, clock, Scene, Tag, Center, At, One, Formula, Strip, RowSpec, Stat, Note, TopLabel,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, Float, C, fontFamily, GRID, CW, SHADOW, WHITE, GREY, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[5, 6, '$10'], [63, 64, '$45,'], [69, 69, '$60.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$10', 'over."', 'know.', 'savings.', 'flip', 'order.', 'goal', 'first.', 'counted.', 'spending', '$45,', '$60.',
  'drops', 'climbs', 'plan.', 'smart', 'day.', 'month.', 'decide', 'there.']);
const {at, ln, end} = clock(RAW);
export const END_X01 = end + 60;
const S2 = at(28) - 6, S3 = at(42) - 6, S4 = at(59) - 6, S5 = at(92) - 6, S6 = at(102) - 6;

// the budget app's push notification, the way a phone shows it
const Push: React.FC<{p: number; title: string; body: string; when: string; hot?: boolean}> = ({p, title, body, when, hot}) => (
  <div style={{background: WHITE, borderRadius: 30, padding: '20px 26px', boxShadow: SHADOW, display: 'flex', gap: 20, alignItems: 'center',
    opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * -50}px) scale(${0.88 + 0.12 * Math.min(p, 1.04)})`}}>
    <div style={{width: 72, height: 72, borderRadius: 18, background: hot ? C.orange : C.ink, flexShrink: 0, position: 'relative'}}>
      <div style={{position: 'absolute', left: 16, right: 16, bottom: 16, height: 10, borderRadius: 5, background: WHITE, opacity: 0.9}}/>
      <div style={{position: 'absolute', left: 16, bottom: 30, width: 14, height: 24, borderRadius: 4, background: WHITE}}/>
      <div style={{position: 'absolute', left: 34, bottom: 30, width: 14, height: 14, borderRadius: 4, background: WHITE}}/>
    </div>
    <div style={{flex: 1}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 26, fontWeight: 700, color: GREY}}><span>{title}</span><span>{when}</span></div>
      <div style={{fontSize: 36, fontWeight: 800, color: hot ? C.orange : C.ink, letterSpacing: -0.5, lineHeight: 1.2}}>{body}</div>
    </div>
  </div>
);

// 0-9 s: the mirror. She's on the couch; the app keeps saying "you went over".
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const pushes: [number, string, string][] = [[-2, 'Mon', 'You went over: Dining'], [ln(10), 'Thu', 'You went over: Shopping'], [ln(15), 'now', 'You went over: Dining']];
  const mood = f >= ln(18) ? 'sad' : 'frustrated';
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 630, display: 'flex', flexDirection: 'column', gap: 16}}>
        {pushes.map(([s, when, body], i) => <Push key={i} p={sp(f, s, bounce)} title="BUDGET APP" when={when} body={body} hot={i === 2}/>)}
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 1150, opacity: Math.min(sp(f, ln(5), bounce) * 1.6, 1),
        transform: `scale(${0.7 + 0.3 * Math.min(sp(f, ln(5), bounce), 1.08)})`, transformOrigin: 'left center'}}>
        <div style={{background: C.ink, color: WHITE, borderRadius: 26, padding: '16px 26px', boxShadow: SHADOW}}>
          <div style={{fontSize: 26, fontWeight: 700, color: '#CFC6BC'}}>What she pays for this</div>
          <div style={{fontSize: 56, fontWeight: 800, letterSpacing: -1}}>$10 a month</div>
        </div>
      </div>
      <One who="her" mood={mood} y={1110} h={560} x={560} changedAt={ln(18)}/>
    </AbsoluteFill>
  );
};

// 9-13 s: the turn. A warning doesn't move a dollar; flip the order.
const Turn: React.FC = () => {
  const f = useCurrentFrame();
  const flip = interpolate(f, [ln(39), ln(39) + 16], [0, 1], {...CL});
  const yA = 880 + flip * 140, yB = 1020 - flip * 140;
  return (
    <AbsoluteFill>
      <At y={630} p={sp(f, S2 + 4, soft)}><div style={{display: 'flex', gap: 24}}>
        <Stat label="“You went over” alerts" value="Every week"/>
        <Stat label="Moved to savings" value="$0" orange/>
      </div></At>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 0, opacity: Math.min(sp(f, ln(31), bounce) * 1.6, 1)}}>
        <div style={{position: 'absolute', top: yA, left: 0, width: CW}}><Row2 n={flip > 0.5 ? 2 : 1} t="Spend" sub={flip > 0.5 ? 'what’s left' : 'and hope'} orange/></div>
        <div style={{position: 'absolute', top: yB, left: 0, width: CW}}><Row2 n={flip > 0.5 ? 1 : 2} t="Save" sub={flip > 0.5 ? 'your goal, first' : 'whatever’s left'}/></div>
      </div>
      <One who="her" mood={f >= ln(38) ? 'confused' : 'sad'} y={1350} h={300} changedAt={ln(38)}/>
    </AbsoluteFill>
  );
};
const Row2: React.FC<{n: number; t: string; sub: string; orange?: boolean}> = ({n, t, sub, orange}) => (
  <div style={{background: WHITE, borderRadius: 26, padding: '18px 26px', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 22}}>
    <div style={{width: 64, height: 64, borderRadius: 32, background: orange ? C.orange : C.ink, color: WHITE, fontSize: 36, fontWeight: 800,
      display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div style={{fontSize: 52, fontWeight: 800, letterSpacing: -1}}>{t}</div>
    <div style={{fontSize: 34, fontWeight: 600, color: GREY}}>{sub}</div>
  </div>
);

// 13-19 s: the order, filled in as it's said
const ROWS: RowSpec[] = [
  {label: 'Your savings goal', value: 'You pick', sub: 'set first'},
  {label: 'Your bills', value: 'Counted', sub: 'already in the plan'},
  {label: 'What’s left', value: 'Spending money', sub: 'safe to spend, day by day'},
];
const How: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [f >= ln(45) ? 1 : 0, f >= ln(49) ? 1 : 0, f >= ln(56) ? 1 : 0];
  const hot = f >= ln(53) ? 2 : f >= ln(48) ? 1 : 0;
  return (
    <AbsoluteFill>
      <At y={630}><Formula title="The order" rows={ROWS} fills={fills} hot={hot} tight/></At>
      <One who="her" mood={f >= ln(56) ? 'happy' : 'neutral'} y={1290} h={360} changedAt={ln(56)}/>
    </AbsoluteFill>
  );
};

// 19-31 s: the example. $45 today, a $60 dinner, tomorrow dips to $41, a quiet day brings it back.
const Example: React.FC = () => {
  const f = useCurrentFrame();
  const dinner = sp(f, ln(66), bounce), tmr = sp(f, ln(70), bounce);
  const tmrVal = f >= ln(84) ? '$45' : f >= ln(72) ? '$41' : '$45';
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><div style={{display: 'flex', gap: 24}}>
        <Stat label="Safe to spend today" value="$45"/>
        <div style={{flex: 1, opacity: Math.min(dinner * 1.6, 1), transform: `translateY(${(1 - Math.min(dinner, 1)) * 40}px)`, display: 'flex'}}>
          <Stat label="Dinner" value="$60" sub="$15 over" orange/></div>
      </div></At>
      <At y={920} p={tmr}><Float amp={3} period={90}><div style={{background: WHITE, borderRadius: 26, padding: '22px 28px', boxShadow: SHADOW}}>
        <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{f >= ln(80) ? 'After a quiet day' : 'Tomorrow'}</div>
        <div style={{fontSize: 96, fontWeight: 800, letterSpacing: -2, color: tmrVal === '$41' ? C.orange : C.ink, lineHeight: 1.05}}>{tmrVal}</div>
        <div style={{fontSize: 30, fontWeight: 500, color: GREY}}>{f >= ln(80) ? 'back where it was' : 'a little lower, to cover dinner'}</div>
      </div></Float></At>
      <div style={{position: 'absolute', left: GRID.l, top: 1215, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start'}}>
        <Tag p={sp(f, ln(86), bounce)} t="No red bars" size={34}/>
        <Tag p={sp(f, ln(89), bounce)} t="Just tomorrow’s plan" orange size={34}/>
      </div>
      <One who="her" mood={f >= ln(80) ? 'happy' : f >= ln(66) ? 'worried' : 'neutral'} y={1220} h={400} x={600} changedAt={f >= ln(80) ? ln(80) : ln(66)}/>
    </AbsoluteFill>
  );
};

// 31-34 s: the payoff (the brand tagline)
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 24}}>
        <div style={{flex: 1, opacity: Math.min(sp(f, ln(92), bounce) * 1.6, 1)}}><Stat label="Every day" value="Spend smart" big={56}/></div>
        <div style={{flex: 1, opacity: Math.min(sp(f, ln(96), bounce) * 1.6, 1)}}><Stat label="Every month" value="Goal hit" orange big={56}/></div>
      </div></At>
      <One who="her" mood="happy" y={960} h={560} changedAt={S5 + 4}/>
    </AbsoluteFill>
  );
};

// 34 s to the end: the site's promise, held
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S6 + 4, soft)}><div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
        <Note title="You decide how much to save." p={sp(f, ln(102), bounce)}/>
        <Note title="We figure out how to get you there." p={sp(f, ln(108), bounce)}/>
      </div></At>
      <One who="her" mood="happy" y={940} h={420}/>
      <Center y={1420}><Tag p={sp(f, ln(110), bounce)} t="divvyupp.com · free in beta" orange size={36}/></Center>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(5), 0.3], ['pop', ln(10), 0.35], ['thud', ln(15), 0.4], ['whoosh', S2, 0.35], ['whoosh', ln(39), 0.35],
  ['whoosh', S3, 0.35], ['pop', ln(45), 0.3], ['pop', ln(49), 0.3], ['pop', ln(56), 0.35], ['whoosh', S4, 0.35], ['thud', ln(66), 0.4],
  ['pop', ln(70), 0.35], ['pop', ln(80), 0.35], ['pop', ln(86), 0.3], ['pop', ln(89), 0.3], ['whoosh', S5, 0.35], ['pop', ln(92), 0.35],
  ['pop', ln(96), 0.35], ['whoosh', S6, 0.35], ['pop', ln(102), 0.35], ['pop', ln(110), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const X01PayingToFeelBad: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Turn/></Scene>
    <Scene from={S3} to={S4}><How/></Scene>
    <Scene from={S4} to={S5}><Example/></Scene>
    <Scene from={S5} to={S6}><Payoff/></Scene>
    <Scene from={S6} to={END_X01} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('x01.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const X01Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Paying <span style={{color: C.orange}}>$10 a month</span></div><div>to hear “you went over”?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 630}}>
      <Push p={1} title="BUDGET APP" when="now" body="You went over: Dining" hot/>
    </div>
    <One who="her" mood="frustrated" y={900} h={640}/>
  </AbsoluteFill>
);
