// Study Reel S29 (2026-11-30-s29-limit): "Your credit limit just went up." Person-led story, illustrative person.
// Study: Gross & Souleles, QJE 2002 (NBER w8314): in US credit card account data, credit-limit increases raised debt right away,
// on average by about 10-14% of the new limit (10-14 cents per extra dollar), most for people near their limit.
// Bord, Kovacs & Moran, Federal Reserve FEDS 2025: the response shows up even in accounts nowhere near their limit.
// Her $8,000 -> $10,000 limit and $1,200 balance are illustrative; $200-$280 is 10-14% of $2,000, an average.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, Sequence} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Scene, Person} from './S10Person';
import {Headline, Frost, Box, Cap, Chip, Tap, sp, timing, Word, GRID, autoGroups, Bubble, ShareSheet} from './reelkit';
import wordsJson from './words_s29l.json';

const W = wordsJson as Word[];
const {at, end} = timing(W);
export const END_S29L = end;
const S2 = at(22) - 6, S3 = at(48) - 6, S4 = at(65) - 6, S5 = at(85) - 6, S6 = at(96) - 6;
const GROUPS = autoGroups(W);
const HL = new Set([2, 4, 6, 7, 10, 13, 15, 17, 19, 21, 28, 31, 32, 34, 35, 36, 38, 40, 41, 45, 47, 53, 59, 61, 62, 64, 69, 70, 74, 77, 78, 83, 84, 86, 87, 91, 95, 104, 106, 108]);
const bounce = {damping: 10, stiffness: 200, mass: 0.6};

const Alert: React.FC<{p: number; buttons?: boolean; decline?: number}> = ({p, buttons, decline = 0}) => (
  <div style={{opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * -70}px) scale(${0.88 + 0.12 * Math.min(p, 1)})`}}>
    <Box w={940} style={{padding: '24px 28px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{width: 72, height: 72, borderRadius: 20, background: C.ink, flexShrink: 0, position: 'relative'}}>
          <div style={{position: 'absolute', left: 12, top: 22, width: 48, height: 30, borderRadius: 6, background: C.orange}}/></div>
        <div style={{flex: 1}}><Cap t="Your card · now"/><div style={{fontSize: 38, fontWeight: 800, letterSpacing: -0.5, marginTop: 4}}>Good news! Your credit limit has increased</div></div>
      </div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 14, paddingLeft: 92}}>
        <span style={{fontSize: 40, fontWeight: 800, color: C.grey, textDecoration: 'line-through'}}>$8,000</span>
        <span style={{fontSize: 56, fontWeight: 800, color: C.orange, letterSpacing: -1.5}}>$10,000</span>
        <span style={{fontSize: 30, fontWeight: 800, color: C.orange}}>+$2,000</span></div>
      {buttons && <div style={{display: 'flex', gap: 18, marginTop: 20, paddingLeft: 92}}>
        <div style={{fontSize: 32, fontWeight: 800, padding: '14px 36px', borderRadius: 999, background: '#F6F2ED', color: C.grey}}>Accept</div>
        <div style={{fontSize: 32, fontWeight: 800, padding: '14px 36px', borderRadius: 999, background: decline > 0.5 ? C.ink : '#fff', color: decline > 0.5 ? '#fff' : C.ink,
          border: `3px solid ${C.ink}`}}>{decline > 0.5 ? 'Declined' : 'Decline'}</div></div>}
    </Box>
  </div>
);

// ---------------- scene 1: the alert, "I never go near my limit" ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const say = sp(f, at(16) - 2, bounce), use = sp(f, at(14), bounce);
  const cam = interpolate(f, [0, S2], [1, 1.05], CL);
  const shake = f < 14 ? Math.sin(f * 1.6) * 6 * (1 - f / 14) : 0;
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 60%'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 650, transform: `translateX(${shake}px)`}}><Alert p={1}/></div>
      <div style={{position: 'absolute', left: GRID.l, top: 960, opacity: Math.min(use * 1.6, 1)}}>
        <Box w={460} style={{padding: '20px 24px'}}>
          <Cap t="Her balance"/>
          <div style={{fontSize: 52, fontWeight: 800, letterSpacing: -1.5}}>$1,200</div>
          <div style={{height: 20, borderRadius: 10, background: '#F6F2ED', marginTop: 10, overflow: 'hidden'}}>
            <div style={{height: 20, width: `${12 * Math.min(use, 1)}%`, background: C.ink, borderRadius: 10}}/></div>
          <div style={{fontSize: 22, fontWeight: 700, color: C.grey, marginTop: 6}}>12% of her new limit</div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 560, top: 980}}><Bubble p={say} dark text="I never go near my limit." w={420} size={38}/></div>
      <div style={{position: 'absolute', left: 540, top: 1190}}><Person who="her" mood={f >= at(15) ? 'happy' : 'neutral'} h={440} from={1} changedAt={at(15)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: debt steps up right away ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const draw = interpolate(f, [S2 + 6, at(32)], [0, 0.5], CL) + interpolate(f, [at(32), at(36) + 8], [0, 0.5], {...CL, easing: ease});
  const jump = interpolate(f, [at(32), at(34) + 6], [0, 1], {...CL, easing: ease});
  const stat = sp(f, at(37), bounce), now = sp(f, at(35), bounce);
  const X0 = 30, X1 = 840, BASE = 210, UP = 90;
  const y = (u: number) => BASE - (u > 0.5 ? UP * jump : 0);
  const pts = Array.from({length: 61}, (_, k) => k / 60).filter(u => u <= draw).map(u => `${X0 + (X1 - X0) * u},${y(u)}`).join(' ');
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 180}px)`}}>
        <Box w={940} h={420} style={{padding: '26px 32px', position: 'relative'}}>
          <Cap t="Real US card accounts · card debt"/>
          <svg width={880} height={300} style={{position: 'absolute', left: 30, top: 80, overflow: 'visible'}}>
            <line x1={X0 + (X1 - X0) * 0.5} y1={20} x2={X0 + (X1 - X0) * 0.5} y2={260} stroke={C.muted} strokeWidth={4} strokeDasharray="12 10"/>
            <text x={X0 + (X1 - X0) * 0.5 + 14} y={40} fontFamily={fontFamily} fontWeight={800} fontSize={26} fill={C.grey}>limit raised</text>
            {draw > 0 && <polyline points={pts} fill="none" stroke={C.orange} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round"/>}
            <line x1={X0} y1={260} x2={X1} y2={260} stroke={C.line} strokeWidth={3}/>
          </svg>
          <div style={{position: 'absolute', right: 40, top: 110, opacity: Math.min(now * 1.6, 1)}}><Chip p={now} t="Right away" x={-200} y={0} dark size={30}/></div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 1100}}>
        <Box w={560} style={{padding: '22px 28px', opacity: Math.min(stat * 1.6, 1), transform: `scale(${0.8 + 0.2 * Math.min(stat, 1.04)})`, transformOrigin: 'left top'}}>
          <Cap t="Per new $1 of limit" c={C.orange}/>
          <div style={{fontSize: 84, fontWeight: 800, letterSpacing: -3, color: C.orange}}>10-14¢</div>
          <div style={{fontSize: 26, fontWeight: 700, color: C.grey}}>more debt, on average</div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 650, top: 1260}}><Person who="her" mood={f >= at(33) ? 'confused' : 'neutral'} h={340} from={S2 + 8} changedAt={at(33)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: her $2,000 ----------------
const Hers: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [at(53), at(60) + 6], [0, 1], {...CL, easing: ease});
  const label = sp(f, at(63), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <Cap t="Her new $2,000 of limit"/>
          <div style={{position: 'relative', height: 90, marginTop: 18, borderRadius: 18, background: '#F6F2ED', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 876 * 0.14 * fill, background: C.orange, opacity: 0.45}}/>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 876 * 0.10 * fill, background: C.orange}}/>
            <div style={{position: 'absolute', right: 20, top: 22, fontSize: 36, fontWeight: 800, color: C.grey}}>$2,000</div>
          </div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 20, opacity: fill}}>
            <span style={{fontSize: 92, fontWeight: 800, letterSpacing: -3, color: C.orange}}>+$200-$280</span>
          </div>
          <div style={{fontSize: 30, fontWeight: 800, color: C.ink, opacity: fill}}>more debt, on average</div>
        </Box>
        <div style={{marginTop: 22, opacity: Math.min(label * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(label, 1.06)})`, transformOrigin: 'left center'}}>
          <span style={{fontFamily, fontWeight: 800, fontSize: 28, background: '#fff', color: C.ink, borderRadius: 999, padding: '12px 26px', boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>
            US card data · 1990s · an average</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 560, top: 1200}}><Person who="her" mood="worried" h={420} from={S3 + 6}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: even far from the limit ----------------
const Fed: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S4 + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const hot = sp(f, at(81), bounce);
  const rows = [['Near their limit', 'using most of it'], ['Nowhere near their limit', 'like her: 12% used']] as [string, string][];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 180}px)`}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <Cap t="Federal Reserve study, 2025 · after a limit increase" c={C.orange}/>
          {rows.map(([t, s2], i) => { const p = sp(f, i === 0 ? S4 + 8 : at(77), bounce); const me = i === 1;
            return <div key={t} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 24px', marginTop: 16, borderRadius: 20,
              background: me && hot > 0.5 ? C.ink : '#F6F2ED', color: me && hot > 0.5 ? '#fff' : C.ink, opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 140}px)`}}>
              <div style={{flex: 1}}><div style={{fontSize: 40, fontWeight: 800}}>{t}</div><div style={{fontSize: 26, fontWeight: 700, color: me && hot > 0.5 ? '#CFC6BE' : C.grey}}>{s2}</div></div>
              <div style={{fontSize: 40, fontWeight: 800, color: C.orange}}>▲ debt</div>
            </div>; })}
        </Box>
      </div>
      <Chip p={hot} t="People exactly like her" x={GRID.l} y={1150} orange size={32}/>
      <div style={{position: 'absolute', left: 600, top: 1250}}><Person who="her" mood="worried" h={380} from={S4 + 8}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: next time, decline ----------------
const Decline: React.FC = () => {
  const f = useCurrentFrame();
  const alert = sp(f, S5 + 3, {damping: 13, stiffness: 160, mass: 0.7});
  const tapAt = at(95);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}><Alert p={alert} buttons decline={f >= tapAt + 2 ? 1 : 0}/></div>
      <Tap x={GRID.l + 92 + 210 + 18 + 120} y={650 + 300} at={tapAt}/>
      <div style={{position: 'absolute', left: 330, top: 1150}}><Person who="her" mood={f >= tapAt + 4 ? 'happy' : 'worried'} h={460} from={S5 + 4} changedAt={tapAt + 4}/></div>
    </AbsoluteFill>
  );
};

const Send: React.FC = () => {
  const f = useCurrentFrame();
  const cite = sp(f, at(99));
  return (
    <AbsoluteFill>
      <ShareSheet start={S6 + 2} tap={at(108) + 4} title="Your limit went up?" sub="on average, 10-14¢ of every new $1 became debt" thumbTop="limit" thumbBottom="+$2k"
        who="'I never go near my limit'" whoSub="that friend" initials="NL"/>
      <div style={{position: 'absolute', left: GRID.l, top: 1180, fontFamily, opacity: cite}}>
        <div style={{fontSize: 28, fontWeight: 800, color: C.grey}}>Gross & Souleles, QJE 2002</div>
        <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 4}}>Bord, Kovacs & Moran, Federal Reserve, 2025</div>
        <div style={{display: 'inline-block', marginTop: 16, fontSize: 28, fontWeight: 800, background: '#fff', color: C.ink, borderRadius: 999, padding: '10px 24px',
          boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>Full study in the caption</div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.35], ['pop', at(14), 0.25], ['pop', at(16) - 2, 0.35],
  ['whoosh', S2, 0.45], ['thud', at(32), 0.5], ['pop', at(35), 0.3], ['pop', at(37), 0.35],
  ['whoosh', S3, 0.45], ['pop', at(53), 0.3], ['pop', at(63), 0.3],
  ['whoosh', S4, 0.45], ['pop', S4 + 8, 0.25], ['pop', at(77), 0.3], ['thud', at(81), 0.4],
  ['whoosh', S5, 0.45], ['pop', S5 + 3, 0.35], ['pop', at(95), 0.45],
  ['whoosh', S6, 0.45], ['pop', at(108) + 4, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S29Limit: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Study/></Scene>
    <Scene from={S3} to={S4}><Hers/></Scene>
    <Scene from={S4} to={S5}><Fed/></Scene>
    <Scene from={S5} to={S6}><Decline/></Scene>
    <Scene from={S6} to={END_S29L} last><Send/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <div style={{position: 'absolute', left: GRID.l, top: 590, fontFamily, fontSize: 22, fontWeight: 800, color: C.grey, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE · REAL STUDY</div>
    <Audio src={staticFile('s29l.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S29LimitCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 310, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 80, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>"I never go near</div>
      <div><span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
        <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>my limit."</span></div>
      <div style={{fontSize: 50, color: C.grey, marginTop: 16}}>Then the bank raised it.</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 720}}><Alert p={1}/></div>
    <div style={{position: 'absolute', left: GRID.l, top: 1010}}>
      <Box w={520} style={{padding: '22px 28px'}}><Cap t="Debt, per new $1 of limit" c={C.orange}/>
        <div style={{fontSize: 84, fontWeight: 800, letterSpacing: -3, color: C.orange}}>+10-14¢</div><div style={{fontSize: 26, fontWeight: 700, color: C.grey}}>more debt, on average</div></Box>
    </div>
    <div style={{position: 'absolute', left: 560, top: 1120}}><Person who="her" mood="confused" h={460}/></div>
  </AbsoluteFill>
);
