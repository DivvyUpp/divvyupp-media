// Artifact Reel 2026-12-06-c19-one-paycheck (content-playbook concept 19, "One paycheck, two equal partners").
// Insight, not a study. Illustrative story: the $42, the pharmacy and the $9,000 are our example; the four agreements
// are the playbook's editorial tool.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_c19.json';
import {makeWords, makeLines, makeHL, clock, Duo, One, Say, Scene, Tag, Center, At, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY, TopLabel, Stat,
  bounce, soft, sp, useCurrentFrame, C, fontFamily, GRID, Word, Float} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[8, 9, '$42'], [55, 57, '$9,000']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['declined.', '$42', 'line', 'money?', 'savings', 'Sorry!', 'only', 'paycheck.', '$9,000', 'touch', 'fight.', 'ask', 'saved?', "didn't", 'see',
  'four', 'agreements,', 'fourth', 'skip.', 'every', 'account.', 'reach', 'emergency', 'asking.', 'agreed', 'permission', 'Tuesday.', 'work?', 'quiet.', 'protect',
  'Insurance', 'retirement', 'equal', 'partners.', 'partner,', 'agreement']);
const {at, ln, end} = clock(RAW);
export const END_C19 = end + 96;
const S2 = at(18) - 6, S3 = at(41) - 6, S4 = at(66) - 6, S5 = at(92) - 6, S6 = at(112) - 6, S8 = at(144) - 6, S9 = at(161) - 6, S10 = at(183) - 6;

const ROWS: RowSpec[] = [
  {label: 'Visibility', value: 'Both see every account', sub: 'Every transfer, on both phones'},
  {label: 'Access', value: 'Both can reach the money', sub: 'Bills and emergency, without asking'},
  {label: 'Spending money', value: 'An agreed amount each', sub: 'No permission needed'},
  {label: 'Protection', value: 'Protect the paycheck', sub: 'Insurance on her · retirement in his name'},
];
const TITLE = 'The One-Paycheck Partnership';

// the pharmacy receipt: the $42 line is there from frame 0, the decline lands as "declined" is said
const Receipt: React.FC<{card: number; dec: number; price?: number; dots?: number}> = ({card, dec, price = 0, dots = 3}) => (
  <div style={{background: WHITE, borderRadius: 28, padding: '24px 30px 22px', boxShadow: SHADOW, width: CW, boxSizing: 'border-box'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
      <div style={{fontSize: 36, fontWeight: 800, color: C.ink}}>Pharmacy</div>
      <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>Tuesday</div>
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #EEE7DF', padding: '14px 0', marginTop: 12}}>
      <span style={{fontSize: 40, fontWeight: 600, color: GREY}}>Kids' medicine</span>
      <span style={{fontSize: 48, fontWeight: 700, color: price > 0 ? C.orange : C.ink, display: 'inline-block', transform: `scale(${1 + 0.12 * Math.sin(Math.min(price, 1) * Math.PI)})`}}>$42.00</span>
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px solid #EEE7DF', paddingTop: 14,
      opacity: Math.min(card * 1.6, 1), transform: `translateX(${(1 - Math.min(card, 1)) * 40}px)`}}>
      <span style={{fontSize: 36, fontWeight: 600, color: GREY}}>His card ···· 4417</span>
      <span style={{fontSize: 40, fontWeight: 800, color: WHITE, background: dec > 0.05 ? C.orange : C.ink, borderRadius: 999, padding: '8px 26px',
        transform: `scale(${dec > 0.05 ? 0.8 + 0.2 * Math.min(dec, 1.1) : 1})`}}>{dec > 0.05 ? 'DECLINED' : 'Processing' + '.'.repeat(dots)}</span>
    </div>
  </div>
);

// 0-7.5 s: Tuesday at the pharmacy, his card is declined, a line behind him
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={620}><Float amp={4} period={80}><Receipt card={1} dec={sp(f, ln(7), bounce)} price={f >= ln(8) ? Math.min((f - ln(8)) / 12, 1) : 0} dots={1 + Math.floor(f / 8) % 3}/></Float></At>
      <div style={{position: 'absolute', left: GRID.l, top: 965, display: 'flex', gap: 16}}>
        <Tag p={sp(f, 20, bounce)} t="She's at work" />
        <Tag p={sp(f, 45, bounce)} t="Card tapped" />
        <Tag p={sp(f, ln(15), bounce)} t="3 people waiting" orange/>
      </div>
      <One who="him" mood={f >= ln(7) ? 'worried' : 'neutral'} changedAt={ln(7)} y={1080} h={560}/>
    </AbsoluteFill>
  );
};
// 7.5-18 s: the texts. Why is there no money? In a meeting. Twenty minutes later: moved to savings, sorry
const Texts: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Say p={sp(f, ln(19), bounce)} who="him" text="Why is there no money?" y={640}/>
      <At y={770}><div style={{display: 'flex', justifyContent: 'flex-end', gap: 16}}>
        <Tag p={sp(f, ln(26), bounce)} t="In a meeting"/>
        <Tag p={sp(f, ln(30), bounce)} t="20 min later" orange/>
      </div></At>
      <Say p={sp(f, ln(33), bounce)} who="her" text="I moved it to savings this morning. Sorry!" y={880} size={42}/>
      <Duo him={f >= ln(21) ? 'frustrated' : 'worried'} her={f >= ln(40) ? 'worried' : 'neutral'} changedAt={ln(40)} y0={1120} h0={500}/>
    </AbsoluteFill>
  );
};
// 18-26.5 s: one paycheck, $9,000 saved, and he can't touch any of it
const Paycheck: React.FC = () => {
  const f = useCurrentFrame();
  const p1 = sp(f, ln(41), soft), p2 = sp(f, ln(46), soft), p3 = sp(f, ln(55), bounce), p4 = sp(f, ln(61), bounce);
  return (
    <AbsoluteFill>
      <At y={630}><div style={{display: 'flex', gap: 20}}>
        <div style={{flex: 1, opacity: Math.min(p1 * 1.6, 1)}}><Stat label="Her paycheck" value="Earns it" big={52}/></div>
        <div style={{flex: 1, opacity: Math.min(p2 * 1.6, 1)}}><Stat label="Him" value="Home with 2 kids" big={44}/></div>
      </div></At>
      <At y={860}><div style={{display: 'flex', gap: 20}}>
        <div style={{flex: 1, opacity: Math.min(p3 * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(p3, 1.05)})`}}><Stat label="Saved together" value="$9,000"/></div>
        <div style={{flex: 1, opacity: Math.min(p4 * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(p4, 1.05)})`}}><Stat label="What he can touch" value="$0" orange/></div>
      </div></At>
      <Duo him={f >= ln(59) ? 'sad' : 'neutral'} her="neutral" changedAt={ln(59)} y0={1110} h0={510}/>
    </AbsoluteFill>
  );
};
// 26.5-35 s: the fight. Why do I have to ask? I didn't know you couldn't see it
const Fight: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={630}><Tag p={sp(f, ln(66), bounce)} t="That night" /></At>
      <Say p={sp(f, ln(71), bounce)} who="him" text="Why do I have to ask for money we both saved?" y={730} size={42}/>
      <Say p={sp(f, ln(83), bounce)} who="her" text="I didn't know you couldn't see it." y={900} size={40}/>
      <Duo him="frustrated" her={f >= ln(83) ? 'confused' : 'worried'} changedAt={ln(83)} y0={1110} h0={510}/>
    </AbsoluteFill>
  );
};
// 35-44 s: the empty card: four agreements, the fourth is the one most couples skip
const Empty: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, ln(95) + i * 4, soft));
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640} p={sp(f, S5 + 2, soft)}><Formula title={TITLE} rows={ROWS} slots={slots} fills={[0, 0, 0, 0]}
        hints={[undefined, undefined, undefined, 'most couples skip it']} hintO={[0, 0, 0, sp(f, ln(109), soft)]}/></At>
      <Duo him="neutral" her="neutral" y0={1330} h0={300}/>
    </AbsoluteFill>
  );
};
// 44-59 s: agreements 1-3 fill in as they are said
const Fill: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [f >= ln(113) ? 1 : 0.6, f >= ln(119) ? 1 : f >= ln(118) ? 0.6 : 0, f >= ln(133) ? 1 : f >= ln(132) ? 0.6 : 0, 0];
  const hot = f >= ln(132) ? 2 : f >= ln(118) ? 1 : 0;
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={fills} hot={hot}
        hints={[undefined, undefined, undefined, 'most couples skip it']} hintO={[0, 0, 0, 1]}/></At>
      <Duo him={f >= ln(132) ? 'happy' : 'neutral'} her={f >= ln(132) ? 'happy' : 'neutral'} changedAt={ln(132)} y0={1330} h0={300}/>
    </AbsoluteFill>
  );
};
// 59-66 s: the rehook. That fixes Tuesday. What if you're the one who can't work?
const Rehook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><div style={{display: 'flex', gap: 16}}>
        <Tag p={sp(f, ln(144), bounce)} t="1 · 2 · 3: done"/>
        <Tag p={sp(f, ln(146), bounce)} t="Tuesday: fixed"/>
      </div></At>
      <Say p={sp(f, ln(150), bounce)} who="him" text="What happens if you're the one who can't work?" y={780} size={44}/>
      <Duo him="worried" her={f >= ln(158) ? 'worried' : 'happy'} changedAt={ln(158)} y0={1060} h0={560}/>
    </AbsoluteFill>
  );
};
// 66-76 s: agreement 4 fills in: protect the paycheck for both
const Fourth: React.FC = () => {
  const f = useCurrentFrame();
  const rows = ROWS.map((r, i) => (i === 3 ? {...r, sub: f >= ln(176) ? r.sub : f >= ln(172) ? 'Insurance on her' : undefined} : r));
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE"/>
      <At y={640}><Formula title={TITLE} rows={rows} fills={[1, 1, 1, f >= ln(165) ? 1 : 0.6]} hot={3}/></At>
      <Duo him={f >= ln(176) ? 'happy' : 'neutral'} her={f >= ln(172) ? 'neutral' : 'worried'} changedAt={ln(172)} y0={1430} h0={230}/>
    </AbsoluteFill>
  );
};
// 76 s to the end: the finished card, held for a screenshot, and the send line
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE EXAMPLE · OUR FRAMEWORK"/>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, 1]}>
        <Strip title="One paycheck. Two equal partners." p={sp(f, ln(183), soft)}/>
      </Formula></At>
      <Center y={1560}><Tag p={sp(f, ln(188), bounce)} t="Send this to your partner · pick one this week" orange size={32}/></Center>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', 20, 0.3], ['pop', 45, 0.3], ['pop', ln(8), 0.3], ['thud', ln(7), 0.45], ['pop', ln(15), 0.3], ['whoosh', S2, 0.35], ['pop', ln(19), 0.35],
  ['pop', ln(26), 0.3], ['pop', ln(30), 0.3], ['pop', ln(33), 0.35], ['whoosh', S3, 0.35], ['pop', ln(41), 0.3], ['pop', ln(46), 0.3], ['pop', ln(55), 0.35],
  ['thud', ln(61), 0.4], ['whoosh', S4, 0.35], ['pop', ln(71), 0.35], ['pop', ln(83), 0.35], ['whoosh', S5, 0.4], ['thud', ln(109), 0.35],
  ['pop', ln(113), 0.4], ['pop', ln(119), 0.4], ['pop', ln(133), 0.4], ['whoosh', S8, 0.35], ['pop', ln(150), 0.35], ['whoosh', S9, 0.35],
  ['pop', ln(165), 0.4], ['pop', ln(176), 0.35], ['whoosh', S10, 0.35], ['pop', ln(183), 0.4], ['pop', ln(188), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C19OnePaycheck: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Texts/></Scene>
    <Scene from={S3} to={S4}><Paycheck/></Scene>
    <Scene from={S4} to={S5}><Fight/></Scene>
    <Scene from={S5} to={S6} keep><Empty/></Scene>
    <Scene from={S6} to={S8} cut><Fill/></Scene>
    <Scene from={S8} to={S9}><Rehook/></Scene>
    <Scene from={S9} to={S10} keep><Fourth/></Scene>
    <Scene from={S10} to={END_C19} cut last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c19.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C19Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 68, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>His card: <span style={{color: C.orange}}>declined.</span></div><div>She earns the only paycheck.</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 500}}><Receipt card={1} dec={1}/></div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 845, display: 'flex', justifyContent: 'center'}}>
      <span style={{fontSize: 40, fontWeight: 700, color: WHITE, background: C.ink, borderRadius: 999, padding: '12px 30px'}}>The fix: <span style={{color: C.orange}}>4 agreements</span></span></div>
    <div style={{position: 'absolute', left: GRID.l, top: 935, fontSize: 28, fontWeight: 700, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
    <Duo him="worried" her="worried" y0={1000} h0={580}/>
  </AbsoluteFill>
);
