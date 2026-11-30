// Study Reel S35 (2026-11-30-s35-twocards): two cards, $500 extra, "Why are you paying the cheap one?" Illustrative couple.
// Study: Gathergood, Mahoney, Stewart & Weber, American Economic Review 2019 (NBER w24161; NBER Digest Feb 2018): 1.4 million UK
// cardholders over two years; on average about 51.5% of extra payments went to the higher-rate card, barely different from a
// 50-50 split, although the rates differed by 6.3 points on average; people split in proportion to balances. Observational.
// The 29% / 18% rates and the $500 are illustrative. "All the extra to the highest rate, clear it first" is arithmetic, not a study number.
// Srini 2026-11-30: busier opening; no "minimums on both" (it sounds like advice to pay little; the $500 is on top of what he pays).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, Sequence, Easing} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Scene, Person} from './S10Person';
import {Headline, Frost, Box, Cap, Chip, sp, timing, Word, GRID, autoGroups, Bubble, ShareSheet} from './reelkit';
import wordsJson from './words_s35c.json';

const W = wordsJson as Word[];
const {at, end} = timing(W);
export const END_S35C = end;
const S2 = at(21) - 6, S3 = at(29) - 6, S4 = at(49) - 6, S5 = at(90) - 6, S6 = at(113) - 6;
const GROUPS = autoGroups(W);
const HL = new Set([2, 4, 7, 8, 11, 17, 18, 20, 22, 25, 26, 28, 30, 40, 41, 44, 48, 50, 54, 57, 58, 61, 67, 70, 71, 77, 81, 82, 88, 89, 95, 96, 97, 103, 104, 106, 112, 118, 120, 123]);
const bounce = {damping: 10, stiffness: 200, mass: 0.6};

const CardTile: React.FC<{p: number; name: string; rate: string; hot?: boolean; pay?: string; payHot?: boolean; sub?: string}> = ({p, name, rate, hot, pay, payHot, sub}) => (
  <div style={{opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 90}px) scale(${0.85 + 0.15 * Math.min(p, 1.04)})`}}>
    <div style={{width: 440, height: 270, borderRadius: 30, background: hot ? C.ink : '#fff', color: hot ? '#fff' : C.ink, padding: '26px 30px', boxSizing: 'border-box',
      boxShadow: '0 14px 34px rgba(60,30,10,0.16)', position: 'relative', fontFamily}}>
      <div style={{width: 70, height: 50, borderRadius: 10, background: hot ? C.orange : C.muted}}/>
      <div style={{fontSize: 28, fontWeight: 800, marginTop: 18, color: hot ? '#CFC6BE' : C.grey}}>{name}</div>
      <div style={{fontSize: 76, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1.05, color: hot ? '#fff' : C.ink}}>{rate}<span style={{fontSize: 30, letterSpacing: 0}}> APR</span></div>
    </div>
    {pay && <div style={{marginTop: 18, fontSize: 52, fontWeight: 800, letterSpacing: -1.5, color: payHot ? C.orange : C.ink}}>{pay}
      {sub && <div style={{fontSize: 26, fontWeight: 800, color: C.grey, letterSpacing: 0}}>{sub}</div>}</div>}
  </div>
);

// ---------------- scene 1: two cards, $500 extra ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const extra = sp(f, at(17), bounce);
  const cam = interpolate(f, [0, 12, S2], [1.04, 1, 1.05], {...CL, easing: ease});
  // both cards land at once; each rate counts up as it is said, and that card pulses
  const a = sp(f, -6, bounce), b = sp(f, 4, bounce);
  const rA = Math.round(interpolate(f, [at(6), at(8)], [0, 29], CL)), rB = Math.round(interpolate(f, [at(10), at(11) + 4], [0, 18], CL));
  const pulse = (t: number) => { const d = f - t; return d >= 0 && d < 12 ? Math.sin(d / 12 * Math.PI) * 0.07 : 0; };
  const bob = (k: number) => (1 + Math.sin((f + k) / 14)) * 4;  // 0-8 px, downward only: never over the label
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 60%'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 650, display: 'flex', gap: 60}}>
        <div style={{transform: `translateY(${bob(0)}px) rotate(${1.5 * Math.min(a, 1)}deg) scale(${1 + pulse(at(7))})`}}>
          <CardTile p={a} name="Card A" rate={f < at(6) ? '?%' : `${rA}%`} hot/></div>
        <div style={{transform: `translateY(${bob(20)}px) rotate(${-1.5 * Math.min(b, 1)}deg) scale(${1 + pulse(at(11))})`}}>
          <CardTile p={b} name="Card B" rate={f < at(10) ? '?%' : `${rB}%`}/></div>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 960, opacity: Math.min(extra * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(extra, 1.06)})`, transformOrigin: 'left center'}}>
        <Box w={460} style={{padding: '20px 26px'}}><Cap t="Extra this month" c={C.orange}/><div style={{fontSize: 80, fontWeight: 800, letterSpacing: -3, color: C.orange}}>$500</div></Box>
      </div>
      <div style={{position: 'absolute', left: 580, top: 1150}}><Person who="him" mood={f >= at(17) ? 'happy' : f >= at(7) ? 'worried' : 'neutral'} h={460} from={1}
        changedAt={f >= at(17) ? at(17) : at(7)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: he splits it ----------------
const Split: React.FC = () => {
  const f = useCurrentFrame();
  const u = interpolate(f, [at(22), at(24) + 4], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const fair = sp(f, at(27), bounce);
  const coin = (x1: number, k: number) => { const v = interpolate(f, [at(22) + k * 3, at(22) + k * 3 + 14], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
    const vis = v > 0 && v < 1 ? 1 : 0;
    return <div key={`${x1}${k}`} style={{position: 'absolute', left: 520 + (x1 - 520) * v - 30, top: 1080 + (900 - 1080) * v - 140 * Math.sin(v * Math.PI), opacity: vis,
      width: 60, height: 60, borderRadius: 30, background: C.orange, color: '#fff', fontSize: 32, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center',
      transform: `rotate(${v * 360}deg)`}}>$</div>; };
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, display: 'flex', gap: 60}}>
        <CardTile p={1} name="Card A" rate="29%" hot pay={u > 0.5 ? '+$250' : ' '}/>
        <CardTile p={1} name="Card B" rate="18%" pay={u > 0.5 ? '+$250' : ' '}/>
      </div>
      {[0, 1, 2].map(k => coin(290, k))}{[0, 1, 2].map(k => coin(790, k))}
      <Chip p={fair} t="Feels fair" x={GRID.l} y={1100} dark size={34}/>
      <div style={{position: 'absolute', left: 580, top: 1150}}><Person who="him" mood={f >= at(27) ? 'happy' : 'neutral'} h={460} from={0} changedAt={at(27)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: "Why are you paying the cheap one?" ----------------
const Partner: React.FC = () => {
  const f = useCurrentFrame();
  const q = sp(f, at(35) - 2, bounce), a = sp(f, at(44) - 2, bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, display: 'flex', gap: 24, transform: 'scale(0.62)', transformOrigin: 'left top'}}>
        <CardTile p={1} name="Card A" rate="29%" hot pay="+$250"/>
        <CardTile p={1} name="Card B" rate="18%" pay="+$250" payHot/>
      </div>
      <div style={{position: 'absolute', right: 70, top: 900, textAlign: 'right'}}><Bubble p={q} text="Why are you paying the cheap one?" w={460} size={38}/></div>
      <div style={{position: 'absolute', left: GRID.l, top: 1040}}><Bubble p={a} dark text="Everyone does it this way." w={440} size={36}/></div>
      <div style={{position: 'absolute', left: 120, top: 1160}}><Person who="him" mood={f >= at(44) ? 'confused' : 'happy'} h={460} from={0} changedAt={at(44)}/></div>
      <div style={{position: 'absolute', left: 520, top: 1160}}><Person who="her" mood={f >= at(35) ? 'confused' : 'neutral'} h={460} from={S3 + 6} changedAt={at(35)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: 1.4 million cardholders, a coin flip ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S4 + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const fill = interpolate(f, [at(62), at(71) + 6], [0, 1], {...CL, easing: ease});
  const pct = (51.5 * fill).toFixed(1);
  const flip = sp(f, at(81), bounce), gap = sp(f, at(86), bounce), label = sp(f, S4 + 6, bounce);
  const BW = 876;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 180}px)`}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <Cap t="Where the extra payment went · on average" c={C.orange}/>
          <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -1, marginTop: 8}}>1.4 million cardholders, two or more cards</div>
          <div style={{position: 'relative', height: 110, marginTop: 22, borderRadius: 20, overflow: 'hidden', background: '#F6F2ED'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: BW * 0.515 * fill, background: C.ink}}/>
            <div style={{position: 'absolute', left: BW * 0.515 * fill, top: 0, bottom: 0, width: BW * 0.485 * fill, background: C.muted}}/>
            <div style={{position: 'absolute', left: BW / 2 - 2, top: 0, bottom: 0, width: 4, background: C.orange, opacity: fill}}/>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 16}}>
            <div style={{opacity: fill > 0.02 ? 1 : 0}}><div style={{fontSize: 72, fontWeight: 800, letterSpacing: -2.5}}>{pct}%</div><div style={{fontSize: 26, fontWeight: 800, color: C.grey}}>to the expensive card</div></div>
            <div style={{textAlign: 'right', opacity: fill}}><div style={{fontSize: 72, fontWeight: 800, letterSpacing: -2.5, color: C.grey}}>{(100 - 51.5 * fill).toFixed(1)}%</div>
              <div style={{fontSize: 26, fontWeight: 800, color: C.grey}}>to the cheap card</div></div>
          </div>
        </Box>
        <div style={{marginTop: 22, opacity: Math.min(label * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(label, 1.06)})`, transformOrigin: 'left center'}}>
          <span style={{fontFamily, fontWeight: 800, fontSize: 28, background: '#fff', color: C.ink, borderRadius: 999, padding: '12px 26px', boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>
            UK bank records · 1.4M people · 2 years</span>
        </div>
      </div>
      <Chip p={flip} t="Basically a coin flip" x={GRID.l} y={1210} orange size={34}/>
      <Chip p={gap} t="Rates 6.3 points apart, on average" x={GRID.l} y={1310} size={28}/>
      <div style={{position: 'absolute', left: 640, top: 1310}}><Person who="him" mood={f >= at(81) ? 'worried' : 'confused'} h={320} from={S4 + 8} changedAt={at(81)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: all the extra to 29%, clear it first, then 18% ----------------
const Fix: React.FC = () => {
  const f = useCurrentFrame();
  const take = sp(f, S5 + 3, bounce);
  const r1 = sp(f, at(98), bounce), r2 = sp(f, at(106), bounce), shot = sp(f, at(105) + 4, bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(take * 1.4, 1), transform: `translateY(${(1 - take) * 180}px)`}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <Cap t="This month's $500 extra"/>
          {[[r1, '1 · Card A · 29%', 'all $500 extra, until it\'s gone', '+$500'], [r2, '2 · Card B · 18%', 'next, once Card A is cleared', 'then']].map(([p, t, s, v], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 22px', marginTop: 14, borderRadius: 20, background: i === 0 ? C.ink : '#F6F2ED',
              color: i === 0 ? '#fff' : C.ink, opacity: Math.min((p as number) * 1.6, 1), transform: `translateX(${(1 - Math.min(p as number, 1)) * 140}px)`}}>
              <div style={{flex: 1}}><div style={{fontSize: 40, fontWeight: 800}}>{t as string}</div><div style={{fontSize: 26, fontWeight: 700, color: i === 0 ? '#CFC6BE' : C.grey}}>{s as string}</div></div>
              <div style={{fontSize: 56, fontWeight: 800, letterSpacing: -2, color: C.orange}}>{v as string}</div></div>))}
        </Box>
      </div>
      <Chip p={shot} t="Screenshot this" x={GRID.l} y={1060} dark size={32}/>
      <div style={{position: 'absolute', left: 120, top: 1200}}><Person who="him" mood={f >= at(98) ? 'happy' : 'confused'} h={420} from={0} changedAt={at(98)}/></div>
      <div style={{position: 'absolute', left: 500, top: 1200}}><Person who="her" mood="happy" h={420} from={0} changedAt={at(91)}/></div>
    </AbsoluteFill>
  );
};

const Send: React.FC = () => {
  const f = useCurrentFrame();
  const cite = sp(f, at(116));
  return (
    <AbsoluteFill>
      <ShareSheet start={S6 + 2} tap={at(123) + 4} title="Two cards? Don't split it" sub="extra goes to the higher rate" thumbTop="high rate" thumbBottom="51.5%"
        who="The friend paying a bit on every card" whoSub="splits it evenly" initials="EC"/>
      <div style={{position: 'absolute', left: GRID.l, top: 1180, fontFamily, opacity: cite}}>
        <div style={{fontSize: 28, fontWeight: 800, color: C.grey}}>Gathergood, Mahoney, Stewart & Weber</div>
        <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 4}}>American Economic Review, 2019</div>
        <div style={{display: 'inline-block', marginTop: 16, fontSize: 28, fontWeight: 800, background: '#fff', color: C.ink, borderRadius: 999, padding: '10px 24px',
          boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>Full study in the caption</div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 4, 0.3], ['pop', at(7), 0.25], ['pop', at(11), 0.25], ['pop', at(17), 0.35],
  ['whoosh', S2, 0.4], ['pop', at(22), 0.3], ['pop', at(24), 0.3], ['pop', at(27), 0.35],
  ['whoosh', S3, 0.45], ['pop', at(35) - 2, 0.35], ['pop', at(44) - 2, 0.35],
  ['whoosh', S4, 0.45], ['pop', at(57), 0.3], ['thud', at(71), 0.5], ['pop', at(81), 0.35], ['pop', at(86), 0.3],
  ['whoosh', S5, 0.45], ['pop', at(98), 0.35], ['pop', at(106), 0.3], ['pop', at(105) + 4, 0.3],
  ['whoosh', S6, 0.45], ['pop', at(123) + 4, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S35TwoCards: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Split/></Scene>
    <Scene from={S3} to={S4}><Partner/></Scene>
    <Scene from={S4} to={S5}><Study/></Scene>
    <Scene from={S5} to={S6}><Fix/></Scene>
    <Scene from={S6} to={END_S35C} last><Send/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <div style={{position: 'absolute', left: GRID.l, top: 590, fontFamily, fontSize: 22, fontWeight: 800, color: C.grey, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE · REAL STUDY</div>
    <Audio src={staticFile('s35c.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S35TwoCardsCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 310, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 80, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Two cards. $500 extra.</div>
      <div><span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
        <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>How do you split it?</span></div>
      <div style={{fontSize: 48, color: C.grey, marginTop: 16}}>What 1.4 million cardholders did</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 760, display: 'flex', gap: 60}}>
      <CardTile p={1} name="Card A" rate="29%" hot pay="$250?"/>
      <CardTile p={1} name="Card B" rate="18%" pay="$250?"/>
    </div>
    <div style={{position: 'absolute', left: 140, top: 1180}}><Person who="him" mood="confused" h={420}/></div>
    <div style={{position: 'absolute', left: 520, top: 1180}}><Person who="her" mood="confused" h={420}/></div>
  </AbsoluteFill>
);
