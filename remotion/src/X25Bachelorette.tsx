// Reel X25 (2026-12-09-x25-bachelorette): explore #25. C02's frame (income gap, a fun optional cost the better-off
// person proposes with a minimizing line, worst-to-best splits, our ranking) told with two FRIENDS instead of a couple.
// Illustrative numbers (re-checked): left until payday Maya $3,000, Jess $600. Weekend $450 each =
// house + dinner $250 + boat and spa $200 (optional).
// 3) Even split: each pays $450 -> Maya keeps $2,550, Jess keeps $150 for two weeks.
// 2) Maya quietly pays for Jess: Maya pays $900, keeps $2,100; Jess keeps $600 but feels like a guest.
// 1) Price first, extras optional (+$200): Jess pays $250 (house + dinner), keeps $350.
// The ranking is our opinion. Maya's sprite is the house "her" sprite with an orange top (public/couple/maya_*.png).
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet} from './reelkit';
import wordsJson from './words_x25.json';
import {makeWords, makeLines, makeHL, clock, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT, SHADOW, DARK_SUB, DARK_LINE, usd,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_x25.json
const W = makeWords(RAW, [[1, 1, '$450'], [10, 11, '$600'], [35, 35, '$150'], [68, 68, '$250.'], [72, 73, '$200'], [81, 81, '$250,'], [83, 83, '$350,']]);
// makeLines, but a sentence may end inside a closing quote ('them."', '"I'm in."')
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!]["”]?$/.test(w), commaQ = (w: string) => /,["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i === W.length - 1 || endQ(w.w) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
void makeLines;
const HL = makeHL(W, ['$450', 'Easy,"', '$600', 'go?', 'worst', 'best.', 'word.', '$150', 'guest.', 'text,', '$250.', '$200', '$350,', 'nothing.', 'in."', 'trip.']);
const {at, ln, end} = clock(RAW);
export const END_X25 = end + 12;
const S2 = at(17) - 6, S3 = at(25) - 6, S4 = at(40) - 6, S5 = at(54) - 6, S6 = at(62) - 6, S7 = at(79) - 6, S8 = at(91) - 6;
const BAR = CW - 52;
const SCALE = BAR / 3000;

// ---------------- the two friends: Maya (orange top) on the left, Jess on the right ----------------
const Friend: React.FC<{who: 'maya' | 'her'; mood: Mood; h: number; changedAt?: number}> = ({who, mood, h, changedAt = -99}) => {
  const f = useCurrentFrame();
  const b = f - changedAt; const bo = b >= 0 && b < 10 ? Math.sin(b / 10 * Math.PI) * 0.07 : 0;
  return <Img src={staticFile(`couple/${who}_${mood}.png`)} style={{height: h, width: h * 600 / 810, transform: `scale(${1 + bo})`, transformOrigin: 'center bottom'}}/>;
};
const Friends: React.FC<{y: number; h: number; maya: Mood; jess: Mood; changedAt?: number; names?: boolean}> = ({y, h, maya, jess, changedAt, names}) => {
  const w = h * 600 / 810;
  return (<>
    <div style={{position: 'absolute', left: 520 - 30 - w, top: y}}><Friend who="maya" mood={maya} h={h} changedAt={changedAt}/></div>
    <div style={{position: 'absolute', left: 520 + 30, top: y}}><Friend who="her" mood={jess} h={h} changedAt={changedAt}/></div>
    {names && <>
      <div style={{position: 'absolute', top: y + h + 6, left: 520 - 30 - w, width: w, textAlign: 'center', fontFamily, fontSize: 34, fontWeight: 800, color: C.ink}}>Maya</div>
      <div style={{position: 'absolute', top: y + h + 6, left: 520 + 30, width: w, textAlign: 'center', fontFamily, fontSize: 34, fontWeight: 800, color: C.ink}}>Jess</div>
    </>}
  </>);
};

// ---------------- the group chat ----------------
const ChatHead: React.FC<{t?: string}> = ({t = 'Bachelorette weekend · group chat'}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 14, borderBottom: `2px solid ${DIV}`, marginBottom: 18}}>
    <div style={{width: 18, height: 18, borderRadius: 9, background: C.orange}}/>
    <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>{t}</div>
  </div>
);
const Msg: React.FC<{who: string; text: string; p: number; mine?: boolean; size?: number}> = ({who, text, p, mine, size = 44}) => (
  <div style={{display: 'flex', flexDirection: 'column', alignItems: mine ? 'flex-end' : 'flex-start', opacity: Math.min(p * 1.6, 1),
    transform: `translateY(${(1 - Math.min(p, 1)) * 30}px) scale(${0.85 + 0.15 * Math.min(p, 1.05)})`, transformOrigin: mine ? 'right bottom' : 'left bottom'}}>
    <div style={{fontSize: 30, fontWeight: 700, color: GREY, margin: '0 10px 6px'}}>{who}</div>
    <div style={{maxWidth: 700, fontSize: size, fontWeight: 800, lineHeight: 1.2, letterSpacing: -0.5, padding: '20px 30px', borderRadius: 32,
      borderBottomLeftRadius: mine ? 32 : 8, borderBottomRightRadius: mine ? 8 : 32, background: mine ? '#F6F2ED' : C.ink, color: mine ? C.ink : WHITE}}>{text}</div>
  </div>
);

// ---------------- one friend's share against what she has left until payday (true scale) ----------------
const Share: React.FC<{who: string; free: number; pay: number; pPay: number; pRes: number; note?: string; scale?: number}> = ({who, free, pay, pPay, pRes, note, scale = SCALE}) => {
  const fw = free * scale, inside = pay * scale * Math.min(pPay, 1), keep = free - pay, low = keep < 300;
  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
        <div><div style={{fontSize: 32, fontWeight: 600, color: GREY}}>{who} · has {usd(free)}</div>
          <div style={{fontSize: 44, fontWeight: 700, letterSpacing: -1, color: C.ink}}>pays {pPay > 0.02 ? usd(pay) : '?'}</div></div>
        <div style={{textAlign: 'right', opacity: Math.min(pRes * 1.6, 1), transform: `scale(${0.85 + 0.15 * Math.min(pRes, 1.05)})`, transformOrigin: 'right bottom'}}>
          <div style={{fontSize: 32, fontWeight: 600, color: GREY}}>{note ?? 'keeps'}</div>
          <div style={{fontSize: 52, fontWeight: 700, letterSpacing: -1.5, color: low ? C.orange : C.ink}}>{usd(keep)}</div></div>
      </div>
      <div style={{position: 'relative', height: 44, marginTop: 10}}>
        <div style={{position: 'absolute', left: 0, top: 0, height: 44, width: fw, borderRadius: 14, background: low && pPay > 0.5 ? C.orange : C.ink, overflow: 'hidden'}}>
          <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: inside, background: C.muted, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 30, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden'}}>{inside > 150 && pPay > 0.6 ? `trip ${usd(pay)}` : ''}</div>
        </div>
      </div>
    </div>
  );
};
const RankHead: React.FC<{n: number; t: string; sub: string}> = ({n, t, sub}) => (
  <>
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{width: 56, height: 56, borderRadius: 28, background: n === 1 ? C.orange : C.ink, color: WHITE, fontSize: 32, fontWeight: 800,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n}</div>
      <div style={{fontSize: 42, fontWeight: 800, letterSpacing: -0.8, color: C.ink}}>{t}</div>
    </div>
    <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 6, minHeight: 38}}>{sub}</div>
    <div style={{height: 2, background: DIV, margin: '14px 0 18px'}}/>
  </>
);

// ---------------- the ranking card (best at the top) ----------------
type Rank = {n: number; label: string; keeps: string};
const RANKS: Rank[] = [
  {n: 1, label: 'Price first, extras optional', keeps: 'Jess pays $250 · keeps $350'},
  {n: 2, label: 'Maya quietly pays for Jess', keeps: 'Jess feels like a guest'},
  {n: 3, label: 'Even split, nobody says a word', keeps: 'Jess keeps $150'},
];
const Ranking: React.FC<{shown: number[]; slots?: number[]; hot?: number}> = ({shown, slots = [1, 1, 1], hot = -1}) => (
  <Box w={CW} style={{padding: '24px 26px 18px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4}}>
      <div style={{fontSize: 42, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>3 ways to pay for the trip</div>
      <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>our ranking</div>
    </div>
    {RANKS.map((r, i) => {
      const s = Math.min(slots[i] ?? 1, 1), on = shown[i] ?? 0, isHot = hot === i;
      return (
        <div key={r.n} style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 20, padding: '14px 0', minHeight: 100, boxSizing: 'border-box',
          borderTop: i ? `2px solid ${DIV}` : 'none', opacity: s, transform: `translateX(${(1 - s) * 50}px)`}}>
          {isHot && <div style={{position: 'absolute', left: -26, top: 10, bottom: 10, width: 6, borderRadius: 3, background: C.orange}}/>}
          <div style={{width: 56, height: 56, borderRadius: 28, flexShrink: 0, background: on ? (r.n === 1 ? C.orange : C.ink) : WHITE, color: on ? WHITE : SOFT,
            border: on ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 32, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{r.n}</div>
          <div style={{flex: 1, minWidth: 0}}>
            {on ? <>
              <div style={{fontSize: 36, fontWeight: 700, color: C.ink, letterSpacing: -0.6}}>{r.label}</div>
              <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{r.keeps}</div>
            </> : <div style={{fontSize: 36, fontWeight: 600, color: SOFT}}>{r.n === 1 ? 'Best · ?' : r.n === 3 ? 'Worst · ?' : '?'}</div>}
          </div>
        </div>
      );
    })}
  </Box>
);

// ---------------- scene 1: "Only $450 each. Easy," Maya texts; Jess has $600 until payday. Does she go? ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const q = sp(f, ln(14), bounce), price = sp(f, ln(1), bounce);
  return (
    <AbsoluteFill>
      <At y={640}><Box w={CW} style={{padding: '22px 26px 26px'}}>
        <ChatHead/>
        <Msg who="Maya" text="“Only $450 each. Easy.”" p={1}/>
      </Box></At>
      <Float amp={5} period={80}><Friends y={960} h={420} maya="happy" jess={f >= ln(10) ? 'worried' : 'neutral'} changedAt={ln(10)}/></Float>
      <div style={{position: 'absolute', top: 1400, left: GRID.l, width: 400, display: 'flex', justifyContent: 'center'}}>
        <Tag p={1} t={f >= ln(4) ? 'Maya · planning it' : 'Maya'} size={32}/></div>
      <div style={{position: 'absolute', top: 1400, left: 500, width: 400, display: 'flex', justifyContent: 'center'}}>
        <Tag p={1} t="Jess · $600 till payday" orange size={32}/></div>
      <div style={{position: 'absolute', top: 1480, left: 500, width: 400, display: 'flex', justifyContent: 'center'}}>
        <Tag p={q} t="Does she go?" size={32}/></div>
      <div style={{position: 'absolute', top: 1480, left: GRID.l, width: 400, display: 'flex', justifyContent: 'center'}}>
        <Tag p={price} t="$450 each" size={32}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: what each has left until payday (true scale), then three ways, worst to best ----------------
const Has: React.FC<{who: string; free: number; p: number; pNum: number; alarm?: boolean}> = ({who, free, p, pNum, alarm}) => (
  <div style={{opacity: Math.min(p * 1.5, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
      <div style={{fontSize: 36, fontWeight: 700, color: C.ink}}>{who}</div>
      <div style={{fontSize: 54, fontWeight: 700, letterSpacing: -1.5, color: alarm ? C.orange : C.ink, opacity: Math.min(pNum * 1.6, 1)}}>{usd(free)}</div>
    </div>
    <div style={{height: 44, marginTop: 10, width: free * SCALE * Math.min(p * 1.2, 1), borderRadius: 14, background: alarm ? C.orange : C.ink}}/>
  </div>
);
const Setup: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px 28px'}}>
        <div style={{fontSize: 42, fontWeight: 800, letterSpacing: -0.8, color: C.ink}}>Left until payday</div>
        <div style={{fontSize: 30, fontWeight: 500, color: GREY, marginTop: 6}}>The weekend: $450 each</div>
        <div style={{height: 2, background: DIV, margin: '14px 0 18px'}}/>
        <Has who="Jess" free={600} p={1} pNum={1} alarm/>
        <div style={{height: 26}}/>
        <Has who="Maya" free={3000} p={sp(f, S2 + 8, soft)} pNum={sp(f, S2 + 12, bounce)}/>
      </Box></At>
      <Center y={1130}><Tag p={sp(f, ln(17), bounce)} t={f >= ln(22) ? '3 ways · worst to best' : '3 ways to split it'} orange size={34}/></Center>
      <Friends y={1240} h={370} maya="neutral" jess="worried"/>
    </AbsoluteFill>
  );
};
// ---------------- scenes 3-4: the two worse splits ----------------
const Even: React.FC = () => {
  const f = useCurrentFrame();
  const pm = interpolate(f, [ln(26), ln(26) + 12], [0, 1], {...CL, easing: ease}), pj = interpolate(f, [ln(27), ln(27) + 12], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px 26px'}}>
        <RankHead n={3} t="Even split" sub={f >= ln(28) ? 'Nobody says a word · the worst' : ' '}/>
        <Share who="Maya" free={3000} pay={450} pPay={pm} pRes={sp(f, ln(29), bounce)}/>
        <div style={{height: 26}}/>
        <Share who="Jess" free={600} pay={450} pPay={pj} pRes={sp(f, ln(35), bounce)} note="keeps, for two weeks"/>
      </Box></At>
      <Friends y={1240} h={370} maya="happy" jess={f >= ln(35) ? 'sad' : 'worried'} changedAt={ln(35)}/>
    </AbsoluteFill>
  );
};
const Covers: React.FC = () => {
  const f = useCurrentFrame();
  const pm = interpolate(f, [ln(43), ln(43) + 12], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px 26px'}}>
        <RankHead n={2} t="Maya quietly pays for Jess" sub={f >= ln(46) ? 'Kind.' : ' '}/>
        <Share who="Maya" free={3000} pay={900} pPay={pm} pRes={sp(f, ln(45), bounce)}/>
        <div style={{height: 26}}/>
        <Share who="Jess" free={600} pay={0} pPay={1} pRes={sp(f, ln(45) + 4, bounce)}/>
      </Box></At>
      <Center y={1198}><Tag p={sp(f, ln(50), bounce)} t="Jess feels like a guest" orange size={34}/></Center>
      <Friends y={1240} h={370} maya="happy" jess={f >= ln(50) ? 'confused' : 'neutral'} changedAt={ln(50)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: "Number one takes a single text, before anyone pays." ----------------
const Tease: React.FC = () => {
  const f = useCurrentFrame();
  const dots = Math.floor(f / 6) % 3;
  return (
    <AbsoluteFill>
      <At y={650}><Ranking shown={[0, 1, 1]} hot={0}/></At>
      <At y={1110} p={sp(f, ln(57), bounce)}><div style={{display: 'flex', justifyContent: 'flex-end'}}>
        <div style={{background: C.ink, color: WHITE, borderRadius: 999, padding: '14px 30px', fontSize: 32, fontWeight: 800, boxShadow: SHADOW}}>
          Maya is typing{'.'.repeat(dots + 1)}</div></div></At>
      <Friends y={1240} h={370} maya="confused" jess="neutral"/>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: price first, extras optional (Maya's new text) ----------------
const Line: React.FC<{t: string; v: string; p: number; opt?: boolean}> = ({t, v, p, opt}) => (
  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', opacity: Math.min(p * 1.6, 1),
    transform: `translateX(${(1 - Math.min(p, 1)) * 40}px)`}}>
    <div style={{fontSize: 38, fontWeight: 700, color: WHITE}}>{t}</div>
    <div style={{fontSize: 40, fontWeight: 800, color: opt ? DARK_SUB : C.orange, marginLeft: 30}}>{v}</div>
  </div>
);
const PriceFirst: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '22px 26px 24px'}}>
        <ChatHead/>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginBottom: 6}}>Maya · before anyone pays</div>
        {f < ln(65) ? <>
          <div style={{display: 'inline-block', fontSize: 44, fontWeight: 800, color: f >= ln(63) ? SOFT : WHITE, textDecoration: f >= ln(63) ? 'line-through' : 'none',
            padding: '20px 30px', borderRadius: 32, borderBottomLeftRadius: 8, background: f >= ln(63) ? '#F6F2ED' : C.ink}}>“Only $450 each. Easy.”</div>
          <div style={{fontSize: 32, fontWeight: 800, color: C.orange, marginTop: 14, opacity: Math.min(sp(f, ln(63), bounce) * 1.6, 1)}}>Maya is typing{'.'.repeat(Math.floor(f / 6) % 3 + 1)}</div>
        </> :
        <div style={{display: 'inline-block', minWidth: 620, background: C.ink, borderRadius: 32, borderBottomLeftRadius: 8, padding: '10px 30px'}}>
          <Line t="House + dinner" v={f >= ln(68) ? '$250' : ''} p={1}/>
          {f >= ln(69) - 2 && <><div style={{height: 2, background: DARK_LINE}}/>
          <Line t="Boat + spa" v={f >= ln(72) ? '+$200 · optional' : ''} p={sp(f, ln(69) - 2, bounce)} opt/></>}
        </div>}
      </Box></At>
      <Center y={1150}><Tag p={sp(f, S6 + 6, bounce)} t="#1 · Price first, extras optional" orange size={32}/></Center>
      <Friends y={1240} h={370} maya="happy" jess={f >= ln(68) ? 'happy' : 'neutral'} changedAt={ln(68)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: Jess pays $250, keeps $350; "I'm in." ----------------
const In: React.FC = () => {
  const f = useCurrentFrame();
  const pj = interpolate(f, [ln(80), ln(80) + 12], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px 26px'}}>
        <RankHead n={1} t="Price first, extras optional" sub={f >= ln(85) ? 'Jess explains nothing' : 'Jess: house + dinner, no extras'}/>
        <Share who="Jess" free={600} pay={250} pPay={pj} pRes={sp(f, ln(83), bounce)} scale={BAR / 600}/>
      </Box></At>
      <At y={1060} p={sp(f, ln(89), bounce)}><div style={{display: 'flex', justifyContent: 'flex-end'}}>
        <div style={{background: WHITE, borderRadius: 26, padding: '14px 22px 18px', boxShadow: SHADOW}}>
          <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginBottom: 6}}>Jess · group chat</div>
          <div style={{fontSize: 48, fontWeight: 800, color: C.ink, background: '#F6F2ED', borderRadius: 26, borderBottomRightRadius: 8, padding: '12px 30px'}}>“I'm in.”</div>
        </div></div></At>
      <Friends y={1240} h={370} maya="happy" jess={f >= ln(83) ? 'happy' : 'neutral'} changedAt={ln(83)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 8: the send (share sheet, Send tapped on "trip") ----------------
const End: React.FC = () => (
  <AbsoluteFill>
    <ShareSheet start={S8 + 2} tap={at(98)} w={835} title="3 ways to pay for a group trip" sub="#1: price first, extras optional" thumbTop="$450" thumbBottom="each?"
      who="Whoever's planning the next trip" whoSub="before anyone pays" initials="TP"/>
    <Friends y={1240} h={370} maya="happy" jess="happy"/>
  </AbsoluteFill>
);

const Label: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2,
    opacity: interpolate(f, [S2, S2 + 8], [0, 1], CL)}}>ILLUSTRATIVE EXAMPLE · OUR RANKING</div>;
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(1), 0.3], ['thud', ln(10), 0.4], ['pop', ln(14), 0.35],
  ['whoosh', S2, 0.45], ['pop', ln(17), 0.3], ['pop', ln(22), 0.3],
  ['whoosh', S3, 0.45], ['pop', ln(26), 0.3], ['thud', ln(35), 0.5],
  ['whoosh', S4, 0.45], ['pop', ln(43), 0.3], ['thud', ln(50), 0.45],
  ['whoosh', S5, 0.45], ['pop', ln(57), 0.3],
  ['whoosh', S6, 0.45], ['pop', ln(65), 0.3], ['pop', ln(69), 0.3],
  ['whoosh', S7, 0.4], ['pop', ln(83), 0.3], ['pop', ln(89), 0.4],
  ['whoosh', S8, 0.4], ['pop', at(98), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const X25Bachelorette: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Setup/></Scene>
    <Scene from={S3} to={S4} cut><Even/></Scene>
    <Scene from={S4} to={S5} cut><Covers/></Scene>
    <Scene from={S5} to={S6} cut><Tease/></Scene>
    <Scene from={S6} to={S7} cut><PriceFirst/></Scene>
    <Scene from={S7} to={S8} cut><In/></Scene>
    <Scene from={S8} to={END_X25} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Audio src={staticFile('x25.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const X25Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 72, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>“Only <span style={{color: C.orange}}>$450</span> each. Easy.”</div><div>Jess has $600 till payday.</div>
    </div>
    <At y={610}><Ranking shown={[0, 1, 1]} hot={0}/></At>
    <Friends y={1110} h={420} maya="happy" jess="worried" names/>
  </AbsoluteFill>
);
