// Study Reel S10, person-led opener (2026-11-29-s10-person), rebuilt in the Founder-series Remotion house style
// (Srini, 2026-11-29: today's Reels must get the same animation up-level as Day Zero). Same script and study facts
// as the diagram version: Olson, Rick, Small & Finkel, Journal of Consumer Research, 2023 (230 couples, randomized, 2 years).
import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame, Easing, Sequence} from 'remotion';
import {Background, Card, Label, C, CL, ease, fontFamily} from './kit';
import wordsJson from './words_s10p.json';

const FPS = 30;
const T = (s: number) => Math.round(s * FPS);
const W = wordsJson as {w: string; s: number; e: number}[];
const at = (i: number) => T(W[i].s);
const sp = (f: number, start: number, cfg = {damping: 14, stiffness: 160, mass: 0.7}) => spring({frame: f - start, fps: FPS, config: cfg});
export const END_S10P = T(W[W.length - 1].e + 1.6);
const S2 = at(29) - 6, S3 = at(47) - 6, S4 = at(61) - 6;

// ---------------- headline (founder style: word-by-word blur-in, highlight boxes) ----------------
const GROUPS: [number, number][] = [[0, 3], [4, 7], [8, 16], [17, 21], [22, 28], [29, 34], [35, 46], [47, 52], [53, 60], [61, 65]];
const HL = new Set([3, 7, 12, 13, 19, 20, 22, 23, 26, 32, 45, 46, 51, 54, 55, 56, 59, 60, 65]);
const Headline: React.FC = () => {
  const f = useCurrentFrame();
  const gi = GROUPS.findIndex(([a], j) => f >= (j === 0 ? 0 : at(a) - 3) && (j === GROUPS.length - 1 || f < at(GROUPS[j + 1][0]) - 3));
  if (gi < 0) return null;
  const [a, b] = GROUPS[gi];
  const end = gi < GROUPS.length - 1 ? at(GROUPS[gi + 1][0]) - 3 : 99999;
  const out = interpolate(f, [end - 5, end], [0, 1], CL);
  return (
    <div style={{position: 'absolute', top: 300, left: 60, right: 60, display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
      gap: '6px 18px', opacity: 1 - out, filter: `blur(${out * 10}px)`, transform: `translateY(${-out * 30}px)`}}>
      {W.slice(a, b + 1).map((w, k) => {
        const i = a + k; const p = gi === 0 ? 1 : sp(f, at(i) - 3, {damping: 200, stiffness: 300, mass: 0.5});
        const h = interpolate(f, [at(i), at(i) + 7], [0, 1], {...CL, easing: ease});
        const hl = HL.has(i);
        return (
          <span key={i} style={{position: 'relative', fontFamily, fontWeight: 800, fontSize: 70, lineHeight: 1.15, color: C.ink,
            opacity: 0.15 + 0.85 * p, filter: `blur(${(1 - p) * 12}px)`, transform: `translateY(${(1 - p) * 26}px) scale(${0.92 + 0.08 * p})`,
            display: 'inline-block', padding: '0 6px'}}>
            {hl && <span style={{position: 'absolute', inset: '4px -4px', borderRadius: 14, background: C.tint, border: `3px solid ${C.orange}`,
              transformOrigin: 'left center', transform: `scaleX(${h})`, zIndex: -1}}/>}
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

export const Scene: React.FC<{from: number; to: number; children: React.ReactNode; first?: boolean; last?: boolean}> = ({from, to, children, first, last}) => {
  const f = useCurrentFrame();
  if (f < from - 1 || f > to + 9) return null;
  const i = first ? 1 : interpolate(f, [from, from + 9], [0, 1], {...CL, easing: ease});
  const o = last ? 0 : interpolate(f, [to - 2, to + 7], [0, 1], {...CL, easing: Easing.in(Easing.cubic)});
  return <AbsoluteFill style={{opacity: i * (1 - o), filter: `blur(${(1 - i) * 16 + o * 18}px)`,
    transform: `translateY(${(1 - i) * 70 - o * 90}px) scale(${0.95 + 0.05 * i})`}}>{children}</AbsoluteFill>;
};

export const Pill: React.FC<{p: number; text: string; bg: string; color?: string; size?: number}> = ({p, text, bg, color = '#fff', size = 30}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily, fontWeight: 800, fontSize: size, color, background: bg, borderRadius: 999,
    padding: '8px 20px', whiteSpace: 'nowrap', transform: `scale(${0.6 + 0.4 * Math.min(p, 1.1)})`, opacity: Math.min(p * 1.6, 1),
    boxShadow: '0 8px 20px rgba(0,0,0,0.16)'}}>{text}</span>
);

// ---------------- the couple (Style C sprites); a mood change gives a small bounce ----------------
type Mood = 'happy' | 'neutral' | 'sad' | 'frustrated' | 'confused' | 'worried';
export const Person: React.FC<{who: 'him' | 'her'; mood: Mood; h: number; changedAt?: number; delay?: number; from?: number}> = ({who, mood, h, changedAt = -99, delay = 0, from = 0}) => {
  const f = useCurrentFrame();
  const p = from <= 0 ? 1 : sp(f, from + delay, {damping: 11, stiffness: 170, mass: 0.6});
  const b = f - changedAt; const bounce = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.07 : 0;
  return <Img src={staticFile(`couple/${who}_${mood}.png`)} style={{height: h, width: h * 600 / 810, opacity: Math.min(p * 1.5, 1),
    transform: `translateY(${(1 - p) * 80}px) scale(${(0.7 + 0.3 * p) * (1 + bounce)})`, transformOrigin: 'center bottom'}}/>;
};
export const Couple: React.FC<{x: number; y: number; h: number; gap: number; him: Mood; her: Mood; changedAt?: number; from?: number; label?: string; labelCol?: string}> =
  ({x, y, h, gap, him, her, changedAt, from = 0, label, labelCol = C.grey}) => {
  const f = useCurrentFrame(); const lp = from <= 0 ? 1 : sp(f, from + 6);
  return (
    <div style={{position: 'absolute', left: x - gap - h * 0.37, top: y - h, width: 2 * gap + h * 0.74, height: h + 60}}>
      <div style={{position: 'absolute', left: 0, top: 0}}><Person who="him" mood={him} h={h} changedAt={changedAt} from={from}/></div>
      <div style={{position: 'absolute', left: 2 * gap, top: 0}}><Person who="her" mood={her} h={h} changedAt={changedAt} from={from} delay={4}/></div>
      {label && <div style={{position: 'absolute', top: h + 8, width: '100%', textAlign: 'center', fontFamily, fontWeight: 800, fontSize: 34, color: labelCol,
        opacity: lp}}>{label}</div>}
    </div>
  );
};

// a bank-app notification: who paid what
export const Notice: React.FC<{p: number; icon: string; title: string; sub: string; tone: string}> = ({p, icon, title, sub, tone}) => (
  <div style={{opacity: Math.min(p * 1.5, 1), transform: `translateY(${(1 - Math.min(p, 1)) * -60}px) scale(${0.85 + 0.15 * p})`, filter: `blur(${Math.max(0, 1 - p) * 8}px)`}}>
    <Card w={400} h={128} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 22px'}}>
      <div style={{width: 76, height: 76, borderRadius: 22, background: tone, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, flexShrink: 0}}>{icon}</div>
      <div><div style={{fontSize: 34, fontWeight: 800, letterSpacing: -0.5}}>{title}</div>
        <div style={{fontSize: 23, fontWeight: 700, color: C.grey, marginTop: 2}}>{sub}</div></div>
    </Card>
  </div>
);

// ---------------- scene 1: the hook, then the two-year result ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const rent = sp(f, at(2) - 2, {damping: 11, stiffness: 170, mass: 0.6}), groc = sp(f, at(5) - 2, {damping: 11, stiffness: 170, mass: 0.6});
  const split = interpolate(f, [at(7), at(7) + 14], [0, 1], {...CL, easing: ease});
  const splitTag = sp(f, at(7) + 8, {damping: 9, stiffness: 220, mass: 0.6});
  const cam = interpolate(f, [0, at(8)], [1, 1.07], CL);                     // slow push-in: the frame never sits still
  const coin = (start: number, x0: number, y0: number, x1: number, y1: number) => {
    const u = interpolate(f, [start, start + 12], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
    const vis = f >= start && f < start + 16 ? 1 - interpolate(f, [start + 12, start + 16], [0, 1], CL) : 0;
    return <div style={{position: 'absolute', left: x0 + (x1 - x0) * u - 30, top: y0 + (y1 - y0) * u - 120 * Math.sin(u * Math.PI) - 30, opacity: vis,
      width: 60, height: 60, borderRadius: 30, background: C.orange, color: '#fff', fontSize: 32, fontWeight: 800, display: 'flex', alignItems: 'center',
      justifyContent: 'center', boxShadow: '0 6px 14px rgba(224,74,26,0.35)', transform: `rotate(${u * 360}deg)`}}>$</div>;
  };
  const items = ['🥑', '🍞', '🥛', '🍎'];
  const toChart = interpolate(f, [at(8) - 4, at(8) + 10], [0, 1], {...CL, easing: ease});
  const chart = sp(f, at(8), {damping: 15, stiffness: 140, mass: 0.8});
  // months tick 0 -> 24 while "got less happy over two years" is said
  const m1 = interpolate(f, [at(9), at(16) + 8], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const m2 = interpolate(f, [at(20), at(28) + 6], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const drop = interpolate(f, [at(12), at(16) + 8], [0, 1], {...CL, easing: Easing.inOut(Easing.quad)});
  const sad = f >= at(12) ? at(12) : -99;
  const happyPill = sp(f, at(23), {damping: 9, stiffness: 220, mass: 0.6});
  const lessTag = sp(f, at(15), {damping: 10, stiffness: 200, mass: 0.6});
  const study = sp(f, at(14));
  const months = Math.round(24 * Math.max(m1, 0));
  // chart geometry (inside the card)
  const X0 = 40, X1 = 790, Y0 = 60, DROP = 170;
  const splitY = (u: number) => Y0 + DROP * Math.min(1, Math.max(0, (u - 0.25) / 0.75)) ** 1.4 * drop;
  const ptsSplit = Array.from({length: 41}, (_, k) => k / 40).filter(u => u <= m1).map(u => `${X0 + (X1 - X0) * u},${splitY(u)}`).join(' ');
  const ptsJoint = Array.from({length: 41}, (_, k) => k / 40).filter(u => u <= m2).map(u => `${X0 + (X1 - X0) * u},${Y0 - 4 * Math.sin(u * 6)}`).join(' ');
  const endS = {x: X0 + (X1 - X0) * m1, y: splitY(m1)}, endJ = {x: X0 + (X1 - X0) * m2, y: Y0 - 4 * Math.sin(m2 * 6)};
  return (
    <AbsoluteFill>
      {/* the opening couple, who pays what */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - toChart, transform: `scale(${1 - 0.15 * toChart}) translateY(${toChart * 120}px)`, filter: `blur(${toChart * 8}px)`}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${cam})`, transformOrigin: '50% 70%'}}>
        <div style={{position: 'absolute', left: 540 - 2, top: 700, width: 4, height: 800 * split, background: `repeating-linear-gradient(${C.muted} 0 18px, transparent 18px 32px)`}}/>
        <div style={{position: 'absolute', left: 540, top: 1040, transform: 'translateX(-50%)'}}><Pill p={splitTag} text="split the bills" bg={C.ink} size={28}/></div>
        <div style={{position: 'absolute', left: 560, top: 680}}><Notice p={rent} icon="🏠" title="Rent · paid" sub="from her account" tone={C.tint}/></div>
        <div style={{position: 'absolute', left: 120, top: 880}}><Notice p={groc} icon="🛒" title="Groceries · paid" sub="from his account" tone="#EDE6DD"/></div>
        {items.map((it, i) => { const p = sp(f, at(7) + i * 3, {damping: 9, stiffness: 240, mass: 0.5});
          return <div key={it} style={{position: 'absolute', left: 140 + i * 92, top: 795, fontSize: 64, opacity: Math.min(p * 2, 1),
            transform: `translateY(${(1 - Math.min(p, 1)) * 90}px) scale(${p}) rotate(${(i - 1.5) * 8}deg)`}}>{it}</div>; })}
        {coin(at(3) - 4, 790, 1180, 760, 800)}
        {coin(at(7) - 4, 290, 1180, 320, 990)}
        <div style={{position: 'absolute', left: 790 - 155, top: 1080}}><Person who="her" mood={f >= at(3) + 6 ? 'happy' : 'neutral'} h={420} from={1} changedAt={at(3) + 6}/></div>
        <div style={{position: 'absolute', left: 290 - 155, top: 1080}}><Person who="him" mood={f >= at(7) + 6 ? 'happy' : 'neutral'} h={420} from={at(4) - 8} changedAt={at(7) + 6}/></div>
        </div>
      </div>
      {/* the result chart */}
      <div style={{position: 'absolute', left: 75, top: 650, opacity: Math.min(chart * 1.4, 1), transform: `translateY(${(1 - chart) * 160}px) scale(${0.9 + 0.1 * chart})`}}>
        <Card w={930} h={480} style={{padding: '26px 30px', position: 'relative'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Label t="Relationship quality"/>
            <div style={{fontSize: 24, fontWeight: 800, color: C.grey}}>Month <span style={{color: C.ink, fontSize: 32, display: 'inline-block', minWidth: 44, textAlign: 'right'}}>{months}</span></div>
          </div>
          <svg width={870} height={330} style={{position: 'absolute', left: 30, top: 80, overflow: 'visible'}}>
            <line x1={X0} y1={270} x2={X1} y2={270} stroke={C.line} strokeWidth={3}/>
            {[['start', 0], ['1 yr', 0.5], ['2 yrs', 1]].map(([l, u]) => <text key={l as string} x={X0 + (X1 - X0) * (u as number)} y={304} textAnchor="middle"
              fontFamily={fontFamily} fontWeight={700} fontSize={24} fill={C.grey} dy={0}>{l}</text>)}
            {m1 > 0 && <polyline points={ptsSplit} fill="none" stroke={C.ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"/>}
            {m2 > 0 && <polyline points={ptsJoint} fill="none" stroke={C.orange} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round"/>}
            {m1 > 0 && <circle cx={endS.x} cy={endS.y} r={13} fill="#fff" stroke={C.ink} strokeWidth={6}/>}
            {m2 > 0 && <circle cx={endJ.x} cy={endJ.y} r={14} fill="#fff" stroke={C.orange} strokeWidth={7}/>}
          </svg>
          <div style={{position: 'absolute', left: 30, bottom: 18, display: 'flex', gap: 34, fontSize: 25, fontWeight: 800}}>
            <span style={{color: C.ink, opacity: m1 > 0 ? 1 : 0.25}}>● split the bills</span>
            <span style={{color: C.orange, opacity: m2 > 0 ? 1 : 0.25}}>● one joint account</span></div>
          <div style={{position: 'absolute', right: 150, top: 80 + Y0 + DROP - 30}}><Pill p={lessTag} text="▼ less happy" bg={C.ink}/></div>
          <div style={{position: 'absolute', right: 120, top: 80 + Y0 - 30}}><Pill p={happyPill} text="✓ stayed happy" bg={C.orange}/></div>
        </Card>
        <div style={{display: 'flex', justifyContent: 'center', marginTop: 22}}><Pill p={study} text="Randomized · 230 couples · 2 years" bg="#fff" color={C.grey} size={28}/></div>
      </div>
      {/* the couples under the chart */}
      {f >= at(8) - 2 && <Couple x={300} y={1500} h={230} gap={130} him={f >= at(12) ? 'frustrated' : 'neutral'} her={f >= at(12) ? 'sad' : 'neutral'}
        changedAt={sad} from={at(8) + 4} label="split the bills"/>}
      {f >= at(19) - 2 && <Couple x={780} y={1500} h={230} gap={130} him="happy" her="happy" from={at(19)} label="joint account" labelCol={C.orange}/>}
    </AbsoluteFill>
  );
};

// ---------------- scene 2: fewer fights, "our money" ----------------
const Bubble: React.FC<{p: number; text: string; mine?: boolean; struck?: number}> = ({p, text, mine, struck = 0}) => (
  <div style={{alignSelf: mine ? 'flex-end' : 'flex-start', opacity: Math.min(p * 1.5, 1) * (1 - 0.55 * struck),
    transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.8 + 0.2 * p})`, transformOrigin: mine ? 'right bottom' : 'left bottom',
    background: mine ? C.orange : '#EFE9E2', color: mine ? '#fff' : C.ink, borderRadius: 28, padding: '16px 26px', fontSize: 32, fontWeight: 700,
    position: 'relative', maxWidth: 560}}>
    {text}
    <div style={{position: 'absolute', left: 18, right: 18, top: '52%', height: 4, borderRadius: 2, background: C.red, transform: `scaleX(${struck})`, transformOrigin: 'left'}}/>
  </div>
);
const Ours: React.FC = () => {
  const f = useCurrentFrame();
  const b1 = sp(f, S2 + 4), b2 = sp(f, at(30)), b3 = sp(f, at(31) - 2);
  const strike = interpolate(f, [at(32), at(34)], [0, 1], {...CL, easing: ease});
  const meter = interpolate(f, [at(31), at(34) + 4], [0.86, 0.3], {...CL, easing: ease});
  const fewer = sp(f, at(33), {damping: 9, stiffness: 220, mass: 0.6});
  const up = interpolate(f, [at(35) - 4, at(36) + 4], [0, 1], {...CL, easing: ease});
  const acct = sp(f, at(37), {damping: 14, stiffness: 140, mass: 0.8});
  const merge = interpolate(f, [at(40), at(45)], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const ours = sp(f, at(45), {damping: 9, stiffness: 200, mass: 0.6});
  return (
    <AbsoluteFill>
      {/* the chat: who paid for what */}
      <div style={{position: 'absolute', left: 115, top: 650, opacity: 1 - up, transform: `translateY(${-up * 140}px) scale(${1 - 0.1 * up})`, filter: `blur(${up * 10}px)`}}>
        <Card w={850} h={470} style={{padding: 30, display: 'flex', flexDirection: 'column', gap: 18}}>
          <Label t="Messages"/>
          <Bubble p={b1} text="Wait, who paid for groceries?" struck={strike}/>
          <Bubble p={b2} text="Me. Again. Send me half?" mine struck={strike}/>
          <Bubble p={b3} text="I paid the internet though…" struck={strike}/>
        </Card>
        <div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 22}}>
          <div style={{fontSize: 28, fontWeight: 800, color: C.grey, width: 230}}>Money fights</div>
          <div style={{flex: 1, height: 26, borderRadius: 13, background: C.line}}>
            <div style={{width: `${meter * 100}%`, height: 26, borderRadius: 13, background: C.ink}}/></div>
          <Pill p={fewer} text="▼ fewer" bg={C.orange}/>
        </div>
      </div>
      {/* his + hers -> ours */}
      <div style={{position: 'absolute', inset: 0, opacity: Math.min(acct * 1.4, 1) * up}}>
        {[{side: -1, t: 'His money', who: 'him'}, {side: 1, t: 'Her money', who: 'her'}].map(({side, t, who}) => {
          const x = 540 + side * 220 * (1 - merge) - 190; const o = 1 - interpolate(merge, [0.75, 1], [0, 1], CL);
          return <div key={t} style={{position: 'absolute', left: x, top: 760 + (1 - acct) * 150, opacity: o, transform: `rotate(${side * 6 * (1 - merge)}deg)`}}>
            <Card w={380} h={240} style={{padding: 28}}>
              <Label t={`${who === 'him' ? 'His' : 'Her'} account`}/>
              <div style={{fontSize: 46, fontWeight: 800, marginTop: 18, letterSpacing: -1}}>{t}</div>
              <div style={{height: 14, borderRadius: 7, background: C.line, marginTop: 30}}><div style={{width: '55%', height: 14, borderRadius: 7, background: C.muted}}/></div>
            </Card></div>;
        })}
        <div style={{position: 'absolute', left: 540 - 260, top: 730, opacity: Math.min(ours * 1.5, 1), transform: `scale(${0.7 + 0.3 * Math.min(ours, 1.08)})`}}>
          <Card w={520} h={300} style={{padding: 32, background: C.orange, color: '#fff', boxShadow: '0 30px 70px rgba(224,74,26,0.35)'}}>
            <Label t="Shared account" c="#FFE3D6"/>
            <div style={{fontSize: 72, fontWeight: 800, marginTop: 16, letterSpacing: -2}}>Our money</div>
            <div style={{fontSize: 28, fontWeight: 700, marginTop: 12, opacity: 0.92}}>one account, one pot</div>
          </Card>
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1180, display: 'flex', justifyContent: 'center'}}>
          <Couple x={540} y={320} h={300} gap={150} him={ours > 0.2 ? 'happy' : 'neutral'} her={ours > 0.2 ? 'happy' : 'neutral'} changedAt={at(45)}/>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: keep yours, keep theirs, add one shared ----------------
const Row: React.FC<{p: number; tag: string; title: string; sub: string; icon: string; hot?: boolean; extra?: React.ReactNode}> = ({p, tag, title, sub, icon, hot, extra}) => (
  <div style={{opacity: Math.min(p * 1.5, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 160}px)`, background: hot ? C.tint : '#F6F2ED', borderRadius: 24,
    padding: '22px 26px', display: 'flex', alignItems: 'center', gap: 22, border: hot ? `4px solid ${C.orange}` : '4px solid transparent', position: 'relative'}}>
    <div style={{width: 70, height: 70, borderRadius: 35, background: hot ? C.orange : '#fff', color: hot ? '#fff' : C.grey, fontSize: 34, fontWeight: 800,
      display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{icon}</div>
    <div style={{flex: 1}}><div style={{fontSize: 20, fontWeight: 800, letterSpacing: 1.5, color: hot ? C.orange : C.grey}}>{tag}</div>
      <div style={{fontSize: 36, fontWeight: 800, marginTop: 2}}>{title}</div>
      <div style={{fontSize: 24, fontWeight: 700, color: C.grey}}>{sub}</div></div>
    {extra}
  </div>
);
const BILLS = ['Rent', 'Groceries', 'Utilities'];
const Shared: React.FC = () => {
  const f = useCurrentFrame();
  const phone = sp(f, S3 + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const r1 = sp(f, at(47) + 2), r2 = sp(f, at(49));
  const keep = sp(f, at(51), {damping: 9, stiffness: 220, mass: 0.6});
  const r3 = sp(f, at(54), {damping: 11, stiffness: 160, mass: 0.7});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 150, top: 640, opacity: Math.min(phone * 1.4, 1), transform: `translateY(${(1 - phone) * 220}px)`}}>
        <div style={{width: 780, height: 900, borderRadius: 64, background: C.ink, padding: 18, boxSizing: 'border-box', boxShadow: '0 40px 90px rgba(40,20,10,0.3)'}}>
          <div style={{width: '100%', height: '100%', borderRadius: 48, background: '#fff', padding: '60px 34px', boxSizing: 'border-box', fontFamily, color: C.ink,
            display: 'flex', flexDirection: 'column', gap: 22, position: 'relative'}}>
            <div style={{position: 'absolute', top: 18, left: '50%', width: 140, height: 30, marginLeft: -70, borderRadius: 15, background: C.ink}}/>
            <div style={{fontSize: 48, fontWeight: 800, letterSpacing: -1}}>Accounts</div>
            <Row p={r1} tag="YOURS" title="Your own spending" sub="stays yours" icon="$" extra={<Pill p={keep} text="keep" bg={C.ink} size={24}/>}/>
            <Row p={r2} tag="THEIRS" title="Their own spending" sub="stays theirs" icon="$" extra={<Pill p={keep} text="keep" bg={C.ink} size={24}/>}/>
            <Row p={r3} tag="NEW · SHARED" title="One shared account" sub="just for shared bills" icon="+" hot/>
            <div style={{display: 'flex', gap: 14, justifyContent: 'center', marginTop: 8}}>
              {BILLS.map((b, i) => {
                const p = sp(f, at(59) + i * 4, {damping: 12, stiffness: 180, mass: 0.6});
                return <div key={b} style={{opacity: Math.min(p * 1.5, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 140}px) rotate(${(1 - Math.min(p, 1)) * (i - 1) * 25}deg)`}}>
                  <Pill p={1} text={b} bg={C.orange} size={28}/></div>;
              })}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: send it to your partner ----------------
const Send: React.FC = () => {
  const f = useCurrentFrame();
  const sheet = sp(f, S4 + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const tap = at(65) + 2;
  const press = interpolate(f, [tap - 3, tap, tap + 5], [0, 1, 0], CL);
  const sent = sp(f, tap + 4, {damping: 10, stiffness: 200, mass: 0.6});
  const cur = interpolate(f, [at(63), tap], [0, 1], {...CL, easing: ease});
  const cite = sp(f, at(62));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 640, opacity: Math.min(sheet * 1.4, 1), transform: `translateY(${(1 - sheet) * 260}px)`}}>
        <Card w={840} h={470} style={{padding: 34}}>
          <Label t="Share"/>
          <div style={{display: 'flex', gap: 26, alignItems: 'center', marginTop: 22}}>
            <div style={{width: 150, height: 200, borderRadius: 20, background: C.cream, border: `3px solid ${C.line}`, display: 'flex', alignItems: 'flex-end',
              justifyContent: 'center', overflow: 'hidden'}}>
              <Img src={staticFile('couple/him_happy.png')} style={{height: 120}}/><Img src={staticFile('couple/her_happy.png')} style={{height: 120, marginLeft: -30}}/></div>
            <div><div style={{fontSize: 38, fontWeight: 800, letterSpacing: -0.5}}>One shared account</div>
              <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 6}}>for shared bills</div></div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 36, padding: '20px 24px', borderRadius: 24, background: '#F6F2ED'}}>
            <div style={{width: 72, height: 72, borderRadius: 36, background: C.tint, fontSize: 38, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>❤</div>
            <div style={{flex: 1, fontSize: 36, fontWeight: 800}}>Your partner</div>
            <div style={{background: sent > 0.3 ? C.ink : C.orange, color: '#fff', fontSize: 32, fontWeight: 800, borderRadius: 999, padding: '16px 38px',
              transform: `scale(${1 - 0.08 * press})`}}>{sent > 0.3 ? 'Sent ✓' : 'Send'}</div>
          </div>
        </Card>
        <div style={{position: 'absolute', left: 680 + 120 * (1 - cur), top: 350 + 220 * (1 - cur), opacity: cur > 0 ? 1 : 0, fontSize: 64,
          transform: `scale(${1 - 0.15 * press})`}}>👆</div>
      </div>
      {f >= at(65) && <Couple x={540} y={1450} h={260} gap={140} him="happy" her="happy" from={tap + 4}/>}
      <div style={{position: 'absolute', top: 1520, width: '100%', textAlign: 'center', fontFamily, opacity: cite}}>
        <div style={{fontSize: 28, fontWeight: 800, color: C.grey}}>Olson, Rick, Small & Finkel</div>
        <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 4}}>Journal of Consumer Research, 2023</div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 1, 0.3], ['pop', at(2) - 2, 0.35], ['whoosh', at(3) - 4, 0.2], ['pop', at(4) - 8, 0.3], ['pop', at(5) - 2, 0.35], ['whoosh', at(7) - 4, 0.2], ['pop', at(7), 0.25], ['pop', at(7) + 6, 0.2], ['pop', at(7) + 8, 0.3], ['whoosh', at(8) - 4, 0.45], ['thud', at(12), 0.4], ['pop', at(14), 0.3], ['thud', at(15), 0.45],
  ['whoosh', at(20), 0.3], ['pop', at(19), 0.3], ['thud', at(23), 0.55],
  ['whoosh', S2, 0.45], ['pop', S2 + 4, 0.3], ['pop', at(30), 0.3], ['pop', at(31) - 2, 0.3], ['thud', at(33), 0.45],
  ['whoosh', at(35) - 4, 0.4], ['pop', at(37), 0.3], ['whoosh', at(43), 0.3], ['thud', at(45), 0.6],
  ['whoosh', S3, 0.45], ['pop', at(47) + 2, 0.3], ['pop', at(49), 0.3], ['pop', at(51), 0.3], ['thud', at(54), 0.5],
  ...BILLS.map((_, i) => ['pop', at(59) + i * 4, 0.25]),
  ['whoosh', S4, 0.45], ['pop', at(65) + 2, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S10Person: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Ours/></Scene>
    <Scene from={S3} to={S4}><Shared/></Scene>
    <Scene from={S4} to={END_S10P} last><Send/></Scene>
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 600, backdropFilter: 'blur(16px)',
        background: 'linear-gradient(180deg, rgba(249,245,239,0.9) 0%, rgba(249,245,239,0.9) 80%, rgba(0,0,0,0) 100%)',
        WebkitMaskImage: 'linear-gradient(180deg, #000 82%, transparent 100%)', maskImage: 'linear-gradient(180deg, #000 82%, transparent 100%)'}}/>
    </AbsoluteFill>
    <Headline/>
    <Audio src={staticFile('s10p.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover (Srini, 2026-11-29): the whole Reel in one image; kept inside y 300-1600 for the 3:4 grid crop ----------------
const Mark: React.FC<{t: string; hot?: boolean; col?: string}> = ({t, hot, col = C.ink}) => (
  <span style={{position: 'relative', display: 'inline-block', padding: '0 8px', color: col, isolation: 'isolate'}}>
    {hot && <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>}{t}</span>
);
export const S10Cover: React.FC = () => {
  const X0 = 40, X1 = 790, Y0 = 60, DROP = 170;
  const split = Array.from({length: 41}, (_, k) => k / 40).map(u => `${X0 + (X1 - X0) * u},${Y0 + DROP * Math.min(1, Math.max(0, (u - 0.25) / 0.75)) ** 1.4}`).join(' ');
  const joint = Array.from({length: 41}, (_, k) => k / 40).map(u => `${X0 + (X1 - X0) * u},${Y0 - 4 * Math.sin(u * 6)}`).join(' ');
  return (
    <AbsoluteFill style={{fontFamily}}>
      <Background/>
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 84, lineHeight: 1.18, letterSpacing: -1.5, color: C.ink}}>
        <div>She pays the <Mark t="rent." hot/></div>
        <div>He pays the <Mark t="groceries." hot/></div>
      </div>
      <div style={{position: 'absolute', left: 75, top: 600}}>
        <Card w={930} h={480} style={{padding: '26px 30px', position: 'relative'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Label t="Relationship quality"/>
            <div style={{fontSize: 24, fontWeight: 800, color: C.grey}}>over <span style={{color: C.ink, fontSize: 32}}>2 years</span></div>
          </div>
          <svg width={870} height={330} style={{position: 'absolute', left: 30, top: 80, overflow: 'visible'}}>
            <line x1={X0} y1={270} x2={X1} y2={270} stroke={C.line} strokeWidth={3}/>
            {([['start', 0], ['1 yr', 0.5], ['2 yrs', 1]] as [string, number][]).map(([l, u]) => <text key={l} x={X0 + (X1 - X0) * u} y={304} textAnchor="middle"
              fontFamily={fontFamily} fontWeight={700} fontSize={24} fill={C.grey}>{l}</text>)}
            <polyline points={split} fill="none" stroke={C.ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points={joint} fill="none" stroke={C.orange} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx={X1} cy={Y0 + DROP} r={13} fill="#fff" stroke={C.ink} strokeWidth={6}/>
            <circle cx={X1} cy={Y0 - 4 * Math.sin(6)} r={14} fill="#fff" stroke={C.orange} strokeWidth={7}/>
          </svg>
          <div style={{position: 'absolute', left: 30, bottom: 18, display: 'flex', gap: 34, fontSize: 25, fontWeight: 800}}>
            <span style={{color: C.ink}}>● split the bills</span><span style={{color: C.orange}}>● one joint account</span></div>
          <div style={{position: 'absolute', right: 150, top: 80 + Y0 + DROP - 30}}><Pill p={1} text="▼ less happy" bg={C.ink} size={34}/></div>
          <div style={{position: 'absolute', right: 150, top: 80 + Y0 - 36}}><Pill p={1} text="✓ stayed happy" bg={C.orange} size={34}/></div>
        </Card>
      </div>
      <Couple x={300} y={1420} h={250} gap={140} him="frustrated" her="sad" label="split the bills"/>
      <Couple x={780} y={1420} h={250} gap={140} him="happy" her="happy" label="joint account" labelCol={C.orange}/>
    </AbsoluteFill>
  );
};
