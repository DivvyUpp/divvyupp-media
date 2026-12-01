// Study Reel S42 (2026-11-30-s42-gap): first Reel in the Contrast-pair format (Srini, 2026-11-30): two-person opening that
// hides the answer, rehook by 5 s and near the middle. v8: the gap is named 'Spender-Saver Gap' (Srini's word, labelled
// as ours); payoff = holding agreement on money equal, the gap had no link to marital well-being (Table 1). v6 (Srini 2026-11-30): payoff = the fights, not the gap (the paper: the gap's link
// to marital well-being runs through disagreement about handling finances; no threshold); move = a number the couple picks (our tip).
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
const S2 = at(13) - 6, S3 = at(21) - 6, S4 = at(30) - 6, S5 = at(45) - 6, S6 = at(60) - 6, S7 = at(72) - 6, LOOP = END_S42G - 14;
const GROUPS = autoGroups(W);
const HL = new Set([1, 5, 11, 12, 14, 15, 20, 22, 29, 32, 37, 38, 42, 44, 48, 49, 51, 55, 56, 59, 62, 64, 68, 70, 71, 76, 79]);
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

// ---------------- scene 2: rehook 1: "You'd blame him, right?" (a soft spotlight and a tagged label) ... "Wait for the study" ----------------
const Blame: React.FC = () => {
  const f = useCurrentFrame();
  const spot = interpolate(f, [at(14) - 6, at(14) + 6, at(17) - 2, at(17) + 8], [0, 1, 1, 0], {...CL, easing: ease});
  const tag = sp(f, at(14), bounce), folder = sp(f, at(17) - 2, soft);
  const draw = interpolate(f, [at(14) + 2, at(14) + 14], [0, 1], {...CL, easing: ease});
  const shake = f >= at(19) ? Math.sin(f * 1.3) * 3 * Math.max(0, 1 - (f - at(19)) / 25) : 0;
  const cx = 780, cy = 1270;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 120, top: 1080}}><Person who="her" mood="neutral" h={460} from={S2 + 2}/></div>
      <div style={{position: 'absolute', left: cx - 230, top: cy - 230, width: 460, height: 460, borderRadius: 230, opacity: spot,
        transform: `scale(${0.8 + 0.2 * spot})`, background: `radial-gradient(circle, ${C.tint} 0%, ${C.tint} 55%, rgba(252,226,212,0) 72%)`}}/>
      <div style={{position: 'absolute', left: 570, top: 1040}}><Person who="him" mood={f >= at(14) ? 'confused' : 'neutral'} h={500} from={S2 + 6} changedAt={at(14)}/></div>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: Math.min(tag * 1.6, 1)}}>
        <path d="M 400 1015 C 500 1000, 560 1060, 640 1130" fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" pathLength={1}
          strokeDasharray={1} strokeDashoffset={1 - draw}/>
        <circle cx={640} cy={1130} r={11 * draw} fill={C.ink}/>
      </svg>
      <div style={{position: 'absolute', left: GRID.l, top: 960, opacity: Math.min(tag * 1.6, 1), transform: `scale(${0.8 + 0.2 * Math.min(tag, 1.05)})`, transformOrigin: 'left center'}}>
        <Box w={330} style={{padding: '14px 22px'}}><Cap t="Suspect"/><div style={{fontSize: 40, fontWeight: 800, marginTop: 2}}>The spender</div></Box>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(folder * 1.4, 1), transform: `translate(${shake}px, ${(1 - folder) * 160}px) rotate(${shake * 0.4}deg)`}}>
        <Box w={700} style={{padding: '26px 30px', position: 'relative'}}>
          <Cap t="The study" c={C.orange}/>
          <div style={{fontSize: 48, fontWeight: 800, letterSpacing: -1, marginTop: 8}}>1,209 married people</div>
          <div style={{fontSize: 30, fontWeight: 700, color: C.grey, marginTop: 4}}>What goes with money fights?</div>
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

// ---------------- scene 4: 1,209 married people: the bigger the Spender-Saver Gap, the more they argued about money ----------------
const Apart: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S4 + 2, soft), label = sp(f, at(42), bounce), name = sp(f, at(37) - 2, bounce);
  const gap = interpolate(f, [at(35), at(38) + 10], [0.15, 1], {...CL, easing: ease});
  const bolts = Math.round(interpolate(f, [at(39), at(44) + 4], [1, 5], CL));
  const X = (v: number) => 40 + (v - 1) * 86;   // 1..11 scale across the card
  const her = 6 - 4 * gap, him = 6 + 4 * gap;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 160}px)`}}>
        <Box w={940} style={{padding: '26px 30px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}><Cap t="1,209 married people · 1 to 11" c={C.orange}/><Cap t="surveys"/></div>
          <div style={{position: 'relative', height: 250, marginTop: 14}}>
            <div style={{position: 'absolute', left: 40, right: 40, top: 70, height: 12, borderRadius: 6, background: C.line}}/>
            <div style={{position: 'absolute', left: X(her), width: X(him) - X(her), top: 64, height: 24, borderRadius: 12, background: C.tint, border: `3px solid ${C.orange}`}}/>
            {[[her, 'her', C.orange], [him, 'him', C.ink]].map(([v, t, col]) => (
              <div key={t as string} style={{position: 'absolute', left: X(v as number) - 50, top: 4, width: 100, textAlign: 'center'}}>
                <div style={{fontSize: 26, fontWeight: 800, color: col as string}}>{t}</div>
                <div style={{width: 40, height: 40, borderRadius: 20, background: col as string, margin: '6px auto 0', border: '5px solid #fff', boxShadow: '0 4px 10px rgba(0,0,0,0.2)'}}/>
              </div>))}
            <div style={{position: 'absolute', left: X(her), width: X(him) - X(her), top: 98, height: 22, borderLeft: `4px solid ${C.orange}`, borderRight: `4px solid ${C.orange}`,
              borderBottom: `4px solid ${C.orange}`, borderRadius: '0 0 10px 10px', opacity: Math.min(name * 1.6, 1)}}/>
            <div style={{position: 'absolute', left: 0, right: 0, top: 132, textAlign: 'center', opacity: Math.min(name * 1.6, 1), transform: `scale(${0.8 + 0.2 * Math.min(name, 1.05)})`}}>
              <span style={{fontSize: 40, fontWeight: 800, color: C.orange, letterSpacing: -0.5}}>The Spender-Saver Gap</span>
              <span style={{fontSize: 26, fontWeight: 800, color: C.grey, marginLeft: 14}}>our name for it</span>
            </div>
            <div style={{position: 'absolute', left: 0, right: 0, top: 204, display: 'flex', justifyContent: 'space-between', fontSize: 26, fontWeight: 800}}>
              <span style={{color: C.orange}}>1 · SAVER</span><span>SPENDER · 11</span></div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 10, padding: '12px 22px', borderRadius: 20, background: '#F6F2ED', minHeight: 80}}>
            <div style={{width: 330, fontSize: 36, fontWeight: 800}}>Money arguments</div>
            <div style={{display: 'flex', gap: 10}}>{Array.from({length: bolts}, (_, i) => <Bolt key={i} size={56}/>)}</div>
          </div>
        </Box>
        <div style={{marginTop: 20, position: 'relative', height: 70}}><Chip p={label} t="a link in surveys, not proof" x={0} y={0} size={34}/></div>
      </div>
      <div style={{position: 'absolute', left: 300 - 250 * gap, top: 1340}}><Person who="her" mood={f >= at(42) ? 'frustrated' : 'neutral'} h={380} from={S4 + 4} changedAt={at(42)}/></div>
      <div style={{position: 'absolute', left: 340 + 250 * gap, top: 1340}}><Person who="him" mood={f >= at(42) ? 'frustrated' : 'neutral'} h={380} from={S4 + 8} changedAt={at(42)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: the payoff: couples who still agreed on money? the gap made no difference to the marriage ----------------
const Node: React.FC<{t: string; sub: string; hot?: boolean; dim?: boolean; p: number}> = ({t, sub, hot, dim, p}) => (
  <div style={{opacity: Math.min(p * 1.6, 1) * (dim ? 0.45 : 1), transform: `scale(${0.85 + 0.15 * Math.min(p, 1.05)})`, transformOrigin: 'left center'}}>
    <Box w={520} style={{padding: '18px 26px', border: hot ? `4px solid ${C.orange}` : '4px solid transparent'}}>
      <Cap t={sub} c={hot ? C.orange : C.grey}/><div style={{fontSize: 44, fontWeight: 800, marginTop: 2, color: hot ? C.orange : C.ink}}>{t}</div>
    </Box>
  </div>
);
const Payoff: React.FC = () => {
  const f = useCurrentFrame();
  const n1 = sp(f, S5 + 3, bounce), n3 = sp(f, S5 + 8, bounce), n2 = sp(f, at(49), bounce);
  const direct = interpolate(f, [S5 + 6, at(47)], [0, 1], {...CL, easing: ease});
  const strike = interpolate(f, [at(55), at(55) + 8], [0, 1], {...CL, easing: ease});
  const chain = interpolate(f, [at(49), at(51) + 6], [0, 1], {...CL, easing: ease});
  const hedge = sp(f, at(57), bounce);
  const hot = f >= at(49), calm = f >= at(55);
  const Y1 = 0, Y2 = 210, Y3 = 420;   // node tops inside the column
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, width: 940, height: 560}}>
        <div style={{position: 'absolute', left: 0, top: Y1}}><Node p={n1} t="Spender-Saver Gap" sub="how far apart" dim={hot}/></div>
        <div style={{position: 'absolute', left: 0, top: Y2}}><Node p={n2} t="Agree on money" sub="how to handle it" hot={hot}/></div>
        <div style={{position: 'absolute', left: 0, top: Y3}}><Node p={n3} t="Happy marriage" sub="what it predicts" hot={hot}/></div>
        <svg width={940} height={600} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
          {/* direct line: gap -> marriage, then struck through */}
          <path d="M 540 60 C 760 60, 760 480, 540 480" fill="none" stroke={C.grey} strokeWidth={6} strokeLinecap="round" pathLength={1}
            strokeDasharray={1} strokeDashoffset={1 - direct} opacity={1 - 0.5 * strike}/>
          <g opacity={strike}><line x1={668} y1={232} x2={748} y2={312} stroke={C.ink} strokeWidth={12} strokeLinecap="round"/>
            <line x1={748} y1={232} x2={668} y2={312} stroke={C.ink} strokeWidth={12} strokeLinecap="round"/></g>
          {/* the path the study found: gap -> agreement on money -> marriage */}
          <path d="M 120 112 L 120 205" stroke={C.orange} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(chain * 2, 1)}/>
          <path d="M 120 322 L 120 415" stroke={C.orange} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, chain * 2 - 1)}/>
        </svg>
        <div style={{position: 'absolute', left: 780, top: 236, fontSize: 30, fontWeight: 800, color: C.grey, opacity: strike, width: 210, lineHeight: 1.15}}>no difference if they agree</div>
      </div>
      <Chip p={hedge} t="linked in surveys, not proof" x={GRID.l} y={1220} size={34}/>
      <div style={{position: 'absolute', left: 150, top: 1320}}><Person who="her" mood={calm ? 'happy' : 'confused'} h={300} from={S5 + 6} changedAt={at(55)}/></div>
      <div style={{position: 'absolute', left: 440, top: 1320}}><Person who="him" mood={calm ? 'happy' : 'confused'} h={300} from={S5 + 9} changedAt={at(55)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: the move: pick one number together; under it no questions, over it ask first ----------------
const Move: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S6 + 2, soft), line = sp(f, at(61), bounce);
  const under = interpolate(f, [at(64), at(64) + 8], [0, 1], CL), over = interpolate(f, [at(68), at(68) + 8], [0, 1], CL);
  const drop = sp(f, at(70) - 6, {damping: 12, stiffness: 160, mass: 0.7}), stamp = sp(f, at(71), bounce);
  const X = (v: number) => 30 + v / 250 * 820;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 160}px)`}}>
        <Box w={940} style={{padding: '26px 30px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}><Cap t="Your number · pick it together" c={C.orange}/><span style={{fontSize: 28, fontWeight: 800, color: C.ink}}>Our tip, not the study</span></div>
          <div style={{position: 'relative', height: 300, marginTop: 14}}>
            <div style={{position: 'absolute', left: X(0), width: X(100) - X(0), top: 150, height: 90, borderRadius: '18px 0 0 18px', background: '#EEF3EC', opacity: under,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 800, color: '#3E6B3A'}}>no questions</div>
            <div style={{position: 'absolute', left: X(100), width: X(250) - X(100), top: 150, height: 90, borderRadius: '0 18px 18px 0', background: C.tint, opacity: over,
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 800, color: C.orange}}>ask first</div>
            <div style={{position: 'absolute', left: X(100) - 3, top: 120, width: 6, height: 128, borderRadius: 3, background: C.ink, transform: `scaleY(${Math.min(line, 1)})`, transformOrigin: 'bottom'}}/>
            <div style={{position: 'absolute', left: X(100) - 80, top: 256, width: 160, textAlign: 'center', fontSize: 30, fontWeight: 800, opacity: Math.min(line * 1.6, 1)}}>$100</div>
            <div style={{position: 'absolute', left: X(0) - 10, top: 252, fontSize: 24, fontWeight: 800, color: C.grey}}>$0</div>
            <div style={{position: 'absolute', left: X(180) - 95, top: -20 + 150 * Math.min(drop, 1) - 150 + 60, opacity: Math.min(drop * 1.6, 1)}}>
              <span style={{display: 'inline-block', fontFamily, fontWeight: 800, fontSize: 34, background: C.ink, color: '#fff', borderRadius: 999, padding: '10px 24px', whiteSpace: 'nowrap'}}>Sneakers $180</span>
            </div>
          </div>
          <div style={{fontSize: 32, fontWeight: 800, color: C.grey}}>$100 is an example. Pick yours.</div>
        </Box>
      </div>
      <Chip p={stamp} t="$180? He'd have asked first." x={GRID.l} y={1110} orange size={36}/>
      <div style={{position: 'absolute', left: 140, top: 1240}}><Person who="her" mood={f >= at(71) ? 'happy' : 'neutral'} h={400} from={S6 + 4} changedAt={at(71)}/></div>
      <div style={{position: 'absolute', left: 560, top: 1240}}><Person who="him" mood={f >= at(71) ? 'happy' : 'neutral'} h={400} from={S6 + 8} changedAt={at(71)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: send it to your partner ----------------
const Send: React.FC = () => {
  const f = useCurrentFrame();
  const cite = sp(f, at(77));
  return (
    <AbsoluteFill>
      <ShareSheet start={S7 + 2} tap={at(76) + 4} title="What's our number?" sub="under it, no questions; over it, ask first" thumbTop="our number" thumbBottom="$___"
        who="Your partner" whoSub="pick it together tonight" initials="YP"/>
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
  ['whoosh', S2, 0.45], ['pop', at(14), 0.35], ['whoosh', at(17) - 2, 0.35],
  ['whoosh', S3, 0.45], ['thud', S3 + 3, 0.5], ['pop', at(24) - 2, 0.35], ['pop', at(26) - 2, 0.35],
  ['whoosh', S4, 0.45], ['pop', at(35), 0.3], ['pop', at(37), 0.35], ['thud', at(42), 0.4],
  ['whoosh', S5, 0.45], ['pop', S5 + 8, 0.3], ['pop', at(49), 0.35], ['thud', at(55), 0.5],
  ['whoosh', S6, 0.45], ['pop', at(61), 0.3], ['pop', at(64), 0.3], ['pop', at(68), 0.3], ['thud', at(70), 0.45], ['pop', at(71), 0.35],
  ['whoosh', S7, 0.45], ['pop', at(76) + 4, 0.5], ['whoosh', LOOP, 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S42Gap: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Blame/></Scene>
    <Scene from={S3} to={S4}><Charge/></Scene>
    <Scene from={S4} to={S5}><Apart/></Scene>
    <Scene from={S5} to={S6}><Payoff/></Scene>
    <Scene from={S6} to={S7}><Move/></Scene>
    <Scene from={S7} to={LOOP}><Send/></Scene>
    <Scene from={LOOP} to={END_S42G} last><Hook/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 30, fontWeight: 800, color: C.grey, letterSpacing: 1.2}}>ILLUSTRATIVE COUPLE · REAL STUDY</div>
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
