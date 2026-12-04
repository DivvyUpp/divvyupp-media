// D-series (2026-12-02): five 30-second couples-tension Reels in the C02 mold, built on the Mirror Principle
// (mirror moment -> worst-to-best ranking -> #1 reveal -> end-card artifact -> send ask). Scripts approved by Srini 2026-12-02.
// "3 ways ..." is on screen only, never spoken (Srini: protect the first 8 seconds). All numbers are illustrative; the ranking is ours.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline} from './reelkit';
import d01 from './words_d01.json';
import d02 from './words_d02.json';
import d03 from './words_d03.json';
import d04 from './words_d04.json';
import d05 from './words_d05.json';
import p01 from './words_p01.json';
import f01 from './words_f01.json';
import {makeWords, makeLines, makeHL, clock, Duo, Pair, Say, Scene, Tag, Center, At, CW, SHADOW, WHITE, GREY, DIV, SOFT,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

type Chip = {t: string; at: number; orange?: boolean; under?: 'him' | 'her'};
type Bubble = {who: 'him' | 'her'; text: string; at: number};
export type RankSpec = {label: string; twist: string; twistAt: number; him: Mood; her: Mood};
type Tile = {label: string; value: string; at: number; orange?: boolean};
export type DCfg = {
  raw: Word[]; audio: string; spans: [number, number, string][]; hl: string[];
  title: string;                       // card title, e.g. "3 ways to handle fun money"
  hook: {bubbles?: Bubble[]; chips?: Chip[]; statement?: {label: string; value: string; at: number}; him: Mood; her: Mood; turnAt?: number; him2?: Mood; her2?: Mood};
  n3: number; n2: number; n1: number;  // word index of "Number" for each rank
  send: number;                        // word index of "Send"
  ranks: [RankSpec, RankSpec, RankSpec];  // #1, #2, #3
  tiles: Tile[];
  line?: {a: string; b: string; at: number; at2: number};  // optional closing line before the send ask
  rule: string[];                      // end-card artifact, one line per entry
  sendTag: string;
  headSize?: number;                   // smaller headline when an opening line would wrap to three lines
};

const stripQ = (W: Word[]) => W.map(w => ({...w, w: w.w.replace(/["“”]/g, '')}));
const hw = (h: number) => h * 600 / 810;
const Under: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => (
  <div style={{position: 'absolute', top: y, left: x - 230, width: 460, display: 'flex', justifyContent: 'center'}}>{children}</div>
);

// ---------------- the ranking card: worst at the bottom, filled bottom-up ----------------
export const Ranking: React.FC<{title: string; ranks: RankSpec[]; shown: number[]; twists: number[]; hot?: number; slots?: number[]}> = ({title, ranks, shown, twists, hot = -1, slots = [1, 1, 1]}) => (
  <Box w={CW} style={{padding: '22px 26px 14px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2}}>
      <div/>
      <div style={{fontSize: 24, fontWeight: 700, color: GREY, whiteSpace: 'nowrap'}}>our ranking</div>
    </div>
    {ranks.map((r, i) => {
      const n = i + 1, on = shown[i] ?? 0, tw = twists[i] ?? 0, s = Math.min(slots[i] ?? 1, 1);
      return (
        <div key={n} style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 20, padding: '12px 0', minHeight: 100, boxSizing: 'border-box',
          borderTop: i ? `2px solid ${DIV}` : 'none', opacity: s, transform: `translateX(${(1 - s) * 50}px)`}}>
          {hot === i && <div style={{position: 'absolute', left: -26, top: 10, bottom: 10, width: 6, borderRadius: 3, background: C.orange}}/>}
          <div style={{width: 52, height: 52, borderRadius: 26, flexShrink: 0, background: on ? (n === 1 ? C.orange : C.ink) : WHITE, color: on ? WHITE : SOFT,
            border: on ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
          <div style={{flex: 1, minWidth: 0}}>
            {on ? <>
              <div style={{fontSize: 36, fontWeight: 700, color: C.ink, letterSpacing: -0.6, lineHeight: 1.15}}>{r.label}
                {n === 3 && <span style={{marginLeft: 14, fontSize: 22, fontWeight: 700, color: WHITE, background: C.ink, borderRadius: 999, padding: '3px 14px', verticalAlign: 'middle'}}>worst</span>}</div>
              <div style={{fontSize: 28, fontWeight: 600, color: n === 1 ? C.orange : GREY, opacity: Math.min(tw * 1.6, 1), minHeight: 34}}>{r.twist}</div>
            </> : <div style={{fontSize: 34, fontWeight: 600, color: SOFT}}>?</div>}
          </div>
        </div>
      );
    })}
  </Box>
);

const TileBox: React.FC<{p: number; t: Tile}> = ({p, t}) => (
  <div style={{flex: 1, minWidth: 0, background: WHITE, borderRadius: 24, padding: '14px 20px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <div style={{fontSize: 25, fontWeight: 600, color: GREY, whiteSpace: 'nowrap'}}>{t.label}</div>
    <div style={{fontSize: 46, fontWeight: 700, letterSpacing: -1.2, color: t.orange ? C.orange : C.ink, whiteSpace: 'nowrap'}}>{t.value}</div>
  </div>
);

export const makeD = (cfg: DCfg) => {
  const RAW = cfg.raw;
  const W = stripQ(makeWords(RAW, cfg.spans));
  const GROUPS = makeLines(W), HL = makeHL(W, cfg.hl);
  const {at, ln, end} = clock(RAW);
  const END = end + 15;
  const S3 = at(cfg.n3) - 6, S2 = at(cfg.n2) - 6, S1 = at(cfg.n1) - 6, SE = at(cfg.send) - 6;
  const R = cfg.ranks;
  const hook = cfg.hook;

  const Hook: React.FC = () => {
    const f = useCurrentFrame();
    const turned = hook.turnAt !== undefined && f >= ln(hook.turnAt);
    return (
      <AbsoluteFill>
        {hook.statement && (
          <At y={740} p={sp(f, ln(hook.statement.at), soft)}><Box w={CW} style={{padding: '18px 26px'}}>
            <div style={{fontSize: 24, fontWeight: 700, color: GREY, letterSpacing: 1}}>BANK STATEMENT</div>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4}}>
              <span style={{fontSize: 36, fontWeight: 700, color: C.ink}}>{hook.statement.label}</span>
              <span style={{fontSize: 48, fontWeight: 700, color: C.orange, letterSpacing: -1}}>{hook.statement.value}</span></div>
          </Box></At>
        )}
        {(hook.bubbles ?? []).map((b, i) => <Say key={i} p={sp(f, ln(b.at), bounce)} who={b.who} text={b.text} y={730 + i * 120} size={40}/>)}
        <Float amp={5} period={80}><Duo him={turned && hook.him2 ? hook.him2 : hook.him} her={turned && hook.her2 ? hook.her2 : hook.her}
          changedAt={hook.turnAt !== undefined ? ln(hook.turnAt) : undefined} y0={980} h0={400}/></Float>
        {(hook.chips ?? []).map((c, i) => {
          const p = c.at < 0 ? 1 : sp(f, ln(c.at), bounce);  // at < 0: on screen from frame 0
          if (!c.under) return <Center key={i} y={(hook.chips ?? []).some(x => x.under) ? 1490 : 1410}><Tag p={p} t={c.t} orange={c.orange} size={34}/></Center>;
          const x = c.under === 'him' ? 540 - 40 - hw(400) / 2 : 540 + 40 + hw(400) / 2;
          return <Under key={i} x={x} y={1400}><Tag p={p} t={c.t} orange={c.orange} size={32}/></Under>;
        })}
      </AbsoluteFill>
    );
  };

  // one scene per rank; the card keeps its place, so scenes hand over without a fade (keep/cut)
  const RankScene: React.FC<{idx: number}> = ({idx}) => {
    const f = useCurrentFrame();
    const starts = [cfg.n1, cfg.n2, cfg.n3];
    const shown = [0, 1, 2].map(i => (f >= ln(starts[i]) ? 1 : 0));
    const twists = [0, 1, 2].map(i => sp(f, ln(R[i].twistAt), soft));
    const slots = idx === 2 ? [0, 1, 2].map(i => sp(f, S3 + 2 + (2 - i) * 4, soft)) : [1, 1, 1];
    const r = R[idx];
    return (
      <AbsoluteFill>
        <At y={650}><Ranking title={cfg.title} ranks={R} shown={shown} twists={twists} hot={idx} slots={slots}/></At>
        {idx > 0 && <Center y={1080}><Tag p={sp(f, (idx === 2 ? S3 : S2) + 10, bounce)} t="#1 is the one nobody tries" orange size={32}/></Center>}
        {idx === 0 && (
          <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1070, display: 'flex', gap: 16}}>
            {cfg.tiles.map((t, i) => <TileBox key={i} p={sp(f, ln(t.at), bounce)} t={t}/>)}
          </div>
        )}
        {idx === 0 && cfg.line && (
          <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1220, display: 'flex', justifyContent: 'center', gap: 14}}>
            <Tag p={sp(f, ln(cfg.line.at), bounce)} t={cfg.line.a} size={30}/>{cfg.line.b && <Tag p={sp(f, ln(cfg.line.at2), bounce)} t={cfg.line.b} orange size={30}/>}
          </div>
        )}
        <Pair y={1320} h={330} him={r.him} her={r.her} from={(idx === 2 ? S3 : idx === 1 ? S2 : S1) + 2}/>
      </AbsoluteFill>
    );
  };

  // the artifact: the #1 rule, held for a screenshot, plus the one ask
  const End: React.FC = () => {
    const f = useCurrentFrame();
    return (
      <AbsoluteFill>
        <At y={630} p={sp(f, SE + 2, soft)}><Box w={CW} style={{padding: '26px 30px 28px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12}}>
            <div style={{width: 52, height: 52, borderRadius: 26, background: C.orange, color: WHITE, fontSize: 28, fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center'}}>1</div>
            <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>{cfg.title.replace(/^3 ways to /, 'How to ')}</div>
          </div>
          {cfg.rule.map((l, i) => <div key={i} style={{fontSize: 56, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1.4, color: i === cfg.rule.length - 1 ? C.orange : C.ink}}>{l}</div>)}
        </Box></At>
        <Center y={1150}><Tag p={sp(f, ln(cfg.send), bounce)} t={cfg.sendTag} size={36}/></Center>
        <Pair y={1320} h={330} him="happy" her="happy" from={SE + 4}/>
      </AbsoluteFill>
    );
  };

  // the list title stays pinned above the card from the first second until the end card (Srini 2026-12-02)
  const Label: React.FC = () => {
    const f = useCurrentFrame();
    return <div style={{opacity: interpolate(f, [SE - 2, SE + 6], [1, 0], CL)}}>
      <Center y={556}><Tag p={sp(f, 4, bounce)} t={`${cfg.title} · worst → best`} size={34}/></Center></div>;
  };

  const sfx: [string, number, number][] = ([
    ['pop', 24, 0.3],
    ...(hook.bubbles ?? []).map(b => ['pop', ln(b.at), 0.3]), ...(hook.chips ?? []).filter(c => c.at >= 0).map(c => ['pop', ln(c.at), 0.3]),
    ...(hook.statement ? [['thud', ln(hook.statement.at), 0.45]] : []),
    ['whoosh', S3, 0.45], ['thud', ln(cfg.n3), 0.4], ['pop', ln(R[2].twistAt), 0.3],
    ['whoosh', S2, 0.35], ['pop', ln(cfg.n2), 0.3], ['thud', ln(R[1].twistAt), 0.4],
    ['whoosh', S1, 0.35], ['pop', ln(cfg.n1), 0.35], ...cfg.tiles.map(t => ['pop', ln(t.at), 0.3]),
    ['whoosh', SE, 0.4], ['pop', ln(cfg.send), 0.35],
  ] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, Math.max(0, fr), v]);

  const Reel: React.FC = () => (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <Scene from={0} to={S3} first><Hook/></Scene>
      <Scene from={S3} to={S2} keep><RankScene idx={2}/></Scene>
      <Scene from={S2} to={S1} keep cut><RankScene idx={1}/></Scene>
      <Scene from={S1} to={SE} cut><RankScene idx={0}/></Scene>
      <Scene from={SE} to={END} last><End/></Scene>
      <Frost/>
      <Headline W={W} groups={GROUPS} hl={HL} size={cfg.headSize}/>
      <Label/>
      <Audio src={staticFile(cfg.audio)}/>
      {sfx.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
    </AbsoluteFill>
  );

  const Cover: React.FC = () => (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 76, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink, padding: '0 70px', boxSizing: 'border-box'}}>
        {cfg.title}.<br/><span style={{color: C.orange}}>Worst to best.</span>
      </div>
      <At y={560}><Ranking title={cfg.title} ranks={R} shown={[0, 1, 1]} twists={[0, 1, 1]}/></At>
      <Pair y={1130} h={500} him={R[2].him} her={R[2].her}/>
    </AbsoluteFill>
  );
  return {Reel, Cover, END};
};

// ---------------- the five Reels ----------------
// D01: $9,000 take-home; bills + savings $8,000; $1,000 fun money split $500 each.
export const D01 = makeD({
  raw: d01 as Word[], audio: 'd01.wav', title: '3 ways to handle fun money',
  spans: [[11, 11, '$100'], [42, 43, '$9,000'], [49, 49, '$8,000.'], [50, 51, '$500']],
  hl: ['paycheck', 'baby.', '$100', 'first.', 'worst:', 'every', 'allowance.', 'his', 'equal', '$9,000', '$8,000.', '$500', 'nobody', 'too.', 'home.'],
  hook: {bubbles: [{who: 'her', text: '“Is it okay if I get this jacket?”', at: 13}], chips: [{t: '$0 paycheck since the baby', at: 4, orange: true, under: 'her'}],
    him: 'neutral', her: 'worried'},
  n3: 18, n2: 26, n1: 37, send: 64,
  ranks: [
    {label: 'Equal fun money', twist: '$500 each · nobody asks', twistAt: 50, him: 'happy', her: 'happy'},
    {label: 'He gives her an allowance', twist: "It's still his money", twistAt: 33, him: 'neutral', her: 'confused'},
    {label: 'She asks every time', twist: 'Every jacket needs a yes', twistAt: 22, him: 'neutral', her: 'sad'},
  ],
  tiles: [{label: 'Take-home', value: '$9,000', at: 42}, {label: 'Bills + savings', value: '$8,000', at: 49}, {label: 'Fun money', value: '$500 each', at: 50, orange: true}],
  line: {a: 'Her work at home', b: 'earned it too', at: 56, at2: 60},
  rule: ['One paycheck.', 'Equal fun money.', 'Nobody asks.'], sendTag: 'Send this to whoever stays home',
});
// D02: mortgage $2,400 (half = $1,200); condo would rent for $2,000; he pays half the rent ($1,000), she pays the other $1,400 and keeps the equity.
export const D02 = makeD({
  raw: d02 as Word[], audio: 'd02.wav', title: '3 ways to split her condo',
  spans: [[10, 11, '$1,200.'], [56, 57, '$2,000,'], [61, 62, '$1,000.']],
  hl: ['condo.', 'mortgage.', '$1,200.', 'place?', 'worst:', 'equity,', 'his', 'nothing.', 'resents', 'rent', '$2,000,', '$1,000.', 'equity.', 'in.'],
  hook: {bubbles: [{who: 'her', text: '“Half the mortgage. $1,200.”', at: 5}, {who: 'him', text: '“So I’m paying off your place?”', at: 12}],
    chips: [{t: 'Her condo · mortgage $2,400', at: 2}], him: 'neutral', her: 'neutral', turnAt: 12, him2: 'confused'},
  n3: 20, n2: 33, n1: 43, send: 67,
  ranks: [
    {label: 'He pays half the rent', twist: 'She keeps the equity', twistAt: 63, him: 'happy', her: 'happy'},
    {label: 'He pays nothing', twist: 'She resents it by spring', twistAt: 38, him: 'happy', her: 'frustrated'},
    {label: 'He pays half the mortgage', twist: 'Her equity, his money', twistAt: 29, him: 'frustrated', her: 'neutral'},
  ],
  tiles: [{label: 'Rents for', value: '$2,000', at: 56}, {label: 'He pays', value: '$1,000', at: 61, orange: true}, {label: 'She pays', value: '$1,400', at: 63}],
  rule: ['Moving in?', 'Pay half the rent,', 'not half the mortgage.'], sendTag: "Send this to whoever's moving in",
});
// D03: $800 a month to his parents, found on the statement.
export const D03 = makeD({
  raw: d03 as Word[], audio: 'd03.wav', title: '3 ways to handle family money',
  spans: [[7, 8, '$800']],
  hl: ['statement.', '$800', 'parents.', 'never', 'worst:', 'quietly.', 'stop', 'walked', 'together.', 'bill,', 'rent.', 'fine.', "isn't."],
  hook: {statement: {label: 'Transfer · Mom & Dad', value: '−$800', at: 7}, chips: [{t: 'Every month', at: 9, under: 'her', orange: true}, {t: 'Never mentioned it', at: 15, under: 'him'}],
    him: 'neutral', her: 'worried', turnAt: 14, him2: 'worried'},
  n3: 18, n2: 26, n1: 38, send: 63,
  ranks: [
    {label: 'Agree the number together', twist: 'A bill, like rent', twistAt: 45, him: 'happy', her: 'happy'},
    {label: 'Stop sending it', twist: 'The son who walked away', twistAt: 31, him: 'sad', her: 'neutral'},
    {label: 'Keep sending it quietly', twist: 'Until the next statement', twistAt: 22, him: 'neutral', her: 'frustrated'},
  ],
  tiles: [{label: 'Family', value: '$800', at: 40, orange: true}, {label: 'Listed as', value: 'a bill', at: 45}, {label: 'Then', value: 'split', at: 52}],
  line: {a: 'Helping family is fine', b: "Hiding it isn't", at: 56, at2: 60},
  rule: ['Family support', 'is a bill.', 'Agree it together.'], sendTag: 'Send this to your partner',
});
// D04: $30,000 student loans, $400 a month; split by income (he earns 2x): $266.67 / $133.33, shown as $267 / $133.
export const D04 = makeD({
  raw: d04 as Word[], audio: 'd04.wav', title: '3 ways to handle her loans',
  spans: [[2, 3, '$30,000'], [24, 25, '$400'], [58, 58, '$267.'], [61, 61, '$133.']],
  hl: ['$30,000', 'loans', 'problem.', 'worst:', 'alone.', '$400', "can't", 'all.', 'owes', 'household', 'twice', '$267.', '$133.', 'whose'],
  hook: {bubbles: [{who: 'him', text: '“Your debt, your problem.”', at: 10}], chips: [{t: '$30,000 student loans', at: 2, orange: true, under: 'her'}],
    him: 'neutral', her: 'neutral', turnAt: 10, him2: 'frustrated', her2: 'sad'},
  n3: 16, n2: 32, n1: 42, send: 62,
  ranks: [
    {label: 'A household bill, by income', twist: 'He pays 2/3 · she pays 1/3', twistAt: 51, him: 'happy', her: 'happy'},
    {label: 'He pays it all', twist: 'Now she owes him', twistAt: 38, him: 'neutral', her: 'worried'},
    {label: 'She pays it alone', twist: "$400 a month · she can't save", twistAt: 24, him: 'neutral', her: 'sad'},
  ],
  tiles: [{label: 'Payment', value: '$400', at: 46}, {label: 'He pays', value: '$267', at: 56}, {label: 'She pays', value: '$133', at: 59, orange: true}],
  rule: ['Married debt is', 'a household bill.', 'Split it by income.'], sendTag: 'Send this to your partner', headSize: 60,
});
// D05: she spent $900; he thought $300; #1: one $800 number, $400 each.
export const D05 = makeD({
  raw: d05 as Word[], audio: 'd05.wav', title: '3 ways to set a gift budget',
  spans: [[4, 5, '$900'], [13, 14, '$300.'], [52, 53, '$800.'], [54, 55, '$400']],
  hl: ['December.', '$900', '$300.', 'number.', 'worst:', 'joint', 'own', 'bigger.', 'tonight.', '$800.', '$400', 'gone.'],
  hook: {chips: [{t: '$900 spent', at: 4, orange: true, under: 'her'}, {t: '“We said $300”', at: 8, under: 'him'}, {t: 'Nobody said a number', at: 15}],
    him: 'neutral', her: 'happy', turnAt: 8, him2: 'frustrated', her2: 'confused'},
  n3: 20, n2: 31, n1: 45, send: 63,
  ranks: [
    {label: 'One number, set tonight', twist: '$400 each · gone is gone', twistAt: 54, him: 'happy', her: 'happy'},
    {label: 'Each pays for their own family', twist: 'His family is bigger', twistAt: 41, him: 'worried', her: 'neutral'},
    {label: 'Both buy from the joint account', twist: 'Nobody sees the total', twistAt: 24, him: 'frustrated', her: 'neutral'},
  ],
  tiles: [{label: 'Gift budget', value: '$800', at: 52}, {label: 'Hers', value: '$400', at: 54, orange: true}, {label: 'His', value: '$400', at: 54, orange: true}],
  rule: ['One gift number.', 'Half each.', 'Gone is gone.'], sendTag: 'Send this to your partner',
});
// P01 (2026-12-03, backlog #1): the mold on a parent dilemma. Maya's party $600; #1 = $800 a year per kid, each kid chooses.
export const P01 = makeD({
  raw: p01 as Word[], audio: 'p01.wav', title: '3 ways to handle birthday money',
  spans: [[3, 5, '$600.'], [11, 12, '$600'], [55, 56, '$800']],
  hl: ['$600.', 'Dad', 'yes.', 'fork.', 'worst:', 'forever.', 'score.', 'whatever', 'louder', 'yearly', '$800', 'scooter', 'counting', 'co-parent.'],
  hook: {bubbles: [{who: 'him', text: 'Leo: “So mine gets $600 too, right?”', at: 8}],
    chips: [{t: "Maya's party: $600", at: -1, orange: true}, {t: 'Dad: “Yes.”', at: 15, under: 'him'}, {t: 'Mom drops her fork', at: 18, under: 'her', orange: true}],
    him: 'neutral', her: 'neutral', turnAt: 17, him2: 'happy', her2: 'worried'},
  n3: 22, n2: 35, n1: 48, send: 72,
  ranks: [
    {label: 'One yearly number per kid', twist: '$800 each · they choose', twistAt: 55, him: 'happy', her: 'happy'},
    {label: 'Whatever each kid asks for', twist: 'The louder kid wins', twistAt: 44, him: 'happy', her: 'worried'},
    {label: 'Match every dollar, forever', twist: 'Now the kids keep score', twistAt: 30, him: 'worried', her: 'frustrated'},
  ],
  tiles: [{label: 'Each kid, a year', value: '$800', at: 55, orange: true}, {label: 'Leo: party', value: 'smaller', at: 61}, {label: 'The rest', value: 'scooter', at: 65}],
  rule: ['$800 a year per kid.', 'Same for both.', 'They choose.'], sendTag: 'Send this to your co-parent',
});
// F01 (2026-12-03 p3, backlog #4): the mold on the "we're fine" money talk. $240 left after the card bill, 8 days to payday = $30 a day.
// v3 after the fresh check: roles swapped (he asks, she books), #2 gender-neutral, the trip is booked for next month.
export const F01 = makeD({
  raw: f01 as Word[], audio: 'f01.wav', title: '3 ways to handle “we’re fine”',
  spans: [[20, 23, '$240,'], [68, 69, '$240,'], [72, 72, '$30']],
  hl: ['okay', 'fine,', 'ski', '$240,', 'card', 'worst:', 'stops', 'Nobody', 'over', 'person.', 'Sunday,', 'out', '$30', 'next', 'Fine', 'partner.'],
  hook: {bubbles: [{who: 'him', text: '“Are we okay this month?”', at: 2}, {who: 'her', text: '“We’re fine.”', at: 9}],
    chips: [{t: 'Account: $240 · 8 days to payday', at: -1, orange: true}, {t: 'Books ski weekend', at: 12, under: 'her'}],
    him: 'confused', her: 'neutral', turnAt: 12, him2: 'worried', her2: 'happy'},
  n3: 32, n2: 41, n1: 57, send: 88,
  ranks: [
    {label: 'One number, every Sunday', twist: '$30 a day · said out loud', twistAt: 72, him: 'happy', her: 'happy'},
    {label: 'One of them takes over', twist: 'Every no comes from one person', twistAt: 50, him: 'frustrated', her: 'frustrated'},
    {label: 'He stops asking', twist: 'Nobody looks', twistAt: 39, him: 'sad', her: 'neutral'},
  ],
  tiles: [{label: 'Left', value: '$240', at: 68}, {label: 'Days to payday', value: '8', at: 70}, {label: 'Per day', value: '$30', at: 72, orange: true}],
  line: {a: 'Ski weekend', b: 'next month', at: 76, at2: 81},
  rule: ['“Fine” is a number.', 'Say it out loud,', 'every Sunday.'], sendTag: 'Send this to your partner', headSize: 60,
});
