// Study Reel S160 (2026-12-10-s160-desk), a sequel to S44 with a different paper and question (at work vs outside work).
// Source: Killingsworth, M. A. (2025). Higher earners are happier, but not at work. Happiness Science, 2025-11-13,
// https://happiness-science.org/income-happiness-situation/ (the author's own write-up; not peer reviewed).
// 29,138 employed US adults, over 1.8 million real-time reports ("How do you feel right now?", Very bad to Very good).
// Higher personal income went with more happiness when not working (b = 0.92, P < 0.00001) but not when working
// (b = -0.09, P = 0.40). Higher earners worked more (r = 0.37). The top 3% (> $200K) were modestly happier at work.
// Correlational. Maya ($55K) and Jordan ($140K) are an illustrative example (both under $200K); the hours move is our
// tip, not the study's. No magnitude chart: the result is "no happier" vs "happier", shown as words, never as a size.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s160.json';
import {makeWords, makeLines, makeHL, clock, Pair, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT, ROW, SHADOW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
const W = makeWords(RAW, [[2, 3, '$55K.'], [5, 5, '$140K.'], [7, 8, '2 p.m.,'], [22, 23, '29,000']]);
// sentence ends may carry a closing quote ('money."'), so split there too (fresh check 1: the quote ran into "Maya")
const GROUPS = ((): [number, number][] => {
  const g: [number, number][] = []; let a = 0;
  const endR = /[.?!]["”]?$/;
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endR.test(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1, end = endR.test(w.w), comma = /,$/.test(w.w);
    if (i === W.length - 1 || end || (comma && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['$55K.', '$140K.', 'desks,', 'happier?', 'money."', 'lunch.', '29,000', 'feel?', 'no', 'hours.', 'for?"', 'clock,', 'Hours', 'first.', 'friend']);
const {at, ln} = clock(RAW);
export const END_S160 = Math.round((RAW[RAW.length - 1].e + 0.7) * 30);
const S2 = at(14) - 6, S3 = at(22) - 6, S4 = at(31) - 6, S5 = at(38) - 6, S6 = at(54) - 6, S7 = at(58) - 6;
const PY = 1150, PH = 420;   // the two people: same spot in every scene until the send

// ---------------- pieces ----------------
// a desk in front of each person: a top, a laptop, a mug
const Desk: React.FC<{x: number; y: number; w?: number}> = ({x, y, w: ws = 360}) => { const w = 360; return (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 150, transform: `scale(${ws / 360})`, transformOrigin: 'center bottom'}}>
    <div style={{position: 'absolute', left: w * 0.2, top: 0, width: w * 0.46, height: 92, borderRadius: '14px 14px 4px 4px', background: '#3A3330',
      border: '6px solid #2A2422', boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: '50%', top: '42%', width: 16, height: 16, marginLeft: -8, borderRadius: 8, background: '#6C625D'}}/>
    </div>
    <div style={{position: 'absolute', left: w * 0.74, top: 46, width: 44, height: 50, borderRadius: '6px 6px 12px 12px', background: C.orange}}/>
    <div style={{position: 'absolute', left: 0, top: 92, width: w, height: 30, borderRadius: 10, background: '#C9A27E'}}/>
    <div style={{position: 'absolute', left: 14, top: 122, width: w - 28, height: 28, background: '#B38C69', borderRadius: '0 0 8px 8px'}}/>
  </div>
); };
const hw = PH * 600 / 810;
const LX = 540 - 40 - hw, RX = 540 + 40;   // left edges of him (Jordan) and her (Maya)
const People: React.FC<{him: Mood; her: Mood; changedAt?: number; y?: number; h?: number}> = ({him, her, changedAt, y = PY, h = PH}) => {
  const w = h * 600 / 810;
  return (
    <>
      <Pair y={y} h={h} him={him} her={her} changedAt={changedAt}/>
      <Desk x={540 - 40 - w / 2 - 180} y={y + h - 150} w={330 * h / PH}/>
      <Desk x={540 + 40 + w / 2 - 180} y={y + h - 150} w={330 * h / PH}/>
    </>
  );
};
// a name + salary card above each person
const Who: React.FC<{p: number; name: string; pay: string; pulse?: number; x: number; y: number}> = ({p, name, pay, pulse = 0, x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 400, display: 'flex', justifyContent: 'center', opacity: Math.min(p * 1.6, 1),
    transform: `scale(${(0.8 + 0.2 * Math.min(p, 1.05)) * (1 + 0.08 * pulse)})`}}>
    <div style={{background: WHITE, borderRadius: 24, padding: '14px 30px', boxShadow: SHADOW, textAlign: 'center'}}>
      <div style={{fontSize: 32, fontWeight: 700, color: GREY}}>{name}</div>
      <div style={{fontSize: 64, fontWeight: 800, letterSpacing: -1.5, color: C.ink, lineHeight: 1.05}}>{pay}</div>
    </div>
  </div>
);
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);
// a wall clock; `h` hours past twelve (2 = 2:00, 5 = 5:00), the hands sweep when it changes
const Clock: React.FC<{p: number; h: number; label: string; size?: number}> = ({p, h, label, size = 170}) => {
  const hourDeg = h * 30, minDeg = h * 360;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 24, opacity: Math.min(p * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(p, 1.06)})`}}>
      <div style={{position: 'relative', width: size, height: size, borderRadius: size / 2, background: WHITE, boxShadow: SHADOW, border: `8px solid ${C.ink}`, boxSizing: 'border-box'}}>
        {[0, 1, 2, 3].map(k => <div key={k} style={{position: 'absolute', left: size / 2 - 11, top: 10, width: 6, height: 16, background: SOFT, transformOrigin: `3px ${size / 2 - 18}px`, transform: `rotate(${k * 90}deg)`}}/>)}
        <div style={{position: 'absolute', left: size / 2 - 13, top: size / 2 - 8 - size * 0.24, width: 10, height: size * 0.24, borderRadius: 5, background: C.ink,
          transformOrigin: `5px ${size * 0.24}px`, transform: `rotate(${hourDeg}deg)`}}/>
        <div style={{position: 'absolute', left: size / 2 - 11, top: size / 2 - 8 - size * 0.34, width: 6, height: size * 0.34, borderRadius: 3, background: C.orange,
          transformOrigin: `3px ${size * 0.34}px`, transform: `rotate(${minDeg}deg)`}}/>
        <div style={{position: 'absolute', left: size / 2 - 16, top: size / 2 - 16, width: 16, height: 16, borderRadius: 8, background: C.ink}}/>
      </div>
      <div style={{fontSize: 64, fontWeight: 800, letterSpacing: -1.5, color: C.ink}}>{label}</div>
    </div>
  );
};
// the study's real-time question, as a phone notification with the Very bad / Very good slider; `pos` 0-1 or null
const Ping: React.FC<{p: number; name: string; pos: number | null; posP?: number}> = ({p, name, pos, posP = 1}) => (
  <div style={{width: 405, background: WHITE, borderRadius: 26, padding: '18px 22px 20px', boxShadow: SHADOW, boxSizing: 'border-box', opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * -50}px) scale(${0.85 + 0.15 * Math.min(p, 1.05)})`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: 40, height: 40, borderRadius: 12, background: C.orange, flexShrink: 0}}/>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>{name}'s phone · now</div>
    </div>
    <div style={{fontSize: 36, fontWeight: 800, letterSpacing: -0.5, lineHeight: 1.15, marginTop: 10}}>How do you feel right now?</div>
    <div style={{position: 'relative', height: 30, marginTop: 18}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 11, height: 8, borderRadius: 4, background: DIV}}/>
      {pos !== null && <div style={{position: 'absolute', top: 0, left: `calc(${pos * 100}% - 15px)`, width: 30, height: 30, borderRadius: 15, background: C.ink,
        border: `4px solid ${WHITE}`, boxShadow: '0 2px 8px rgba(0,0,0,0.25)', opacity: Math.min(posP * 1.6, 1), transform: `scale(${0.5 + 0.5 * Math.min(posP, 1.1)})`}}/>}
    </div>
    <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 30, fontWeight: 700, color: GREY, marginTop: 6}}><span>Very bad</span><span>Very good</span></div>
  </div>
);
// one row of the result card: where (with a small clock), and the verdict
const Verdict: React.FC<{p: number; where: string; sub: string; verdict: string; hot?: boolean; first?: boolean; h: number}> = ({p, where, sub, verdict, hot, first, h}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '18px 0', borderTop: first ? 'none' : `2px solid ${DIV}`, opacity: Math.min(p * 1.6, 1),
    transform: `translateX(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <MiniClock h={h}/>
    <div style={{flex: 1, minWidth: 0}}>
      <div style={{fontSize: 40, fontWeight: 800, color: C.ink, letterSpacing: -0.6, lineHeight: 1.1}}>{where}</div>
      <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{sub}</div>
    </div>
    <div style={{fontSize: 50, fontWeight: 800, letterSpacing: -1.2, color: hot ? C.orange : C.ink, whiteSpace: 'nowrap'}}>{verdict}</div>
  </div>
);
const MiniClock: React.FC<{h: number}> = ({h}) => (
  <div style={{position: 'relative', width: 70, height: 70, borderRadius: 35, border: `5px solid ${C.ink}`, boxSizing: 'border-box', flexShrink: 0, background: WHITE}}>
    <div style={{position: 'absolute', left: 27, top: 13, width: 6, height: 20, borderRadius: 3, background: C.ink, transformOrigin: '3px 20px', transform: `rotate(${h * 30}deg)`}}/>
    <div style={{position: 'absolute', left: 28, top: 7, width: 4, height: 26, borderRadius: 2, background: C.orange}}/>
  </div>
);

// ---------------- scene 1: $55K vs $140K, 2 p.m., at their desks ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const clockP = sp(f, ln(7), bounce);
  return (
    <AbsoluteFill>
      <Center y={668}><Clock p={clockP} h={2} label="2:00 PM"/></Center>
      <Who p={1} name="Jordan" pay="$140K" x={LX + hw / 2 - 200} y={905} pulse={pulseAt(f, ln(4)) + pulseAt(f, ln(5))}/>
      <Who p={1} name="Maya" pay="$55K" x={RX + hw / 2 - 200} y={905} pulse={pulseAt(f, 0) + pulseAt(f, ln(2))}/>
      <People him="neutral" her="neutral"/>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 1080, display: 'flex', justifyContent: 'center'}}><Tag p={1 + 0.15 * pulseAt(f, ln(12))} t="At their desks, who's happier?" orange size={34}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: "Me. It's the money." Maya bets him lunch ----------------
const Bet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Say p={sp(f, S2 + 2, bounce)} who="him" text="“Me. It's the money.”" y={650}/>
      <Say p={sp(f, ln(18), bounce)} who="her" text="“Bet you lunch it isn't.”" y={810}/>
      <Center y={990}><Tag p={sp(f, ln(21), bounce)} t="The bet: lunch" size={34}/></Center>
      <People him={f >= ln(14) ? 'happy' : 'neutral'} her={f >= ln(18) ? 'confused' : 'neutral'} changedAt={f >= ln(18) ? ln(18) : ln(14)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: 29,138 workers, pinged at random ----------------
const Pinged: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S3, soft)}>
        <Box w={CW} style={{padding: '20px 28px'}}>
          <Cap t="Employed US adults"/>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}>
            <div style={{fontSize: 84, fontWeight: 800, letterSpacing: -3, color: C.ink, lineHeight: 1.05}}>29,138</div>
            <div style={{fontSize: 34, fontWeight: 700, color: GREY, lineHeight: 1.2}}>pinged at<br/>random moments</div>
          </div>
          <div style={{fontSize: 30, fontWeight: 600, color: GREY, marginTop: 4}}>1.8 million+ real-time answers</div>
        </Box>
      </At>
      <div style={{position: 'absolute', top: 925, left: GRID.l, width: CW, display: 'flex', justifyContent: 'space-between'}}>
        <Ping p={sp(f, ln(27), bounce)} name="Jordan" pos={null}/>
        <Ping p={sp(f, ln(27) + 5, bounce)} name="Maya" pos={null}/>
      </div>
      <People him="neutral" her="neutral"/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: at work, no happier; and more hours ----------------
const AtWork: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S4, soft)}>
        <Box w={CW} style={{padding: '16px 28px 20px'}}>
          <Verdict p={1} first h={2} where="At work" sub="higher earners vs lower" verdict={f >= ln(36) ? 'No happier' : '?'}/>
          <Tag p={sp(f, ln(36) + 4, bounce)} t="29,138 US workers · correlational" size={30}/>
        </Box>
      </At>
      <div style={{position: 'absolute', top: 925, left: GRID.l, width: CW, display: 'flex', justifyContent: 'space-between'}}>
        <Ping p={1} name="Jordan" pos={null}/>
        <Ping p={1} name="Maya" pos={null}/>
      </div>
      <People him={f >= ln(36) ? 'confused' : 'neutral'} her="neutral" changedAt={ln(36)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: "So what's my money for?" After five ----------------
const AfterFive: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Say p={sp(f, S5 + 2, bounce)} who="him" text="“So what's my money for?”" y={650}/>
      <At y={800} p={sp(f, ln(43), soft)}>
        <Box w={CW} style={{padding: '8px 28px 18px'}}>
          <Verdict p={1} first h={2} where="At work" sub="while working" verdict="No happier"/>
          <Verdict p={sp(f, ln(43), bounce)} h={7} where="Off the clock" sub="evenings, weekends, home" verdict={f >= ln(48) ? 'Happier' : '?'} hot/>
          <div style={{display: 'flex', gap: 12, flexWrap: 'wrap'}}>
            <Tag p={sp(f, ln(49), bounce)} t="and they worked more hours" size={30}/>
          </div>
        </Box>
      </At>
      <People him={f >= ln(48) ? 'happy' : 'confused'} her="neutral" changedAt={ln(48)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: our tip, hours first ----------------
const Line: React.FC<{p: number; n: number; label: string; val: string; hot?: boolean}> = ({p, n, label, val, hot}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 14, padding: '16px 22px', borderRadius: 20, background: ROW, opacity: Math.min(p * 1.6, 1),
    transform: `translateX(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <div style={{width: 52, height: 52, borderRadius: 26, background: hot ? C.orange : C.ink, color: WHITE, fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div style={{fontSize: 40, fontWeight: 800, color: C.ink}}>{label}</div>
    <div style={{marginLeft: 'auto', fontSize: 40, fontWeight: 700, color: hot ? C.orange : SOFT}}>{val}</div>
  </div>
);
const Tip: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S6, soft)}>
        <Box w={CW} style={{padding: '22px 28px 26px'}}>
          <Cap t="Our tip, not the study's" c={C.orange}/>
          <div style={{fontSize: 48, fontWeight: 800, letterSpacing: -1, marginTop: 4}}>Your next offer</div>
          <Line p={1} n={1} label="Weekly hours" val="___ hrs" hot={f >= ln(56)}/>
          <Line p={1} n={2} label="Salary" val="$___"/>
        </Box>
      </At>
      <People him="happy" her="happy"/>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: send it to the friend with the offer ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S7 + 2} tap={at(65)} w={835} title="Your offer: hours first?" sub="Higher pay, no happier at work" thumbTop="2 PM" thumbBottom="?"
        who="Sam" whoSub="weighing an offer" initials="S"/>
      <People him="happy" her="happy" y={1150} h={330}/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1500, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY,
        opacity: interpolate(f, [at(65) + 4, at(65) + 10], [0, 1], CL)}}>Killingsworth 2025 · Happiness Science</div>
      <Center y={1560}><Tag p={sp(f, at(65) + 6, soft)} t="Full study in the caption" size={30}/></Center>
    </AbsoluteFill>
  );
};

// the evidence label sits under the headline the whole time
const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>
  ONE LARGE STUDY · CORRELATIONAL · ILLUSTRATIVE PAIR</div>;

const SFX: [string, number, number][] = ([
  ['pop', 3, 0.3], ['pop', ln(4), 0.3], ['pop', ln(7), 0.35], ['pop', ln(12), 0.3],
  ['whoosh', S2, 0.4], ['pop', ln(18), 0.3], ['pop', ln(21), 0.3],
  ['whoosh', S3, 0.45], ['pop', ln(27), 0.35],
  ['whoosh', S4, 0.4], ['thud', ln(36), 0.4], ['pop', ln(36) + 4, 0.3],
  ['whoosh', S5, 0.4], ['pop', ln(43), 0.35], ['pop', ln(48), 0.35], ['pop', ln(49), 0.3],
  ['whoosh', S6, 0.4], ['pop', ln(56), 0.3],
  ['whoosh', S7, 0.4], ['pop', at(65), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S160Desk: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Bet/></Scene>
    <Scene from={S3} to={S4} cut><Pinged/></Scene>
    <Scene from={S4} to={S5} cut><AtWork/></Scene>
    <Scene from={S5} to={S6} cut><AfterFive/></Scene>
    <Scene from={S6} to={S7} cut><Tip/></Scene>
    <Scene from={S7} to={END_S160} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Sequence from={END_S160 - 8}><AbsoluteFill><Background/><Hook/><Frost/><Headline W={W} groups={GROUPS} hl={HL}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s160.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S160DeskCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 76, lineHeight: 1.12, letterSpacing: -1.5, color: C.ink}}>
      <div>At their desks,</div><div><span style={{color: C.orange}}>who's happier?</span></div>
      <div style={{fontSize: 40, marginTop: 16, color: GREY}}>29,138 US workers, pinged at random:</div>
      <div style={{fontSize: 40, marginTop: 4, color: C.ink}}>no happier at work · happier off the clock</div>
    </div>
    <div style={{position: 'absolute', top: 640, left: 0, width: 1080, display: 'flex', justifyContent: 'center'}}><Clock p={1} h={2} label="2:00 PM" size={150}/></div>
    <Who p={1} name="Jordan" pay="$140K" x={LX + hw / 2 - 200} y={905}/>
    <Who p={1} name="Maya" pay="$55K" x={RX + hw / 2 - 200} y={905}/>
    <People him="neutral" her="neutral"/>
  </AbsoluteFill>
);
