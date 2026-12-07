// Artifact Reel 2026-12-07-c02-alignment (content-playbook concept 02, "What researchers discovered about shared money").
// Research-backed opening: Olson, Rick, Small & Finkel, "Common Cents", Journal of Consumer Research 50(4) 2023 (our S10
// study): 230 engaged or newlywed couples randomly assigned to a joint account, separate accounts or no instruction,
// followed for two years; the joint-account couples kept their relationship quality, the others showed the usual decline.
// The couple, the $100 rule, the goals and the truck are illustrative; the three-step test is the playbook's editorial tool.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_c02align.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, Formula, Strip, RowSpec, CW, SHADOW, WHITE, GREY, TopLabel,
  bounce, soft, sp, useCurrentFrame, C, fontFamily, GRID, Word, interpolate, CL} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[60, 60, '$100,'], [92, 92, '55,'], [109, 109, 'Japan'], [114, 114, 'truck.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['account!', 'fine,"', 'research', 'merge', 'still', 'happy', 'less', 'happy.', "didn't", 'Three', 'habits,', 'three', 'split.',
  'see', 'bill.', 'rule.', '$100,', 'text', 'goals.', 'Alone.', 'flip.', 'house,', 'Japan.', 'truck,', 'down', 'payment.', 'different', 'futures.',
  'Japan', 'partner.', 'tonight,']);
const {at, ln, end} = clock(RAW);
export const END_C02A = end + 60;
const S2 = at(37) - 6, S3 = at(49) - 6, S4 = at(67) - 6, S5 = at(94) - 6, S6 = at(106) - 6, S7 = at(115) - 6;
const SHEET = at(115) - 2, TAP = at(119) + 6, BACK = TAP + 24;

const TITLE = 'Money Alignment Test';
const ROWS: RowSpec[] = [
  {label: 'See every bill', value: 'Both of you, every balance'},
  {label: 'One rule', value: 'Under $100: buy. Over: text first'},
  {label: 'Top 3 goals, written alone', value: 'Then flip and compare'},
];
const fillsAt = (f: number) => [f >= ln(54) ? 1 : f >= ln(49) ? 0.6 : 0, f >= ln(64) ? 1 : f >= ln(55) ? 0.6 : 0, f >= ln(78) ? 1 : f >= ln(67) ? 0.6 : 0];
const hotAt = (f: number) => (f >= ln(67) ? 2 : f >= ln(55) ? 1 : f >= ln(49) ? 0 : -1);
const stripAt = (f: number, done?: boolean) => (done ? 'Count the goals you both wrote. Start there.'
  : f >= ln(101) ? 'Same account. 1 goal in common.' : 'Step 3 is where goals split');

const Card: React.FC<{arrive?: number; done?: boolean}> = ({arrive, done}) => {
  const f = useCurrentFrame();
  const slots = arrive === undefined || done ? undefined : [0, 1, 2].map(i => sp(f, arrive + 2 + i * 3, soft));
  return <Formula title={TITLE} rows={ROWS} fills={done ? [1, 1, 1] : fillsAt(f)} slots={slots} hot={done ? -1 : hotAt(f)} tight side="our tool · example">
    <Strip title={stripAt(f, done)} p={done ? 1 : Math.max(sp(f, S2 + 6, soft), 0)} firstOrange/>
  </Formula>;
};

const Panel: React.FC<{children: React.ReactNode; pad?: string}> = ({children, pad = '16px 28px 14px'}) => (
  <div style={{background: WHITE, borderRadius: 26, padding: pad, boxShadow: SHADOW}}>{children}</div>
);
const Line: React.FC<{t: string; v: string; p: number; orange?: boolean}> = ({t, v, p, orange}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, padding: '10px 0', borderTop: '2px solid #EEE7DF'}}>
    <span style={{fontSize: 30, fontWeight: 600, color: GREY}}>{t}</span>
    <span style={{fontSize: 36, fontWeight: 700, color: p > 0.05 ? (orange ? C.orange : C.ink) : '#B9B0A6', whiteSpace: 'nowrap',
      opacity: p > 0.05 ? Math.min(p * 1.6, 1) : 1, transform: `translateX(${p > 0.05 ? (1 - Math.min(p, 1)) * 30 : 0}px)`}}>{p > 0.05 ? v : '?'}</span>
  </div>
);

// 0-11 s: his line, then the study: merged couples stayed as happy, the others got less happy
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t="ILLUSTRATIVE COUPLE · REAL STUDY"/>
      <Say p={Math.max(sp(f, 0, bounce), 0.6)} who="him" text={'"We share one account. We\'re fine."'} y={640} size={44}/>
      <At y={830} p={Math.max(sp(f, ln(9), soft), f >= ln(9) ? 0 : 0)}><Panel>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={{fontSize: 30, fontWeight: 800, color: C.ink}}>Newlyweds, 2 years</span>
          <span style={{fontSize: 30, fontWeight: 700, color: GREY}}>randomized · 230 couples</span>
        </div>
        <Line t="Told to merge their money" v="Still as happy" p={sp(f, ln(19), bounce)}/>
        <Line t="Everyone else" v="Less happy" p={sp(f, ln(27), bounce)} orange/>
      </Panel></At>
      {f >= ln(31) && <Center y={1150}><Tag p={sp(f, ln(31), bounce)} t="One account didn't save these two" orange size={32}/></Center>}
      <Duo him={f >= ln(31) ? 'worried' : f >= ln(19) ? 'happy' : 'neutral'} her={f >= ln(31) ? 'frustrated' : f >= ln(27) ? 'confused' : 'neutral'} changedAt={f >= ln(31) ? ln(31) : ln(19)} y0={1240} h0={410}/>
    </AbsoluteFill>
  );
};
// 11-19 s: the three-habit card arrives; step 3 is where they split
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640} p={sp(f, S2 + 2, soft)}><Card arrive={S2}/></At>
      <Center y={1190}><Tag p={sp(f, S2 + 8, bounce)} t="3 habits · #3 is where goals split" size={32}/></Center>
      <Duo m={1} him="neutral" her="worried" y1={1290} h1={360}/>
    </AbsoluteFill>
  );
};
// 19-30 s: habits 1 and 2 fill in; the rule lands as it is said
const Habits: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      <At y={1190} p={sp(f, ln(55), soft)}><Panel>
        <div style={{fontSize: 30, fontWeight: 800, color: C.ink}}>Their rule</div>
        <Line t="Under $100" v="Just buy it" p={sp(f, ln(58), bounce)}/>
        <Line t="Over $100" v="Text first" p={sp(f, ln(64), bounce)}/>
      </Panel></At>
      {f < ln(55) && <Center y={1240}><Tag p={sp(f, ln(52), bounce)} t="Both of you: every bill, every balance" size={30}/></Center>}
      <Duo m={1} him="happy" her="happy" y1={1450} h1={210}/>
    </AbsoluteFill>
  );
};
// 30-44 s: each writes three goals alone, then they flip; the lists fill as they are read out
type Goal = {t: string; at: number; match?: boolean; clash?: boolean};
const HERS: Goal[] = [{t: 'A house', at: 81, clash: true}, {t: 'A rainy-day fund', at: 83}, {t: 'Japan', at: 85, match: true}];
const HIS: Goal[] = [{t: 'A new truck', at: 89, clash: true}, {t: 'Retire at 55', at: 90}, {t: 'Japan', at: 93, match: true}];
const List: React.FC<{who: string; goals: Goal[]; start: number; marks: boolean}> = ({who, goals, start, marks}) => {
  const f = useCurrentFrame();
  const flipped = f >= ln(78);
  return (
    <div style={{flex: 1, background: WHITE, borderRadius: 24, padding: '14px 20px 16px', boxShadow: SHADOW, minHeight: 300, boxSizing: 'border-box',
      transform: `rotateY(${flipped ? 0 : 0}deg)`}}>
      <div style={{fontSize: 28, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>{who}</div>
      {goals.map((g, i) => {
        const on = f >= ln(g.at), p = sp(f, ln(g.at), bounce);
        const col = marks && g.match ? C.ink : marks && g.clash ? C.orange : C.ink;
        return (
          <div key={i} style={{marginTop: 10, height: 66, borderRadius: 14, display: 'flex', alignItems: 'center', padding: '0 14px', boxSizing: 'border-box',
            background: on ? (marks && g.match ? C.ink : '#F6F2ED') : '#F6F2ED', border: marks && g.clash && on ? `3px solid ${C.orange}` : '3px solid transparent'}}>
            <span style={{fontSize: 32, fontWeight: 700, color: on ? (marks && g.match ? WHITE : col) : '#B9B0A6', opacity: on ? Math.min(p * 1.5, 1) : 1, whiteSpace: 'nowrap'}}>
              {on ? `${i + 1}. ${g.t}` : flipped ? `${i + 1}.` : start <= f ? '· · ·' : ''}</span>
          </div>);
      })}
    </div>
  );
};
const Goals: React.FC<{marks?: boolean}> = ({marks}) => (
  <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1190, display: 'flex', gap: 16}}>
    <List who="HERS" goals={HERS} start={0} marks={!!marks}/>
    <List who="HIS" goals={HIS} start={0} marks={!!marks}/>
  </div>
);
const Write: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      <div style={{position: 'absolute', inset: 0, opacity: Math.min(sp(f, S4 + 4, soft) * 1.6, 1)}}><Goals/></div>
      {f < ln(78) && f >= ln(76) && <Center y={1530}><Tag p={sp(f, ln(76), bounce)} t="Alone. No peeking." size={30}/></Center>}
    </AbsoluteFill>
  );
};
// 44-49 s: the clash: one goal in common, and his truck payment is her down payment
const Clash: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      <Goals marks/>
      <Center y={1530}><Tag p={sp(f, ln(95), bounce)} t="His truck payment is her down payment" orange size={30}/></Center>
    </AbsoluteFill>
  );
};
// 49-53 s: his answer
const Fix: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={640}><Card/></At>
      <Say p={sp(f, ln(106), bounce)} who="him" text={'"Okay. Japan first. Then we talk truck."'} y={1200} size={40}/>
      <Duo m={1} him="happy" her="happy" changedAt={ln(109)} y1={1360} h1={290}/>
    </AbsoluteFill>
  );
};
// 53 s to the end: the share sheet, then the finished card held for a screenshot
const End: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [SHEET - 4, SHEET + 6], [1, 0], CL) + interpolate(f, [BACK, BACK + 10], [0, 1], CL);
  return (
    <AbsoluteFill>
      {f >= SHEET - 4 && f < BACK + 10 && <div style={{opacity: interpolate(f, [BACK, BACK + 8], [1, 0], CL)}}>
        <ShareSheet start={SHEET} tap={TAP} title={TITLE} sub="3 steps · our tool" thumbTop="Goals" thumbBottom="match?"
          who="Your partner" whoSub="write your three tonight" initials="P" w={880}/></div>}
      <div style={{opacity: Math.min(out, 1)}}>
        <At y={640}><Card done/></At>
        <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1160, fontSize: 30, fontWeight: 600, color: GREY, lineHeight: 1.25}}>
          Study: couples given a joint account stayed as happy for 2 years (230 couples, randomized). The 3 habits are our tool.</div>
        <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1305, display: 'flex', gap: 16}}>
          {['HERS', 'HIS'].map(who => (
            <div key={who} style={{flex: 1, background: WHITE, borderRadius: 22, padding: '12px 18px 14px', boxShadow: SHADOW}}>
              <div style={{fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>{who} TOP 3</div>
              {[1, 2, 3].map(n => <div key={n} style={{marginTop: 8, height: 54, borderRadius: 12, background: '#F6F2ED', display: 'flex', alignItems: 'center',
                padding: '0 14px', fontSize: 30, fontWeight: 700, color: '#B9B0A6'}}>{n}.</div>)}
            </div>))}
        </div>
        <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1605, textAlign: 'center', fontSize: 30, fontWeight: 600, color: GREY}}>
          Olson, Rick, Small & Finkel, J. Consumer Research 2023</div>
      </div>
    </AbsoluteFill>
  );
};
const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['whoosh', ln(9), 0.35], ['pop', ln(19), 0.35], ['thud', ln(27), 0.4], ['whoosh', S2, 0.4], ['pop', ln(33), 0.35], ['pop', ln(43), 0.3],
  ['pop', ln(54), 0.35], ['whoosh', ln(55), 0.3], ['pop', ln(58), 0.35], ['pop', ln(64), 0.35], ['whoosh', S4, 0.35], ['pop', ln(76), 0.3], ['whoosh', ln(78), 0.4],
  ['pop', ln(81), 0.3], ['pop', ln(83), 0.3], ['pop', ln(85), 0.35], ['pop', ln(89), 0.3], ['pop', ln(90), 0.3], ['pop', ln(93), 0.35], ['thud', ln(95), 0.45],
  ['pop', ln(101), 0.35], ['pop', ln(106), 0.3], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C02Alignment: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} keep><Steps/></Scene>
    <Scene from={S3} to={S4} keep cut><Habits/></Scene>
    <Scene from={S4} to={S5} keep cut><Write/></Scene>
    <Scene from={S5} to={S6} keep cut><Clash/></Scene>
    <Scene from={S6} to={S7} keep cut><Fix/></Scene>
    <Scene from={S7} to={END_C02A} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c02align.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const C02ACover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 64, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>"We share one account.</div><div>We're fine."</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 470, display: 'flex', gap: 16}}>
      {[['HERS', ['A house', 'A rainy-day fund', 'Japan']], ['HIS', ['A new truck', 'Retire at 55', 'Japan']]].map(([who, gs]) => (
        <div key={who as string} style={{flex: 1, background: WHITE, borderRadius: 24, padding: '14px 20px 16px', boxShadow: SHADOW}}>
          <div style={{fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>{who} TOP 3</div>
          {(gs as string[]).map((g, i) => (
            <div key={g} style={{marginTop: 10, height: 70, borderRadius: 14, display: 'flex', alignItems: 'center', padding: '0 14px', boxSizing: 'border-box',
              background: i === 2 ? C.ink : '#F6F2ED', border: i === 0 ? `3px solid ${C.orange}` : '3px solid transparent'}}>
              <span style={{fontSize: 34, fontWeight: 700, color: i === 2 ? WHITE : i === 0 ? C.orange : C.ink, whiteSpace: 'nowrap'}}>{i + 1}. {g}</span>
            </div>))}
        </div>))}
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 850, textAlign: 'center'}}>
      <span style={{display: 'inline-block', background: C.orange, color: WHITE, fontSize: 40, fontWeight: 800, borderRadius: 999, padding: '10px 30px'}}>1 goal in common</span>
    </div>
    <Duo m={1} him="confused" her="frustrated" y1={960} h1={640}/>
  </AbsoluteFill>
);
