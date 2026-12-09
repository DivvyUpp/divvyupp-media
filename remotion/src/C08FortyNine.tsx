// Artifact Reel 2026-12-09-c08-49-a-day (content-playbook concept 08, "Your $100K salary is a $49-a-day lifestyle",
// calc; illustrative). Told as a scene: Jordan just hit $100,000 and signs a $2,400 lease tomorrow; his sister texts
// back four numbers. The card, as written in the playbook (re-checked 2026-12-09):
//   1 take-home $6,000 a month
//   2 essentials -$3,500 (the $2,400 rent is inside it)
//   3 savings and goals -$1,000 (the step he skipped)
//   4 what's left: $1,500 a month = $18,000 a year = $49.32 a day over 365 days, "about $49 a day".
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_c08f.json';
import {makeWords, makeHL, clock, Scene, At, Formula, RowSpec, CW, WHITE, GREY, SHADOW, Say, Pair,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c08f.json
const W = makeWords(RAW, [[0, 2, '“$100,000!'], [16, 18, '$2,400'], [41, 42, '$6,000'], [46, 48, '$100,000.'], [53, 54, '$3,500.'],
  [56, 57, '$2,500'], [68, 69, '$1,000'], [75, 76, '$1,500'], [79, 80, '$18,000'], [84, 85, '$49'], [88, 88, '“$49?'], [98, 98, '$49']]);
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!]["”]?$/.test(w), commaQ = (w: string) => /[,:]["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i === W.length - 1 || endQ(w.w) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['“$100,000!', 'stop', '$2,400', 'lease.', 'four', 'daily', 'skipped', 'three.', 'take-home.', '$6,000', 'essentials,', '$3,500.',
  '$2,500', 'mine?"', 'Not', 'future', 'first.', '$1,000', 'left.', '$1,500', '$18,000', '$49', 'brunch."', 'lock', 'apartment']);
const {at, ln, end} = clock(RAW);
export const END_C08F = end + 3;
const S2 = at(20) - 6, S5 = at(88) - 6;
const SHEET = ln(102);
const TAP = at(109) + 2;

const TITLE = 'Salary-to-Lifestyle Calculator';
const Label30: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 572, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>;

const rowsAt = (f: number): RowSpec[] => [
  {label: 'Take-home pay, each month', value: '$6,000', sub: f >= ln(46) ? 'not $100,000' : undefined},
  {label: 'Essentials, rent included', value: '−$3,500', sub: 'the $2,400 rent is in here'},
  {label: 'Savings and goals, paid first', value: '−$1,000'},
  {label: 'What’s left to spend', value: f >= ln(84) ? 'about $49 a day' : f >= ln(79) ? '$18,000 a year' : '$1,500 a month',
    sub: f >= ln(84) ? '$1,500 a month · $18,000 a year' : f >= ln(79) ? '$1,500 a month' : undefined},
];
const fillsAt = (f: number) => [f >= ln(41) ? 1 : f >= ln(39) ? 0.6 : 0, f >= ln(53) ? 1 : f >= ln(49) ? 0.6 : 0,
  f >= ln(68) ? 1 : f >= ln(62) ? 0.6 : 0, f >= ln(75) ? 1 : f >= ln(72) ? 0.6 : 0];
const hotAt = (f: number) => (f >= ln(72) ? 3 : f >= ln(62) ? 2 : f >= ln(49) ? 1 : f >= ln(39) ? 0 : -1);

// Jordan (left) and his sister (right): the house pair sprites
const Names: React.FC<{y: number; h: number; o?: number}> = ({y, h, o = 1}) => {
  const w = h * 600 / 810;
  const s: React.CSSProperties = {position: 'absolute', top: y, width: w, textAlign: 'center', fontFamily, fontSize: 30, fontWeight: 800, color: C.ink, opacity: o};
  return <><div style={{...s, left: 540 - 40 - w}}>Jordan</div><div style={{...s, left: 580}}>His sister</div></>;
};

const Pill: React.FC<{p: number; t: React.ReactNode; dark?: boolean}> = ({p, t, dark}) => (
  <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: 32, borderRadius: 999, padding: '10px 26px', whiteSpace: 'nowrap',
    background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink, boxShadow: SHADOW, opacity: p > 0 ? Math.min(p * 1.6, 1) : 0,
    transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'left center'}}>{t}</span>
);

// 0-8 s: the offer and the lease. Frame 0 already shows him, his sister, the offer, his line and the lease.
const Offer: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.06 * Math.sin(interpolate(f, [ln(16), ln(16) + 10], [0, Math.PI], CL));
  const sig = interpolate(f, [ln(12), ln(19) + 6], [0, 0.35], {...CL, easing: ease});
  return (
    <Box w={CW} style={{padding: '22px 30px 24px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Offer letter</div>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Apartment lease</div>
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 64, fontWeight: 800, color: C.ink, letterSpacing: -1.5}}>$100,000<span style={{fontSize: 32, color: GREY}}> a year</span></div>
        <div style={{fontSize: 64, fontWeight: 800, color: C.orange, letterSpacing: -1.5, transform: `scale(${pulse})`, transformOrigin: 'right center'}}>$2,400<span style={{fontSize: 32, color: GREY}}>/mo</span></div>
      </div>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 18, marginTop: 10}}>
        <div style={{fontSize: 28, fontWeight: 700, color: GREY, whiteSpace: 'nowrap'}}>Sign tomorrow</div>
        <div style={{flex: 1, height: 4, background: C.muted, borderRadius: 2, position: 'relative', marginBottom: 10}}>
          <div style={{position: 'absolute', left: 0, top: 0, height: 4, width: `${sig * 100}%`, background: C.ink, borderRadius: 2}}/>
        </div>
      </div>
    </Box>
  );
};
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const ch = [ln(8), ln(11), ln(16)].filter(x => f >= x).pop() ?? -99;
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={630} p={sp(f, -8, bounce)}><Float amp={4} period={80}><Offer/></Float></At>
      <Say p={sp(f, -6, bounce)} who="him" text="“A hundred thousand! I can stop checking prices.”" y={880} size={42}/>
      <div style={{position: 'absolute', left: GRID.l, top: 1100, display: 'flex', gap: 16, width: CW}}>
        <Pill p={sp(f, ln(12), bounce)} t={<>Tomorrow: <span style={{color: C.orange}}>sign the lease</span></>}/>
      </div>
      <Pair y={1225} h={430} him="happy" her={f >= ln(16) ? 'worried' : f >= ln(8) ? 'confused' : 'neutral'} changedAt={ch}/>
    </AbsoluteFill>
  );
};

// the day number, drawn as three tiles that land as they are said
const Per: React.FC = () => {
  const f = useCurrentFrame();
  const tile = (label: string, value: string, p: number, hot: boolean) => (
    <div style={{flex: 1, background: WHITE, borderRadius: 24, padding: '16px 20px', boxShadow: SHADOW, opacity: p > 0 ? Math.min(p * 1.6, 1) : 0,
      transform: `translateY(${(1 - Math.min(p, 1)) * 30}px)`}}>
      <div style={{fontSize: 28, fontWeight: 700, color: GREY}}>{label}</div>
      <div style={{fontSize: hot ? 56 : 46, fontWeight: 800, letterSpacing: -1, color: hot ? C.orange : C.ink, lineHeight: 1.1}}>{value}</div>
    </div>
  );
  return (
    <div style={{display: 'flex', gap: 16, width: CW}}>
      {tile('A month', '$1,500', sp(f, ln(75), bounce), false)}
      {tile('A year', '$18,000', sp(f, ln(79), bounce), false)}
      {tile('A day', '~$49', sp(f, ln(84), bounce), true)}
    </div>
  );
};

// 8-37 s: the card builds as its words are spoken; under it the paycheck, his question, her answer, then the day number
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, S2 + 6 + i * 4, soft));
  const text = sp(f, S2 + 4, bounce), textO = interpolate(f, [ln(39) - 6, ln(39)], [1, 0], CL);
  const chips = f >= ln(39) - 2 && f < ln(55) - 2;
  const chipsO = interpolate(f, [ln(55) - 8, ln(55) - 2], [1, 0], CL);
  const q = sp(f, ln(55), bounce), a = sp(f, ln(60), bounce), qaO = interpolate(f, [ln(62) - 2, ln(62) + 4], [1, 0], CL);
  const per = f >= ln(72) - 2;
  const jordan: Mood = f >= ln(84) ? 'confused' : f >= ln(60) ? 'neutral' : f >= ln(55) ? 'happy' : 'neutral';
  const sis: Mood = f >= ln(84) ? 'happy' : f >= ln(60) ? 'neutral' : 'neutral';
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={615}><Formula title={TITLE} rows={rowsAt(f)} slots={slots} fills={fillsAt(f)} ph="Number" tight hot={hotAt(f)}
        hints={['', '', 'the one he skipped', '']} hintO={[0, 0, sp(f, ln(35), soft), 0]}/></At>
      {f < ln(39) + 2 && <Say p={text} who="her" text="Four numbers before you sign." y={1275} o={textO} size={38}/>}
      {chips && <div style={{position: 'absolute', left: GRID.l, top: 1290, display: 'flex', gap: 14, width: CW, opacity: chipsO}}>
        <Pill p={sp(f, ln(41), bounce)} t={<>Lands each month: <span style={{color: C.orange}}>$6,000</span></>}/>
        <Pill p={sp(f, ln(51), bounce)} t="Rent is in row 2" dark/>
      </div>}
      {f >= ln(55) - 2 && f < ln(62) + 6 && <>
        <Say p={q} who="him" text="“So $2,500 is mine?”" y={1275} o={qaO} size={38}/>
        <div style={{position: 'absolute', left: GRID.l, top: 1282, width: CW, display: 'flex', justifyContent: 'flex-end', opacity: Math.min(a * 1.6, 1) * qaO,
          transform: `scale(${0.85 + 0.15 * Math.min(a, 1.05)})`, transformOrigin: 'right center'}}>
          <div style={{fontFamily, fontWeight: 800, fontSize: 38, padding: '16px 28px', borderRadius: 30, borderBottomRightRadius: 8, background: C.orange, color: WHITE, boxShadow: SHADOW}}>Not yet.</div>
        </div>
      </>}
      {per && <div style={{position: 'absolute', left: GRID.l, top: 1270, opacity: interpolate(f, [ln(72) - 2, ln(72) + 6], [0, 1], CL)}}><Per/></div>}
      <Pair y={1400} h={260} him={jordan} her={sis} changedAt={f >= ln(84) ? ln(84) : f >= ln(60) ? ln(60) : ln(55)}/>
    </AbsoluteFill>
  );
};

// a lock screen with his number
const Lock: React.FC<{p: number}> = ({p}) => (
  <div style={{width: 260, height: 370, borderRadius: 40, background: C.ink, boxShadow: SHADOW, border: '8px solid #2A2321', boxSizing: 'border-box',
    display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 30, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 60}px)`}}>
    <div style={{fontSize: 30, fontWeight: 700, color: '#CFC6BC'}}>Wednesday</div>
    <div style={{fontSize: 64, fontWeight: 800, color: WHITE, letterSpacing: -2, lineHeight: 1.05}}>9:41</div>
    <div style={{marginTop: 30, fontSize: 88, fontWeight: 800, color: C.orange, letterSpacing: -3, lineHeight: 1}}>$49</div>
    <div style={{fontSize: 32, fontWeight: 700, color: WHITE}}>a day</div>
  </div>
);

// 37 s to the end: the finished card held for a screenshot; his laugh; the lease signed; the lock screen; the share sheet
const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [SHEET - 2, SHEET + 6], [1, 0], CL);
  const lock = sp(f, ln(97), bounce);
  const pairO = interpolate(f, [ln(93) - 4, ln(93) + 2], [1, 0], CL);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={615}><Formula title={TITLE} rows={rowsAt(99999)} fills={[1, 1, 1, 1]} hot={3} ph="Number" tight/></At>
      <div style={{opacity: out}}>
        <Say p={sp(f, S5 + 4, bounce)} who="him" text="“$49? That’s one brunch.”" y={1275} size={40} o={interpolate(f, [ln(92) - 4, ln(92) + 2], [1, 0], CL)}/>
        {f >= ln(92) - 2 && <div style={{position: 'absolute', left: GRID.l, top: 1290, display: 'flex', gap: 14}}>
          <Pill p={sp(f, ln(93), bounce)} t="Lease signed" dark/>
        </div>}
        <div style={{opacity: pairO}}><Pair y={1400} h={260} him={f >= ln(89) ? 'happy' : 'confused'} her="happy" changedAt={ln(89)}/></div>
        {f >= ln(97) - 2 && <div style={{position: 'absolute', left: 600, top: 1280}}><Lock p={lock}/></div>}
      </div>
      {/* clipped at y 1660 so the sheet never crosses Instagram's bottom zone while it slides up */}
      <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 1660, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', transform: 'translateY(592px)'}}>
          <ShareSheet start={SHEET} tap={TAP} w={835} title="Salary-to-Lifestyle Calculator" sub="4 numbers before you sign" thumbTop="$49" thumbBottom="a day"
            who="Sam (apartment hunting with you)" whoSub="“Four numbers before we sign?”" initials="S"/>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(12), 0.3], ['pop', ln(16), 0.35], ['whoosh', S2, 0.35], ['thud', ln(35), 0.35],
  ['pop', ln(41), 0.35], ['pop', ln(53), 0.35], ['pop', ln(55), 0.3], ['pop', ln(60), 0.35], ['pop', ln(68), 0.35],
  ['whoosh', ln(72), 0.3], ['pop', ln(75), 0.3], ['pop', ln(79), 0.3], ['thud', ln(84), 0.45], ['pop', S5 + 4, 0.35],
  ['pop', ln(93), 0.3], ['whoosh', ln(97), 0.3], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C08FortyNine: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S5} keep><Build/></Scene>
    <Scene from={S5} to={END_C08F} last cut><EndScene/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c08f.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the result, inside y 300-1600
export const C08FCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 62, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>“$100,000! I can stop checking prices.”</div>
      <div>His real number: <span style={{color: C.orange}}>about $49 a day</span></div>
      <div style={{fontSize: 36, marginTop: 10, color: GREY}}>4 numbers before you sign a lease · illustrative</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 640}}>
      <Formula title={TITLE} rows={rowsAt(99999)} fills={[1, 1, 1, 1]} hot={3} ph="Number" tight/>
    </div>
    <Pair y={1230} h={370} him="confused" her="happy"/>
  </AbsoluteFill>
);
void Names;
