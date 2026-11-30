// Study Reel S38 (2026-11-30-s38-roundups): round-ups vs one fixed transfer on payday. Illustrative sister and brother.
// Source: CFPB, "Consumer Savings App Strategies and Savings Outcomes", 2022: 127,243 first savings goals in one app (Qapital),
// Jan 2019 - Sep 2020. Contingent spending rules (round-ups and similar) were used in 81% of goals, triggered ~58 times a month at
// $1.40 on average; guaranteed (scheduled) rules in 41%, ~5 times a month at $32.57 on average. Guaranteed rules were "associated
// with roughly a 1.5 to 3.5 times larger increase in the maximum amount saved and in the likelihood of milestone attainment".
// Observational: an association, not an experiment. The coffee amounts are illustrative.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, Sequence} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Scene, Person} from './S10Person';
import {Headline, Frost, Box, Cap, Chip, sp, timing, Word, GRID, autoGroups, Bubble, ShareSheet} from './reelkit';
import wordsJson from './words_s38r.json';

const W = wordsJson as Word[];
const {at, end} = timing(W);
export const END_S38R = end;
const S2 = at(24) - 6, S3 = at(37) - 6, S4 = at(49) - 6, S5 = at(79) - 6, S6 = at(107) - 6, S7 = at(117) - 6;
const GROUPS = autoGroups(W);
const HL = new Set([5, 8, 15, 17, 21, 25, 27, 29, 36, 38, 41, 42, 45, 53, 59, 60, 62, 66, 71, 72, 74, 77, 78, 90, 92, 95, 98, 105, 106, 108, 112, 116, 121, 125, 126]);
const bounce = {damping: 10, stiffness: 200, mass: 0.6};

// a small bank-app style save notification (no emoji: a "$" tile in brand colours)
const SaveNote: React.FC<{p: number; title: string; amt: string; sub: string; dark?: boolean; w?: number}> = ({p, title, amt, sub, dark, w = 560}) => (
  <div style={{opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * -50}px) scale(${0.86 + 0.14 * Math.min(p, 1.04)})`, transformOrigin: 'left top'}}>
    <div style={{width: w, display: 'flex', alignItems: 'center', gap: 18, padding: '16px 22px', borderRadius: 26, background: dark ? C.ink : '#fff',
      color: dark ? '#fff' : C.ink, boxShadow: '0 10px 26px rgba(60,30,10,0.14)', boxSizing: 'border-box', fontFamily}}>
      <div style={{width: 62, height: 62, flexShrink: 0, borderRadius: 18, background: dark ? C.orange : C.tint, color: dark ? '#fff' : C.orange, fontSize: 34, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center'}}>$</div>
      <div style={{flex: 1, minWidth: 0}}><div style={{fontSize: 30, fontWeight: 800}}>{title}</div>
        <div style={{fontSize: 22, fontWeight: 700, color: dark ? '#CFC6BE' : C.grey}}>{sub}</div></div>
      <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -1, color: C.orange}}>{amt}</div>
    </div>
  </div>
);

const Counter: React.FC<{p: number; n: number; label: string; x: number; y: number; dark?: boolean}> = ({p, n, label, x, y, dark}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.06)})`, transformOrigin: 'left center'}}>
    <Box w={330} style={{padding: '18px 24px', background: dark ? C.ink : '#fff', color: dark ? '#fff' : C.ink}}>
      <Cap t={label} c={dark ? '#CFC6BE' : C.grey}/>
      <div style={{fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1, color: dark ? '#fff' : C.orange}}>{n}</div>
    </Box>
  </div>
);

// ---------------- scene 1: her round-ups, 58 little saves ----------------
const COFFEE = [['Coffee $4.40', '+$0.60'], ['Lunch $11.25', '+$0.75'], ['Coffee $3.80', '+$0.20'], ['Groceries $46.10', '+$0.90']];
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const cam = interpolate(f, [0, S2], [1, 1.05], CL);
  const tick = interpolate(f, [at(15) - 4, at(19)], [4, 58], {...CL, easing: ease});
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 60%'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 650, display: 'flex', flexDirection: 'column', gap: 14}}>
        {COFFEE.map(([t, a], i) => <SaveNote key={i} p={i === 0 ? (f < 2 ? 1 : sp(f, 0, bounce)) : sp(f, [at(6), at(8), at(11), at(14)][i] - 2, bounce)} title="Round-up saved" amt={a} sub={t}/>)}
      </div>
      <Counter p={f < at(15) - 6 ? 0 : sp(f, at(15) - 6, bounce)} n={Math.round(tick)} label="Saves this month" x={GRID.l} y={1250}/>
      <div style={{position: 'absolute', left: 560, top: 1150}}><Person who="her" mood={f >= at(20) ? 'happy' : 'neutral'} h={480} from={1} changedAt={at(20)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: her brother saves once, every payday ----------------
const Brother: React.FC = () => {
  const f = useCurrentFrame();
  const note = sp(f, S2 + 4, bounce), bore = sp(f, at(36), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}>
        <SaveNote p={note} title="Payday transfer" amt="Same" sub="to savings · every payday" dark w={620}/>
      </div>
      <Counter p={sp(f, at(27) - 2, bounce)} n={1} label="Saves this payday" x={GRID.l} y={830} dark/>
      <Chip p={bore} t="Boring" x={GRID.l} y={1100} size={34}/>
      <div style={{position: 'absolute', left: 560, top: 1150}}><Person who="him" mood="neutral" h={480} from={S2 + 2}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: "Mine saves all day." ----------------
const Laugh: React.FC = () => {
  const f = useCurrentFrame();
  const q = sp(f, at(39) - 2, bounce), r = sp(f, at(43) - 2, bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 660}}><Bubble p={q} dark text="Mine saves all day." w={520} size={42}/></div>
      <div style={{position: 'absolute', right: 70, top: 860, textAlign: 'right'}}><Bubble p={r} text="Yours saves five times a month." w={520} size={42}/></div>
      <div style={{position: 'absolute', left: GRID.l, top: 1060, display: 'flex', gap: 16}}>
        <Chip p={sp(f, at(41), bounce)} t="58 saves" x={0} y={0} orange size={32}/>
      </div>
      <div style={{position: 'absolute', left: 520, top: 1060}}><Chip p={sp(f, at(45), bounce)} t="5 saves" x={0} y={0} dark size={32}/></div>
      <div style={{position: 'absolute', left: 100, top: 1170}}><Person who="her" mood="happy" h={440} from={0} changedAt={at(38)}/></div>
      <div style={{position: 'absolute', left: 500, top: 1170}}><Person who="him" mood="neutral" h={440} from={S3 + 4}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: the study, $1.40 vs $32.57 per save (true scale) ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S4 + 2, {damping: 15, stiffness: 140, mass: 0.8}), label = sp(f, S4 + 8, bounce);
  const a = interpolate(f, [at(66), at(72) + 6], [0, 1], {...CL, easing: ease});
  const b = interpolate(f, [at(74), at(78) + 6], [0, 1], {...CL, easing: ease});
  const BW = 600, MAX = 32.57;
  const row = (p: number, name: string, sub: string, v: number, txt: string, hot: boolean) => (
    <div style={{marginTop: 26, opacity: p > 0.01 ? 1 : 0.25}}>
      <div style={{fontSize: 34, fontWeight: 800}}>{name}</div>
      <div style={{fontSize: 24, fontWeight: 700, color: C.grey}}>{sub}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 10}}>
        <div style={{width: BW, height: 56, borderRadius: 14, background: '#F6F2ED', position: 'relative'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: 14, background: hot ? C.ink : C.orange, width: Math.max(10, BW * v / MAX) * p}}/></div>
        <div style={{fontSize: 56, fontWeight: 800, letterSpacing: -2, color: hot ? C.ink : C.orange, opacity: p > 0.02 ? 1 : 0}}>{txt}</div>
      </div>
    </div>);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 180}px)`}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <Cap t="Average amount per save" c={C.orange}/>
          <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, marginTop: 6}}>127,243 savings goals, one app</div>
          {row(a, 'Round-up style', 'about 58 saves a month', 1.4, '$1.40', false)}
          {row(b, 'Fixed transfer', 'about 5 saves a month', 32.57, '$32.57', true)}
        </Box>
        <div style={{marginTop: 22, opacity: Math.min(label * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(label, 1.06)})`, transformOrigin: 'left center'}}>
          <span style={{fontFamily, fontWeight: 800, fontSize: 28, background: '#fff', color: C.ink, borderRadius: 999, padding: '12px 26px', boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>
            US consumer regulator (CFPB) · 2019-2020 app data</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 640, top: 1330}}><Person who="her" mood={f >= at(74) ? 'confused' : 'neutral'} h={320} from={S4 + 8} changedAt={at(74)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: 1.5 to 3.5 times more growth; she stops laughing ----------------
const Result: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S5 + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const lo = sp(f, S5 + 4, bounce), hi = sp(f, at(92) - 2, bounce), lab = sp(f, at(98), bounce);
  const big = (p: number, t: string, hot: boolean) => (
    <span style={{display: 'inline-block', opacity: Math.min(p * 1.6, 1), transform: `scale(${0.6 + 0.4 * Math.min(p, 1.06)})`, color: hot ? C.orange : C.ink}}>{t}</span>);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 180}px)`}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <Cap t="Each fixed transfer rule, vs a round-up rule" c={C.orange}/>
          <div style={{fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 1.05, marginTop: 10}}>
            {big(lo, '1.5', false)}<span style={{opacity: Math.min(hi * 1.6, 1), color: C.grey}}>–</span>{big(hi, '3.5x', true)}</div>
          <div style={{fontSize: 36, fontWeight: 800, opacity: Math.min(lab * 1.6, 1)}}>more growth in savings within a year</div>
        </Box>
        <div style={{marginTop: 22, opacity: Math.min(lab * 1.6, 1)}}>
          <span style={{fontFamily, fontWeight: 800, fontSize: 28, background: '#fff', color: C.ink, borderRadius: 999, padding: '12px 26px', boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>
            One app · an association, not a test</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 100, top: 1200}}><Person who="her" mood={f >= at(105) ? 'worried' : 'confused'} h={420} from={0} changedAt={at(105)}/></div>
      <div style={{position: 'absolute', left: 500, top: 1200}}><Person who="him" mood={f >= at(105) ? 'happy' : 'neutral'} h={420} from={S5 + 6} changedAt={at(105)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: keep the round-ups, add one payday transfer ----------------
const Fix: React.FC = () => {
  const f = useCurrentFrame();
  const take = sp(f, S6 + 3, bounce);
  const r1 = sp(f, S6 + 3, bounce), r2 = sp(f, at(112) - 2, bounce), shot = sp(f, at(116) + 4, bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(take * 1.4, 1), transform: `translateY(${(1 - take) * 180}px)`}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <Cap t="Her savings rules"/>
          {[[r1, 'Round-ups', 'keep them', 'On'], [r2, 'Payday transfer', 'one fixed amount, every payday', 'Added']].map(([p, t, s, v], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 22px', marginTop: 14, borderRadius: 20, background: i === 1 ? C.ink : '#F6F2ED',
              color: i === 1 ? '#fff' : C.ink, opacity: Math.min((p as number) * 1.6, 1), transform: `translateX(${(1 - Math.min(p as number, 1)) * 140}px)`}}>
              <div style={{flex: 1}}><div style={{fontSize: 40, fontWeight: 800}}>{t as string}</div><div style={{fontSize: 26, fontWeight: 700, color: i === 1 ? '#CFC6BE' : C.grey}}>{s as string}</div></div>
              <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, color: C.orange}}>{v as string}</div></div>))}
        </Box>
      </div>
      <Chip p={shot} t="Screenshot this" x={GRID.l} y={1060} dark size={32}/>
      <div style={{position: 'absolute', left: 120, top: 1200}}><Person who="her" mood={f >= at(112) ? 'happy' : 'neutral'} h={420} from={0} changedAt={at(112)}/></div>
      <div style={{position: 'absolute', left: 500, top: 1200}}><Person who="him" mood="happy" h={420} from={0}/></div>
    </AbsoluteFill>
  );
};

const Send: React.FC = () => {
  const f = useCurrentFrame();
  const cite = sp(f, at(121));
  return (
    <AbsoluteFill>
      <ShareSheet start={S7 + 2} tap={at(128) + 4} title="Add one payday transfer" sub="linked to 1.5-3.5x more saved" thumbTop="1.5 to" thumbBottom="3.5x"
        who="The friend who says “my app saves for me”" whoSub="round-ups only" initials="RS"/>
      <div style={{position: 'absolute', left: GRID.l, top: 1180, fontFamily, opacity: cite}}>
        <div style={{fontSize: 28, fontWeight: 800, color: C.grey}}>Consumer Financial Protection Bureau</div>
        <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 4}}>Consumer Savings App Strategies, 2022</div>
        <div style={{display: 'inline-block', marginTop: 16, fontSize: 28, fontWeight: 800, background: '#fff', color: C.ink, borderRadius: 999, padding: '10px 24px',
          boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>Full study in the caption</div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', at(6) - 2, 0.3], ['pop', at(8) - 2, 0.3], ['pop', at(11) - 2, 0.3], ['pop', at(14) - 2, 0.3], ['thud', at(19), 0.45],
  ['whoosh', S2, 0.4], ['pop', S2 + 4, 0.35], ['pop', at(27) - 2, 0.3], ['pop', at(36), 0.3],
  ['whoosh', S3, 0.45], ['pop', at(39) - 2, 0.35], ['pop', at(43) - 2, 0.35],
  ['whoosh', S4, 0.45], ['pop', at(66), 0.3], ['pop', at(74), 0.3], ['thud', at(78), 0.45],
  ['whoosh', S5, 0.45], ['pop', at(87) - 2, 0.35], ['thud', at(92) - 2, 0.5], ['pop', at(105), 0.3],
  ['whoosh', S6, 0.45], ['pop', at(108) - 2, 0.3], ['pop', at(112) - 2, 0.35], ['pop', at(116) + 4, 0.3],
  ['whoosh', S7, 0.45], ['pop', at(128) + 4, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S38Roundups: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Brother/></Scene>
    <Scene from={S3} to={S4}><Laugh/></Scene>
    <Scene from={S4} to={S5}><Study/></Scene>
    <Scene from={S5} to={S6}><Result/></Scene>
    <Scene from={S6} to={S7}><Fix/></Scene>
    <Scene from={S7} to={END_S38R} last><Send/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <div style={{position: 'absolute', left: GRID.l, top: 590, fontFamily, fontSize: 22, fontWeight: 800, color: C.grey, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE · REAL STUDY</div>
    <Audio src={staticFile('s38r.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S38RoundupsCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 310, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 80, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>58 round-ups a month</div>
      <div>vs <span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
        <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>5 boring transfers</span></div>
      <div style={{fontSize: 48, color: C.grey, marginTop: 16}}>Which saved more? 127,243 goals</div>
      <div style={{fontSize: 46, color: C.orange, marginTop: 10}}>The boring one: 1.5-3.5x more</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 820}}><SaveNote p={1} title="Round-up saved" amt="+$0.60" sub="Coffee $4.40"/></div>
    <div style={{position: 'absolute', left: 380, top: 960}}><SaveNote p={1} title="Payday transfer" amt="Same" sub="to savings · every payday" dark w={560}/></div>
    <div style={{position: 'absolute', left: 140, top: 1200}}><Person who="her" mood="confused" h={400}/></div>
    <div style={{position: 'absolute', left: 520, top: 1200}}><Person who="him" mood="happy" h={400}/></div>
  </AbsoluteFill>
);
