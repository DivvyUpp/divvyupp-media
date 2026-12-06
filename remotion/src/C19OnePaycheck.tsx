// Artifact Reel 2026-12-06-c19-one-paycheck (content-playbook concept 19, "One paycheck, two equal partners").
// Insight, not a study. Illustrative story: the $42, the pharmacy and the $9,000 are our example; the four agreements
// are the playbook's editorial tool.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_c19.json';
import {makeWords, makeLines, makeHL, clock, Duo, One, Say, Scene, Tag, Center, At, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY, TopLabel, Stat,
  bounce, soft, sp, useCurrentFrame, C, fontFamily, GRID, Word, Float, interpolate, CL} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[8, 9, '$42'], [60, 62, '$9,000']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['declined.', '$42', 'line', 'only', 'paycheck.', 'Four', 'agreements', 'fourth', 'hardest', 'money?', 'savings', 'Sorry!', '$9,000', 'touch',
  'ask', 'saved?', 'every', 'account.', 'reach', 'emergency', 'agreed', 'permission', 'Tuesday.', 'work?', 'protect', 'Insurance', 'retirement', 'works.', 'equal',
  'partners.', 'partner,', 'agreement']);
const {at, ln, end} = clock(RAW);
export const END_C19 = end + 96;
const S2 = at(18) - 6, S2B = at(23) - 6, S3 = at(39) - 6, S4 = at(58) - 6, S5 = at(84) - 6, S6 = at(116) - 6, S7 = at(133) - 6, S8 = at(152) - 6;
const SHEET = at(162) - 4, TAP = at(172) + 6;

const ROWS: RowSpec[] = [
  {label: 'Visibility', value: 'Both see every account', sub: 'Every transfer, on both phones'},
  {label: 'Access', value: 'Both can reach the money', sub: 'Bills and emergency, without asking'},
  {label: 'Spending money', value: 'An agreed amount each', sub: 'No permission needed'},
  {label: 'Protection', value: 'Protect the paycheck', sub: 'Insurance on her income · retirement in his name'},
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
      <span style={{fontSize: 40, fontWeight: 800, color: WHITE, background: dec > 0.05 ? C.orange : C.ink, borderRadius: 999, padding: '8px 26px', opacity: dec > 0.05 ? 1 : 0.7 + 0.3 * Math.abs(Math.sin(dots * 1.05)),
        transform: `scale(${dec > 0.05 ? 0.8 + 0.2 * Math.min(dec, 1.1) : 1})`}}>{dec > 0.05 ? 'DECLINED' : 'Processing'}</span>
    </div>
  </div>
);

const LBL = 'ILLUSTRATIVE EXAMPLE';
// 0-7.4 s: Tuesday at the pharmacy, his card is declined, a line behind him
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t={LBL}/>
      <At y={620}><Float amp={4} period={80}><Receipt card={1} dec={sp(f, ln(7), bounce)} price={f >= ln(8) ? Math.min((f - ln(8)) / 12, 1) : 0} dots={f / 8}/></Float></At>
      <div style={{position: 'absolute', left: GRID.l, top: 965, display: 'flex', gap: 16}}>
        <Tag p={sp(f, 20, bounce)} t="She's at work" />
        <Tag p={sp(f, 45, bounce)} t="Card tapped" />
        <Tag p={sp(f, ln(15), bounce)} t="3 people waiting" orange/>
      </div>
      <One who="him" mood={f >= ln(7) ? 'worried' : 'neutral'} changedAt={ln(7)} y={1080} h={560}/>
    </AbsoluteFill>
  );
};
// 7.4-9.7 s: she earns their only paycheck
const Only: React.FC = () => {
  const f = useCurrentFrame();
  const p1 = sp(f, ln(18), soft), p2 = sp(f, ln(21), bounce);
  return (
    <AbsoluteFill>
      <TopLabel t={LBL}/>
      <At y={640}><div style={{display: 'flex', gap: 20}}>
        <div style={{flex: 1, opacity: Math.min(p1 * 1.6, 1)}}><Stat label="Paychecks in the house" value="1: hers" big={52}/></div>
        <div style={{flex: 1, opacity: Math.min(p2 * 1.6, 1)}}><Stat label="His card" value="Declined" orange big={52}/></div>
      </div></At>
      <Duo him="worried" her="neutral" y0={1060} h0={560}/>
    </AbsoluteFill>
  );
};
// 9.7-14.7 s: the promise: four agreements, the fourth is the hardest to say out loud
const Empty: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, ln(24) + i * 4, soft));
  return (
    <AbsoluteFill>
      <TopLabel t={LBL}/>
      <At y={640} p={sp(f, S2B + 2, soft)}><Formula title={TITLE} rows={ROWS} slots={slots} fills={[0, 0, 0, 0]} ph="Agreement"
        hints={[undefined, undefined, undefined, 'the hardest one']} hintO={[0, 0, 0, sp(f, ln(34), soft)]}/></At>
      <Duo him="neutral" her="neutral" y0={1330} h0={300}/>
    </AbsoluteFill>
  );
};
// 14.7-23.3 s: the texts. Why is there no money? Twenty minutes later: moved to savings, sorry
const Texts: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t={LBL}/>
      <Say p={sp(f, ln(40), bounce)} who="him" text="Why is there no money?" y={640}/>
      <At y={770}><div style={{display: 'flex', justifyContent: 'flex-end', gap: 16}}>
        <Tag p={sp(f, ln(47), bounce)} t="20 min later" orange/>
      </div></At>
      <Say p={sp(f, ln(50), bounce)} who="her" text="I moved it to savings this morning. Sorry!" y={880} size={42}/>
      <Duo him={f >= ln(42) ? 'frustrated' : 'worried'} her={f >= ln(57) ? 'worried' : 'neutral'} changedAt={ln(57)} y0={1120} h0={500}/>
    </AbsoluteFill>
  );
};
// 23.3-32.6 s: $9,000 saved, $0 he can touch; that night, why do I have to ask?
const Saved: React.FC = () => {
  const f = useCurrentFrame();
  const p3 = sp(f, ln(60), bounce), p4 = sp(f, ln(66), bounce);
  return (
    <AbsoluteFill>
      <TopLabel t={LBL}/>
      <At y={630}><div style={{display: 'flex', gap: 20}}>
        <div style={{flex: 1, opacity: Math.min(p3 * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(p3, 1.05)})`}}><Stat label="Saved together" value="$9,000"/></div>
        <div style={{flex: 1, opacity: Math.min(p4 * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(p4, 1.05)})`}}><Stat label="What he can touch" value="$0" orange/></div>
      </div></At>
      <At y={850}><Tag p={sp(f, ln(71), bounce)} t="That night"/></At>
      <Say p={sp(f, ln(73), bounce)} who="him" text="Why do I have to ask for money we both saved?" y={940} size={40}/>
      <Duo him={f >= ln(71) ? 'frustrated' : f >= ln(66) ? 'sad' : 'neutral'} her={f >= ln(73) ? 'worried' : 'neutral'} changedAt={ln(73)} y0={1170} h0={470}/>
    </AbsoluteFill>
  );
};
// 32.6-47 s: agreements 1-3 fill in as they are said
const Fill: React.FC = () => {
  const f = useCurrentFrame();
  const fills = [f >= ln(85) ? 1 : 0.6, f >= ln(91) ? 1 : f >= ln(90) ? 0.6 : 0, f >= ln(105) ? 1 : f >= ln(104) ? 0.6 : 0, 0];
  const hot = f >= ln(104) ? 2 : f >= ln(90) ? 1 : 0;
  return (
    <AbsoluteFill>
      <TopLabel t={LBL}/>
      <At y={640}><Formula title={TITLE} rows={ROWS} fills={fills} hot={hot} ph="Agreement"
        hints={[undefined, undefined, undefined, 'the hardest one']} hintO={[0, 0, 0, 1]}/></At>
      <Duo him={f >= ln(104) ? 'happy' : 'neutral'} her={f >= ln(104) ? 'happy' : 'neutral'} changedAt={ln(104)} y0={1330} h0={300}/>
    </AbsoluteFill>
  );
};
// 47-52.7 s: the rehook. That fixes Tuesday. What if you're the one who can't work?
const Rehook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t={LBL}/>
      <At y={640}><div style={{display: 'flex', gap: 16}}>
        <Tag p={sp(f, ln(116), bounce)} t="1 · 2 · 3: done"/>
        <Tag p={sp(f, ln(118), bounce)} t="Tuesday: fixed"/>
      </div></At>
      <Say p={sp(f, ln(122), bounce)} who="him" text="What happens if you're the one who can't work?" y={780} size={44}/>
      <Duo him={f >= ln(119) ? 'worried' : 'happy'} her={f >= ln(130) ? 'worried' : 'happy'} changedAt={ln(119)} y0={1060} h0={560}/>
    </AbsoluteFill>
  );
};
// 52.7-61 s: agreement 4 fills in: protect the paycheck for both
const Fourth: React.FC = () => {
  const f = useCurrentFrame();
  const rows = ROWS.map((r, i) => (i === 3 ? {...r, sub: f >= ln(145) ? r.sub : f >= ln(141) ? 'Insurance on her income' : undefined} : r));
  return (
    <AbsoluteFill>
      <TopLabel t={LBL}/>
      <At y={640}><Formula title={TITLE} rows={rows} fills={[1, 1, 1, f >= ln(134) ? 1 : 0.6]} hot={3} ph="Agreement"/></At>
      <Duo him={f >= ln(145) ? 'happy' : 'neutral'} her={f >= ln(141) ? 'neutral' : 'worried'} changedAt={ln(141)} y0={1430} h0={230}/>
    </AbsoluteFill>
  );
};
// 61 s to the end: next Tuesday his card works; the finished card held, then the share sheet with a tap on Send
const End: React.FC = () => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [SHEET - 4, SHEET + 6], [1, 0], CL);
  return (
    <AbsoluteFill>
      {f >= SHEET - 4 && <ShareSheet start={SHEET} tap={TAP} title={TITLE} sub="4 agreements · illustrative example" thumbTop="checklist" thumbBottom="4/4"
        who="Your partner" whoSub="pick one agreement this week" initials="US"/>}
      <div style={{opacity: fade}}>
        <TopLabel t="ILLUSTRATIVE EXAMPLE · OUR FRAMEWORK"/>
        <At y={640}><Formula title={TITLE} rows={ROWS} fills={[1, 1, 1, 1]}>
          <Strip title="One paycheck. Two equal partners." p={sp(f, ln(157), soft)}/>
        </Formula></At>
        <Center y={1560}><Tag p={sp(f, ln(152), bounce)} t="Next Tuesday: his card works" size={32}/></Center>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', 20, 0.3], ['pop', 45, 0.3], ['thud', ln(7), 0.45], ['pop', ln(8), 0.3], ['pop', ln(15), 0.3], ['whoosh', S2, 0.35], ['pop', ln(21), 0.35],
  ['whoosh', S2B, 0.4], ['thud', ln(34), 0.35], ['whoosh', S3, 0.35], ['pop', ln(40), 0.35], ['pop', ln(47), 0.3], ['pop', ln(50), 0.35], ['whoosh', S4, 0.35],
  ['pop', ln(60), 0.35], ['thud', ln(66), 0.4], ['pop', ln(73), 0.35], ['whoosh', S5, 0.4], ['pop', ln(85), 0.4], ['pop', ln(91), 0.4], ['pop', ln(105), 0.4],
  ['whoosh', S6, 0.35], ['pop', ln(122), 0.35], ['whoosh', S7, 0.35], ['pop', ln(134), 0.4], ['pop', ln(145), 0.35], ['whoosh', S8, 0.35], ['pop', ln(152), 0.35],
  ['pop', ln(157), 0.4], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C19OnePaycheck: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S2B}><Only/></Scene>
    <Scene from={S2B} to={S3}><Empty/></Scene>
    <Scene from={S3} to={S4}><Texts/></Scene>
    <Scene from={S4} to={S5}><Saved/></Scene>
    <Scene from={S5} to={S6}><Fill/></Scene>
    <Scene from={S6} to={S7}><Rehook/></Scene>
    <Scene from={S7} to={S8} keep><Fourth/></Scene>
    <Scene from={S8} to={END_C19} cut last><End/></Scene>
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
