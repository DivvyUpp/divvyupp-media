// Artifact Reel 2026-12-12-c14-bonus-twice (content-playbook concept 14, "Stop spending your bonus twice", calc;
// illustrative). Told as a scene: Maya has said "I'll pay it off with the bonus" all year; her $20,000 bonus (after
// tax) lands Friday and $6,000 of it is already owed to the cards. Her sister sends the Bonus Protection Plan as
// written in the playbook (re-checked 2026-12-12):
//   1 split before it lands, 50 / 30 / 20 of $20,000 = $10,000 goals, $6,000 debt (clears the $6,000 of cards), $4,000 enjoy
//   2 the split moves automatically on payday
//   3 monthly spending fits base pay (the bonus never enters the budget)
// Why step 3: her months ran $500 over base pay; 12 x $500 = $6,000 = the card balance. The split bar is true scale.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Cap, Frost, Headline, Tap} from './reelkit';
import wordsJson from './words_c14b.json';
import {makeWords, makeHL, clock, Scene, At, CW, WHITE, GREY, ROW, SOFT, DIV, SHADOW, DARK_SUB, DARK_LINE, Say, One,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c14b.json
const W = makeWords(RAW, [[16, 16, '$20,000'], [20, 21, '$6,000'], [65, 66, '$10,000'], [69, 70, '$6,000'], [77, 78, '$4,000'],
  [100, 101, '$500'], [110, 111, '$6,000."']]);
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
const HL = makeHL(W, ['off', 'bonus."', 'March,', 'May', 'August.', '$20,000', 'Friday.', '$6,000', 'gone,', 'cards.', 'twice."', 'MY', 'three', 'progress.',
  'third', 'months', 'split', 'before', '$10,000', 'goals.', 'debt,', 'clears', '$4,000', 'enjoy.', 'lands,', 'own.', '"Easy."', '"Not', 'yet.',
  '$500', 'over', 'year,', '$6,000."', 'Three:', 'fits', 'base', 'never', 'budget.', 'Send', 'already', 'spent']);
const {at, ln, end} = clock(RAW);
// word indices (words_c14b.json)
const I = {may: 12, aug: 14, friday: 15, bonus: 16, six: 20, cards: 27, sis: 28, twice: 31, mine: 36, steps: 40, third: 52, one: 59,
  ten: 65, debt: 69, clears: 74, four: 77, two: 81, easy: 91, notYet: 93, months: 97, five: 100, year: 105, sixAgain: 110, three: 112,
  never: 118, send: 124, last: 132};
export const END_C14 = Math.min(end, at(I.last) + 6 + 40);
const S2 = at(I.steps) - 6;
const SHEET = ln(I.send);
const TAP = at(I.last) + 6;

const BONUS = 20000;
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const Label30: React.FC = () => <>
  <div style={{position: 'absolute', left: GRID.l, top: 572, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
  <div style={{position: 'absolute', right: 1080 - GRID.r, top: 574, fontFamily, fontSize: 28, fontWeight: 800, color: SOFT, letterSpacing: 0.2}}>DivvyUpp</div>
</>;
const pop = (f: number, t: number) => (f >= t ? sp(f, t, bounce) : 0);
const Chip: React.FC<{p: number; t: React.ReactNode; dark?: boolean; size?: number}> = ({p, t, dark, size = 26}) => (
  <span style={{display: 'inline-block', fontSize: size, fontWeight: 800, color: WHITE, background: dark ? C.ink : C.orange, borderRadius: 999, padding: '6px 16px', whiteSpace: 'nowrap',
    opacity: p > 0 ? Math.min(p * 1.6, 1) : 0, transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'left center'}}>{t}</span>
);

// ---------------- hook: her texts all year, then the bonus that's already spent ----------------
const TextBubble: React.FC<{p: number; when: string}> = ({p, when}) => p <= 0 ? null : (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: Math.min(p * 1.6, 1), transform: `translateX(${(1 - Math.min(p, 1)) * 60}px)`}}>
    <div style={{width: 96, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1}}>{when}</div>
    <div style={{fontSize: 40, fontWeight: 700, color: C.ink, background: ROW, borderRadius: 30, borderBottomLeftRadius: 8, padding: '16px 28px'}}>“I'll pay it off with the bonus.”</div>
  </div>
);
const Texts: React.FC<{f: number}> = ({f}) => (
  <Box w={CW} style={{padding: '20px 28px 24px'}}>
    <Cap t="MAYA, THIS YEAR"/>
    <div style={{display: 'flex', flexDirection: 'column', gap: 18, marginTop: 16}}>
      <TextBubble p={1} when="MAR"/>
      <TextBubble p={pop(f, ln(I.may))} when="MAY"/>
      <TextBubble p={pop(f, ln(I.aug))} when="AUG"/>
    </div>
  </Box>
);
// the bonus, drawn to true scale, with the part already owed to the cards in orange
const BonusCard: React.FC<{f: number}> = ({f}) => {
  const owed = f >= ln(I.six);
  const oP = owed ? interpolate(f, [ln(I.six), ln(I.six) + 12], [0, 1], {...CL, easing: ease}) : 0;
  const BW = CW - 56;
  return (
    <Box w={CW} style={{padding: '20px 28px 24px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <Cap t="BONUS · FRIDAY"/>
        <span style={{fontSize: 26, fontWeight: 700, color: GREY}}>after tax</span>
      </div>
      <div style={{fontSize: 88, fontWeight: 800, letterSpacing: -2, color: C.ink, marginTop: 2}}>{usd(BONUS)}</div>
      <div style={{position: 'relative', width: BW, height: 44, borderRadius: 14, background: C.ink, overflow: 'hidden', marginTop: 10}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: (6000 / BONUS) * BW * oP, background: C.orange}}/>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 14, minHeight: 46}}>
        {owed && <Chip p={pop(f, ln(I.six))} t="$6,000 already owed to the cards" size={34}/>}
      </div>
    </Box>
  );
};
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const her: Mood = f >= ln(I.mine) ? 'frustrated' : f >= ln(I.six) ? 'worried' : 'neutral';
  const changed = f >= ln(I.mine) ? ln(I.mine) : f >= ln(I.six) ? ln(I.six) : 0;
  const bonus = f >= ln(I.friday);
  const bP = bonus ? sp(f, ln(I.friday), soft) : 0;
  return (
    <AbsoluteFill>
      <Label30/>
      {!bonus || bP < 0.5 ? <At y={630} p={1 - bP * 2}><Float amp={4} period={80}><Texts f={f}/></Float></At> : null}
      {bonus && <At y={630} p={bP}><BonusCard f={f}/></At>}
      {f >= ln(I.sis) && <Say p={sp(f, ln(I.sis), bounce)} who="him" text="Sister: “So you're spending it twice.”" y={950} size={36}/>}
      {f >= ln(I.mine) && <Say p={sp(f, ln(I.mine), bounce)} who="her" text="“It's MY bonus!”" y={1060} size={38}/>}
      <One who="her" mood={her} y={1170} h={490} x={GRID.l - 10} changedAt={changed}/>
    </AbsoluteFill>
  );
};

// ---------------- the card: The Bonus Plan ----------------
const Num: React.FC<{n: number; on: boolean; orange?: boolean}> = ({n, on, orange}) => (
  <div style={{width: 50, height: 50, borderRadius: 25, flexShrink: 0, marginTop: 2, background: on ? (orange ? C.orange : C.ink) : WHITE, color: on ? WHITE : SOFT,
    border: on ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 26, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
);
const RowWrap: React.FC<{first?: boolean; slot: number; children: React.ReactNode}> = ({first, slot, children}) => (
  <div style={{display: 'flex', gap: 20, padding: '12px 0', boxSizing: 'border-box', borderTop: first ? 'none' : `2px solid ${DIV}`,
    opacity: Math.min(slot, 1), transform: `translateX(${(1 - Math.min(slot, 1)) * 50}px)`}}>{children}</div>
);
const SEG: {label: string; v: number; pct: string; w: number; color: string}[] = [
  {label: 'Goals', v: 10000, pct: '50%', w: I.ten, color: C.ink},
  {label: 'Debt or reserves', v: 6000, pct: '30%', w: I.debt, color: C.orange},
  {label: 'Enjoy', v: 4000, pct: '20%', w: I.four, color: '#8C847D'},
];
const Step1: React.FC<{f: number; all?: boolean; slot: number}> = ({f, all, slot}) => {
  const on = all || f >= ln(I.one);
  const BW = CW - 60 - 70;
  const clear = all || f >= ln(I.clears);
  return (
    <RowWrap first slot={slot}>
      <Num n={1} on={on}/>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontSize: 32, fontWeight: 700, color: on ? C.ink : SOFT, paddingTop: 6}}>Split it before it lands</div>
        <div style={{display: 'flex', width: BW, height: 22, borderRadius: 9, background: ROW, overflow: 'hidden', marginTop: 10}}>
          {SEG.map(s => { const p = all ? 1 : interpolate(f, [ln(s.w), ln(s.w) + 10], [0, 1], {...CL, easing: ease});
            return <div key={s.label} style={{width: (s.v / BONUS) * BW * p, background: s.color}}/>; })}
        </div>
        <div style={{display: 'flex', width: BW, marginTop: 8}}>
          {SEG.map(s => { const vis = all || f >= ln(s.w); const p = all ? 1 : pop(f, ln(s.w));
            return <div key={s.label} style={{width: (s.v / BONUS) * BW, opacity: vis ? Math.min(p * 1.6, 1) : 0.35}}>
              <div style={{fontSize: 25, fontWeight: 700, color: GREY, lineHeight: 1.15, height: 58, paddingRight: 8, display: 'flex', alignItems: 'flex-end'}}>{s.label} {s.pct}</div>
              <div style={{fontSize: 36, fontWeight: 800, letterSpacing: -0.8, color: s.label.startsWith('Debt') && vis ? C.orange : vis ? C.ink : SOFT, whiteSpace: 'nowrap'}}>{vis ? usd(s.v) : '—'}</div>
            </div>; })}
        </div>
        <div style={{minHeight: 44, marginTop: 6}}>{clear && <Chip p={all ? 1 : pop(f, ln(I.clears))} t="This year: $6,000 pays off the cards" dark/>}</div>
      </div>
    </RowWrap>
  );
};
const Step2: React.FC<{f: number; all?: boolean; slot: number}> = ({f, all, slot}) => {
  const on = all || f >= ln(I.two);
  const p = all ? 1 : pop(f, ln(I.two) + 8);
  return (
    <RowWrap slot={slot}>
      <Num n={2} on={on}/>
      <div style={{flex: 1, minWidth: 0}}>
        <div style={{fontSize: 32, fontWeight: 700, color: on ? C.ink : SOFT, paddingTop: 6}}>{on ? 'When it lands, the split moves on its own' : 'When it lands'}</div>
        {on && <div style={{display: 'flex', gap: 10, marginTop: 8}}>
          {SEG.map((x, i) => <Chip key={x.label} p={all ? 1 : pop(f, ln(I.two) + 10 + i * 6)} t={`${usd(x.v)} → ${x.label.split(' ')[0]}`} dark size={24}/>)}</div>}
      </div>
    </RowWrap>
  );
};
const Step3: React.FC<{f: number; all?: boolean; slot: number}> = ({f, all, slot}) => {
  const on = all || f >= ln(I.three);
  const hint = !on && f >= ln(I.third);
  return (
    <RowWrap slot={slot}>
      <Num n={3} on={on} orange/>
      <div style={{flex: 1, minWidth: 0}}>
        {on ? <>
          <div style={{fontSize: 32, fontWeight: 700, color: C.ink, paddingTop: 6}}>Monthly spending fits base pay</div>
          <div style={{fontSize: 28, fontWeight: 600, color: GREY, marginTop: 2, opacity: all || f >= ln(I.never) ? 1 : 0}}>The bonus never enters the budget</div>
        </> : <div style={{fontSize: 32, fontWeight: 600, color: hint ? C.orange : SOFT, paddingTop: 6}}>{hint ? 'Starts months before the bonus' : 'Step 3'}</div>}
      </div>
    </RowWrap>
  );
};
// the dark strip: BEFORE ($500 a month over base pay, twelve months = the $6,000 on the cards), AFTER (cards stay at $0)
const Foot: React.FC<{f: number; all?: boolean}> = ({f, all}) => {
  const show = all || f >= ln(I.months);
  if (!show) return null;
  const p = all ? 1 : sp(f, ln(I.months), soft);
  const lit = all ? 12 : Math.max(0, Math.min(12, Math.floor(interpolate(f, [ln(I.year), ln(I.sixAgain)], [0, 12], CL))));
  const total = all || f >= ln(I.sixAgain);
  const after = all || f >= ln(I.three);
  return (
    <div style={{marginTop: 8, padding: '16px 22px 18px', borderRadius: 20, background: C.ink, color: WHITE, opacity: Math.min(p * 1.6, 1), display: 'flex', gap: 20}}>
      <div style={{flex: 1.25, whiteSpace: 'nowrap'}}>
        <div style={{fontSize: 26, fontWeight: 600, color: DARK_SUB}}>Before: $500 a month over base pay</div>
        <div style={{display: 'flex', gap: 5, marginTop: 10}}>
          {Array.from({length: 12}).map((_, i) => <div key={i} style={{width: 26, height: 26, borderRadius: 6, background: i < lit ? '#FF8A5C' : DARK_LINE}}/>)}
        </div>
        <div style={{fontSize: 30, fontWeight: 700, marginTop: 8, color: total ? '#FF8A5C' : DARK_SUB}}>{total ? '12 months: $6,000 on the cards' : 'twelve months…'}</div>
      </div>
      {after && <div style={{flex: 0.75, paddingLeft: 20, borderLeft: `2px solid ${DARK_LINE}`, opacity: all ? 1 : Math.min(sp(f, ln(I.three), bounce) * 1.6, 1)}}>
        <div style={{fontSize: 26, fontWeight: 600, color: DARK_SUB}}>After step 3</div>
        <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.15}}>$0</div>
        <div style={{fontSize: 24, fontWeight: 600, color: DARK_SUB, whiteSpace: 'normal'}}>a month over base pay</div>
      </div>}
    </div>
  );
};
const Card: React.FC<{f: number; all?: boolean; slots?: number[]}> = ({f, all, slots = [1, 1, 1]}) => (
  <Box w={CW} style={{padding: '20px 30px 18px'}}>
    <div style={{fontSize: 44, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>The Bonus Protection Plan</div>
    <div style={{fontSize: 28, fontWeight: 600, color: GREY, marginBottom: 2}}>{all ? '$20,000 bonus after tax · try it with yours' : '$20,000 bonus, after tax'}</div>
    <Step1 f={f} all={all} slot={slots[0]}/>
    <Step2 f={f} all={all} slot={slots[1]}/>
    <Step3 f={f} all={all} slot={slots[2]}/>
    <Foot f={f} all={all}/>
  </Box>
);

const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2].map(i => sp(f, S2 + 6 + i * 4, soft));
  const her: Mood = f >= ln(I.three) ? 'happy' : f >= ln(I.notYet) ? 'worried' : f >= ln(I.easy) ? 'happy' : f >= ln(I.clears) ? 'happy' : 'neutral';
  const changed = f >= ln(I.three) ? ln(I.three) : f >= ln(I.notYet) ? ln(I.notYet) : f >= ln(I.easy) ? ln(I.easy) : f >= ln(I.clears) ? ln(I.clears) : S2;
  const easy = f >= ln(I.easy) && f < ln(I.notYet);
  const notYet = f >= ln(I.notYet) && f < ln(I.months) - 2;
  return (
    <AbsoluteFill>
      <Label30/>
      <At y={612}><Card f={f} slots={slots}/></At>
      {easy && <Say p={sp(f, ln(I.easy), bounce)} who="her" text="Maya: “Easy.”" y={1330} size={36}/>}
      {notYet && <Say p={sp(f, ln(I.notYet), bounce)} who="him" text="Sister: “Not yet.”" y={1330} size={36}/>}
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
      <Box w={CW} style={{padding: '18px 26px 20px'}}>
        <Cap t="Share"/>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 12, padding: '14px 18px', borderRadius: 22, background: ROW}}>
          <div style={{width: 64, height: 64, flexShrink: 0, borderRadius: 32, background: C.ink, color: WHITE, fontSize: 26, fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center'}}>J</div>
          <div style={{flex: 1, minWidth: 0}}><div style={{fontSize: 30, fontWeight: 800, lineHeight: 1.15}}>Jordan · bonus already spent</div>
            <div style={{fontSize: 26, fontWeight: 700, color: GREY, lineHeight: 1.2}}>“This is us. Step 1 before Friday?”</div></div>
          <div style={{flexShrink: 0, background: sent ? C.ink : C.orange, color: WHITE, fontSize: 30, fontWeight: 800, borderRadius: 999, padding: '14px 28px',
            transform: `scale(${1 - 0.08 * press})`}}>{sent ? 'Sent' : 'Send'}</div>
        </div>
      </Box>
      <Tap x={CW - 26 - 18 - 60} y={18 + 34 + 12 + 46} at={TAP}/>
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
      <MiniShare top={1385}/>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', ln(I.may), 0.3], ['pop', ln(I.aug), 0.3], ['whoosh', ln(I.friday), 0.3], ['thud', ln(I.six), 0.4], ['pop', ln(I.sis), 0.35],
  ['pop', ln(I.mine), 0.35], ['whoosh', S2, 0.35], ['pop', ln(I.third), 0.3], ['pop', ln(I.ten), 0.35], ['pop', ln(I.debt), 0.35],
  ['thud', ln(I.clears), 0.4], ['pop', ln(I.four), 0.35], ['pop', ln(I.two), 0.35], ['pop', ln(I.easy), 0.3], ['pop', ln(I.notYet), 0.35],
  ['thud', ln(I.sixAgain), 0.45], ['pop', ln(I.three), 0.4], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C14BonusTwice: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={SHEET} keep><Build/></Scene>
    <Scene from={SHEET} to={END_C14} last cut><EndScene/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c14b.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the result, inside y 300-1600
export const C14BonusTwiceCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 62, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>“I'll pay it off</div>
      <div>with the <span style={{color: C.orange}}>bonus</span>.”</div>
    </div>
    <Say p={1} who="him" text="Sister: “So you're spending it twice.”" y={480} size={40}/>
    <One who="her" mood="worried" y={640} h={500}/>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1170}}>
      <Box w={CW} style={{padding: '22px 30px 22px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <div style={{fontSize: 38, fontWeight: 800, letterSpacing: -0.8}}>$20,000 bonus</div>
          <div style={{fontSize: 26, fontWeight: 700, color: GREY}}>after tax · illustrative</div>
        </div>
        <div style={{position: 'relative', width: CW - 60, height: 30, borderRadius: 10, background: C.ink, overflow: 'hidden', marginTop: 12}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 0.3 * (CW - 60), background: C.orange}}/></div>
        <div style={{fontSize: 34, fontWeight: 800, color: C.orange, marginTop: 10}}>$6,000 already owed to the cards</div>
        <div style={{fontSize: 30, fontWeight: 700, color: C.ink, marginTop: 4}}>3 steps: $10,000 to goals, $4,000 guilt-free, cards stay clear</div>
      </Box>
    </div>
  </AbsoluteFill>
);
