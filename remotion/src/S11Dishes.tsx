// Study Reel S11 follow-up (2026-11-30-s11-dishes): couples series, person-led opener, profile-pointer ending (backlog #12).
// Illustrative couple. Study: Dew, Britt & Huston, "Examining the relationship between financial issues and divorce",
// Family Relations, 2012: 4,500+ US couples followed over time; disagreements about money predicted divorce more strongly
// than disagreements about chores, time or other topics. Survey data: it predicts, it doesn't prove cause.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, Sequence, Easing} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Scene, Person, Couple} from './S10Person';
import {Headline, Frost, Box, Cap, Chip, Tap, sp, timing, Word, GRID} from './reelkit';
import wordsJson from './words_s11d.json';

const W = wordsJson as Word[];
const {at, end} = timing(W);
export const END_S11D = end;
const S2 = at(14) - 6, S3 = at(29) - 6, S4 = at(40) - 6, S5 = at(57) - 6;

const GROUPS: [number, number][] = [[0, 9], [10, 13], [14, 16], [17, 28], [29, 33], [34, 39], [40, 46], [47, 56], [57, 59], [60, 63]];
const HL = new Set([3, 8, 9, 11, 13, 15, 17, 18, 22, 26, 28, 32, 33, 35, 39, 43, 44, 46, 49, 51, 54, 55, 56, 57, 59, 63]);
const bounce = {damping: 10, stiffness: 200, mass: 0.6};

// a stack of plates, drawn (no emoji)
const Plates: React.FC<{p: number}> = ({p}) => (
  <div style={{position: 'relative', width: 120, height: 92}}>
    {[0, 1, 2, 3].map(i => { const q = Math.min(1, Math.max(0, p * 4 - i));
      return <div key={i} style={{position: 'absolute', left: 4 + (i % 2) * 6, bottom: i * 18, width: 104, height: 24, borderRadius: '50%', background: '#fff',
        border: `4px solid ${C.muted}`, opacity: q, transform: `translateY(${(1 - q) * -40}px)`}}/>; })}
  </div>
);

// an option card for the guess
const Option: React.FC<{p: number; letter: string; title: string; sub: string; win?: number; lose?: number; lit?: number; children?: React.ReactNode}> =
  ({p, letter, title, sub, win = 0, lose = 0, lit = 0, children}) => (
  <div style={{opacity: Math.min(p * 1.6, 1) * (1 - 0.6 * lose), transform: `translateY(${(1 - Math.min(p, 1)) * 90}px) scale(${(0.85 + 0.15 * Math.min(p, 1.05)) * (1 + 0.05 * win + 0.03 * lit) * (1 - 0.06 * lose)})`,
    filter: `blur(${lose * 3}px)`}}>
    <Box w={440} style={{padding: '24px 26px', position: 'relative', border: `5px solid ${win > 0.5 ? C.orange : 'transparent'}`, height: 330}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 56, height: 56, borderRadius: 28, background: win > 0.5 ? C.orange : C.ink, color: '#fff', fontSize: 30, fontWeight: 800,
          display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{letter}</div>
        <div style={{fontSize: 42, fontWeight: 800, letterSpacing: -1, lineHeight: 1.1}}>{title}</div></div>
      <div style={{height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
      <div style={{fontSize: 26, fontWeight: 700, color: C.grey}}>{sub}</div>
    </Box>
  </div>
);
const Charge: React.FC<{t: string; a: string; cap: string}> = ({t, a, cap}) => (
  <div style={{width: '100%', background: '#F6F2ED', borderRadius: 18, padding: '14px 18px', boxSizing: 'border-box'}}>
    <Cap t={cap}/>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 4}}>
      <div style={{fontSize: 28, fontWeight: 800}}>{t}</div><div style={{fontSize: 40, fontWeight: 800, color: C.orange, letterSpacing: -1}}>{a}</div></div>
  </div>
);

// ---------------- scene 1: both fights and the question, from frame 0 ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const litA = interpolate(f, [at(3), at(3) + 6, at(5) - 4, at(5)], [0, 1, 1, 0], CL), litB = interpolate(f, [at(8), at(8) + 6], [0, 1], CL);
  const q = 1 + 0.05 * sp(f, at(11), bounce) * Math.max(0, Math.sin((f - at(11)) / 4));
  const cam = interpolate(f, [0, S2], [1, 1.05], CL);
  return (
    <AbsoluteFill style={{transform: `scale(${cam})`, transformOrigin: '50% 60%'}}>
      <div style={{position: 'absolute', left: GRID.l, top: 650, display: 'flex', gap: 60}}>
        <Option p={1} letter="A" title="The dishes" sub="he left them again" lit={litA}><Plates p={1}/></Option>
        <Option p={1} letter="B" title="$80 charge" sub="she found it" lit={litB}><Charge cap="Joint card" t="Online order" a="−$80"/></Option>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1010, display: 'flex', justifyContent: 'center', transform: `scale(${q})`}}>
        <span style={{fontFamily, fontWeight: 800, fontSize: 36, background: C.ink, color: '#fff', borderRadius: 999, padding: '14px 34px'}}>Which fight predicts divorce?</span>
      </div>
      <div style={{position: 'absolute', left: 150, top: 1130}}><Person who="him" mood={f >= at(5) ? 'confused' : 'neutral'} h={480} from={1} changedAt={at(5)}/></div>
      <div style={{position: 'absolute', left: 580, top: 1130}}><Person who="her" mood={f >= at(8) ? 'frustrated' : 'neutral'} h={480} from={3} changedAt={at(8)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the reveal, with the study in one card ----------------
const RANK = [{t: 'Money', s: 'strongest predictor', hot: true}, {t: 'Chores', s: 'weaker'}, {t: 'Time together', s: 'weaker'}];
const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const win = interpolate(f, [at(15), at(15) + 8], [0, 1], {...CL, easing: ease});
  const toRank = interpolate(f, [at(17) - 4, at(17) + 8], [0, 1], {...CL, easing: ease});
  const label = sp(f, at(19), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, display: 'flex', gap: 60, opacity: 1 - toRank, filter: `blur(${toRank * 8}px)`, transform: `translateY(${-toRank * 120}px)`}}>
        <Option p={1} letter="A" title="The dishes" sub="he left them again" lose={win}><Plates p={1}/></Option>
        <Option p={1} letter="B" title="$80 charge" sub="the money one" win={win}><Charge cap="Joint card" t="Online order" a="−$80"/></Option>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: toRank, transform: `translateY(${(1 - toRank) * 140}px)`}}>
        <Box w={940} style={{padding: '28px 32px'}}>
          <Cap t="Which fights predicted divorce"/>
          <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 20}}>
            {RANK.map((r, i) => { const p = sp(f, [at(17), at(17) + 10, at(17) + 16][i], bounce);
              return <div key={r.t} style={{display: 'flex', alignItems: 'center', gap: 22, padding: '18px 22px', borderRadius: 22, background: r.hot ? C.ink : '#F6F2ED',
                color: r.hot ? '#fff' : C.ink, opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 160}px)`}}>
                <div style={{width: 60, height: 60, borderRadius: 30, background: r.hot ? C.orange : '#fff', color: r.hot ? '#fff' : C.grey, fontSize: 30, fontWeight: 800,
                  display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
                <div style={{flex: 1, fontSize: 44, fontWeight: 800, letterSpacing: -1}}>{r.t}</div>
                <div style={{fontSize: 26, fontWeight: 800, color: r.hot ? '#FFC9B3' : C.grey}}>{r.s}</div>
              </div>; })}
          </div>
        </Box>
        <div style={{marginTop: 22, opacity: Math.min(label * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(label, 1.06)})`, transformOrigin: 'left center'}}>
          <span style={{fontFamily, fontWeight: 800, fontSize: 30, background: '#fff', color: C.ink, borderRadius: 999, padding: '12px 26px', boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>
            US survey · 4,500+ couples · predicts, not proof</span>
        </div>
      </div>
      {f >= at(17) && <Couple x={480} y={1640} h={340} gap={170} him="worried" her="worried" from={at(17) + 6}/>}
    </AbsoluteFill>
  );
};

// ---------------- scene 3: what the $80 was ----------------
const Story: React.FC = () => {
  const f = useCurrentFrame();
  const order = sp(f, at(31) - 2, bounce), env = sp(f, at(35), bounce);
  const take = interpolate(f, [at(37), at(39) + 6], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(order * 1.6, 1), transform: `translateY(${(1 - Math.min(order, 1)) * 90}px)`}}>
        <Box w={440} style={{padding: '26px 28px', height: 360}}>
          <Cap t="His order · joint card"/>
          <svg width={160} height={150} style={{display: 'block', margin: '14px auto 6px'}}>
            <path d="M40 60 L120 60 L104 18 L56 18 Z" fill={C.orange}/><rect x={76} y={60} width={8} height={62} fill={C.ink}/><rect x={46} y={122} width={68} height={12} rx={6} fill={C.ink}/>
          </svg>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <div style={{fontSize: 36, fontWeight: 800}}>Desk lamp</div><div style={{fontSize: 46, fontWeight: 800, color: C.orange}}>−$80</div></div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 570, top: 650, opacity: Math.min(env * 1.6, 1), transform: `translateY(${(1 - Math.min(env, 1)) * 90}px)`}}>
        <Box w={440} style={{padding: '26px 28px', height: 360}}>
          <Cap t="Her plan · this week"/>
          <div style={{fontSize: 36, fontWeight: 800, marginTop: 18}}>Groceries</div>
          <div style={{fontSize: 26, fontWeight: 700, color: C.grey}}>saved for it</div>
          <div style={{fontSize: 84, fontWeight: 800, letterSpacing: -3, marginTop: 18, color: take > 0.5 ? C.muted : C.ink, position: 'relative', display: 'inline-block'}}>
            $80<div style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 8, borderRadius: 4, background: C.orange, transform: `scaleX(${take})`, transformOrigin: 'left'}}/></div>
          <div style={{fontSize: 30, fontWeight: 800, color: C.orange, opacity: take}}>gone</div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 150, top: 1130}}><Person who="him" mood="worried" h={480} from={S3 + 6}/></div>
      <div style={{position: 'absolute', left: 580, top: 1130}}><Person who="her" mood={f >= at(37) ? 'frustrated' : 'neutral'} h={480} from={S3 + 9} changedAt={at(37)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: their weekly fifteen minutes (screenshot-ready) ----------------
const STEPS = [{n: '1', t: 'Every charge', s: 'go through the week together', w: -1}, {n: '2', t: 'Shared or personal?', s: 'decide where it belongs', w: 49}, {n: '3', t: 'Over $50? Text first.', s: 'before it hits the card', w: 53}];
const Move: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S4 + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const ring = interpolate(f, [at(43), at(46) + 6], [0, 1], {...CL, easing: Easing.inOut(Easing.cubic)});
  const shot = sp(f, at(55), bounce);
  const R = 52, CIRC = 2 * Math.PI * R;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 640, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 200}px)`}}>
        <Box w={940} style={{padding: '26px 32px'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
            <svg width={128} height={128} style={{flexShrink: 0}}>
              <circle cx={64} cy={64} r={R} fill="none" stroke={C.line} strokeWidth={13}/>
              <circle cx={64} cy={64} r={R} fill="none" stroke={C.orange} strokeWidth={13} strokeLinecap="round" strokeDasharray={CIRC}
                strokeDashoffset={CIRC * (1 - ring)} transform="rotate(-90 64 64)"/>
              <text x={64} y={76} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={34} fill={C.ink}>{Math.round(15 * ring)}m</text>
            </svg>
            <div><Cap t="Weekly money check-in" c={C.orange}/><div style={{fontSize: 52, fontWeight: 800, letterSpacing: -1.5, marginTop: 4}}>15 minutes</div></div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20}}>
            {STEPS.map(st => { const p = sp(f, st.w < 0 ? S4 + 10 : at(st.w) - 2, bounce);
              return <div key={st.n} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '16px 22px', borderRadius: 20, background: '#F6F2ED',
                opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 140}px)`}}>
                <div style={{width: 54, height: 54, borderRadius: 27, background: C.ink, color: '#fff', fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{st.n}</div>
                <div><div style={{fontSize: 38, fontWeight: 800, letterSpacing: -0.5}}>{st.t}</div><div style={{fontSize: 24, fontWeight: 700, color: C.grey}}>{st.s}</div></div>
              </div>; })}
          </div>
        </Box>
      </div>
      <Chip p={shot} t="Screenshot this" x={GRID.l} y={1330} dark size={32}/>
      <Chip p={sp(f, at(56) + 4, bounce)} t="Send it to your partner" x={GRID.l} y={1420} orange size={32}/>
      <div style={{position: 'absolute', left: 560, top: 1230}}><Person who="him" mood={f >= at(47) ? 'happy' : 'neutral'} h={330} from={S4 + 8} changedAt={at(47)}/></div>
      <div style={{position: 'absolute', left: 700, top: 1230}}><Person who="her" mood={f >= at(47) ? 'happy' : 'neutral'} h={330} from={S4 + 12} changedAt={at(47)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: the next question is on the page; follow ----------------
const TILES = ['Joint or separate?', 'Day Zero', 'Paycheck stops', 'Two plans', 'Could $150K afford it?', 'The ostrich effect'];
const Profile: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S5 + 2, {damping: 15, stiffness: 140, mass: 0.8});
  const hot = interpolate(f, [at(57), at(59)], [0, 1], {...CL, easing: ease});
  const tapAt = at(60);
  const followAt = at(63) + 6;
  const followed = f >= followAt + 3;
  const press = interpolate(f, [followAt - 2, followAt, followAt + 5], [0, 1, 0], CL);
  const cite = sp(f, at(60));
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 640, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 220}px)`}}>
        <Box w={940} style={{padding: '28px 32px', position: 'relative'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <div style={{width: 80, height: 80, borderRadius: 40, background: C.orange, color: '#fff', fontSize: 40, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>D</div>
            <div style={{flex: 1}}><div style={{fontSize: 38, fontWeight: 800}}>getdivvyupp</div>
              <div style={{fontSize: 24, fontWeight: 700, color: C.grey}}>money questions couples argue about</div></div>
            <div style={{background: followed ? '#F6F2ED' : C.orange, color: followed ? C.ink : '#fff', fontSize: 30, fontWeight: 800, borderRadius: 999, padding: '14px 34px',
              transform: `scale(${1 - 0.08 * press})`}}>{followed ? 'Following' : 'Follow'}</div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 26}}>
            {TILES.map((t, i) => { const p = sp(f, S5 + 6 + i * 3, bounce); const isHot = i === 0;
              return <div key={t} style={{height: 170, borderRadius: 18, background: isHot ? C.ink : C.cream, border: `3px solid ${isHot && hot > 0.5 ? C.orange : C.line}`,
                display: 'flex', alignItems: 'flex-end', padding: 16, boxSizing: 'border-box', opacity: Math.min(p * 1.6, 1) * (isHot ? 1 : 1 - 0.45 * hot),
                transform: `scale(${(0.8 + 0.2 * Math.min(p, 1.04)) * (isHot ? 1 + 0.06 * hot : 1)})`, position: 'relative'}}>
                <div style={{fontSize: isHot ? 30 : 24, fontWeight: 800, lineHeight: 1.15, color: isHot ? '#fff' : C.grey}}>{t}</div>
              </div>; })}
          </div>
          <Tap x={160} y={250} at={tapAt}/>
          <Tap x={790} y={68} at={followAt}/>
        </Box>
      </div>
      <div style={{position: 'absolute', left: GRID.l, top: 1560, fontFamily, opacity: cite}}>
        <div style={{fontSize: 28, fontWeight: 800, color: C.grey}}>Dew, Britt & Huston</div>
        <div style={{fontSize: 26, fontWeight: 700, color: C.grey, marginTop: 4}}>Family Relations, 2012 · illustrative couple</div>
      </div>
      {f >= S5 && <Couple x={540} y={1530} h={320} gap={160} him="happy" her="happy" from={S5 + 8}/>}
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', at(3), 0.3], ['pop', at(8), 0.35], ['pop', at(11), 0.3],
  ['thud', at(15), 0.55], ['whoosh', at(17) - 4, 0.4], ['pop', at(17), 0.3], ['pop', at(19), 0.3], ['pop', at(26), 0.25], ['pop', at(28), 0.25],
  ['whoosh', S3, 0.45], ['pop', at(31) - 2, 0.35], ['pop', at(35), 0.3], ['thud', at(38), 0.4],
  ['whoosh', S4, 0.45], ['pop', at(47) - 2, 0.25], ['pop', at(49) - 2, 0.25], ['pop', at(53) - 2, 0.25], ['pop', at(55), 0.3], ['pop', at(56) + 4, 0.3],
  ['whoosh', S5, 0.45], ['pop', at(60), 0.4], ['pop', at(63) + 6, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S11Dishes: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Reveal/></Scene>
    <Scene from={S3} to={S4}><Story/></Scene>
    <Scene from={S4} to={S5}><Move/></Scene>
    <Scene from={S5} to={END_S11D} last><Profile/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <div style={{position: 'absolute', left: GRID.l, top: 590, fontFamily, fontSize: 22, fontWeight: 800, color: C.grey, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
    <Audio src={staticFile('s11d.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: the hook plus the result, inside y 300-1600 ----------------
export const S11DishesCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 310, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 82, lineHeight: 1.16, letterSpacing: -1.5, color: C.ink}}>
      <div>The dishes, or</div>
      <div>the <span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
        <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>$80 charge?</span></div>
      <div style={{fontSize: 52, color: C.grey, marginTop: 14}}>Which fight predicts divorce</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 720, display: 'flex', gap: 60}}>
      <Option p={1} letter="A" title="The dishes" sub="he left them again"><Plates p={1}/></Option>
      <Option p={1} letter="B" title="$80 charge" sub="she found it"><Charge cap="Joint card" t="Online order" a="−$80"/></Option>
    </div>
    <Couple x={540} y={1560} h={420} gap={200} him="confused" her="frustrated"/>
  </AbsoluteFill>
);
