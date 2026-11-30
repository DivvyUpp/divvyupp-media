// Study Reel S25 (2026-11-30-s25-points): "Put it on mine. I get points." Person-led story, illustrative diner.
// Study: Agarwal, Chakravorti & Lunn, Federal Reserve Bank of Chicago WP 2010-19: cardholders at one large US bank given an
// average of about $25 cash back spent about $79 more a month on that card and carried about $191 more card debt in the first
// quarter; about $76 and $197 over the next nine months. Some of the spending moved from other cards (their debt fell).
// The $286 bill, the $38 interest and the $12 points are illustrative.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, Sequence} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Scene, Person} from './S10Person';
import {Headline, Frost, Box, Cap, Chip, sp, timing, Word, GRID, autoGroups, Bubble, BarRow, ShareSheet} from './reelkit';
import wordsJson from './words_s25p.json';

const W = wordsJson as Word[];
const {at, end} = timing(W);
export const END_S25P = end;
const S2 = at(17) - 6, S3 = at(57) - 6, S4 = at(64) - 6, S5 = at(95) - 6, S6 = at(103) - 6;
const GROUPS = autoGroups(W);
const HL = new Set([6, 7, 13, 14, 16, 20, 31, 32, 33, 38, 39, 42, 50, 52, 56, 57, 58, 62, 74, 75, 83, 86, 87, 90, 94, 97, 100, 101, 112, 113]);
const bounce = {damping: 10, stiffness: 200, mass: 0.6};

// Opening (Srini 2026-11-30: "the start can use more activity"): the lines pop in one by one, the total counts up,
// then flashes orange on "bill".
const Receipt: React.FC<{rows: number[]; total: number; hot: boolean}> = ({rows, total, hot}) => (
  <Box w={440} style={{padding: '26px 30px'}}>
    <Cap t="Table 6 · dinner for 6"/>
    {[['Mains', '$198'], ['Drinks', '$46'], ['Tax + tip', '$42']].map(([a, b], i) => (
      <div key={a} style={{display: 'flex', justifyContent: 'space-between', fontSize: 30, fontWeight: 700, color: C.grey, marginTop: 12,
        opacity: Math.min(rows[i] * 1.6, 1), transform: `translateX(${(1 - Math.min(rows[i], 1)) * -60}px)`}}><span>{a}</span><span>{b}</span></div>))}
    <div style={{height: 3, background: C.line, margin: '16px 0 10px'}}/>
    <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 46, fontWeight: 800, letterSpacing: -1, color: hot ? C.orange : C.ink}}>
      <span>Total</span><span>${Math.round(total)}</span></div>
  </Box>
);

// ---------------- scene 1: the bill, "I get points", the table cheers ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const grab = sp(f, at(3), bounce), say = sp(f, at(8) - 2, bounce), charged = sp(f, at(12), bounce), cheer = sp(f, at(15), bounce);
  const rows = [sp(f, -8, bounce), sp(f, 5, bounce), sp(f, 11, bounce)];
  const total = 198 + 46 * Math.min(rows[1], 1) + 42 * Math.min(rows[2], 1);
  const hot = f >= at(7) - 2 && f < at(8) + 6;
  const g = Math.min(grab, 1.1);
  const cam = interpolate(f, [0, 12, S2], [1.04, 1, 1.05], {...CL, easing: ease});
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 60%'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 650, transform: `translate(${g * -10}px, ${g * 40}px) rotate(${-8 * g}deg)`, transformOrigin: '20% 80%'}}>
        <Receipt rows={rows} total={total} hot={hot}/></div>
      <div style={{position: 'absolute', left: 560, top: 660}}>
        <Box w={450} style={{padding: '22px 26px', opacity: Math.min(charged * 1.6, 1), transform: `translateY(${(1 - Math.min(charged, 1)) * -50}px)`}}>
          <Cap t="Rewards card"/>
          <div style={{fontSize: 36, fontWeight: 800, marginTop: 6}}>Dinner · −$286</div>
          <div style={{fontSize: 30, fontWeight: 800, color: C.orange, marginTop: 4}}>+ points earned</div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 560, top: 1000}}><Bubble p={say} dark text="Put it on mine. I get points." w={450}/></div>
      <Chip p={cheer} t="Everyone cheers" x={560} y={1160} size={32}/>
      <div style={{position: 'absolute', left: 110, top: 1110}}><Person who="him" mood={f >= at(3) ? 'happy' : 'neutral'} h={520} from={1} changedAt={at(3)}/></div>
      <div style={{position: 'absolute', left: 600, top: 1330}}><Person who="her" mood={f >= at(15) ? 'happy' : 'neutral'} h={300} from={9} changedAt={at(15)}/></div>
      <div style={{position: 'absolute', left: 800, top: 1330}}><Person who="him" mood={f >= at(15) ? 'happy' : 'neutral'} h={300} from={18} changedAt={at(15)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: what one bank saw ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const b1 = interpolate(f, [at(31), at(33) + 6], [0, 1], {...CL, easing: ease});
  const b2 = interpolate(f, [at(38), at(42) + 6], [0, 1], {...CL, easing: ease});
  const b3 = interpolate(f, [at(50), at(56) + 6], [0, 1], {...CL, easing: ease});
  const label = sp(f, at(44), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 180}px)`}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <Cap t="One large US bank · cardholders given cash back" c={C.orange}/>
          <div style={{display: 'flex', flexDirection: 'column', gap: 24, marginTop: 26}}>
            <BarRow p={Math.max(b1, 0.02)} label="Cash back" value={25} max={191} text="about $25" width={360}/>
            <BarRow p={Math.max(b2, 0.02)} label="More spending, a month" value={79} max={191} text="+$79" width={360} hot/>
            <BarRow p={Math.max(b3, 0.02)} label="More card debt (total)" value={191} max={191} text="+$191" width={360} hot/>
          </div>
        </Box>
        <div style={{marginTop: 22, opacity: Math.min(label * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(label, 1.06)})`, transformOrigin: 'left center'}}>
          <span style={{fontFamily, fontWeight: 800, fontSize: 28, background: '#fff', color: C.ink, borderRadius: 999, padding: '12px 26px', boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>
            one bank · some spending moved from other cards</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 110, top: 1250}}><Person who="him" mood={f >= at(52) ? 'confused' : 'happy'} h={400} from={S2 + 8} changedAt={at(52)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: nine months later ----------------
const Later: React.FC = () => {
  const f = useCurrentFrame();
  const run = interpolate(f, [S3 + 4, at(63) + 4], [0, 1], {...CL, easing: ease});
  const still = sp(f, at(62), bounce);
  const months = Array.from({length: 12}, (_, i) => i + 1);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}><Cap t="Months after the cash back"/><Cap t={`month ${Math.max(1, Math.round(12 * run))}`} c={C.ink}/></div>
          <div style={{display: 'flex', gap: 8, marginTop: 18}}>
            {months.map(m => { const on = m <= Math.round(12 * run);
              return <div key={m} style={{flex: 1, height: 54, borderRadius: 12, background: on ? (m >= 4 ? C.orange : C.ink) : '#F6F2ED', color: on ? '#fff' : C.grey,
                fontSize: 24, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{m}</div>; })}
          </div>
          <div style={{display: 'flex', gap: 24, marginTop: 26}}>
            <Box w={420} style={{background: '#F6F2ED', boxShadow: 'none'}}><Cap t="Months 4-12 · spending"/><div style={{fontSize: 64, fontWeight: 800, color: C.orange, letterSpacing: -2}}>+$76</div><div style={{fontSize: 24, fontWeight: 700, color: C.grey}}>about, per month</div></Box>
            <Box w={420} style={{background: '#F6F2ED', boxShadow: 'none'}}><Cap t="Months 4-12 · card debt"/><div style={{fontSize: 64, fontWeight: 800, color: C.orange, letterSpacing: -2}}>+$197</div><div style={{fontSize: 24, fontWeight: 700, color: C.grey}}>about</div></Box>
          </div>
        </Box>
      </div>
      <Chip p={still} t="Still there" x={GRID.l} y={1150} dark size={34}/>
      <div style={{position: 'absolute', left: 560, top: 1150}}><Person who="him" mood="worried" h={440} from={S3 + 6}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: the friend's question, the app ----------------
const Check: React.FC = () => {
  const f = useCurrentFrame();
  const ask = sp(f, S4 + 4, bounce), app = sp(f, at(80), {damping: 15, stiffness: 140, mass: 0.8});
  const r1 = sp(f, at(83), bounce), r2 = sp(f, at(87), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', right: 70, top: 650, textAlign: 'right'}}><Bubble p={ask} text="What did your interest cost you last month?" w={620} size={38}/></div>
      <div style={{position: 'absolute', left: GRID.l, top: 880, opacity: Math.min(app * 1.4, 1), transform: `translateY(${(1 - app) * 160}px)`}}>
        <Box w={600} style={{padding: '26px 30px'}}>
          <Cap t="Card app · last month"/>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 16, opacity: Math.min(r1 * 1.6, 1)}}>
            <span style={{fontSize: 34, fontWeight: 800}}>Interest paid</span><span style={{fontSize: 60, fontWeight: 800, color: C.orange, letterSpacing: -2}}>$38</span></div>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8, opacity: Math.min(r2 * 1.6, 1)}}>
            <span style={{fontSize: 34, fontWeight: 800}}>Points, in dollars</span><span style={{fontSize: 60, fontWeight: 800, letterSpacing: -2}}>$12</span></div>
          <div style={{fontSize: 22, fontWeight: 800, color: C.grey, marginTop: 10, letterSpacing: 1}}>ILLUSTRATIVE NUMBERS</div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 150, top: 1290}}><Person who="him" mood={f >= at(87) ? 'worried' : 'confused'} h={360} from={S4 + 6} changedAt={at(87)}/></div>
      <div style={{position: 'absolute', left: 420, top: 1290}}><Person who="her" mood="neutral" h={360} from={S4 + 10}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: the laugh, the check to keep ----------------
const Move: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S5 + 3, {damping: 15, stiffness: 140, mass: 0.8});
  const shot = sp(f, at(101), bounce);
  const laugh = f >= at(96);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 180}px)`}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <Cap t="Points check · once a month" c={C.orange}/>
          {[['1', 'Interest you paid', 'in dollars'], ['2', 'Points you earned', 'in dollars'], ['3', 'Interest bigger?', 'the points cost you']].map(([n, t, s], i) => {
            const p = sp(f, S5 + 8 + i * 5, bounce);
            return <div key={n} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '16px 22px', marginTop: 14, borderRadius: 20, background: '#F6F2ED',
              opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 140}px)`}}>
              <div style={{width: 54, height: 54, borderRadius: 27, background: C.ink, color: '#fff', fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
              <div><div style={{fontSize: 38, fontWeight: 800}}>{t}</div><div style={{fontSize: 24, fontWeight: 700, color: C.grey}}>{s}</div></div></div>; })}
        </Box>
      </div>
      <Chip p={shot} t="Screenshot this" x={GRID.l} y={1210} dark size={32}/>
      {[['him', 120], ['her', 330], ['him', 540]].map(([w, x], i) => (
        <div key={i} style={{position: 'absolute', left: x as number, top: 1330}}>
          <Person who={w as 'him' | 'her'} mood={laugh ? 'happy' : 'neutral'} h={300} from={S5 + 4 + i * 3} changedAt={at(96)}/></div>))}
    </AbsoluteFill>
  );
};

const Send: React.FC = () => {
  const f = useCurrentFrame();
  const cite = sp(f, at(106));
  return (
    <AbsoluteFill>
      <ShareSheet start={S6 + 2} tap={at(113) + 4} title="'But I get points'" sub="about $25 back, about $191 more debt" thumbTop="+$25" thumbBottom="+$191"
        who="The 'but I get points' friend" whoSub="grabs every group bill" initials="BP"/>
      <div style={{position: 'absolute', left: GRID.l, top: 1180, fontFamily, opacity: cite}}>
        <div style={{fontSize: 28, fontWeight: 800, color: C.grey}}>Agarwal, Chakravorti & Lunn</div>
        <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 4}}>Federal Reserve Bank of Chicago, 2010</div>
        <div style={{display: 'inline-block', marginTop: 16, fontSize: 28, fontWeight: 800, background: '#fff', color: C.ink, borderRadius: 999, padding: '10px 24px',
          boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>Full study in the caption</div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 5, 0.2], ['pop', 11, 0.2], ['pop', 9, 0.25], ['pop', 18, 0.25], ['pop', at(3), 0.3], ['pop', at(7) - 2, 0.25], ['pop', at(8) - 2, 0.35], ['pop', at(12), 0.3], ['pop', at(15), 0.35],
  ['whoosh', S2, 0.45], ['pop', at(31), 0.3], ['pop', at(38), 0.3], ['thud', at(52), 0.5], ['pop', at(44), 0.25],
  ['whoosh', S3, 0.45], ['thud', at(62), 0.45],
  ['whoosh', S4, 0.45], ['pop', S4 + 4, 0.35], ['pop', at(80), 0.3], ['pop', at(83), 0.3], ['pop', at(87), 0.3],
  ['whoosh', S5, 0.45], ['pop', S5 + 8, 0.3], ['pop', at(101), 0.3],
  ['whoosh', S6, 0.45], ['pop', at(113) + 4, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S25Points: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Study/></Scene>
    <Scene from={S3} to={S4}><Later/></Scene>
    <Scene from={S4} to={S5}><Check/></Scene>
    <Scene from={S5} to={S6}><Move/></Scene>
    <Scene from={S6} to={END_S25P} last><Send/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <div style={{position: 'absolute', left: GRID.l, top: 590, fontFamily, fontSize: 22, fontWeight: 800, color: C.grey, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE · REAL STUDY</div>
    <Audio src={staticFile('s25p.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: the hook plus the result ----------------
export const S25PointsCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 310, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 84, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>"Put it on mine.</div>
      <div><span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
        <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>I get points."</span></div>
      <div style={{fontSize: 50, color: C.grey, marginTop: 16}}>$25 back. Then this happened.</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 760}}>
      <Box w={940} style={{padding: '26px 32px'}}>
        <Cap t="One large US bank" c={C.orange}/>
        <div style={{display: 'flex', flexDirection: 'column', gap: 20, marginTop: 20}}>
          <BarRow p={1} label="Cash back" value={25} max={191} text="$25" width={400}/>
          <BarRow p={1} label="More card debt" value={191} max={191} text="+$191" width={400} hot/>
        </div>
      </Box>
    </div>
    <div style={{position: 'absolute', left: 300, top: 1120}}><Person who="him" mood="confused" h={480}/></div>
  </AbsoluteFill>
);
