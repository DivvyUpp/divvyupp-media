// Study Reel S32 (2026-11-30-s32-reach): the snack within reach. Illustrative man, friend and $2 chocolate bar.
// Study: Bushong, King, Camerer & Rangel, "Pavlovian Processes in Consumer Choice", American Economic Review 100(4), 2010.
// Experiment 1: 57 Caltech students bid real money (BDM auction) on snacks shown as text, image or the real item; mean bids
// 68c (text), 71c (image), 113c (real): willingness to pay "increased by 61 percent". Experiment 4: 30 students, the real item
// behind a transparent plexiglass wall, out of reach: 81c, vs 114c real and 70c picture. Lab study, snacks.
// "Put it back on the shelf and decide from there" is our move, not tested by the study (labelled on screen).
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, Sequence, Easing} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Scene, Person} from './S10Person';
import {Headline, Frost, Box, Cap, Chip, sp, timing, Word, GRID, autoGroups, Bubble, ShareSheet, BarRow} from './reelkit';
import wordsJson from './words_s32r.json';

const W = wordsJson as Word[];
const {at, end} = timing(W);
export const END_S32R = end;
const S2 = at(22) - 6, S3 = at(35) - 6, S4 = at(75) - 6, S5 = at(98) - 6, S6 = at(112) - 6, S7 = at(130) - 6;
const GROUPS = autoGroups(W);
const HL = new Set([5, 7, 10, 13, 14, 16, 18, 19, 23, 26, 32, 35, 41, 42, 49, 52, 55, 56, 58, 62, 66, 67, 68, 69, 73, 82, 84, 87, 92, 94, 96, 100, 104, 107, 111, 116, 119, 123, 127, 128, 134, 137, 143]);
const bounce = {damping: 10, stiffness: 200, mass: 0.6};

// a chocolate bar drawn in brand colours (no logo, no emoji)
const Bar: React.FC<{w?: number}> = ({w = 260}) => (
  <div style={{width: w, height: w * 0.42, borderRadius: 18, background: C.ink, position: 'relative', boxShadow: '0 12px 26px rgba(60,30,10,0.22)', overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: w * 0.28, top: 0, bottom: 0, width: w * 0.44, background: C.orange, display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontFamily, fontWeight: 800, fontSize: w * 0.09, letterSpacing: 1}}>CHOCOLATE</div>
  </div>
);
const Tag: React.FC<{t: string; p?: number}> = ({t, p = 1}) => (
  <div style={{display: 'inline-block', opacity: Math.min(p * 1.6, 1), transform: `scale(${0.6 + 0.4 * Math.min(p, 1.06)}) rotate(-6deg)`, background: '#fff', color: C.ink, fontFamily,
    fontWeight: 800, fontSize: 44, padding: '8px 22px', borderRadius: 14, border: `4px solid ${C.ink}`}}>{t}</div>
);
// the counter by the register
const Counter: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1060, height: 26, background: C.muted, borderRadius: 13, marginLeft: 50, marginRight: 50}}/>
);

// ---------------- scene 1: the bar by the register ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const cam = interpolate(f, [0, S2], [1, 1.06], CL);
  const tag = sp(f, at(18) - 2, bounce), never = sp(f, at(16), bounce), line = sp(f, at(2), bounce);
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '40% 60%'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 660}}><Chip p={f < 2 ? 1 : 1} t="Checkout" x={0} y={0} dark size={30}/></div>
      <div style={{position: 'absolute', left: GRID.l, top: 760, opacity: Math.min(line * 1.6, 1)}}>
        <Box w={420} style={{padding: '20px 26px'}}><Cap t="Order total"/><div style={{fontSize: 64, fontWeight: 800, letterSpacing: -2}}>$43.20</div></Box>
      </div>
      <div style={{position: 'absolute', left: 560, top: 860, transform: `translateY(${(1 - Math.min(sp(f, at(7) - 4, bounce), 1)) * -120}px)`}}><Bar/></div>
      <div style={{position: 'absolute', left: 720, top: 800}}><Tag t="$2" p={tag}/></div>
      <Counter/>
      <Chip p={never} t="Online? He'd never pay that" x={GRID.l} y={960} orange size={30}/>
      <div style={{position: 'absolute', left: 140, top: 1110}}><Person who="him" mood="neutral" h={500} from={1}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: he grabs it; "You don't even like that one." ----------------
const Grab: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [at(26) - 4, at(28)], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const q = sp(f, at(29) - 2, bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 560 - 360 * g, top: 860 + 150 * g - 120 * Math.sin(g * Math.PI), transform: `rotate(${-18 * g}deg) scale(${1 - 0.2 * g})`}}><Bar/></div>
      <Counter/>
      <div style={{position: 'absolute', right: 70, top: 680, textAlign: 'right'}}><Bubble p={q} text="You don't even like that one." w={520} size={42}/></div>
      <div style={{position: 'absolute', left: 120, top: 1110}}><Person who="him" mood={f >= at(29) ? 'confused' : 'happy'} h={480} from={0} changedAt={at(29)}/></div>
      <div style={{position: 'absolute', left: 520, top: 1110}}><Person who="her" mood={f >= at(29) ? 'confused' : 'neutral'} h={480} from={S2 + 4}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: the auction, name vs photo vs real (true scale), +61% ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S3 + 2, {damping: 15, stiffness: 140, mass: 0.8}), label = sp(f, S3 + 8, bounce);
  const r1 = sp(f, S3 + 8, bounce), r2 = sp(f, at(54), bounce), r3 = sp(f, at(57), bounce);
  const pct = sp(f, at(68) - 2, bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 180}px)`}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <Cap t="Average bid for the same snack" c={C.orange}/>
          <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -1, marginTop: 6}}>Real money, the same snacks, shown 3 ways</div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 22, marginTop: 20}}>
            <BarRow p={r1} label="Just the name" value={68} max={113} text="68¢" width={420}/>
            <BarRow p={r2} label="A photo" value={71} max={113} text="71¢" width={420}/>
            <BarRow p={r3 > 0 && f >= at(65) ? r3 : 0} label="Real, in front of them" value={113} max={113} text="$1.13" width={420} hot/>
          </div>
        </Box>
        <div style={{marginTop: 22, opacity: Math.min(label * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(label, 1.06)})`, transformOrigin: 'left center'}}>
          <span style={{fontFamily, fontWeight: 800, fontSize: 28, background: '#fff', color: C.ink, borderRadius: 999, padding: '12px 26px', boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>
            Caltech lab · 57 students · real money</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 1230, opacity: Math.min(pct * 1.6, 1), transform: `scale(${0.6 + 0.4 * Math.min(pct, 1.06)})`, transformOrigin: 'left center'}}>
        <Box w={420} style={{padding: '18px 26px'}}><Cap t="Same snack" c={C.orange}/><div style={{fontSize: 96, fontWeight: 800, letterSpacing: -4, lineHeight: 1, color: C.orange}}>+61%</div></Box>
      </div>
      <div style={{position: 'absolute', left: 600, top: 1300}}><Person who="him" mood={f >= at(68) ? 'worried' : 'confused'} h={340} from={S3 + 8} changedAt={at(68)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: behind a clear wall, out of reach ----------------
const Wall: React.FC = () => {
  const f = useCurrentFrame();
  const wall = interpolate(f, [at(80) - 4, at(84)], [0, 1], {...CL, easing: ease});
  const card = sp(f, at(93) - 4, {damping: 15, stiffness: 140, mass: 0.8});
  const r1 = sp(f, at(93) - 2, bounce), r2 = sp(f, at(96) - 2, bounce), lab = sp(f, at(85), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 600, top: 690}}><Bar w={300}/></div>
      <div style={{position: 'absolute', left: 520, top: 640 - (1 - wall) * 500, width: 30, height: 360, borderRadius: 10, opacity: wall,
        background: 'linear-gradient(90deg, rgba(160,200,230,0.35), rgba(255,255,255,0.75), rgba(160,200,230,0.35))', border: '3px solid rgba(120,150,170,0.6)'}}/>
      <Chip p={lab} t="In plain sight · out of reach" x={560} y={860} dark size={28}/>
      <div style={{position: 'absolute', left: GRID.l, top: 1050, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 140}px)`}}>
        <Box w={940} style={{padding: '24px 32px'}}>
          <Cap t="Follow-up · 30 students · average bid" c={C.orange}/>
          <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 16}}>
            <BarRow p={r1} label="Real, within reach" value={114} max={114} text="$1.14" width={420}/>
            <BarRow p={r2} label="Behind the clear wall" value={81} max={114} text="81¢" width={420} hot/>
          </div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 140, top: 690}}><Person who="him" mood={f >= at(93) ? 'confused' : 'neutral'} h={300} from={0} changedAt={at(93)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: it was reach, not sight ----------------
const Reach: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, S5 + 4, bounce), b = sp(f, at(102) - 2, bounce);
  const tile = (p: number, cap: string, big: string, hot: boolean) => (
    <div style={{opacity: Math.min(p * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.06)})`, transformOrigin: 'left center'}}>
      <Box w={450} style={{padding: '22px 28px', background: hot ? C.ink : '#fff', color: hot ? '#fff' : C.ink}}>
        <Cap t={cap} c={hot ? '#CFC6BE' : C.grey}/><div style={{fontSize: 56, fontWeight: 800, letterSpacing: -1.5, color: hot ? C.orange : C.grey}}>{big}</div></Box>
    </div>);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 660, display: 'flex', gap: 40}}>
        {tile(a, 'Just seeing it', 'Barely', false)}
        {tile(b, 'Being able to grab it', 'This', true)}
      </div>
      <div style={{position: 'absolute', left: 120, top: 1130}}><Person who="him" mood={f >= at(107) ? 'happy' : 'confused'} h={480} from={0} changedAt={at(107)}/></div>
      <div style={{position: 'absolute', left: 520, top: 1130}}><Person who="her" mood={f >= at(110) ? 'happy' : 'neutral'} h={480} from={S5 + 4} changedAt={at(110)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: back on the shelf, decide from there ----------------
const Fix: React.FC = () => {
  const f = useCurrentFrame();
  const back = interpolate(f, [at(113), at(119)], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const r1 = sp(f, S6 + 3, bounce), r2 = sp(f, at(120) - 2, bounce), r3 = sp(f, at(123) - 2, bounce), no = sp(f, at(127), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}>
        <Box w={940} style={{padding: '26px 32px'}}>
          <Cap t="At the register"/>
          {[[r1, 'Put it back on the shelf'], [r2, 'Step back'], [r3, 'Decide from there']].map(([p, t], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 20px', marginTop: 12, borderRadius: 18, background: i === 2 ? C.ink : '#F6F2ED',
              color: i === 2 ? '#fff' : C.ink, opacity: Math.min((p as number) * 1.6, 1), transform: `translateX(${(1 - Math.min(p as number, 1)) * 140}px)`}}>
              <div style={{width: 46, height: 46, borderRadius: 23, background: C.orange, color: '#fff', fontSize: 26, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
              <div style={{fontSize: 38, fontWeight: 800}}>{t as string}</div></div>))}
          <div style={{fontSize: 22, fontWeight: 800, color: C.grey, marginTop: 14}}>OUR TIP, NOT THE STUDY'S</div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 470 + 150 * back, top: 1300 - 160 * back, transform: `scale(${0.8})`, opacity: 1 - 0.3 * back}}><Bar w={220}/></div>
      <div style={{position: 'absolute', left: 560, top: 1200, width: 300, height: 18, borderRadius: 9, background: C.muted, opacity: back > 0 ? 1 : 0.4}}/>
      <Chip p={no} t="He doesn't want it" x={GRID.l} y={1120} orange size={32}/>
      <div style={{position: 'absolute', left: 140, top: 1210}}><Person who="him" mood={f >= at(127) ? 'happy' : 'neutral'} h={440} from={0} changedAt={at(127)}/></div>
    </AbsoluteFill>
  );
};

const Send: React.FC = () => {
  const f = useCurrentFrame();
  const cite = sp(f, at(134));
  return (
    <AbsoluteFill>
      <ShareSheet start={S7 + 2} tap={at(143) + 4} title="Why the checkout gets you" sub="within reach, people bid 61% more" thumbTop="same snack" thumbBottom="+61%"
        who="The friend who grabs one more thing" whoSub="at every register" initials="GR"/>
      <div style={{position: 'absolute', left: GRID.l, top: 1180, fontFamily, opacity: cite}}>
        <div style={{fontSize: 28, fontWeight: 800, color: C.grey}}>Bushong, King, Camerer & Rangel</div>
        <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 4}}>American Economic Review, 2010</div>
        <div style={{display: 'inline-block', marginTop: 16, fontSize: 28, fontWeight: 800, background: '#fff', color: C.ink, borderRadius: 999, padding: '10px 24px',
          boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>Full study in the caption</div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', at(7) - 4, 0.3], ['pop', at(16), 0.3], ['pop', at(18) - 2, 0.35],
  ['whoosh', S2, 0.4], ['whoosh', at(26) - 4, 0.3], ['pop', at(29) - 2, 0.35],
  ['whoosh', S3, 0.45], ['pop', at(52), 0.3], ['pop', at(56), 0.3], ['pop', at(65), 0.35], ['thud', at(68) - 2, 0.5],
  ['whoosh', S4, 0.45], ['whoosh', at(80) - 4, 0.35], ['pop', at(93) - 2, 0.3], ['thud', at(96) - 2, 0.45],
  ['whoosh', S5, 0.45], ['pop', S5 + 4, 0.3], ['pop', at(102) - 2, 0.35],
  ['whoosh', S6, 0.45], ['pop', at(113) - 2, 0.3], ['pop', at(120) - 2, 0.3], ['pop', at(123) - 2, 0.3], ['pop', at(127), 0.35],
  ['whoosh', S7, 0.45], ['pop', at(143) + 4, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S32Reach: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Grab/></Scene>
    <Scene from={S3} to={S4}><Study/></Scene>
    <Scene from={S4} to={S5}><Wall/></Scene>
    <Scene from={S5} to={S6}><Reach/></Scene>
    <Scene from={S6} to={S7}><Fix/></Scene>
    <Scene from={S7} to={END_S32R} last><Send/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <div style={{position: 'absolute', left: GRID.l, top: 590, fontFamily, fontSize: 22, fontWeight: 800, color: C.grey, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE · REAL STUDY</div>
    <Audio src={staticFile('s32r.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S32ReachCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 310, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 80, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Same snack.</div>
      <div><span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
        <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>61% more</span> within reach</div>
      <div style={{fontSize: 48, color: C.grey, marginTop: 16}}>Why the checkout gets you</div>
      <div style={{fontSize: 30, color: C.grey, marginTop: 10}}>Caltech lab study · students · snacks</div>
    </div>
    <div style={{position: 'absolute', left: 560, top: 820}}><Bar w={320}/></div>
    <div style={{position: 'absolute', left: 760, top: 760}}><Tag t="$2"/></div>
    <div style={{position: 'absolute', left: 140, top: 1120}}><Person who="him" mood="confused" h={480}/></div>
    <div style={{position: 'absolute', left: 520, top: 1120}}><Person who="her" mood="happy" h={480}/></div>
  </AbsoluteFill>
);
