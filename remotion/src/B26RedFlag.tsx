// Artifact Reel 2026-12-12-b26-red-flag (backlog #26 "Red flag or not?"; research/2026-12-12.md findings 1-3).
// Illustrative couple, real survey: Northwestern Mutual, 2026 Planning & Progress Study, "Money habits Americans want
// in a partner" (2026-09-24). Financial red flags cited by Americans: gambling and risk-taking 49%, hiding or lying
// about purchases 47%, high credit card debt 41%, frequent impulse spending 32%, expecting a partner to pay for
// everything 28%, living paycheck to paycheck 23%, lack of savings 19%. 47 / 19 = 2.47 -> "more than twice as many".
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_b26r.json';
import {makeWords, makeHL, clock, Scene, At, CW, WHITE, GREY, SHADOW, ROW, DIV, SOFT, Say, Pair,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_b26r.json
const W = makeWords(RAW, [[46, 47, '19%.'], [77, 78, '47%.'], [95, 96, '49%:']]);
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!]["”]?$/.test(w), commaQ = (w: string) => /[,:]["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i === W.length - 1 || endQ(w.w) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 5 && left(i) >= 2)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['zero', 'savings.', 'hides', 'trunk.', 'bigger', 'flag?', 'seven,', 'last.', 'seven:', '19%.', 'relieved.', 'paycheck,', 'everything,',
  'impulse', 'debt.', 'two:', 'hiding', '47%.', 'twice', 'bag,"', 'neither.', '49%:', 'excessive', 'gambling', 'Sports', 'count.', 'quiet.', 'frequent', 'high', 'top', 'three,', 'compare.', 'moving']);
const {at, ln, end} = clock(RAW);
export const END_B26 = end + 33;
const S2 = at(21) - 6, S5 = at(109) - 6;
const SHEET = ln(121);
const TAP = at(127) + 6;

const Label30: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 572, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE COUPLE · REAL SURVEY</div>;

const Pill: React.FC<{p: number; t: React.ReactNode; dark?: boolean; size?: number}> = ({p, t, dark, size = 32}) => (
  <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: size, borderRadius: 999, padding: '10px 26px', whiteSpace: 'nowrap',
    background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink, boxShadow: SHADOW, opacity: p > 0 ? Math.min(p * 1.6, 1) : 0,
    transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'left center'}}>{t}</span>
);

// a drawn red flag (no emoji): pole + orange pennant
const Flag: React.FC<{s?: number; wave?: number}> = ({s = 1, wave = 0}) => (
  <svg width={90 * s} height={110 * s} viewBox="0 0 90 110">
    <rect x="12" y="6" width="7" height="100" rx="3" fill={C.ink}/>
    <path d={`M19 10 Q 45 ${2 + wave} 80 14 L 80 52 Q 45 ${44 + wave} 19 50 Z`} fill={C.orange}/>
  </svg>
);
// a shopping bag (no emoji): body + handle
const Bag: React.FC<{c: string; h?: number}> = ({c, h = 92}) => (
  <svg width={h * 0.8} height={h} viewBox="0 0 80 100">
    <path d="M26 30 V20 a14 14 0 0 1 28 0 V30" fill="none" stroke={C.ink} strokeWidth="5"/>
    <rect x="8" y="28" width="64" height="70" rx="8" fill={c}/>
  </svg>
);

// ---------------- the two pieces of evidence (frame 0) ----------------
const HisCard: React.FC<{p: number; pulse: number}> = ({p, pulse}) => (
  <div style={{width: 400, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1),
    transform: `scale(${(0.85 + 0.15 * Math.min(p, 1.05)) * pulse})`, transformOrigin: 'left center'}}>
    <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>His savings account</div>
    <div style={{fontSize: 80, fontWeight: 800, color: C.orange, letterSpacing: -2, lineHeight: 1.1}}>$0.00</div>
    <div style={{fontSize: 26, fontWeight: 600, color: GREY}}>Balance · age 38</div>
  </div>
);
const HerCard: React.FC<{p: number; pulse: number}> = ({p, pulse}) => (
  <div style={{width: 400, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW, opacity: Math.min(p * 1.6, 1),
    transform: `scale(${(0.85 + 0.15 * Math.min(p, 1.05)) * pulse})`, transformOrigin: 'right center'}}>
    <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>Her car trunk</div>
    <div style={{display: 'flex', gap: 6, alignItems: 'flex-end', height: 100, marginTop: 4}}>
      <Bag c={C.orange}/><Bag c={C.ink} h={80}/><Bag c={C.orange} h={86}/><Bag c={SOFT} h={74}/>
    </div>
    <div style={{fontSize: 26, fontWeight: 600, color: GREY}}>4 bags, out of sight</div>
  </div>
);

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const pulseAt = (i: number) => 1 + 0.06 * Math.sin(interpolate(f, [ln(i), ln(i) + 10], [0, Math.PI], CL));
  const wave = Math.sin(f / 9) * 4;
  const vote = sp(f, ln(15), bounce);
  return (
    <AbsoluteFill>
      <Label30/>
      <div style={{position: 'absolute', left: GRID.l, top: 630}}><Pill p={sp(f, -8, bounce)} t={<>Moving in: <span style={{color: C.orange}}>next month</span></>} dark/></div>
      <div style={{position: 'absolute', left: GRID.l, top: 730}}><Float amp={4} period={80}><HisCard p={sp(f, -6, bounce)} pulse={pulseAt(6)}/></Float></div>
      <div style={{position: 'absolute', left: GRID.l + CW - 400, top: 730}}><Float amp={4} period={80} phase={30}><HerCard p={sp(f, -4, bounce)} pulse={pulseAt(10)}/></Float></div>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14}}>
        <Flag s={0.9} wave={wave}/>
        <Pill p={sp(f, -2, bounce)} t={<>Bigger red flag<span style={{color: C.orange}}>?</span></>}/>
        {f >= ln(15) && <><Pill p={vote} t="No savings" dark/><Pill p={sp(f, ln(15) + 4, bounce)} t="Hidden bags" dark/></>}
      </div>
      <Pair y={1160} h={470} him={f >= ln(8) ? 'confused' : 'worried'} her={f >= ln(8) ? 'worried' : 'confused'} changedAt={ln(8)}/>
    </AbsoluteFill>
  );
};

// ---------------- the ranked card ----------------
type Item = {rank: number; label: string; v: number; whose?: string};
const ITEMS: Item[] = [
  {rank: 1, label: 'Excessive gambling and risk-taking', v: 49},
  {rank: 2, label: 'Hiding or lying about purchases', v: 47, whose: 'hers'},
  {rank: 3, label: 'High credit card debt', v: 41},
  {rank: 4, label: 'Frequent impulse spending', v: 32},
  {rank: 5, label: 'Expects you to pay for everything', v: 28},
  {rank: 6, label: 'Living paycheck to paycheck', v: 23},
  {rank: 7, label: 'No savings', v: 19, whose: 'his'},
];
// when each row's label and number land (raw word indices)
const LAB: Record<number, number> = {7: 43, 6: 51, 5: 54, 4: 62, 3: 65, 2: 70, 1: 98};
const NUM: Record<number, number> = {7: 46, 6: 51, 5: 54, 4: 62, 3: 65, 2: 77, 1: 95};
const RankRow: React.FC<{it: Item; f: number; slot: number; hot: boolean; first: boolean; tag?: string; tagP?: number; hint?: string; hintP?: number}> =
  ({it, f, slot, hot, first, tag, tagP = 0, hint, hintP = 0}) => {
  const lab = f >= ln(LAB[it.rank]), num = f >= ln(NUM[it.rank]);
  const bar = interpolate(f, [ln(NUM[it.rank]), ln(NUM[it.rank]) + 10], [0, 1], {...CL, easing: ease});
  const s = Math.min(slot, 1);
  return (
    <div style={{position: 'relative', padding: '9px 0 9px', minHeight: 78, boxSizing: 'border-box', borderTop: first ? 'none' : `2px solid ${DIV}`,
      opacity: s, transform: `translateX(${(1 - s) * 50}px)`}}>
      {hot && <div style={{position: 'absolute', left: -22, top: 8, bottom: 8, width: 6, borderRadius: 3, background: C.orange}}/>}
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <div style={{width: 46, height: 46, borderRadius: 23, flexShrink: 0, background: lab ? (hot ? C.orange : C.ink) : WHITE, color: lab ? WHITE : SOFT,
          border: lab ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{it.rank}</div>
        <div style={{flex: 1, minWidth: 0, fontSize: 30, fontWeight: 700, color: lab ? C.ink : SOFT, lineHeight: 1.15}}>
          {lab ? it.label : '?'}
          {tag && tagP > 0 && <span style={{display: 'inline-block', marginLeft: 12, fontSize: 24, fontWeight: 700, color: WHITE, background: C.orange, borderRadius: 999,
            padding: '2px 14px', verticalAlign: 'middle', opacity: Math.min(tagP * 1.6, 1), transform: `scale(${0.8 + 0.2 * Math.min(tagP, 1)})`}}>{tag}</span>}
          {!lab && hint && hintP > 0 && <span style={{color: C.orange, opacity: Math.min(hintP * 1.6, 1)}}> · {hint}</span>}
        </div>
        <div style={{width: 110, textAlign: 'right', fontSize: 40, fontWeight: 700, letterSpacing: -0.8, color: hot ? C.orange : C.ink, opacity: num ? 1 : 0}}>{it.v}%</div>
      </div>
      <div style={{height: 12, marginTop: 8, marginLeft: 64, borderRadius: 6, background: ROW, overflow: 'hidden'}}>
        {/* true scale: the full track is 100% of Americans asked */}
        <div style={{height: '100%', width: `${it.v * bar}%`, borderRadius: 6, background: hot ? C.orange : C.ink}}/>
      </div>
    </div>
  );
};
const hotAt = (f: number) => (f >= ln(90) ? 1 : f >= ln(68) ? 2 : f >= ln(62) ? 4 : f >= ln(54) ? 5 : f >= ln(50) ? 6 : f >= ln(41) ? 7 : -1);
const RankCard: React.FC<{f: number; slots?: number[]; done?: boolean; children?: React.ReactNode}> = ({f, slots, done, children}) => {
  const g = done ? 99999 : f;
  return (
    <Box w={CW} style={{padding: '22px 28px 16px'}}>
      <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1.2, lineHeight: 1.1}}>Money red flags in a partner</div>
      <div style={{fontSize: 27, fontWeight: 600, color: GREY, marginTop: 4, marginBottom: 4}}>% of Americans who named it · Northwestern Mutual, 2026</div>
      {ITEMS.map((it, i) => (
        <RankRow key={it.rank} it={it} f={g} slot={slots ? slots[i] : 1} hot={!done && hotAt(f) === it.rank} first={i === 0}
          tag={it.whose ?? (it.rank === 1 ? 'can include sports betting' : undefined)}
          tagP={done ? 1 : it.whose === 'his' ? sp(f, ln(44), bounce) : it.whose === 'hers' ? sp(f, ln(76), bounce) : it.rank === 1 ? sp(f, ln(101), bounce) : 0}
          hint={it.rank === 1 ? 'neither of them' : undefined} hintP={it.rank === 1 ? sp(f, ln(94), soft) : 0}/>
      ))}
      {children}
    </Box>
  );
};

// 8-45 s: the card builds bottom-up as its words are spoken; the couple reacts underneath
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = ITEMS.map((_, i) => sp(f, S2 + 4 + (6 - i) * 3, soft));
  const him: Mood = f >= ln(105) ? 'worried' : f >= ln(48) ? 'happy' : 'confused';
  const her: Mood = f >= ln(105) ? 'frustrated' : f >= ln(84) ? 'worried' : f >= ln(68) ? 'confused' : 'neutral';
  const changed = f >= ln(105) ? ln(105) : f >= ln(84) ? ln(84) : f >= ln(68) ? ln(68) : ln(48);
  const lastP = sp(f, ln(35), bounce), lastO = interpolate(f, [ln(41) - 4, ln(41) + 2], [1, 0], CL);
  const twice = f >= ln(79) - 2 && f < ln(84) - 2, twiceO = interpolate(f, [ln(84) - 6, ln(84) - 2], [1, 0], CL);
  const bag = f >= ln(84) - 2 && f < ln(90);
  const bagO = interpolate(f, [ln(90) - 6, ln(90)], [1, 0], CL);
  const quiet = f >= ln(105) - 2;
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><RankCard f={f} slots={slots}/></At>
      {f < ln(41) + 2 && <div style={{position: 'absolute', left: GRID.l, top: 1384, opacity: lastO, display: 'flex', gap: 12}}>
        {f < ln(35) - 2 ? <><Pill p={sp(f, S2 + 10, bounce)} t={<>No savings: rank <span style={{color: C.orange}}>?</span></>} size={30}/>
          <Pill p={sp(f, S2 + 16, bounce)} t={<>Hiding purchases: rank <span style={{color: C.orange}}>?</span></>} size={30}/></>
        : <Pill p={lastP} t={<>One of these two came <span style={{color: C.orange}}>last</span></>} size={30}/>}</div>}
      {twice && <div style={{position: 'absolute', left: GRID.l, top: 1384, opacity: twiceO}}>
        <Pill p={sp(f, ln(79), bounce)} t={<><span style={{color: C.orange}}>47%</span> vs 19%: more than twice as many</>} size={30}/></div>}
      {bag && <Say p={sp(f, ln(84), bounce)} who="her" text="“It was one bag.”" y={1382} o={bagO} size={38}/>}
      {quiet && <Say p={sp(f, ln(106), bounce)} who="him" text="…" y={1382} size={56}/>}
      <Pair y={1445} h={212} him={him} her={her} changedAt={changed}/>
    </AbsoluteFill>
  );
};

// 45 s to the end: the finished card held for a screenshot, the move, then the share sheet
const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  const shrink = interpolate(f, [SHEET - 4, SHEET + 8], [0, 1], {...CL, easing: ease}) * interpolate(f, [TAP + 16, TAP + 26], [1, 0], {...CL, easing: ease});
  const away = interpolate(f, [TAP + 14, TAP + 24], [0, 1], {...CL, easing: ease});
  const cite = interpolate(f, [TAP + 22, TAP + 30], [0, 1], CL);
  const move = sp(f, ln(114), soft);
  const cmp = f >= ln(119);
  return (
    <AbsoluteFill>
      <Label30/>
      <div style={{position: 'absolute', left: GRID.l, top: 612, transform: `scale(${1 - 0.2 * shrink})`, transformOrigin: 'top center'}}>
        <RankCard f={f} done>
          <div style={{marginTop: 8, padding: '12px 20px 14px', borderRadius: 20, background: C.ink, color: WHITE, opacity: Math.min(move * 1.6, 1)}}>
            <div style={{fontSize: 31, fontWeight: 700, lineHeight: 1.25}}>Before you sign: each pick your top 3, <span style={{color: cmp ? C.orange : WHITE}}>then compare.</span></div>
          </div>
        </RankCard>
      </div>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1500, fontSize: 27, fontWeight: 600, color: GREY, lineHeight: 1.3, opacity: cite}}>
        Source: Northwestern Mutual, 2026 Planning &amp; Progress Study (article, Sept 24, 2026). Sample not published.</div>
      {/* clipped at y 1660 so the sheet never crosses Instagram's bottom zone while it slides up */}
      <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 1660, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', transform: `translateY(${596 + 700 * away}px)`, opacity: 1 - away}}>
          <ShareSheet start={SHEET} tap={TAP} w={835} title="Money red flags in a partner" sub="7 ranked · Northwestern Mutual 2026" thumbTop="7" thumbBottom="flags"
            who="Sam · moving in" whoSub="“Which ones are ours?”" initials="S"/>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(6), 0.3], ['pop', ln(10), 0.3], ['pop', ln(15), 0.35], ['whoosh', S2, 0.35], ['thud', ln(35), 0.35],
  ['pop', ln(43), 0.3], ['thud', ln(46), 0.4], ['pop', ln(51), 0.3], ['pop', ln(54), 0.3], ['pop', ln(62), 0.3], ['pop', ln(65), 0.3],
  ['pop', ln(70), 0.35], ['thud', ln(77), 0.45], ['pop', ln(84), 0.35], ['whoosh', ln(90), 0.3], ['thud', ln(95), 0.45], ['pop', ln(101), 0.3],
  ['pop', ln(114), 0.3], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const B26RedFlag: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S5} keep><Build/></Scene>
    <Scene from={S5} to={END_B26} last cut><EndScene/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('b26r.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the result, inside y 300-1600
export const B26Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 58, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>He has <span style={{color: C.orange}}>$0</span> saved.</div>
      <div>She hides shopping bags.</div>
      <div>Bigger <span style={{color: C.orange}}>red flag?</span></div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 540}}>
      <RankCard f={99999} done/>
    </div>
    <Pair y={1350} h={250} him="worried" her="worried"/>
  </AbsoluteFill>
);
