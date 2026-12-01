// Artifact-format Reel C01 (2026-12-01-c01-fair-split): content-playbook concept 01 "Why splitting 50/50 might be unfair",
// built as written (Srini, 2026-12-01). Calculation-backed, illustrative couple: take-home $7,000 and $3,500, shared bills
// $6,000. Equal split leaves $4,000 / $500. The Fair Split Formula: combine $10,500; shares 67% / 33%; bills $4,000 / $2,000;
// step 4: agree on personal spending and savings, counting unpaid work. The incomplete formula card appears early, fills
// step by step, and is held complete at the end for a screenshot.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, Sequence} from 'remotion';
import {Background, C, CL, ease, fontFamily} from './kit';
import {Scene, Person} from './S10Person';
import {Headline, Frost, Box, Cap, Chip, sp, timing, Word, GRID, autoGroups} from './reelkit';
import wordsJson from './words_c01.json';

const RAW = wordsJson as Word[];
// Show money as figures in the word-timed headline. Spans are [first word, last word, shown as]; checked against
// words_c01.json (re-check the indices if the voice is re-mixed).
const SPANS: [number, number, string][] = [[2, 2, '50/50'], [41, 42, '$7,000.'], [46, 47, '$3,500.'], [50, 51, '$6,000.'], [56, 57, '$4,000.'],
  [60, 61, '$500.'], [65, 68, '$10,500.'], [72, 72, '67%'], [74, 75, '33%.'], [81, 82, '$4,000'], [84, 85, '$2,000.']];
const W: Word[] = (() => {
  const out: Word[] = [];
  for (let i = 0; i < RAW.length; i++) {
    const sp0 = SPANS.find(([a]) => a === i);
    if (sp0) { out.push({w: sp0[2], s: RAW[i].s, e: RAW[sp0[1]].e}); i = sp0[1]; continue; }
    out.push(RAW[i]);
  }
  return out;
})();
const R = (i: number) => RAW[i];
const {at, end} = timing(RAW);
export const END_C01 = end + 60;   // hold the finished formula 2 extra seconds for a screenshot
const S2 = at(14) - 6, S3 = at(38) - 6, S4 = at(62) - 6, S5 = at(86) - 6, S6 = at(98) - 6;
const GROUPS = autoGroups(W);
const HLW = new Set(['50/50', 'unfair', 'four-step', 'fairly,', 'twice', 'income', "isn't", '$7,000.', '$3,500.', '$6,000.', '$4,000.', '$500.',
  'combine.', '$10,500.', 'shares.', '67%', '33%.', '$4,000', '$2,000.', 'career', 'kids?', 'personal', 'savings,', 'unpaid', 'together.', 'sacrifices.']);
const HL = new Set(W.map((w, i) => (HLW.has(w.w) ? i : -1)).filter(i => i >= 0));
void R;
const bounce = {damping: 10, stiffness: 200, mass: 0.6};
const soft = {damping: 15, stiffness: 140, mass: 0.8};

// ---------------- the artifact: The Fair Split Formula (filled step by step) ----------------
const ROWS: [string, string][] = [
  ['Combine take-home pay', '$10,500'],
  ['Income shares', 'He 67% · She 33%'],
  ['Split the bills', 'He $4,000 · She $2,000'],
  ['Agree on personal spending and savings', 'count the unpaid work'],
];
const Formula: React.FC<{fills: number[]; q4?: number; hot?: number; dim?: number}> = ({fills, q4 = 0, hot = -1, dim = 0}) => (
  <Box w={940} style={{padding: '26px 30px 22px', opacity: 1 - 0.55 * dim}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
      <div style={{fontSize: 46, fontWeight: 800, color: C.orange, letterSpacing: -1}}>The Fair Split Formula</div>
      <Cap t="4 steps"/>
    </div>
    {ROWS.map(([k, v], i) => {
      const p = Math.min(fills[i] ?? 0, 1);
      return (
        <div key={k} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 16, padding: '12px 16px', borderRadius: 18,
          background: hot === i ? C.tint : '#F6F2ED', border: hot === i ? `3px solid ${C.orange}` : '3px solid transparent'}}>
          <div style={{width: 52, height: 52, borderRadius: 26, flexShrink: 0, background: p > 0.5 ? C.ink : '#fff', color: p > 0.5 ? '#fff' : C.grey,
            border: `3px solid ${p > 0.5 ? C.ink : C.muted}`, fontSize: 28, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
          <div style={{flex: 1, minWidth: 0}}>
            <div style={{fontSize: i === 3 ? 31 : 34, fontWeight: 800, color: p > 0.05 ? C.ink : C.grey, opacity: 0.35 + 0.65 * p, lineHeight: 1.15}}>{p > 0.05 ? k : 'Step ' + (i + 1)}</div>
            {i === 3 && <div style={{fontSize: 30, fontWeight: 800, color: C.orange, opacity: p, marginTop: 2}}>{v}</div>}
          </div>
          {i < 3 && <div style={{fontSize: i === 0 ? 40 : 34, fontWeight: 800, color: C.orange, letterSpacing: -1, whiteSpace: 'nowrap', opacity: p,
            transform: `translateY(${(1 - p) * 20}px)`}}>{v}</div>}
          {i === 3 && q4 > 0 && p < 0.5 && <div style={{width: 60, height: 60, borderRadius: 30, background: C.ink, color: '#fff', fontSize: 38, fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${q4})`}}>?</div>}
        </div>
      );
    })}
  </Box>
);

// ---------------- scene 1: hook: 50/50 might be the most unfair thing you do (frame 0: the 50/50 split and both people) ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const q = sp(f, at(7) - 2, bounce);
  const tilt = interpolate(f, [at(7), at(7) + 12], [0, -4], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}>
        <Box w={940} style={{padding: '26px 30px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}><Cap t="Shared bills · every month" c={C.orange}/><Cap t="split 50/50"/></div>
          <div style={{fontSize: 74, fontWeight: 800, letterSpacing: -2, marginTop: 6}}>$6,000</div>
          <div style={{display: 'flex', gap: 22, marginTop: 14, transform: `rotate(${tilt}deg)`, transformOrigin: '50% 100%'}}>
            {['He pays', 'She pays'].map(t => (
              <div key={t} style={{flex: 1, padding: '16px 20px', borderRadius: 18, background: '#F6F2ED'}}>
                <div style={{fontSize: 30, fontWeight: 800, color: C.grey}}>{t}</div>
                <div style={{fontSize: 56, fontWeight: 800, letterSpacing: -1.5}}>$3,000</div>
              </div>))}
          </div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 130, top: 1110}}><Person who="him" mood="happy" h={430}/></div>
      <div style={{position: 'absolute', left: 600, top: 1110}}><Person who="her" mood={f >= at(7) ? 'worried' : 'neutral'} h={430} changedAt={at(7)}/></div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1560, display: 'flex', justifyContent: 'center', opacity: Math.min(q * 1.6, 1),
        transform: `scale(${0.7 + 0.3 * Math.min(q, 1.08)})`}}>
        <span style={{fontFamily, fontWeight: 800, fontSize: 42, background: C.ink, color: '#fff', borderRadius: 999, padding: '14px 34px'}}>Fair?</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: promise (the empty 4-step card) + open loop (step 4 is a question) ----------------
const Promise: React.FC = () => {
  const f = useCurrentFrame();
  const card = sp(f, S2 + 2, soft);
  const q4 = sp(f, at(31), bounce);
  const pulse = 1 + 0.08 * Math.max(0, Math.sin((f - at(31)) / 5)) * (f >= at(31) ? 1 : 0);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, opacity: Math.min(card * 1.4, 1), transform: `translateY(${(1 - card) * 160}px)`}}>
        <Formula fills={[0, 0, 0, 0]} q4={Math.min(q4, 1) * pulse}/>
      </div>
      <Chip p={q4} t="Even splitting by income isn't always fair" x={GRID.l} y={1330} size={36}/>
      <div style={{position: 'absolute', left: 190, top: 1440}}><Person who="him" mood="neutral" h={360} from={S2 + 4}/></div>
      <div style={{position: 'absolute', left: 590, top: 1440}}><Person who="her" mood="confused" h={360} from={S2 + 8}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: the numbers: take-home, bills split evenly, what's left ----------------
const Column: React.FC<{who: string; pay: number; left: number; pIn: number; pBill: number; pLeft: number; alarm?: boolean}> = ({who, pay, left, pIn, pBill, pLeft, alarm}) => {
  const H = 380, scale = H / 7000;
  const billH = 3000 * scale * pBill;
  return (
    <div style={{width: 430, opacity: Math.min(pIn * 1.5, 1), transform: `translateY(${(1 - Math.min(pIn, 1)) * 60}px)`}}>
      <Cap t={`${who} · take-home`}/>
      <div style={{fontSize: 54, fontWeight: 800, letterSpacing: -1.5}}>${pay.toLocaleString('en-US')}</div>
      <div style={{position: 'relative', height: H, marginTop: 12, display: 'flex', alignItems: 'flex-end'}}>
        <div style={{position: 'relative', width: 160, height: pay * scale, flexShrink: 0, borderRadius: 18, background: '#EDE6DD', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: billH, background: C.muted}}/>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: Math.max(0, pay * scale - billH), background: alarm && pLeft > 0.5 ? C.orange : C.ink, opacity: 0.85}}/>
        </div>
        <div style={{marginLeft: 18, paddingBottom: 6}}>
          <div style={{fontSize: 30, fontWeight: 800, color: C.grey, opacity: pBill, whiteSpace: 'nowrap'}}>−$3,000 bills</div>
          <div style={{fontSize: 30, fontWeight: 800, color: C.grey, marginTop: 10, opacity: Math.min(pLeft * 1.6, 1)}}>keeps</div>
          <div style={{fontSize: 64, fontWeight: 800, letterSpacing: -2, color: alarm ? C.orange : C.ink, opacity: Math.min(pLeft * 1.6, 1),
            transform: `scale(${0.8 + 0.2 * Math.min(pLeft, 1.05)})`, transformOrigin: 'left center'}}>${left.toLocaleString('en-US')}</div>
        </div>
      </div>
    </div>
  );
};
const Numbers: React.FC = () => {
  const f = useCurrentFrame();
  const a = sp(f, at(38), soft), b = sp(f, at(43), soft);
  const bills = interpolate(f, [at(48), at(51) + 8], [0, 1], {...CL, easing: ease});
  const lh = sp(f, at(56), bounce), ls = sp(f, at(60), bounce);
  const tag = sp(f, at(52), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}>
        <Box w={940} style={{padding: '26px 30px 22px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between'}}><Cap t="Illustrative couple · monthly" c={C.orange}/>
            <span style={{fontSize: 28, fontWeight: 800, opacity: Math.min(tag * 1.6, 1)}}>Bills $6,000, split evenly</span></div>
          <div style={{display: 'flex', gap: 40, marginTop: 18}}>
            <Column who="He" pay={7000} left={4000} pIn={a} pBill={bills} pLeft={lh}/>
            <Column who="She" pay={3500} left={500} pIn={b} pBill={bills} pLeft={ls} alarm/>
          </div>
        </Box>
      </div>
      <div style={{position: 'absolute', left: 190, top: 1430}}><Person who="him" mood={f >= at(56) ? 'happy' : 'neutral'} h={360} from={S3 + 4} changedAt={at(56)}/></div>
      <div style={{position: 'absolute', left: 590, top: 1430}}><Person who="her" mood={f >= at(60) ? 'sad' : 'neutral'} h={360} from={S3 + 8} changedAt={at(60)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: steps 1-3 fill the card ----------------
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const r1 = sp(f, at(64), soft), r2 = sp(f, at(71), soft), r3 = sp(f, at(78), soft);
  const v = (i: number, k: number) => Math.min(i, interpolate(f, [k, k + 10], [0, 1], CL));
  const fills = [v(r1, at(65)) || r1 * 0.3, v(r2, at(72)) || r2 * 0.3, v(r3, at(81)) || r3 * 0.3, 0];
  const hot = f >= at(78) ? 2 : f >= at(71) ? 1 : f >= at(64) ? 0 : -1;
  const left = sp(f, at(84), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}><Formula fills={fills} q4={1} hot={hot}/></div>
      <div style={{position: 'absolute', left: GRID.l, top: 1330, display: 'flex', gap: 20, opacity: Math.min(left * 1.6, 1), transform: `translateY(${(1 - Math.min(left, 1)) * 40}px)`}}>
        {[['He pays $4,000', 'keeps $3,000'], ['She pays $2,000', 'keeps $1,500']].map(([a, b]) => (
          <Box key={a} w={460} style={{padding: '14px 22px'}}><div style={{fontSize: 34, fontWeight: 800}}>{a}</div>
            <div style={{fontSize: 30, fontWeight: 800, color: C.grey}}>{b}</div></Box>))}
      </div>
      <div style={{position: 'absolute', left: 190, top: 1490}}><Person who="him" mood="neutral" h={330} from={S4 + 4}/></div>
      <div style={{position: 'absolute', left: 590, top: 1490}}><Person who="her" mood={f >= at(84) ? 'happy' : 'neutral'} h={330} from={S4 + 8} changedAt={at(84)}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: rehook: what if she gave up career moves to raise the kids? ----------------
const Rehook: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = sp(f, at(92), bounce), c2 = sp(f, at(95), bounce), note = sp(f, at(97), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}><Formula fills={[1, 1, 1, 0]} q4={1} dim={0.6}/></div>
      <div style={{position: 'absolute', left: GRID.l, top: 1180, display: 'flex', flexDirection: 'column', gap: 16}}>
        <div style={{position: 'relative', height: 70}}><Chip p={c1} t="Career moves she gave up" x={0} y={0} size={38} orange/></div>
        <div style={{position: 'relative', height: 70}}><Chip p={c2} t="Raising the kids" x={0} y={0} size={38} orange/></div>
        <div style={{position: 'relative', height: 70}}><Chip p={note} t="Not on any paycheck" x={0} y={0} size={38} dark/></div>
      </div>
      <div style={{position: 'absolute', left: 620, top: 1250}}><Person who="her" mood="worried" h={460} from={S5 + 2}/></div>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: step 4, the finished formula, held for a screenshot ----------------
const Final: React.FC = () => {
  const f = useCurrentFrame();
  const r4 = interpolate(f, [at(100), at(100) + 12], [0, 1], {...CL, easing: ease});
  const tryIt = sp(f, at(111), bounce), line = sp(f, at(114), soft);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650}}><Formula fills={[1, 1, 1, r4]} hot={f < at(111) ? 3 : -1}/></div>
      <div style={{position: 'absolute', left: GRID.l, right: GRID.l, top: 1330, textAlign: 'center', opacity: Math.min(line * 1.5, 1),
        transform: `translateY(${(1 - Math.min(line, 1)) * 30}px)`}}>
        <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -0.5, lineHeight: 1.2}}>Equal payments don't always mean <span style={{color: C.orange}}>equal sacrifices.</span></div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1480, display: 'flex', justifyContent: 'center', opacity: Math.min(tryIt * 1.6, 1),
        transform: `scale(${0.7 + 0.3 * Math.min(tryIt, 1.06)})`}}>
        <span style={{fontFamily, fontWeight: 800, fontSize: 40, background: C.orange, color: '#fff', borderRadius: 999, padding: '14px 34px'}}>Try this together · send it to your partner</span>
      </div>
      <div style={{position: 'absolute', left: 230, top: 1580}}><Person who="him" mood="happy" h={300} from={S6 + 4}/></div>
      <div style={{position: 'absolute', left: 570, top: 1580}}><Person who="her" mood={f >= at(111) ? 'happy' : 'neutral'} h={300} from={S6 + 8} changedAt={at(111)}/></div>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['thud', at(7), 0.4],
  ['whoosh', S2, 0.45], ['pop', at(31), 0.4],
  ['whoosh', S3, 0.45], ['pop', at(38), 0.3], ['pop', at(43), 0.3], ['thud', at(48), 0.35], ['pop', at(56), 0.3], ['thud', at(60), 0.5],
  ['whoosh', S4, 0.45], ['pop', at(65), 0.35], ['pop', at(72), 0.35], ['pop', at(81), 0.35], ['pop', at(84), 0.3],
  ['whoosh', S5, 0.45], ['pop', at(92), 0.35], ['pop', at(95), 0.35], ['thud', at(97), 0.4],
  ['whoosh', S6, 0.45], ['pop', at(100), 0.45], ['pop', at(111), 0.4],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C01FairSplit: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Promise/></Scene>
    <Scene from={S3} to={S4}><Numbers/></Scene>
    <Scene from={S4} to={S5}><Steps/></Scene>
    <Scene from={S5} to={S6}><Rehook/></Scene>
    <Scene from={S6} to={END_C01} last><Final/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 30, fontWeight: 800, color: C.grey, letterSpacing: 1.2}}>ILLUSTRATIVE NUMBERS · TAKE-HOME PAY</div>
    <Audio src={staticFile('c01.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// ---------------- designed cover: the 50/50 split and what each one keeps ----------------
export const C01FairSplitCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 78, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Is splitting <span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
        <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>50/50</span></div>
      <div>unfair in your marriage?</div>
    </div>
    <div style={{position: 'absolute', left: GRID.l, top: 560}}>
      <Box w={940} style={{padding: '24px 30px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between'}}><Cap t="Bills $6,000 · split 50/50" c={C.orange}/><Cap t="the 4-step fix inside"/></div>
        <div style={{display: 'flex', gap: 22, marginTop: 14}}>
          {[['He keeps', '$4,000', C.ink], ['She keeps', '$500', C.orange]].map(([a, b, col]) => (
            <div key={a} style={{flex: 1, padding: '16px 22px', borderRadius: 18, background: '#F6F2ED'}}>
              <div style={{fontSize: 32, fontWeight: 800, color: C.grey}}>{a}</div>
              <div style={{fontSize: 84, fontWeight: 800, letterSpacing: -2.5, color: col}}>{b}</div>
            </div>))}
        </div>
      </Box>
    </div>
    <div style={{position: 'absolute', left: 60, top: 1030}}><Person who="him" mood="happy" h={640}/></div>
    <div style={{position: 'absolute', left: 560, top: 1030}}><Person who="her" mood="sad" h={640}/></div>
  </AbsoluteFill>
);
