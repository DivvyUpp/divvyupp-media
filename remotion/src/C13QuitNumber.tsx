// Artifact Reel 2026-12-11-c13-quit-number (content-playbook concept 13, "How expensive is it to quit your job?", calc;
// illustrative). Told as a scene: Nina closes a job listing she loves because it pays less; her friend Sam asks what
// the next job actually has to pay her. The card, as written in the playbook (re-checked 2026-12-11):
//   1 essentials $5,000   2 debt payments $2,000   3 savings you won't skip $1,000 (playbook: "minimum savings")
//   required take-home 5,000 + 2,000 + 1,000 = $8,000 a month
//   4 cut commitments by $2,000 (here: a car loan of $800 that ends in June + a smaller place saving $1,200;
//     800 + 1,200 = 2,000): new target 8,000 - 2,000 = $6,000 a month; 2,000 x 12 = $24,000 a year.
// Bars are drawn to true scale of the $8,000 required take-home.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Cap, Frost, Headline, Tap} from './reelkit';
import wordsJson from './words_c13quit.json';
import {makeWords, makeHL, clock, Scene, At, CW, WHITE, GREY, ROW, SOFT, DIV, SHADOW, DARK_SUB, DARK_LINE, Say, One, Tag,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c13quit.json
const W = makeWords(RAW, [[57, 58, '$5,000.'], [61, 62, '$2,000.'], [64, 65, '$1,000.'], [66, 67, '$8,000'], [86, 87, '$800.'],
  [91, 92, '$1,200."'], [101, 102, '$6,000.'], [107, 108, '$24,000']]);
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!]["”]?$/.test(w), commaQ = (w: string) => /[,:]["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    // the first line is one word, so almost nothing is sharp before it is said
    if (i === 0 || i === W.length - 1 || endQ(w.w) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['hate', 'afford', 'leave', 'closes', 'loves.', 'less.', 'Sam', 'pay', 'you?"', 'Four', 'lowest', 'take-home', 'freedom', 'raise.',
  'Essentials,', '$5,000.', 'Debt', '$2,000.', 'Savings,', '$1,000.', '$8,000', 'take-home.', 'now."', 'four.', 'car', 'June.', '$800.',
  'smaller', '$1,200."', 'only', '$6,000.', 'reopens', '$24,000', 'needs.', 'before', 'search.', 'friend']);
const {at, ln, end} = clock(RAW);
export const END_C13 = Math.min(end, at(131) + 6 + 40);
const S2 = at(38) - 6;
const SHEET = ln(115);
const TAP = at(131) + 6;

const TITLE = 'Your Career Freedom Number';
const NEED = 8000;
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const Label30: React.FC = () => <>
  <div style={{position: 'absolute', left: GRID.l, top: 572, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
  <div style={{position: 'absolute', right: 1080 - GRID.r, top: 574, fontFamily, fontSize: 28, fontWeight: 800, color: SOFT, letterSpacing: 0.2}}>DivvyUpp</div>
</>;

// ---------------- the card ----------------
type Step = {label: string; v: number; sub?: string; lab: number; val: number};
const STEPS: Step[] = [
  {label: 'Essentials', v: 5000, sub: 'rent, food, insurance', lab: 56, val: 57},
  {label: 'Debt payments', v: 2000, sub: 'car loan, cards', lab: 59, val: 61},
  {label: 'Savings you won’t skip', v: 1000, lab: 63, val: 64},
];

const StepRow: React.FC<{n: number; s: Step; f: number; slot: number; all?: boolean}> = ({n, s, f, slot, all}) => {
  const shown = all || f >= ln(s.lab);
  const labP = all ? 1 : sp(f, ln(s.lab), bounce);
  const valOn = all || f >= ln(s.val);
  const valP = all ? 1 : sp(f, ln(s.val), bounce);
  const bar = all ? 1 : interpolate(f, [ln(s.val), ln(s.val) + 12], [0, 1], {...CL, easing: ease});
  const BW = 500;   // one track for every row: true scale of the $8,000 required take-home
  return (
    <div style={{display: 'flex', gap: 22, padding: '10px 0', minHeight: 88, boxSizing: 'border-box', borderTop: n === 1 ? 'none' : `2px solid ${DIV}`,
      opacity: Math.min(slot, 1), transform: `translateX(${(1 - Math.min(slot, 1)) * 50}px)`}}>
      <div style={{width: 50, height: 50, borderRadius: 25, flexShrink: 0, marginTop: 4, background: shown ? C.ink : WHITE, color: shown ? WHITE : SOFT,
        border: shown ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 26, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
      <div style={{flex: 1, minWidth: 0}}>
        {shown ? <>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12}}>
            <div style={{fontSize: 32, fontWeight: 700, color: C.ink, opacity: Math.min(labP * 1.6, 1), whiteSpace: 'nowrap'}}>{s.label}
              {s.sub && <span style={{fontSize: 26, fontWeight: 600, color: GREY}}> · {s.sub}</span>}</div>
            <div style={{fontSize: 42, fontWeight: 700, letterSpacing: -1, color: C.ink, opacity: valOn ? Math.min(valP * 1.6, 1) : 0,
              transform: `scale(${valOn ? 0.8 + 0.2 * Math.min(valP, 1.08) : 1})`, transformOrigin: 'right center', whiteSpace: 'nowrap'}}>{valOn ? usd(s.v) : ''}</div>
          </div>
          <div style={{position: 'relative', width: BW, height: 18, borderRadius: 9, background: ROW, overflow: 'hidden', marginTop: 8}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: (s.v / NEED) * BW * bar, borderRadius: 9, background: C.ink}}/>
          </div>
        </> : <div style={{fontSize: 32, fontWeight: 700, color: SOFT, paddingTop: 8}}>{s.label}</div>}
      </div>
    </div>
  );
};

const Chip: React.FC<{p: number; t: React.ReactNode}> = ({p, t}) => (
  <span style={{display: 'inline-block', fontSize: 24, fontWeight: 800, color: WHITE, background: C.orange, borderRadius: 999, padding: '6px 14px', whiteSpace: 'nowrap',
    opacity: p > 0 ? Math.min(p * 1.6, 1) : 0, transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'left center'}}>{t}</span>
);

// step 4: the cut, two commitments that end, each with its own minus
const Step4: React.FC<{f: number; all?: boolean; slot: number}> = ({f, all, slot}) => {
  const shown = all || f >= ln(77);
  const hint = !shown && f >= ln(49);
  const c1 = all ? 1 : f >= ln(86) ? sp(f, ln(86), bounce) : 0;
  const c2 = all ? 1 : f >= ln(91) ? sp(f, ln(91), bounce) : 0;
  const tot = all || f >= ln(93);
  const totP = all ? 1 : sp(f, ln(93), bounce);
  return (
    <div style={{display: 'flex', gap: 22, padding: '10px 0', minHeight: 100, boxSizing: 'border-box', borderTop: `2px solid ${DIV}`,
      opacity: Math.min(slot, 1), transform: `translateX(${(1 - Math.min(slot, 1)) * 50}px)`}}>
      <div style={{position: 'relative', width: 50, height: 50, borderRadius: 25, flexShrink: 0, marginTop: 4, background: shown ? C.orange : WHITE, color: shown ? WHITE : SOFT,
        border: shown ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 26, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>4</div>
      <div style={{flex: 1, minWidth: 0}}>
        {shown ? <>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12}}>
            <div style={{fontSize: 32, fontWeight: 700, color: C.ink, whiteSpace: 'nowrap'}}>Cut commitments that can end</div>
            <div style={{fontSize: 42, fontWeight: 700, letterSpacing: -1, color: C.orange, opacity: tot ? Math.min(totP * 1.6, 1) : 0, whiteSpace: 'nowrap'}}>{tot ? '−$2,000' : ''}</div>
          </div>
          <div style={{display: 'flex', gap: 10, marginTop: 8, minHeight: 44}}>
            <Chip p={c1} t="Car loan ends in June: −$800"/>
            <Chip p={c2} t="Smaller place: −$1,200"/>
          </div>
        </> : <div style={{fontSize: 32, fontWeight: 600, color: hint ? C.orange : SOFT, paddingTop: 8}}>{hint ? 'Freedom without a raise?' : 'Cut commitments that can end'}</div>}
      </div>
    </div>
  );
};

// the black strip: what the next job must pay, ticking up as each step is added, then down with step 4
const Foot: React.FC<{f: number; all?: boolean}> = ({f, all}) => {
  const p = all ? 1 : sp(f, ln(50 + 6), soft);
  // the total changes only on each spoken amount, in whole steps: +5,000, +2,000, +1,000, then -800, -1,200
  const ev: [number, number][] = [[ln(57), 5000], [ln(61), 2000], [ln(64), 1000], [ln(86), -800], [ln(91), -1200]];
  let need = 0, last = 0, lastAt = -1;
  ev.forEach(([t, d]) => { if (all || f >= t) { need += d; last = d; lastAt = t; } });
  const pulse = all || lastAt < 0 ? 1 : 1 + 0.08 * Math.sin(interpolate(f, [lastAt, lastAt + 12], [0, Math.PI], CL));
  const same = !all && f >= ln(72) && f < ln(86);
  const cuts = all || f >= ln(86);
  const year = all || f >= ln(107);
  const yP = all ? 1 : sp(f, ln(107), bounce);
  if (p <= 0) return null;
  const signed = last > 0 ? `  +${usd(last)}` : `  −${usd(-last)}`;
  return (
    <div style={{marginTop: 8, padding: '16px 22px 18px', borderRadius: 20, background: C.ink, color: WHITE, opacity: Math.min(p * 1.6, 1), display: 'flex'}}>
      <div style={{flex: 1.15, whiteSpace: 'nowrap'}}>
        <div style={{fontSize: 28, fontWeight: 500, color: DARK_SUB}}>Next job must pay</div>
        <div style={{fontSize: 44, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.15, transform: `scale(${pulse})`, transformOrigin: 'left center', whiteSpace: 'nowrap'}}>
          {need > 0 ? usd(need) : '?'}<span style={{fontSize: 28, color: DARK_SUB, fontWeight: 600}}>{need > 0 && !all ? signed : ''}</span></div>
        <div style={{fontSize: 28, fontWeight: 500, color: same ? '#FF8A5C' : DARK_SUB}}>{same ? 'same as her paycheck now' : cuts ? 'take-home a month, from June' : 'take-home a month'}</div>
      </div>
      {year && <div style={{flex: 1, paddingLeft: 20, borderLeft: `2px solid ${DARK_LINE}`, opacity: Math.min(yP * 1.6, 1)}}>
        <div style={{fontSize: 28, fontWeight: 500, color: DARK_SUB}}>Needs less a year</div>
        <div style={{fontSize: 44, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.15, color: '#FF8A5C', transform: `scale(${0.8 + 0.2 * Math.min(yP, 1.06)})`, transformOrigin: 'left center'}}>$24,000</div>
        <div style={{fontSize: 28, fontWeight: 500, color: DARK_SUB}}>of take-home</div>
      </div>}
    </div>
  );
};

const Card: React.FC<{f: number; all?: boolean; slots?: number[]}> = ({f, all, slots = [1, 1, 1, 1]}) => (
  <Box w={CW} style={{padding: '20px 30px 18px'}}>
    <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1.2, marginBottom: 4}}>{TITLE}</div>
    <div style={{fontSize: 28, fontWeight: 600, color: GREY, marginBottom: 4}}>{all ? 'The lowest take-home your next job can pay · try yours' : 'The lowest take-home your next job can pay'}</div>
    {STEPS.map((s, i) => <StepRow key={s.label} n={i + 1} s={s} f={f} slot={slots[i]} all={all}/>)}
    <Step4 f={f} all={all} slot={slots[3]}/>
    <Foot f={f} all={all}/>
  </Box>
);

// ---------------- scenes ----------------
// the listing she loves: on screen from frame 0, closed on "closes", "pays less" on "pays", reopened later
const Listing: React.FC<{f: number; open?: boolean}> = ({f, open}) => {
  const closed = !open && f >= ln(15);
  const cP = closed ? sp(f, ln(15), bounce) : 0;
  const less = open || f >= ln(22);
  const lP = open ? 1 : less ? sp(f, ln(22), bounce) : 0;
  return (
    <Box w={CW} style={{padding: '22px 30px 22px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <Cap t="JOB LISTING"/>
        <span style={{fontSize: 28, fontWeight: 800, borderRadius: 999, padding: '6px 18px', background: closed ? ROW : C.ink, color: closed ? GREY : WHITE,
          transform: `scale(${closed ? 0.85 + 0.15 * Math.min(cP, 1.08) : 1})`}}>{closed ? 'Closed' : 'Saved'}</span>
      </div>
      <div style={{fontSize: 46, fontWeight: 800, letterSpacing: -1, color: closed ? SOFT : C.ink, marginTop: 6, textDecoration: closed ? 'line-through' : 'none'}}>The job she loves</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 8, minHeight: 50}}>
        <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>Great team · work she wants</div>
        {less && <Chip p={lP} t="Pays less"/>}
      </div>
    </Box>
  );
};

// 0 s to "Four steps": frame 0 shows the listing she loves and the two of them; she is cross
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const her: Mood = f >= ln(28) ? 'confused' : f >= ln(15) ? 'sad' : 'frustrated';
  const ask = f >= ln(28);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={630}><Float amp={4} period={80}><Listing f={f}/></Float></At>
      {f < ln(28) && <div style={{position: 'absolute', left: GRID.l, top: 925, width: CW}}>
        <Tag p={f >= ln(9) ? sp(f, ln(9), bounce) : 0} t="Can't afford to leave" orange size={40}/></div>}
      {f >= ln(24) && <div style={{position: 'absolute', left: GRID.l, top: 905, opacity: Math.min(sp(f, ln(24), bounce) * 1.6, 1)}}><Cap t="TEXT FROM SAM"/></div>}
      {ask && <Say p={sp(f, ln(28), bounce)} who="him" text="“What does the next job actually have to pay you?”" y={950} size={38}/>}
      <One who="her" mood={her} y={1150} h={490} changedAt={ask ? ln(28) : f >= ln(15) ? ln(15) : 0}/>
    </AbsoluteFill>
  );
};

// "Four steps" to the share line: the card builds as its words are spoken; the two of them below
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, S2 + 6 + i * 4, soft));
  const her: Mood = f >= ln(101) ? 'happy' : f >= ln(72) ? 'worried' : f >= ln(66) ? 'confused' : 'neutral';
  const changed = f >= ln(101) ? ln(101) : f >= ln(72) ? ln(72) : f >= ln(66) ? ln(66) : S2;
  const nina = f >= ln(72) && f < ln(79);
  const sam1 = f >= ln(80) && f < ln(101);
  const reopen = f >= ln(104);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><Card f={f} slots={slots}/></At>
      {nina && <Say p={sp(f, ln(72), bounce)} who="her" text="“That's what I make now.”" y={1330} size={36} o={interpolate(f, [ln(79) - 4, ln(79)], [1, 0], CL)}/>}
      {sam1 && <Say p={sp(f, ln(80), bounce)} who="him" text={f >= ln(88) ? 'Sam: “A smaller place.”' : 'Sam: “Your car loan ends in June.”'} y={1330} size={36}
        o={interpolate(f, [ln(101) - 4, ln(101)], [1, 0], CL)}/>}
      {reopen && <div style={{position: 'absolute', right: 1080 - GRID.rSafe, top: 1340}}>
        <span style={{display: 'inline-block', fontSize: 30, fontWeight: 800, background: C.ink, color: WHITE, borderRadius: 999, padding: '10px 24px', boxShadow: SHADOW,
          opacity: Math.min(sp(f, ln(104), bounce) * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(sp(f, ln(104), bounce), 1.08)})`, transformOrigin: 'right center'}}>Listing reopened</span></div>}
      <One who="her" mood={her} y={1395} h={265} changedAt={changed}/>
    </AbsoluteFill>
  );
};

// a compact share sheet under the finished card: recipient, message, Send tapped on the last word
const MiniShare: React.FC<{top: number}> = ({top}) => {
  const f = useCurrentFrame();
  const sheet = sp(f, SHEET, soft);
  const press = interpolate(f, [TAP - 2, TAP, TAP + 5], [0, 1, 0], CL);
  const sent = f >= TAP + 3;
  return (
    <div style={{position: 'absolute', left: GRID.l, top, opacity: Math.min(sheet * 1.4, 1), transform: `translateY(${(1 - Math.min(sheet, 1)) * 160}px)`}}>
      <Box w={CW} style={{padding: '20px 26px 22px'}}>
        <Cap t="Share"/>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 14, padding: '16px 20px', borderRadius: 22, background: ROW}}>
          <div style={{width: 68, height: 68, flexShrink: 0, borderRadius: 34, background: C.ink, color: WHITE, fontSize: 26, fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center'}}>F</div>
          <div style={{flex: 1, minWidth: 0}}><div style={{fontSize: 32, fontWeight: 800, lineHeight: 1.15}}>The friend who's job hunting</div>
            <div style={{fontSize: 28, fontWeight: 700, color: GREY, lineHeight: 1.2}}>“Run this before you close that listing?”</div></div>
          <div style={{flexShrink: 0, background: sent ? C.ink : C.orange, color: WHITE, fontSize: 30, fontWeight: 800, borderRadius: 999, padding: '16px 30px',
            transform: `scale(${1 - 0.08 * press})`}}>{sent ? 'Sent' : 'Send'}</div>
        </div>
      </Box>
      <Tap x={CW - 26 - 20 - 64} y={20 + 34 + 14 + 52} at={TAP}/>
    </div>
  );
};

const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [SHEET - 2, SHEET + 6], [1, 0], CL);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><Card f={99999} all/></At>
      <div style={{opacity: out}}><One who="her" mood="happy" y={1395} h={265}/></div>
      <MiniShare top={1330}/>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(9), 0.3], ['thud', ln(15), 0.35], ['pop', ln(22), 0.35], ['pop', ln(28), 0.35],
  ['whoosh', S2, 0.35], ['pop', ln(49), 0.3], ['pop', ln(57), 0.35], ['pop', ln(61), 0.35], ['pop', ln(64), 0.35], ['thud', ln(66), 0.4],
  ['pop', ln(72), 0.35], ['whoosh', ln(77), 0.3], ['pop', ln(86), 0.35], ['pop', ln(91), 0.35], ['thud', ln(101), 0.45], ['pop', ln(104), 0.35],
  ['thud', ln(107), 0.4], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C13QuitNumber: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={SHEET} keep><Build/></Scene>
    <Scene from={SHEET} to={END_C13} last cut><EndScene/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c13quit.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the result, inside y 300-1600
export const C13QuitNumberCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 62, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>She doesn't hate her job.</div>
      <div>She can't <span style={{color: C.orange}}>afford to leave</span> it.</div>
    </div>
    <Say p={1} who="him" text="Sam: “What does the next job have to pay you?”" y={490} size={40}/>
    <One who="her" mood="frustrated" y={650} h={490}/>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1180}}>
      <Box w={CW} style={{padding: '22px 30px 22px'}}>
        <div style={{fontSize: 38, fontWeight: 800, letterSpacing: -0.8}}>Your Career Freedom Number</div>
        <div style={{display: 'flex', gap: 20, marginTop: 14}}>
          <div style={{flex: 1}}><div style={{fontSize: 28, fontWeight: 700, color: GREY}}>Next job must pay</div>
            <div style={{fontSize: 60, fontWeight: 800, color: C.ink, letterSpacing: -1.5}}>$8,000 <span style={{fontSize: 34, color: GREY}}>a month</span></div></div>
          <div style={{flex: 0.8, paddingLeft: 20, borderLeft: `2px solid ${DIV}`}}><div style={{fontSize: 28, fontWeight: 700, color: GREY}}>After step 4</div>
            <div style={{fontSize: 60, fontWeight: 800, color: C.orange, letterSpacing: -1.5}}>$6,000?</div></div>
        </div>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 6}}>Illustrative: take-home a month</div>
      </Box>
    </div>
  </AbsoluteFill>
);
