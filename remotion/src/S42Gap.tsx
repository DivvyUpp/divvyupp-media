// Study Reel S42 (2026-11-30-s42-gap): first Reel in the Contrast-pair format (Srini, 2026-11-30): two-person opening that
// hides the answer, rehook by 5 s and near the middle, payoff = the gap, move = rate yourselves 1 to 10, loop to frame 0.
// Study: Rick, Small & Finkel, "Fatal (Fiscal) Attraction: Spendthrifts and Tightwads in Marriage", Journal of Marketing
// Research 48(2), 2011: surveys incl. 1,209 married people; tightwads and spendthrifts tend to marry each other; the bigger
// a couple's gap on the scale, the more conflict over money, which predicts lower marital well-being. Correlational.
// The couple and the $180 charge are illustrative.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, Sequence} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Scene, Person} from './S10Person';
import {Headline, Frost, Box, Cap, Chip, sp, timing, Word, GRID, autoGroups, Bubble, ShareSheet} from './reelkit';
import wordsJson from './words_s42g.json';

const W = (wordsJson as Word[]).map(w => (w.w === 'hundred-eighty-dollar' ? {...w, w: '$180'} : w));
const {at, end} = timing(W);
export const END_S42G = end;
const S2 = at(13) - 6, S3 = at(21) - 6, S4 = at(30) - 6, S5 = at(42) - 6, S6 = at(53) - 6, S7 = at(63) - 6, LOOP = END_S42G - 14;
const GROUPS = autoGroups(W);
const HL = new Set([1, 5, 11, 12, 15, 16, 20, 22, 29, 30, 33, 39, 41, 43, 44, 46, 50, 51, 57, 59, 67]);
const bounce = {damping: 10, stiffness: 200, mass: 0.6};
const soft = {damping: 15, stiffness: 140, mass: 0.8};

const Bolt: React.FC<{size: number; color?: string; style?: React.CSSProperties}> = ({size, color = C.orange, style}) => (
  <svg width={size * 0.62} height={size} viewBox="0 0 62 100" style={style}>
    <polygon points="38,0 4,56 28,56 18,100 58,38 33,38 46,0" fill={color}/>
  </svg>
);

// ---------------- scene 1: she saves, he spends, who starts the fights? (frame 0 = both people + the stakes, never the answer) ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const jar = interpolate(f, [0, at(4)], [0.25, 0.85], {...CL, easing: ease});
  const buys = [sp(f, at(5), bounce), sp(f, at(6), bounce), sp(f, at(7), bounce)];
  const q = sp(f, at(8) - 2, bounce);
  const pulse = 1 + 0.12 * Math.max(0, Math.sin((f - at(8)) / 5)) * (f >= at(8) ? 1 : 0);
  const cam = interpolate(f, [0, 10, S2], [1.04, 1, 1.05], {...CL, easing: ease});
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 60%'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}>
        <Box w={455} h={300}>
          <Cap t="She · saver" c={C.orange}/>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 22, marginTop: 18}}>
            <div style={{width: 120, height: 170, borderRadius: '22px 22px 30px 30px', border: `6px solid ${C.ink}`, position: 'relative', overflow: 'hidden', background: '#fff'}}>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${jar * 100}%`, background: C.orange}}/>
            </div>
            <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1}}>every dollar<br/><span style={{color: C.orange}}>saved</span></div>
          </div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 555, top: 650}}>
        <Box w={455} h={300}>
          <Cap t="He · spender"/>
          {['Sneakers', 'Takeout', 'Concert'].map((t, i) => (
            <div key={t} style={{display: 'flex', justifyContent: 'space-between', fontSize: 34, fontWeight: 800, marginTop: 14,
              opacity: i === 0 ? 1 : Math.min(buys[i] * 1.6, 1), transform: `translateX(${i === 0 ? 0 : (1 - Math.min(buys[i], 1)) * 80}px)`}}>
              <span>{t}</span><span style={{color: C.grey}}>spent</span></div>))}
        </Box>
      </div>
      <div style={{position: 'absolute', left: 120, top: 1040}}><Person who="her" mood="neutral" h={430}/></div>
      <div style={{position: 'absolute', left: 590, top: 1040}}><Person who="him" mood="happy" h={430}/></div>
      <div style={{position: 'absolute', left: 470, top: 1080, transform: `scale(${pulse})`}}><Bolt size={190}/></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1500, display: 'flex', justifyContent: 'center',
        opacity: Math.min(q * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(q, 1.08)})`}}>
        <span style={{fontFamily, fontWeight: 800, fontSize: 42, background: C.ink, color: '#fff', borderRadius: 999, padding: '14px 34px'}}>Who starts the fights?</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: rehook 1: "most people blame him" ... "wait for the study" ----------------
const Blame: React.FC = () => {
  const f = useCurrentFrame();
  const arrow = sp(f, at(15) - 2, bounce), folder = sp(f, at(17) - 2, soft);
  const shake = f >= at(19) ? Math.sin(f * 1.3) * 3 * Math.max(0, 1 - (f - at(19)) / 25) : 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 560, top: 1000}}><Person who="him" mood={f >= at(15) ? 'frustrated' : 'neutral'} h={560} from={S2 + 4} changedAt={at(15)}/></div>
      <div style={{position: 'absolute', left: 170, top: 1150, opacity: Math.min(arrow * 1.6, 1), transform: `translateX(${(1 - Math.min(arrow, 1)) * -120}px)`}}>
        <svg width={380} height={120} viewBox="0 0 380 120"><path d="M10 60 H300" stroke={C.orange} strokeWidth={22} strokeLinecap="round"/>
          <polygon points="290,15 370,60 290,105" fill={C.orange}/></svg>
      </div>
      <Chip p={arrow} t="It's him, right?" x={GRID.l} y={1020} orange size={40}/>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(folder * 1.4, 1), transform: `translate(${shake}px, ${(1 - folder) * 160}px) rotate(${shake * 0.4}deg)`}}>
        <Box w={600} style={{padding: '26px 30px', position: 'relative'}}>
          <Cap t="The study" c={C.orange}/>
          <div style={{fontSize: 48, fontWeight: 800, letterSpacing: -1, marginTop: 8}}>1,209 married people</div>
          <div style={{fontSize: 30, fontWeight: 700, color: C.grey, marginTop: 4}}>Who fights most about money?</div>
          <div style={{position: 'absolute', right: 26, top: 22, width: 76, height: 76, borderRadius: 38, background: C.ink, color: '#fff', fontSize: 46, fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div>
        </Box>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: the $180 charge, "What's this?" "It was on sale!" ----------------
const Charge: React.FC = () => {
  const f = useCurrentFrame();
  const note = sp(f, S3 + 3, bounce), ask = sp(f, at(24) - 2, bounce), reply = sp(f, at(26) - 2, bounce);
  const buzz = f < at(24) ? Math.sin(f * 2.2) * 6 * Math.max(0, 1 - (f - S3 - 3) / 18) : 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(note * 1.5, 1), transform: `translate(${buzz}px, ${(1 - Math.min(note, 1)) * -70}px)`}}>
        <Box w={940} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '24px 30px'}}>
          <div style={{width: 92, height: 92, borderRadius: 26, background: C.ink, color: '#fff', fontSize: 44, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>$</div>
          <div style={{flex: 1}}><Cap t="Joint card · Saturday"/><div style={{fontSize: 44, fontWeight: 800, marginTop: 4}}>New purchase</div></div>
          <div style={{fontSize: 82, fontWeight: 800, color: C.orange, letterSpacing: -3}}>−$180</div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 870}}><Bubble p={ask} dark text="What's this?" w={420} size={46}/></div>
      <div style={{position: 'absolute', right: 70, top: 980, textAlign: 'right'}}><Bubble p={reply} text="It was on sale!" w={460} size={46}/></div>
      <div style={{position: 'absolute', left: 120, top: 1130}}><Person who="her" mood={f >= at(24) ? 'frustrated' : 'confused'} h={460} from={S3 + 4} changedAt={at(24)}/></div>
      <div style={{position: 'absolute', left: 580, top: 1130}}><Person who="him" mood={f >= at(26) ? 'happy' : 'neutral'} h={460} from={S3 + 8} changedAt={at(26)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: savers kept marrying spenders; rehook 2: which couple fought the most? ----------------
const PAIRS: ['s' | 'p', 's' | 'p'][] = [['s', 'p'], ['p', 's'], ['s', 'p'], ['s', 's'], ['p', 's'], ['s', 'p'], ['p', 's'], ['p', 'p'], ['s', 'p'], ['p', 's']];
const Married: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S4 + 2, soft), label = sp(f, at(32), bounce);
  const shrink = interpolate(f, [at(34) - 4, at(34) + 8], [0, 1], {...CL, easing: ease});
  const dot = (k: 's' | 'p') => ({width: 50, height: 50, borderRadius: 25, background: k === 's' ? C.orange : C.ink});
  const couples: [number, number, string][] = [[180, 14, 'close'], [460, 58, 'apart'], [760, 108, 'far apart']];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1),
        transform: `translateY(${(1 - card) * 160}px) scale(${1 - 0.12 * shrink})`, transformOrigin: 'left top'}}>
        <Box w={940} style={{padding: '26px 30px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}><Cap t="Married couples"/>
            <div style={{display: 'flex', gap: 22, fontSize: 22, fontWeight: 800}}>
              <span style={{color: C.orange}}>● SAVER</span><span>● SPENDER</span></div></div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px 10px', marginTop: 22}}>
            {PAIRS.map(([a, b], i) => { const p = sp(f, at(30) + i * 2, bounce);
              return <div key={i} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: Math.min(p * 1.6, 1), transform: `scale(${0.6 + 0.4 * Math.min(p, 1.05)})`}}>
                <div style={dot(a)}/><div style={{width: 26, height: 6, background: C.line}}/><div style={dot(b)}/></div>; })}
          </div>
        </Box>
        <div style={{marginTop: 20, position: 'relative', height: 70}}><Chip p={label} t="surveys · 1,209 married people" x={0} y={0} size={28}/></div>
      </div>
      {couples.map(([x, gap, t], i) => {
        const p = sp(f, at(34) + 2 + i * 4, bounce), qp = sp(f, at(39) + i * 3, bounce);
        const h = 190, left = x - gap - h * 0.37;
        return (
          <div key={t} style={{position: 'absolute', left, top: 1230, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 60}px)`}}>
            <div style={{position: 'absolute', left: 0, top: 0}}><Person who="her" mood="neutral" h={h}/></div>
            <div style={{position: 'absolute', left: 2 * gap, top: 0}}><Person who="him" mood="neutral" h={h}/></div>
            <div style={{position: 'absolute', left: 0, width: 2 * gap + h * 0.74, top: h + 6, textAlign: 'center', fontSize: 28, fontWeight: 800, color: C.grey}}>{t}</div>
            <div style={{position: 'absolute', left: 0, width: 2 * gap + h * 0.74, top: -74, display: 'flex', justifyContent: 'center',
              opacity: Math.min(qp * 1.6, 1), transform: `scale(${0.6 + 0.4 * Math.min(qp, 1.1)})`}}>
              <span style={{width: 60, height: 60, borderRadius: 30, background: C.ink, color: '#fff', fontSize: 36, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</span></div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------- scene 5: the payoff: the furthest apart; bigger gap, more fights, less happy marriage ----------------
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  const r1 = sp(f, at(45) - 2, bounce), r2 = sp(f, at(47) - 2, bounce), r3 = sp(f, at(50) - 2, bounce), label = sp(f, at(52) + 4, bounce);
  const gap = interpolate(f, [S5 + 4, at(46) + 6], [0.35, 1], {...CL, easing: ease});
  const bolts = Math.round(interpolate(f, [at(47), at(49) + 4], [1, 5], CL));
  const happy = interpolate(f, [at(50), at(52) + 6], [1, 0.38], {...CL, easing: ease});
  const row = (p: number, children: React.ReactNode) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 22, minHeight: 86, marginTop: 14, padding: '10px 22px', borderRadius: 20, background: '#F6F2ED',
      opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 140}px)`}}>{children}</div>);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}>
        <Box w={940} style={{padding: '26px 30px'}}>
          <Cap t="Couples furthest apart" c={C.orange}/>
          {row(r1, <><div style={{width: 300, fontSize: 36, fontWeight: 800}}>Bigger gap</div>
            <div style={{flex: 1, height: 12, position: 'relative'}}><div style={{position: 'absolute', left: `${50 - 50 * gap}%`, width: `${100 * gap}%`, height: 12, borderRadius: 6, background: C.orange}}/></div></>)}
          {row(r2, <><div style={{width: 300, fontSize: 36, fontWeight: 800}}>More money fights</div>
            <div style={{display: 'flex', gap: 10}}>{Array.from({length: bolts}, (_, i) => <Bolt key={i} size={60}/>)}</div></>)}
          {row(r3, <><div style={{width: 300, fontSize: 36, fontWeight: 800}}>Less happy marriage</div>
            <div style={{flex: 1, height: 44, borderRadius: 12, background: '#fff', overflow: 'hidden'}}><div style={{width: `${100 * happy}%`, height: 44, background: C.ink}}/></div></>)}
        </Box>
        <div style={{marginTop: 20, position: 'relative', height: 70}}><Chip p={label} t="surveys · it predicts, it doesn't prove" x={0} y={0} size={28}/></div>
      </div>
      <div style={{position: 'absolute', left: 300 - 260 * gap, top: 1250}}><Person who="her" mood={f >= at(50) ? 'sad' : 'frustrated'} h={380} from={S5 + 4} changedAt={at(50)}/></div>
      <div style={{position: 'absolute', left: 340 + 260 * gap, top: 1250}}><Person who="him" mood={f >= at(50) ? 'sad' : 'frustrated'} h={380} from={S5 + 8} changedAt={at(50)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: the move: each of you, saver or spender, 1 to 10 ----------------
const Move: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S6 + 2, soft);
  const you = interpolate(f, [at(57) - 4, at(57) + 10], [5.5, 3], {...CL, easing: ease});
  const them = interpolate(f, [at(59) - 4, at(59) + 10], [5.5, 8], {...CL, easing: ease});
  const gapP = sp(f, at(62), bounce);
  const X = (v: number) => 40 + (v - 1) * 90;
  const marker = (v: number, t: string, col: string, top: boolean) => (
    <div style={{position: 'absolute', left: X(v) - 60, top: top ? 0 : 150, width: 120, textAlign: 'center'}}>
      {top && <div style={{fontSize: 28, fontWeight: 800, color: col}}>{t}</div>}
      <div style={{width: 44, height: 44, borderRadius: 22, background: col, margin: top ? '6px auto 0' : '0 auto 6px', border: '5px solid #fff', boxShadow: '0 4px 10px rgba(0,0,0,0.2)'}}/>
      {!top && <div style={{fontSize: 28, fontWeight: 800, color: col}}>{t}</div>}
    </div>);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 160}px)`}}>
        <Box w={940} style={{padding: '26px 30px'}}>
          <Cap t="Tonight · each of you, 1 to 10" c={C.orange}/>
          <div style={{position: 'relative', height: 270, marginTop: 18}}>
            <div style={{position: 'absolute', left: 40, right: 40, top: 118, height: 14, borderRadius: 7, background: C.line}}/>
            {[1, 10].map(i => <div key={i} style={{position: 'absolute', left: X(i) - 20, top: 140, width: 40, textAlign: 'center', fontSize: 24, fontWeight: 800, color: C.grey}}>{i}</div>)}
            <div style={{position: 'absolute', left: X(3), width: X(8) - X(3), top: 106, height: 38, borderRadius: 19, background: C.tint, border: `3px solid ${C.orange}`, opacity: gapP}}/>
            {marker(you, 'you', C.orange, true)}
            {marker(them, 'your partner', C.ink, false)}
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 30, fontWeight: 800}}><span style={{color: C.orange}}>SAVER</span><span>SPENDER</span></div>
        </Box>
      </div>
      <Chip p={gapP} t="Talk about the gap, not the person" x={GRID.l} y={1080} dark size={34}/>
      <div style={{position: 'absolute', left: 140, top: 1240}}><Person who="her" mood={f >= at(62) ? 'happy' : 'neutral'} h={400} from={S6 + 4} changedAt={at(62)}/></div>
      <div style={{position: 'absolute', left: 560, top: 1240}}><Person who="him" mood={f >= at(62) ? 'happy' : 'neutral'} h={400} from={S6 + 8} changedAt={at(62)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: send it to your partner ----------------
const Send: React.FC = () => {
  const f = useCurrentFrame();
  const cite = sp(f, at(68));
  return (
    <AbsoluteFill>
      <ShareSheet start={S7 + 2} tap={at(67) + 4} title="Saver or spender? 1 to 10" sub="the gap, not the person" thumbTop="1 to 10" thumbBottom="gap"
        who="Your partner" whoSub="you each pick a number" initials="YP"/>
      <div style={{position: 'absolute', left: GRID.l, top: 1180, fontFamily, opacity: cite}}>
        <div style={{fontSize: 28, fontWeight: 800, color: C.grey}}>Rick, Small & Finkel</div>
        <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 4}}>Journal of Marketing Research, 2011</div>
        <div style={{display: 'inline-block', marginTop: 16, fontSize: 28, fontWeight: 800, background: '#fff', color: C.ink, borderRadius: 999, padding: '10px 24px',
          boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>Full study in the caption</div>
      </div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', at(5), 0.25], ['pop', at(6), 0.25], ['pop', at(7), 0.25], ['thud', at(8), 0.4],
  ['whoosh', S2, 0.45], ['pop', at(15) - 2, 0.35], ['whoosh', at(17) - 2, 0.35],
  ['whoosh', S3, 0.45], ['thud', S3 + 3, 0.5], ['pop', at(24) - 2, 0.35], ['pop', at(26) - 2, 0.35],
  ['whoosh', S4, 0.45], ['pop', at(30), 0.25], ['pop', at(34) + 2, 0.3], ['pop', at(39), 0.3],
  ['whoosh', S5, 0.45], ['pop', at(45) - 2, 0.3], ['thud', at(47), 0.4], ['thud', at(50), 0.45],
  ['whoosh', S6, 0.45], ['pop', at(57), 0.3], ['pop', at(59), 0.3], ['pop', at(62), 0.35],
  ['whoosh', S7, 0.45], ['pop', at(67) + 4, 0.5], ['whoosh', LOOP, 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S42Gap: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Blame/></Scene>
    <Scene from={S3} to={S4}><Charge/></Scene>
    <Scene from={S4} to={S5}><Married/></Scene>
    <Scene from={S5} to={S6}><Payoff/></Scene>
    <Scene from={S6} to={S7}><Move/></Scene>
    <Scene from={S7} to={LOOP}><Send/></Scene>
    <Scene from={LOOP} to={END_S42G} last><Hook/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <div style={{position: 'absolute', left: GRID.l, top: 590, fontFamily, fontSize: 22, fontWeight: 800, color: C.grey, letterSpacing: 1.2}}>ILLUSTRATIVE COUPLE · REAL STUDY</div>
    <Audio src={staticFile('s42g.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: the $180 moment, both faces reacting, the question; never the answer ----------------
export const S42GapCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 280, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 80, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>She saves. He spends.</div>
      <div>Who starts the <span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
        <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>money fights?</span></div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 560}}>
      <Box w={940} style={{display: 'flex', alignItems: 'center', gap: 26, padding: '22px 30px'}}>
        <div style={{width: 84, height: 84, borderRadius: 24, background: C.ink, color: '#fff', fontSize: 42, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>$</div>
        <div style={{flex: 1}}><Cap t="Joint card · Saturday"/><div style={{fontSize: 42, fontWeight: 800, marginTop: 4}}>New purchase</div></div>
        <div style={{fontSize: 80, fontWeight: 800, color: C.orange, letterSpacing: -3}}>−$180</div>
      </Box>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 780}}><Bubble p={1} dark text="What's this?" w={420} size={50}/></div>
    <div style={{position: 'absolute', right: 70, top: 880, textAlign: 'right'}}><Bubble p={1} text="It was on sale!" w={480} size={50}/></div>
    <div style={{position: 'absolute', left: 40, top: 1040}}><Person who="her" mood="frustrated" h={640}/></div>
    <div style={{position: 'absolute', left: 560, top: 1040}}><Person who="him" mood="happy" h={640}/></div>
    <div style={{position: 'absolute', left: 470, top: 1140}}><Bolt size={220}/></div>
  </AbsoluteFill>
);
