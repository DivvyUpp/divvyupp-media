// Artifact Reel 2026-12-12-c23-shared-number (content-playbook concept 23, "Two responsible spenders overspend
// together", calc; illustrative). Couples pillar, so it opens on the two of them. One $70 budget for the week; each
// phone shows only its owner's purchases, so he sees $70 and spends $40, she sees $70 and spends $60. Sunday the card
// shows $100 spent: $30 over. The Shared Spending Rule as written in the playbook (re-checked 2026-12-12):
//   1 one shared allowance ($70 for the week)   2 both partners see it   3 every purchase updates both views
// Rehook: if neither sees the other's purchases, two people each seeing $70 treat it like $140 (2 x $70).
// With rule 3: his $40 shows on her phone, $70 - $40 = $30 left; she puts $30 back: $70 spent, $0 over.
// All bars are true scale. No equations on screen.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Cap, Frost, Headline, Tap} from './reelkit';
import wordsJson from './words_c23s.json';
import {makeWords, makeHL, clock, Scene, At, CW, WHITE, GREY, ROW, SOFT, DIV, DARK_SUB, DARK_LINE, Say, One,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word, Mood} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_c23s.json (take 1)
const W = makeWords(RAW, [[2, 2, '$40'], [7, 7, '$60'], [14, 14, '$70'], [23, 23, '$30'], [28, 28, '$40!”'], [32, 32, '$60!”'],
  [84, 84, '$70'], [86, 86, '$140.'], [100, 100, '$40'], [104, 104, '$30'], [108, 108, '$30']]);
const GROUPS: [number, number][] = (() => {
  const g: [number, number][] = []; let a = 0;
  const endQ = (w: string) => /[.?!]["”]?$/.test(w), commaQ = (w: string) => /[,:]["”]?$/.test(w);
  const left = (i: number) => { let n = 0; for (let j = i + 1; j < W.length; j++) { n++; if (endQ(W[j].w)) break; } return n; };
  W.forEach((w, i) => {
    const n = i - a + 1;
    if (i === W.length - 1 || endQ(w.w) || (commaQ(w.w) && n >= 3 && left(i) >= 3) || (n >= 8 && left(i) >= 3)) { g.push([a, i]); a = i + 1; }
  });
  return g;
})();
const HL = makeHL(W, ['$40', 'takeout.', '$60', 'market.', 'checked', 'first:', '$70', 'why', '$30', 'over?', '$40!”', '$60!”', 'both',
  'right.', 'three', 'rules', 'together,', 'permission.', 'third', 'same', 'day.', 'One:', 'shared', 'allowance,', 'Two:', 'see', 'did.',
  'neither', 'other\'s', 'treat', '$140.', 'Three:', 'every', 'updates', 'views,', 'check', 'pay.', 'phone:', 'left.', 'back.', 'fight.', 'One', 'number.', 'Send']);
const {at, ln, end} = clock(RAW);
// word indices (words_c23s.json)
const I = {forty: 2, sixty: 7, checked: 11, seventy: 14, so: 19, thirty: 23, i40: 25, i60: 29, right: 33, here: 36, third: 50,
  one: 60, not: 64, two: 68, both: 69, did: 73, seventy2: 84, onefourty: 86, three: 87, views: 92, check: 95, forty2: 100, hits: 101,
  left30: 104, puts: 107, back: 109, fight: 110, send: 117, last: 124};
const S2 = at(I.here) - 6;
const SHEET = ln(I.send);
const TAP = at(I.last) + 6;
export const END_C23 = Math.max(end, TAP + 60);

const BUDGET = 70;
const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
const pop = (f: number, t: number) => (f >= t ? sp(f, t, bounce) : 0);
const tick = (f: number, t: number, a: number, b: number) => Math.round(interpolate(f, [t, t + 8], [a, b], {...CL, easing: ease}));
const Label: React.FC = () => <>
  <div style={{position: 'absolute', left: GRID.l, top: 572, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>ILLUSTRATIVE EXAMPLE</div>
  <div style={{position: 'absolute', right: 1080 - GRID.r, top: 574, fontFamily, fontSize: 28, fontWeight: 800, color: SOFT, letterSpacing: 0.2}}>DivvyUpp</div>
</>;
const Chip: React.FC<{p: number; t: React.ReactNode; dark?: boolean; size?: number}> = ({p, t, dark, size = 26}) => (
  <span style={{display: 'inline-block', fontSize: size, fontWeight: 800, color: WHITE, background: dark ? C.ink : C.orange, borderRadius: 999, padding: '6px 16px', whiteSpace: 'nowrap',
    opacity: p > 0 ? Math.min(p * 1.6, 1) : 0, transform: `scale(${0.7 + 0.3 * Math.min(p, 1.08)})`, transformOrigin: 'left center'}}>{t}</span>
);

// ---------------- a phone's budget view: what's left this week, and the purchases this phone can see ----------------
type Buy = {who: string; what: string; amt: number; t: number};
const Phone: React.FC<{f: number; owner: string; left: number; buys: Buy[]; w: number; ping?: number; hot?: boolean; big?: number; note?: string; label?: string; showAt?: number}> =
  ({f, owner, left, buys, w, ping = -999, hot, big = 92, note, label = 'Budget · left this week', showAt = -999}) => {
  const pulse = f >= ping ? interpolate(f, [ping, ping + 6, ping + 16], [0, 1, 0], CL) : 0;
  return (
    <Box w={w} style={{padding: '18px 24px 20px', border: `4px solid ${pulse > 0 ? C.ink : 'transparent'}`}}>
      <Cap t={owner}/>
      <div style={{fontSize: 28, fontWeight: 600, color: GREY, marginTop: 6}}>{label}</div>
      <div style={{fontSize: big, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1.05, color: f >= showAt ? (hot ? C.orange : C.ink) : C.muted, transform: `scale(${f >= showAt ? 0.9 + 0.1 * Math.min(pop(f, showAt), 1.05) : 1})`, transformOrigin: 'left center'}}>{f >= showAt ? usd(left) : '$ ?'}</div>
      <div style={{marginTop: 8, minHeight: 56, display: 'flex', flexDirection: 'column', gap: 8}}>
        {buys.filter(b => f >= b.t).map(b => {
          const p = pop(f, b.t);
          return <div key={b.who + b.what} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '8px 14px', borderRadius: 14, background: ROW,
            opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 20}px)`}}>
            <span style={{fontSize: 27, fontWeight: 700, color: GREY, whiteSpace: 'nowrap'}}>{b.who} · {b.what}</span>
            <span style={{fontSize: 32, fontWeight: 800, color: C.orange, whiteSpace: 'nowrap'}}>−{usd(b.amt)}</span>
          </div>;
        })}
        {note && <div style={{fontSize: 26, fontWeight: 700, color: GREY}}>{note}</div>}
      </div>
    </Box>
  );
};

// ---------------- hook: two phones, each $70; each sees only its own purchase; Sunday the card says $30 over ----------------
const COLW = (CW - 24) / 2;
// each phone: what it showed when its owner checked before paying, and the purchase made from it
const Phones: React.FC<{f: number}> = ({f}) => (
  <div style={{display: 'flex', gap: 24}}>
    <Phone f={f} owner="His phone" label="Left when he checked" left={BUDGET} w={COLW} ping={ln(I.checked)} showAt={ln(I.seventy)} buys={[{who: 'He paid', what: 'takeout', amt: 40, t: ln(I.forty)}]}/>
    <Phone f={f} owner="Her phone" label="Left when she checked" left={BUDGET} w={COLW} ping={ln(I.checked) + 4} showAt={ln(I.seventy)} buys={[{who: 'She paid', what: 'market', amt: 60, t: ln(I.sixty)}]}/>
  </div>
);
// the card statement: both purchases on one list, a true-scale bar against the $70 line
const Statement: React.FC<{f: number}> = ({f}) => {
  const BW = CW - 56;
  const fill = interpolate(f, [ln(I.so) + 4, ln(I.thirty)], [0, 1], {...CL, easing: ease});
  const over = f >= ln(I.thirty);
  const rows: [string, number][] = [['Him · takeout', 40], ['Her · market', 60]];
  const scale = BW / 100;   // $100 spans the bar
  return (
    <Box w={CW} style={{padding: '20px 28px 22px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <Cap t="Shared card · this week"/><span style={{fontSize: 26, fontWeight: 700, color: GREY}}>budget $70 a week</span>
      </div>
      {rows.map(([l, v], i) => (
        <div key={l} style={{display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: i ? `2px solid ${DIV}` : 'none', marginTop: i ? 0 : 8}}>
          <span style={{fontSize: 34, fontWeight: 700, color: C.ink}}>{l}</span><span style={{fontSize: 36, fontWeight: 800, color: C.ink}}>−{usd(v)}</span>
        </div>))}
      <div style={{position: 'relative', width: BW, height: 40, borderRadius: 12, background: ROW, marginTop: 12}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.min(fill * 100, 70) * scale, background: C.ink, borderRadius: '12px 0 0 12px'}}/>
        {fill * 100 > 70 && <div style={{position: 'absolute', left: 70 * scale, top: 0, bottom: 0, width: (fill * 100 - 70) * scale, background: C.orange, borderRadius: '0 12px 12px 0'}}/>}
        <div style={{position: 'absolute', left: 70 * scale - 2, top: -10, bottom: -10, width: 4, background: C.ink}}/>
      </div>
      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, minHeight: 50, alignItems: 'center'}}>
        <span style={{fontSize: 34, fontWeight: 800, color: C.ink}}>Spent {usd(Math.round(fill * 100))}</span>
        {over && <Chip p={pop(f, ln(I.thirty))} t="$30 over" size={36}/>}
      </div>
    </Box>
  );
};
// frame 0's stakes: the week's shared card, total still unknown
const Ghost: React.FC = () => (
  <Box w={CW} style={{padding: '16px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: `3px dashed ${C.muted}`, boxShadow: 'none', background: 'rgba(255,255,255,0.6)'}}>
    <div><Cap t="Shared card · this week"/><div style={{fontSize: 30, fontWeight: 700, color: GREY}}>Budget $70 a week</div></div>
    <div style={{fontSize: 56, fontWeight: 800, color: C.orange, letterSpacing: -1}}>Spent $?</div>
  </Box>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const sunday = f >= ln(I.so);
  const sP = sunday ? sp(f, ln(I.so), soft) : 0;
  const him: Mood = f >= ln(I.right) ? 'confused' : f >= ln(I.i40) ? 'frustrated' : f >= ln(I.so) ? 'confused' : 'happy';
  const her: Mood = f >= ln(I.right) ? 'confused' : f >= ln(I.i60) ? 'frustrated' : f >= ln(I.so) ? 'confused' : f >= ln(I.sixty) ? 'happy' : 'neutral';
  const changed = [ln(I.right), ln(I.i60), ln(I.i40), ln(I.so), ln(I.sixty)].find(t => f >= t) ?? 0;
  return (
    <AbsoluteFill>
      <Label/>
      {(!sunday || sP < 0.5) && <At y={630} p={1 - sP * 2}><Float amp={4} period={80}><Phones f={f}/></Float></At>}
      {(!sunday || sP < 0.5) && <At y={950} p={1 - sP * 2}><Ghost/></At>}
      {sunday && <At y={630} p={sP}><Statement f={f}/></At>}
      {f >= ln(I.i40) && <Say p={sp(f, ln(I.i40), bounce)} who="him" text="“I only spent $40!”" y={1085} size={36}/>}
      {f >= ln(I.i60) && <Say p={sp(f, ln(I.i60), bounce)} who="her" text="“I only spent $60!”" y={1085} size={36}/>}
      <div style={{position: 'absolute', left: 540 - 40 - 450 * 600 / 810, top: 1215}}><One who="him" mood={him} y={0} h={450} x={0} changedAt={changed}/></div>
      <div style={{position: 'absolute', left: 540 + 40, top: 1215}}><One who="her" mood={her} y={0} h={450} x={0} changedAt={changed}/></div>
    </AbsoluteFill>
  );
};

// ---------------- the card: The Shared Spending Rule ----------------
const Num: React.FC<{n: number; on: boolean; orange?: boolean}> = ({n, on, orange}) => (
  <div style={{width: 50, height: 50, borderRadius: 25, flexShrink: 0, marginTop: 2, background: on ? (orange ? C.orange : C.ink) : WHITE, color: on ? WHITE : SOFT,
    border: on ? 'none' : `2px solid ${C.muted}`, boxSizing: 'border-box', fontSize: 26, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
);
const RuleRow: React.FC<{n: number; on: boolean; title: string; sub?: string; subOn?: boolean; ph: string; hint?: string; first?: boolean; slot: number; orange?: boolean; p: number}> =
  ({n, on, title, sub, subOn, ph, hint, first, slot, orange, p}) => (
  <div style={{display: 'flex', gap: 20, padding: '14px 0', minHeight: 104, boxSizing: 'border-box', borderTop: first ? 'none' : `2px solid ${DIV}`,
    opacity: Math.min(slot, 1), transform: `translateX(${(1 - Math.min(slot, 1)) * 50}px)`}}>
    <Num n={n} on={on} orange={orange}/>
    <div style={{flex: 1, minWidth: 0, transform: on ? `scale(${0.96 + 0.04 * Math.min(p, 1)})` : undefined, transformOrigin: 'left center'}}>
      {on ? <>
        <div style={{fontSize: 36, fontWeight: 800, color: C.ink, letterSpacing: -0.5, paddingTop: 4, lineHeight: 1.15}}>{title}</div>
        {sub && <div style={{fontSize: 29, fontWeight: 600, color: orange ? C.orange : GREY, marginTop: 4, lineHeight: 1.2, opacity: subOn ? 1 : 0}}>{sub}</div>}
      </> : <div style={{fontSize: 34, fontWeight: 600, color: hint ? C.orange : SOFT, paddingTop: 6}}>{hint ?? ph}</div>}
    </div>
  </div>
);
const Rules: React.FC<{f: number; all?: boolean; slots?: number[]}> = ({f, all, slots = [1, 1, 1]}) => {
  const on = (i: number) => all || f >= ln(i);
  return (
    <Box w={CW} style={{padding: '20px 30px 12px'}}>
      <div style={{fontSize: 48, fontWeight: 800, color: C.ink, letterSpacing: -1.2}}>The Shared Spending Rule</div>
      <div style={{fontSize: 28, fontWeight: 600, color: GREY, marginBottom: 4}}>Stay on budget together, no texting for permission</div>
      <RuleRow n={1} first on={on(I.one)} p={pop(f, ln(I.one))} slot={slots[0]} ph="Rule 1" title="One shared allowance" sub="$70 for the week, not his and hers" subOn={on(I.not)}/>
      <RuleRow n={2} on={on(I.two)} p={pop(f, ln(I.two))} slot={slots[1]} ph="Rule 2" title="Both partners see it" sub="The same number on both phones" subOn={on(I.both)}/>
      <RuleRow n={3} on={on(I.three)} p={pop(f, ln(I.three))} slot={slots[2]} ph="Rule 3" orange hint={!all && f >= ln(I.third) && f < ln(I.three) ? 'Rule 3 · when you both spend the same day' : undefined}
        title="Every purchase updates both views" sub="Check the number before you pay (shared note, alerts on both phones, any shared tracker)" subOn={on(I.check)}/>
    </Box>
  );
};

// rehook: two people each seeing $70 spend like it's $140; true scale against the real $70
const Heads: React.FC<{f: number}> = ({f}) => {
  const BW = CW - 48 - 210 - 32 - 120;
  const s = BW / 140;
  const a = interpolate(f, [ln(I.seventy2), ln(I.seventy2) + 10], [0, 1], {...CL, easing: ease});
  const b = interpolate(f, [ln(I.onefourty) - 4, ln(I.onefourty) + 8], [0, 1], {...CL, easing: ease});
  const row = (label: string, children: React.ReactNode, val: string, vO: number, orange?: boolean) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
      <div style={{width: 210, fontSize: 28, fontWeight: 700, color: DARK_SUB, lineHeight: 1.15}}>{label}</div>
      <div style={{width: BW, height: 40, position: 'relative'}}>{children}</div>
      <div style={{width: 120, textAlign: 'right', whiteSpace: 'nowrap', fontSize: 38, fontWeight: 800, color: orange ? '#FF8A5C' : WHITE, opacity: vO}}>{val}</div>
    </div>
  );
  return (
    <div style={{padding: '18px 24px 22px', borderRadius: 24, background: C.ink, color: WHITE}}>
      <div style={{fontSize: 30, fontWeight: 700}}>Each sees $70, not the other's purchases</div>
      {row('Real budget', <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 70 * s * a, background: WHITE, borderRadius: 10}}/>, '$70', a)}
      {row('Treated like', <>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 70 * s * a, background: WHITE, borderRadius: '10px 0 0 10px'}}/>
        <div style={{position: 'absolute', left: 70 * s, top: 0, bottom: 0, width: 70 * s * b, background: C.orange, borderRadius: '0 10px 10px 0'}}/>
      </>, '$140', b, true)}
      <div style={{fontSize: 26, fontWeight: 600, color: DARK_SUB, marginTop: 12, opacity: b}}>His $70 view and her $70 view</div>
    </div>
  );
};
// rule 3 in action: both phones show his $40; she puts $30 back
const Synced: React.FC<{f: number}> = ({f}) => {
  const hits = ln(I.hits);
  const left = f < ln(I.forty2) ? BUDGET : f < ln(I.back) ? tick(f, ln(I.forty2), BUDGET, 30) : tick(f, ln(I.back), 30, 0);
  const buys: Buy[] = [{who: 'Him', what: 'takeout', amt: 40, t: ln(I.forty2)}, {who: 'Her', what: 'market', amt: 30, t: ln(I.back)}];
  const herBuys: Buy[] = [{who: 'Him', what: 'takeout', amt: 40, t: hits}, {who: 'Her', what: 'market', amt: 30, t: ln(I.back)}];
  const herLeft = f < hits ? BUDGET : f < ln(I.back) ? tick(f, hits, BUDGET, 30) : tick(f, ln(I.back), 30, 0);
  return (
    <div style={{display: 'flex', gap: 24}}>
      <Phone f={f} owner="His phone" left={left} w={COLW} buys={buys} big={72}/>
      <Phone f={f} owner="Her phone" left={herLeft} w={COLW} buys={herBuys} big={72} ping={hits}
/>
    </div>
  );
};
// the result strip: without rule 3 vs with it
const Result: React.FC<{p: number}> = ({p}) => (
  <div style={{padding: '18px 24px 20px', borderRadius: 24, background: C.ink, color: WHITE, opacity: Math.min(p * 1.6, 1), display: 'flex', gap: 20}}>
    <div style={{flex: 1}}>
      <div style={{fontSize: 27, fontWeight: 600, color: DARK_SUB}}>Without rule 3: both saw $70</div>
      <div style={{fontSize: 30, fontWeight: 700, marginTop: 4}}>Him $40, her $60</div>
      <div style={{fontSize: 44, fontWeight: 800, color: '#FF8A5C', lineHeight: 1.15}}>$30 over</div>
    </div>
    <div style={{flex: 1, paddingLeft: 20, borderLeft: `2px solid ${DARK_LINE}`}}>
      <div style={{fontSize: 27, fontWeight: 600, color: DARK_SUB}}>With rule 3: she saw $30 left</div>
      <div style={{fontSize: 30, fontWeight: 700, marginTop: 4}}>Him $40, her $30</div>
      <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1.15}}>$0 over</div>
    </div>
  </div>
);
const Under: React.FC<{y: number; p: number; children: React.ReactNode}> = ({y, p, children}) => (
  <div style={{position: 'absolute', left: GRID.l, width: CW, top: y, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)`}}>{children}</div>
);
const UY = 1268;

const Build: React.FC = () => {
  const f = useCurrentFrame();
  const slots = [0, 1, 2].map(i => sp(f, S2 + 6 + i * 4, soft));
  const heads = f >= ln(I.did) && f < ln(I.three);
  const synced = f >= ln(I.three) && f < ln(I.fight);
  const result = f >= ln(I.fight);
  const pair = f < ln(I.did);
  const mood: Mood = f >= ln(I.two) ? 'happy' : f >= ln(I.one) ? 'neutral' : 'confused';
  return (
    <AbsoluteFill>
      <Label/>
      <At y={612}><Rules f={f} slots={slots}/></At>
      {pair && <>
        <div style={{position: 'absolute', left: 540 - 30 - 360 * 600 / 810, top: UY}}><One who="him" mood={mood} y={0} h={360} x={0} changedAt={ln(I.two)}/></div>
        <div style={{position: 'absolute', left: 540 + 30, top: UY}}><One who="her" mood={mood} y={0} h={360} x={0} changedAt={ln(I.two)}/></div>
      </>}
      {heads && <Under y={UY} p={sp(f, ln(I.did), soft)}><Heads f={f}/></Under>}
      {synced && <Under y={UY} p={sp(f, ln(I.three), soft)}><Synced f={f}/></Under>}
      {result && <Under y={UY} p={sp(f, ln(I.fight), soft)}><Result p={1}/></Under>}
    </AbsoluteFill>
  );
};

// a compact share sheet in the strip's place; it slides away after Send and the finished card holds
const MiniShare: React.FC<{top: number}> = ({top}) => {
  const f = useCurrentFrame();
  const sheet = sp(f, SHEET, soft);
  const away = interpolate(f, [TAP + 12, TAP + 24], [0, 1], {...CL, easing: ease});
  const press = interpolate(f, [TAP - 2, TAP, TAP + 5], [0, 1, 0], CL);
  const sent = f >= TAP + 3;
  if (away >= 1) return null;
  return (
    <div style={{position: 'absolute', left: GRID.l, top, opacity: Math.min(sheet * 1.4, 1) * (1 - away), transform: `translateY(${(1 - Math.min(sheet, 1)) * 160 + away * 120}px)`}}>
      <Box w={CW} style={{padding: '14px 20px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '12px 18px', borderRadius: 22, background: ROW}}>
          <div style={{width: 64, height: 64, flexShrink: 0, borderRadius: 32, background: C.ink, color: WHITE, fontSize: 26, fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center'}}>S</div>
          <div style={{flex: 1, minWidth: 0}}><div style={{fontSize: 30, fontWeight: 800, lineHeight: 1.15}}>Sam · our $70</div>
            <div style={{fontSize: 26, fontWeight: 700, color: GREY, lineHeight: 1.2}}>“Rule 3 before Saturday?”</div></div>
          <div style={{flexShrink: 0, background: sent ? C.ink : C.orange, color: WHITE, fontSize: 30, fontWeight: 800, borderRadius: 999, padding: '14px 28px',
            transform: `scale(${1 - 0.08 * press})`}}>{sent ? 'Sent' : 'Send'}</div>
        </div>
      </Box>
      <Tap x={CW - 20 - 18 - 60} y={14 + 12 + 40} at={TAP}/>
    </div>
  );
};
const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Label/>
      <At y={612}><Rules f={99999} all/></At>
      <Under y={UY} p={1}><Result p={1}/></Under>
      <MiniShare top={UY + 182}/>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', ln(I.forty), 0.35], ['pop', ln(I.sixty), 0.35], ['pop', ln(I.checked), 0.3], ['whoosh', ln(I.so), 0.3], ['thud', ln(I.thirty), 0.45],
  ['pop', ln(I.i40), 0.3], ['pop', ln(I.i60), 0.3], ['whoosh', S2, 0.35], ['pop', ln(I.third), 0.3], ['pop', ln(I.one), 0.35], ['pop', ln(I.two), 0.35],
  ['whoosh', ln(I.did), 0.3], ['thud', ln(I.onefourty), 0.45], ['pop', ln(I.three), 0.4], ['pop', ln(I.hits), 0.35], ['pop', ln(I.back), 0.35],
  ['pop', ln(I.fight), 0.35], ['whoosh', SHEET, 0.35], ['pop', TAP, 0.45],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const C23SharedNumber: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={SHEET} keep><Build/></Scene>
    <Scene from={SHEET} to={END_C23} last cut><EndScene/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('c23s.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the rule, inside y 300-1600
export const C23SharedNumberCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontWeight: 800, fontSize: 64, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>He spent <span style={{color: C.orange}}>$40</span>. She spent <span style={{color: C.orange}}>$60</span>.</div>
      <div>Both saw $70 left.</div>
    </div>
    <div style={{position: 'absolute', left: 540 - 30 - 430 * 600 / 810, top: 500}}><One who="him" mood="frustrated" y={0} h={430} x={0}/></div>
    <div style={{position: 'absolute', left: 540 + 30, top: 500}}><One who="her" mood="frustrated" y={0} h={430} x={0}/></div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 960}}>
      <Box w={CW} style={{padding: '22px 30px 22px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -0.8}}>The Shared Spending Rule</div>
        </div>
        <div style={{fontSize: 26, fontWeight: 700, color: GREY, marginTop: 2}}>$70 a week · illustrative</div>
        {['One shared allowance', 'Both partners see it', 'Every purchase updates both views'].map((t, i) => (
          <div key={t} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
            <div style={{width: 46, height: 46, borderRadius: 23, background: i === 2 ? C.orange : C.ink, color: WHITE, fontSize: 24, fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{i + 1}</div>
            <div style={{fontSize: 34, fontWeight: 700}}>{t}</div>
          </div>))}
        <div style={{marginTop: 18, padding: '12px 18px', borderRadius: 16, background: C.ink, color: WHITE, fontSize: 30, fontWeight: 700}}>
          <div>Without rule 3: <span style={{color: '#FF8A5C'}}>$30 over</span></div>
          <div style={{fontSize: 26, fontWeight: 600, color: DARK_SUB, marginTop: 2}}>With it, she sees $30 left and spends $30: $0 over</div></div>
      </Box>
    </div>
  </AbsoluteFill>
);
