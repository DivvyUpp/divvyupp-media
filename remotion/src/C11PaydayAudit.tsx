// Artifact Reel 2026-12-11-c11-payday-audit (content-playbook concept 11, "Why $200K households wait for payday", calc;
// illustrative). Told as a scene: Jen and Marcus make $200,000 a year; two days before payday they blame each other's
// takeout and packages; the audit puts both in the smallest category; Marcus drops the receipt.
// The card, as written in the playbook (re-checked 2026-12-11), on $12,000 monthly take-home:
//   1 fixed commitments $7,300 (7,300 / 12,000 = 60.8%, "61%")   2 essential living costs $2,300
//   3 savings and reserves $1,600   4 discretionary $800   (7,300 + 2,300 + 1,600 + 800 = 12,000)
//   left after steps 1-3: 12,000 -> 4,700 -> 2,400 -> 800. Then: find the largest adjustable category.
// Bars are drawn to true scale of the $12,000 take-home.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Cap, Frost, Headline, Tap} from './reelkit';
import wordsJson from './words_c11pay.json';
import {makeWords, makeHL, clock, Scene, At, CW, WHITE, GREY, ROW, SOFT, DIV, SHADOW, DARK_SUB, DARK_LINE, Say, Pair, Tag,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c11pay.json (take 3)
const W = makeWords(RAW, [[4, 6, '$200,000'], [42, 43, '$12,000'], [49, 50, '$7,300.'], [54, 55, '$2,300.'], [59, 60, '$1,600.'],
  [61, 62, '$800'], [79, 80, '$800.'], [83, 84, '61%.']]);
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
const HL = makeHL(W, ['Jen', 'Marcus', '$200,000', 'payday:', 'takeout."', 'packages."', 'waiting', 'four-step', 'stuck.', 'last', 'spending', 'fixed-expense',
  '$12,000', 'Fixed', '$7,300.', 'Essential', '$2,300.', 'Savings', '$1,600.', '$800', 'left.', 'most', 'Discretionary,', '$800.', '61%.', 'receipt.', 'never',
  'problem.', 'largest', 'adjustable', 'blame', 'partner.']);
const {at, ln, end} = clock(RAW);
export const END_C11 = Math.min(end, at(119) + 6 + 40);
const S2 = at(25) - 6, S3 = at(42) - 6;
const SHEET = ln(104);
const TAP = at(119) + 6;

const TITLE = 'The Household Money Audit';
const TAKE = 12000;
const Label30: React.FC = () => <>
  <div style={{position: 'absolute', left: GRID.l, top: 572, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
  <div style={{position: 'absolute', right: 1080 - GRID.r, top: 574, fontFamily, fontSize: 28, fontWeight: 800, color: SOFT, letterSpacing: 0.2}}>DivvyUpp</div>
</>;

// ---------------- the audit card ----------------
type Step = {label: string; v: number; sub?: string; lab: number; val: number};
const STEPS: Step[] = [
  {label: 'Fixed commitments', v: 7300, lab: 47, val: 49},
  {label: 'Essential living costs', v: 2300, lab: 51, val: 54},
  {label: 'Savings and reserves', v: 1600, lab: 56, val: 59},
  {label: 'Discretionary', v: 800, sub: 'takeout, packages', lab: 74, val: 79},
];
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

const StepRow: React.FC<{n: number; s: Step; f: number; slot: number; hot: boolean; all?: boolean; pct?: number; tag?: number}> = ({n, s, f, slot, hot, all, pct = 0, tag = 0}) => {
  const labP = all ? 1 : sp(f, ln(s.lab), bounce);
  const shown = all || f >= ln(s.lab);
  const valOn = all || f >= ln(s.val);
  const valP = all ? 1 : sp(f, ln(s.val), bounce);
  const bar = all ? 1 : interpolate(f, [ln(s.val), ln(s.val) + 12], [0, 1], {...CL, easing: ease});
  const BW = 500;   // the same track in every row: true scale of the $12,000 take-home
  return (
    <div style={{position: 'relative', display: 'flex', gap: 22, padding: '10px 0 10px', minHeight: 90, boxSizing: 'border-box', borderTop: n === 1 ? 'none' : `2px solid ${DIV}`,
      opacity: Math.min(slot, 1), transform: `translateX(${(1 - Math.min(slot, 1)) * 50}px)`}}>
      {hot && <div style={{position: 'absolute', left: -26, top: 10, bottom: 10, width: 6, borderRadius: 3, background: C.orange}}/>}
      <div style={{width: 50, height: 50, borderRadius: 25, flexShrink: 0, marginTop: 4, background: shown ? (hot ? C.orange : C.ink) : WHITE, color: shown ? WHITE : SOFT,
        border: shown ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 26, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
      <div style={{flex: 1, minWidth: 0}}>
        {shown ? <>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12}}>
            <div style={{fontSize: 32, fontWeight: 700, color: C.ink, opacity: Math.min(labP * 1.6, 1), whiteSpace: 'nowrap'}}>{s.label}
              {s.sub && <span style={{fontSize: 26, fontWeight: 600, color: GREY}}> · {s.sub}</span>}
              {pct > 0 && <span style={{display: 'inline-block', marginLeft: 14, fontSize: 28, fontWeight: 800, color: WHITE, background: C.orange, borderRadius: 999, padding: '2px 16px',
                verticalAlign: 'middle', opacity: Math.min(pct * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(pct, 1.08)})`}}>61%</span>}</div>
            <div style={{fontSize: 42, fontWeight: 700, letterSpacing: -1, color: hot ? C.orange : C.ink, opacity: valOn ? Math.min(valP * 1.6, 1) : 0,
              transform: `scale(${valOn ? 0.8 + 0.2 * Math.min(valP, 1.08) : 1})`, transformOrigin: 'right center', whiteSpace: 'nowrap'}}>{valOn ? usd(s.v) : ''}</div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 8}}>
            <div style={{position: 'relative', width: BW, flexShrink: 0, height: 18, borderRadius: 9, background: ROW, overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: (s.v / TAKE) * BW * bar, borderRadius: 9, background: hot ? C.orange : C.ink}}/>
            </div>
            {tag > 0 && <span style={{fontSize: 26, fontWeight: 800, color: WHITE, background: C.ink, borderRadius: 999, padding: '4px 16px', whiteSpace: 'nowrap',
              opacity: Math.min(tag * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(tag, 1.08)})`}}>Start here</span>}
          </div>
        </> : <div style={{fontSize: 34, fontWeight: 600, color: SOFT, paddingTop: 8}}>Step {n}</div>}
      </div>
    </div>
  );
};

// the black strip at the foot: what is left as each step comes out, then the verdict
const Foot: React.FC<{f: number; all?: boolean}> = ({f, all}) => {
  const p = all ? 1 : sp(f, ln(42), soft);
  const steps = STEPS.slice(0, 3);
  let left = TAKE, last = 0;
  steps.forEach(s => { const k = all ? 1 : interpolate(f, [ln(s.val), ln(s.val) + 14], [0, 1], {...CL, easing: ease}); left -= s.v * k; if (k > 0) last = s.v; });
  const verdict = all || f >= ln(94);
  const vP = all ? 1 : sp(f, ln(94), soft);
  const lP = all ? 1 : sp(f, ln(98), soft);
  const pulse = all ? 1 : 1 + 0.08 * Math.sin(interpolate(f, [ln(61), ln(61) + 12], [0, Math.PI], CL));
  if (p <= 0) return null;
  return (
    <div style={{marginTop: 8, padding: '16px 22px 18px', borderRadius: 20, background: C.ink, color: WHITE, opacity: Math.min(p * 1.6, 1)}}>
      {!verdict ? (
        <div style={{display: 'flex'}}>
          <div style={{flex: 1}}>
            <div style={{fontSize: 40, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.15}}>{usd(TAKE)}</div>
            <div style={{fontSize: 28, fontWeight: 500, color: DARK_SUB}}>take-home a month</div>
          </div>
          <div style={{flex: 1, paddingLeft: 20, borderLeft: `2px solid ${DARK_LINE}`}}>
            <div style={{fontSize: 40, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.15, transform: `scale(${pulse})`, transformOrigin: 'left center'}}>
              {usd(left)}{last > 0 && !(all || f >= ln(74)) && <span style={{fontSize: 28, color: DARK_SUB, fontWeight: 600}}>  −{usd(last)}</span>}</div>
            <div style={{fontSize: 28, fontWeight: 500, color: DARK_SUB}}>{left < 800.5 ? (all || f >= ln(79) ? 'left = the discretionary budget' : 'left for the whole month') : 'left'}</div>
          </div>
        </div>
      ) : (
        <div style={{opacity: Math.min(vP * 1.6, 1)}}>
          <div style={{fontSize: 34, fontWeight: 700, lineHeight: 1.2}}>A <span style={{color: '#FF8A5C'}}>fixed-expense</span> problem,</div>
          <div style={{fontSize: 34, fontWeight: 700, lineHeight: 1.2}}>not a spending problem</div>
          <div style={{fontSize: 28, fontWeight: 600, color: DARK_SUB, marginTop: 6, opacity: Math.min(lP * 1.6, 1)}}>Start with the largest category you can adjust</div>
        </div>
      )}
    </div>
  );
};

const Audit: React.FC<{f: number; all?: boolean; slots?: number[]; hint?: number}> = ({f, all, slots = [1, 1, 1, 1], hint = 0}) => {
  const hot = all || f >= ln(81);
  const pct = all ? 1 : f >= ln(83) ? sp(f, ln(83), bounce) : 0;
  const tag = all ? 1 : f >= ln(98) ? sp(f, ln(98), bounce) : 0;
  const sideOn = all || f >= ln(42);
  return (
    <Box w={CW} style={{padding: '20px 30px 18px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4}}>
        <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>{TITLE}</div>
      </div>
      <div style={{fontSize: 28, fontWeight: 600, color: GREY, marginBottom: 4}}>{all ? 'Bars: share of $12,000 take-home · try yours' : sideOn ? 'Bars: share of $12,000 take-home a month' : 'Which expenses keep you stuck?'}</div>
      {STEPS.map((s, i) => <StepRow key={s.label} n={i + 1} s={s} f={f} slot={slots[i]} hot={hot && i === 0} all={all} pct={i === 0 ? pct : 0} tag={i === 0 ? tag : 0}/>)}
      {!all && f < ln(74) && hint > 0 && <div style={{position: 'relative', marginTop: -62, marginLeft: 200, height: 62, fontSize: 32, fontWeight: 700, color: C.orange,
        opacity: Math.min(hint * 1.6, 1)}}>spending problem, or fixed?</div>}
      <Foot f={f} all={all}/>
    </Box>
  );
};

// ---------------- scenes ----------------
const Pill: React.FC<{p: number; t: React.ReactNode; dark?: boolean; size?: number}> = ({p, t, dark, size = 32}) => (
  <span style={{display: 'inline-block', fontFamily, fontWeight: 700, fontSize: size, borderRadius: 999, padding: '10px 26px', whiteSpace: 'nowrap',
    background: dark ? C.ink : WHITE, color: dark ? WHITE : C.ink, boxShadow: SHADOW, opacity: p > 0 ? Math.min(p * 1.6, 1) : 0,
    transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'left center'}}>{t}</span>
);
const Mini: React.FC<{label: string; value: string; sub: string; p: number; orange?: boolean}> = ({label, value, sub, p, orange}) => (
  <div style={{flex: 1, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: SHADOW}}>
    <Cap t={label}/>
    <div style={{height: 82, display: 'flex', alignItems: 'center'}}>
      {p > 0 ? <div style={{fontSize: 68, fontWeight: 800, letterSpacing: -2, color: orange ? C.orange : C.ink, lineHeight: 1.05, opacity: Math.min(p * 1.6, 1),
        transform: `scale(${0.6 + 0.4 * Math.min(p, 1.06)})`, transformOrigin: 'left center'}}>{value}</div>
        : <div style={{fontSize: 68, fontWeight: 800, color: SOFT, lineHeight: 1.05}}>?</div>}
    </div>
    <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{p > 0 ? sub : '\u00a0'}</div>
  </div>
);

// 0-9 s: frame 0 shows both of them, already cross, and the two cards that fill as the words are spoken
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const fight = f >= ln(13);
  const q = f >= ln(17);
  const bO = interpolate(f, [ln(17) - 2, ln(17) + 6], [1, 0], CL);
  const him: Mood = q ? 'confused' : 'frustrated', her: Mood = q ? 'confused' : 'frustrated';
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={630}><Float amp={4} period={80}><div style={{display: 'flex', gap: 24}}>
        <Mini label="Household income" value="$200,000" sub="a year, together" p={f >= ln(4) ? sp(f, ln(4), bounce) : 0}/>
        <Mini label="Payday" value="2 days" sub="away" p={f >= ln(9) ? sp(f, ln(9), bounce) : 0} orange/>
      </div></Float></At>
      {f < ln(17) + 8 && <>
        <Say p={fight ? 1 + 0.08 * Math.sin(interpolate(f, [ln(13), ln(13) + 10], [0, Math.PI], CL)) : 1} who="him" text="“Your takeout.”" y={905} o={bO}/>
        <Say p={f >= ln(15) ? 1 + 0.08 * Math.sin(interpolate(f, [ln(15), ln(15) + 10], [0, Math.PI], CL)) : 1} who="her" text="“Your packages.”" y={1010} o={bO}/>
      </>}
      {q && <div style={{position: 'absolute', left: GRID.l, top: 960, width: CW, display: 'flex', justifyContent: 'center'}}>
        <Tag p={sp(f, ln(19), bounce)} t="Still waiting for payday?" orange size={40}/></div>}
      <Pair y={1110} h={530} him={him} her={her} changedAt={q ? ln(17) : ln(13)}/>
    </AbsoluteFill>
  );
};

// the receipt Marcus is holding: drops on "drops the receipt"
const Receipt: React.FC<{f: number}> = ({f}) => {
  const d = interpolate(f, [ln(86), ln(86) + 14], [0, 1], {...CL, easing: ease});
  if (d >= 1) return null;
  return (
    <div style={{position: 'absolute', left: GRID.l, top: 1335, opacity: 1 - d, transform: `translateY(${d * 160}px) rotate(${d * -24}deg)`, transformOrigin: 'left top'}}>
      <Pill p={1} size={28} t={<>Receipt</>}/>
    </div>
  );
};

// 9 s to the share line: the card builds as its words are spoken; the two of them below
const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2, 3].map(i => sp(f, S2 + 6 + i * 4, soft));
  const hint = f >= ln(37) ? sp(f, ln(37), soft) : 0;
  const never = f >= ln(89);
  const him: Mood = f >= ln(89) ? 'happy' : f >= ln(83) ? 'worried' : f >= ln(61) ? 'neutral' : 'confused';
  const her: Mood = f >= ln(92) ? 'happy' : f >= ln(83) ? 'worried' : f >= ln(61) ? 'neutral' : 'confused';
  const changed = f >= ln(92) ? ln(92) : f >= ln(89) ? ln(89) : f >= ln(83) ? ln(83) : f >= ln(61) ? ln(61) : S2;
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><Audit f={f} slots={slots} hint={hint}/></At>
      <Receipt f={f}/>
      {never && <Say p={sp(f, ln(89), bounce)} who="him" text="“It was never your takeout.”" y={1300} size={38} o={interpolate(f, [ln(94) - 2, ln(94) + 6], [1, 0], CL)}/>}
      {f >= ln(64) && f < ln(83) + 6 && <div style={{position: 'absolute', left: 250, top: 1335, opacity: interpolate(f, [ln(83) - 2, ln(83) + 6], [1, 0], CL)}}>
        <Pill size={28} p={sp(f, ln(64), bounce)} t={<>Which category takes the <span style={{color: C.orange}}>most</span>?</>}/></div>}
      <Pair y={1395} h={265} him={him} her={her} changedAt={changed}/>
    </AbsoluteFill>
  );
};

// a compact share sheet (the card above stays whole): recipient, message, Send tapped on the last word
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
            display: 'flex', alignItems: 'center', justifyContent: 'center'}}>P</div>
          <div style={{flex: 1, minWidth: 0}}><div style={{fontSize: 32, fontWeight: 800, lineHeight: 1.15}}>Your partner</div>
            <div style={{fontSize: 28, fontWeight: 700, color: GREY, lineHeight: 1.2}}>“Run this with me before we blame anyone?”</div></div>
          <div style={{flexShrink: 0, background: sent ? C.ink : C.orange, color: WHITE, fontSize: 30, fontWeight: 800, borderRadius: 999, padding: '16px 30px',
            transform: `scale(${1 - 0.08 * press})`}}>{sent ? 'Sent' : 'Send'}</div>
        </div>
      </Box>
      <Tap x={CW - 26 - 20 - 64} y={20 + 34 + 14 + 52} at={TAP}/>
    </div>
  );
};

// the share line: the finished card held for a screenshot; the share sheet slides up under it, Send tapped on "partner"
const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [SHEET - 2, SHEET + 6], [1, 0], CL);
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><Audit f={99999} all/></At>
      <div style={{opacity: out}}><Pair y={1395} h={265} him="happy" her="happy"/></div>
      <MiniShare top={1330}/>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(4), 0.35], ['pop', ln(9), 0.35], ['pop', ln(13), 0.35], ['pop', ln(15), 0.35], ['thud', ln(19), 0.35],
  ['whoosh', S2, 0.35], ['thud', ln(37), 0.3], ['whoosh', ln(42), 0.3], ['pop', ln(49), 0.35], ['pop', ln(54), 0.35], ['pop', ln(59), 0.35],
  ['thud', ln(61), 0.4], ['pop', ln(79), 0.35], ['thud', ln(83), 0.45], ['whoosh', ln(86), 0.3], ['pop', ln(89), 0.35], ['thud', ln(94), 0.4],
  ['pop', ln(98), 0.35], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C11PaydayAudit: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={SHEET} keep><Build/></Scene>
    <Scene from={SHEET} to={END_C11} last cut><EndScene/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c11pay.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the result, inside y 300-1600
export const C11PaydayAuditCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 64, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>$200,000 a year.</div>
      <div>Still waiting for <span style={{color: C.orange}}>payday</span>?</div>
    </div>
    <Say p={1} who="him" text="“Your takeout.”" y={500} size={44}/>
    <Say p={1} who="her" text="“Your packages.”" y={600} size={44}/>
    <Pair y={700} h={450} him="frustrated" her="frustrated"/>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1180}}>
      <Box w={CW} style={{padding: '22px 30px 22px'}}>
        <div style={{fontSize: 38, fontWeight: 800, letterSpacing: -0.8}}>The 4-step Household Money Audit</div>
        <div style={{display: 'flex', gap: 20, marginTop: 14}}>
          <div style={{flex: 1}}><div style={{fontSize: 28, fontWeight: 700, color: GREY}}>Fixed commitments · 61%</div>
            <div style={{fontSize: 60, fontWeight: 800, color: C.orange, letterSpacing: -1.5}}>$7,300</div></div>
          <div style={{flex: 1, paddingLeft: 20, borderLeft: `2px solid ${DIV}`}}><div style={{fontSize: 28, fontWeight: 700, color: GREY}}>Discretionary (takeout)</div>
            <div style={{fontSize: 60, fontWeight: 800, color: C.ink, letterSpacing: -1.5}}>$800</div></div>
        </div>
        <div style={{fontSize: 30, fontWeight: 700, color: GREY, marginTop: 6}}>Illustrative: $12,000 take-home a month</div>
      </Box>
    </div>
  </AbsoluteFill>
);
