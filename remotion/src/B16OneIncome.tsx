// Artifact Reel 2026-12-02-b-one-income (content-playbook concept 16, "The One-Income Stress Test"), calc, illustrative:
// $6,000 + $5,000 = $11,000 take-home; essentials $9,000; on one income alone they are $3,000 / $4,000 short a month;
// the bigger gap x 6 = $24,000. Six months is a common rule of thumb (our assumption), before any unemployment
// benefits. Story: four months out of work uses $16,000 of the $24,000 ($8,000 left).
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Frost, Headline} from './reelkit';
import wordsJson from './words_b16.json';
import {makeWords, makeLines, makeHL, clock, Duo, Say, Scene, Tag, Center, At, Formula, Strip, RowSpec, Stat, CW, SHADOW, WHITE, GREY, TopLabel, usd,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[3, 4, '$6,000'], [10, 10, '$5,000.'], [24, 24, '$9,000.'], [25, 26, '$2,000'], [45, 46, '$6,000'], [50, 51, '$3,000'],
  [57, 57, '$5,000,'], [58, 59, '$4,000'], [86, 87, '$24,000.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$6,000', '$5,000.', '$9,000.', '$2,000', 'safe.', 'loses', 'job?', '$3,000', '$4,000', 'both.', 'bigger', 'six.', '$24,000.', 'cut.',
  'miss', 'bill.', 'alone.', 'house']);
const {at, ln, end} = clock(RAW);
export const END_B16 = end + 96;
const S2 = at(25) - 6, S3 = at(30) - 6, S4 = at(43) - 6, S5 = at(61) - 6, S6 = at(75) - 6, S7 = at(94) - 6, S8 = at(115) - 6;

const ROWS: RowSpec[] = [
  {label: 'Add both take-home pays', value: '$11,000 a month', sub: 'his $6,000 · her $5,000'},
  {label: 'Take out the essentials', value: '$9,000 a month', sub: 'mortgage, daycare, food, car'},
  {label: 'Test each income alone', value: '$3,000 / $4,000 short', sub: 'a month, on his pay / on her pay'},
  {label: 'Bigger gap, times six', value: '$24,000 cushion', sub: '$4,000 a month × 6 months (a rule of thumb)'},
];
const TITLE = 'The One-Income Test';
const LABEL = 'ILLUSTRATIVE · TAKE-HOME PAY';

// a simple house drawn in brand colours (no emoji): the new house and its monthly cost
const House: React.FC<{p: number; cost: number}> = ({p, cost}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 26, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW,
    opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 30}px)`}}>
    <svg width={110} height={100} viewBox="0 0 110 100">
      <path d="M8 48 L55 8 L102 48" fill="none" stroke={C.ink} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round"/>
      <rect x={20} y={46} width={70} height={48} rx={6} fill={C.ink}/>
      <rect x={46} y={64} width={18} height={30} rx={3} fill={C.orange}/>
    </svg>
    <div style={{flex: 1}}>
      <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>The bigger house · about to sign</div>
      <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1, color: C.orange, opacity: cost}}>Life costs $9,000 a month</div>
    </div>
  </div>
);

// 0-9 s: both of them, both paychecks, the house they are about to sign for
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t={LABEL}/>
      <At y={640}><div style={{display: 'flex', gap: 24}}>
        <div style={{flex: 1, opacity: Math.min(sp(f, -6, bounce) * 1.6, 1)}}><Stat label="He brings home" value="$6,000" sub="a month"/></div>
        <div style={{flex: 1, opacity: Math.min(sp(f, -4, bounce) * 1.6, 1)}}><Stat label="She brings home" value={f >= ln(10) ? '$5,000' : '…'} sub="a month"/></div>
      </div></At>
      <At y={890} p={sp(f, -2, soft)}><House p={1} cost={interpolate(f, [ln(24), ln(24) + 6], [0, 1], CL)}/></At>
      <Duo him="happy" her="happy" y0={1120} h0={480}/>
    </AbsoluteFill>
  );
};
// 9-12 s: the card starts. Steps 1 and 2 are already done: $11,000 in, $9,000 out, $2,000 spare
const Spare: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t={LABEL}/>
      <At y={640} p={sp(f, S2 + 2, soft)}><Formula title={TITLE} rows={ROWS} tight fills={[1, 1, 0, 0]} hot={1}
        hints={[undefined, undefined, undefined, 'the cushion']} hintO={[0, 0, 0, 1]}>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 14}}><Tag p={sp(f, ln(25), bounce)} t="$2,000 spare. Looks safe." size={34}/></div>
      </Formula></At>
      <Duo him="happy" her="happy" y0={1330} h0={300}/>
    </AbsoluteFill>
  );
};
// 12-17 s: her question
const Question: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t={LABEL}/>
      <At y={660}><House p={1} cost={1}/></At>
      <Say p={sp(f, ln(35), bounce)} who="her" text="“What if one of us loses a job?”" y={860}/>
      <Duo him={f >= ln(40) ? 'worried' : 'neutral'} her="worried" changedAt={ln(40)} y0={1080} h0={520}/>
    </AbsoluteFill>
  );
};
// 17-26 s: step 3. Each income alone against the $9,000
const Alone: React.FC = () => {
  const f = useCurrentFrame();
  const bar = (who: string, pay: number, p: number, gap: number) => (
    <div style={{marginTop: 18}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <span style={{fontSize: 32, fontWeight: 600, color: GREY}}>{who}: {usd(pay)}</span>
        <span style={{fontSize: 48, fontWeight: 700, color: C.orange, letterSpacing: -1, opacity: Math.min(gap * 1.6, 1)}}>{usd(9000 - pay)} short</span>
      </div>
      <div style={{position: 'relative', height: 40, marginTop: 8, borderRadius: 12, background: '#F6F2ED', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(pay / 9000) * 100 * Math.min(p, 1)}%`, background: C.ink, borderRadius: 10}}/>
        <div style={{position: 'absolute', left: `${(pay / 9000) * 100}%`, right: 0, top: 0, bottom: 0, background: C.orange, opacity: Math.min(gap, 1) * 0.85}}/>
      </div>
    </div>
  );
  return (
    <AbsoluteFill>
      <TopLabel t={LABEL}/>
      <At y={640}><div style={{background: WHITE, borderRadius: 28, padding: '26px 30px 30px', boxShadow: SHADOW}}>
        <div style={{fontSize: 42, fontWeight: 800, color: C.ink, letterSpacing: -0.8}}>Step 3: each income alone</div>
        <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 4}}>Bar = the $9,000 a month they need</div>
        {bar('On his pay alone', 6000, sp(f, ln(43), soft), sp(f, ln(50), bounce))}
        {bar('On her pay alone', 5000, sp(f, ln(55), soft), sp(f, ln(58), bounce))}
      </div></At>
      <Duo him="worried" her="worried" y0={1180} h0={420}/>
    </AbsoluteFill>
  );
};
// 26-31 s: the problem with two incomes
const Problem: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t={LABEL}/>
      <At y={660}><House p={1} cost={1}/></At>
      <Center y={880}><Tag p={sp(f, ln(71), bounce)} t="A life that needs both incomes" orange/></Center>
      <Duo him="confused" her="worried" y0={1040} h0={540}/>
    </AbsoluteFill>
  );
};
// 31-40 s: step 4, the number
const Cushion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TopLabel t={LABEL}/>
      <At y={640}><Formula title={TITLE} rows={ROWS} tight fills={[1, 1, 1, f >= ln(86) ? 1 : f >= ln(80) ? 0.6 : 0]} hot={3}/></At>
      <Center y={1300}><Tag p={sp(f, ln(88), bounce)} t="They wait, and save it first" size={34}/></Center>
      <Duo him="neutral" her={f >= ln(86) ? 'happy' : 'neutral'} changedAt={ln(86)} y0={1390} h0={260}/>
    </AbsoluteFill>
  );
};
// 40-47 s: March. His team is cut; the cushion pays four months of the gap
const March: React.FC = () => {
  const f = useCurrentFrame();
  const months = ['Mar', 'Apr', 'May', 'Jun'];
  const ts = [ln(95), ln(102), ln(102) + 8, ln(102) + 16];
  const used = ts.filter(t => f >= t).length;
  return (
    <AbsoluteFill>
      <TopLabel t={LABEL}/>
      <At y={640}><div style={{background: WHITE, borderRadius: 28, padding: '26px 30px', boxShadow: SHADOW}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <span style={{fontSize: 32, fontWeight: 700, color: GREY}}>Cushion</span>
          <span style={{fontSize: 72, fontWeight: 700, letterSpacing: -1.5, color: C.ink}}>{usd(24000 - used * 4000)}</span>
        </div>
        <div style={{fontSize: 30, fontWeight: 600, color: C.orange, opacity: Math.min(sp(f, ln(99), soft) * 1.6, 1)}}>His team is cut · living on her $5,000</div>
        <div style={{fontSize: 30, fontWeight: 600, color: C.ink, opacity: Math.min(sp(f, ln(109), soft) * 1.6, 1)}}>$16,000 used · $8,000 still there</div>
        <div style={{display: 'flex', gap: 14, marginTop: 18}}>
          {months.map((m, i) => { const p = sp(f, ts[i], bounce); return (
            <div key={m} style={{flex: 1, borderRadius: 18, background: '#F6F2ED', padding: '12px 0', textAlign: 'center', opacity: Math.min(p * 1.6, 1),
              transform: `scale(${0.8 + 0.2 * Math.min(p, 1.05)})`}}>
              <div style={{fontSize: 30, fontWeight: 700, color: C.ink}}>{m}</div>
              <div style={{fontSize: 30, fontWeight: 600, color: C.orange}}>−$4,000</div>
            </div>); })}
        </div>
      </div></At>
      <Center y={1080}><Tag p={sp(f, ln(109), bounce)} t="Every bill paid" orange/></Center>
      <Duo him={f >= ln(109) ? 'happy' : 'sad'} her={f >= ln(109) ? 'happy' : 'worried'} changedAt={f >= ln(109) ? ln(109) : ln(99)} y0={1200} h0={420}/>
    </AbsoluteFill>
  );
};
// 47 s to the end: the finished test, each step lit as it is said, then held for a screenshot
const End: React.FC = () => {
  const f = useCurrentFrame();
  const hot = f >= ln(126) ? 3 : f >= ln(122) ? 2 : f >= ln(118) ? 1 : 0;
  return (
    <AbsoluteFill>
      <At y={600}><Formula title={TITLE} rows={ROWS} tight fills={[1, 1, 1, 1]} hot={f >= ln(130) ? -1 : hot} side="your numbers">
        <Strip title="Run it before a bigger house or another car." p={sp(f, ln(130), soft)}/>
      </Formula></At>
      <Center y={1420}><Tag p={sp(f, ln(130), bounce)} t="Send this to whoever you'd buy the house with" orange size={34}/></Center>
      <Center y={1520}><div style={{fontSize: 26, fontWeight: 600, color: GREY, textAlign: 'center', opacity: Math.min(sp(f, ln(134), soft) * 1.6, 1)}}>
        Illustrative · six months is a rule of thumb, before any unemployment pay</div></Center>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(7), 0.35], ['whoosh', ln(11), 0.3], ['thud', ln(24), 0.4], ['whoosh', S2, 0.35], ['pop', ln(25), 0.35], ['whoosh', S3, 0.35],
  ['pop', ln(35), 0.35], ['whoosh', S4, 0.35], ['thud', ln(50), 0.4], ['thud', ln(58), 0.4], ['whoosh', S5, 0.35], ['pop', ln(71), 0.35],
  ['whoosh', S6, 0.35], ['pop', ln(86), 0.45], ['whoosh', S7, 0.35], ['thud', ln(99), 0.4], ['pop', ln(109), 0.45], ['whoosh', S8, 0.35],
  ['pop', ln(118), 0.3], ['pop', ln(122), 0.3], ['pop', ln(126), 0.3], ['pop', ln(130), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const B16OneIncome: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Spare/></Scene>
    <Scene from={S3} to={S4}><Question/></Scene>
    <Scene from={S4} to={S5}><Alone/></Scene>
    <Scene from={S5} to={S6}><Problem/></Scene>
    <Scene from={S6} to={S7}><Cushion/></Scene>
    <Scene from={S7} to={S8}><March/></Scene>
    <Scene from={S8} to={END_B16} last><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('b16.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const B16Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Two paychecks. One house.</div><div>What if one <span style={{color: C.orange}}>stops</span>?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 520, display: 'flex', gap: 24}}>
      <Stat label="He brings home" value="$6,000" sub="a month"/><Stat label="She brings home" value="$5,000" sub="a month"/>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 770}}><House p={1} cost={1}/></div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 960, display: 'flex', justifyContent: 'center'}}>
      <span style={{fontSize: 40, fontWeight: 700, color: WHITE, background: C.ink, borderRadius: 999, padding: '12px 30px'}}>The number to know first: <span style={{color: C.orange}}>$24,000</span></span></div>
    <div style={{position: 'absolute', left: GRID.l, top: 1050, fontSize: 26, fontWeight: 700, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
    <Duo him="worried" her="worried" y0={1100} h0={480}/>
  </AbsoluteFill>
);
