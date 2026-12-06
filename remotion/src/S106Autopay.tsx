// Reel S106 (2026-12-06-s106-autopay): Study Reel from study-bank S106.
// Guttman-Kenney, Adams, Hunt, Laibson, Stewart & Leary, "The Semblance of Success in Nudging Consumers to Pay Down
// Credit Card Debt", AEJ: Economic Policy 17(4) 2025 (NBER w31926). Field RCT, one UK card lender, 40,708 new cards.
// Treated cards' autopay screen had no "pay the minimum" option. Autopaying the minimum: 36.9% -> 9.6%.
// Card debt did not fall after seven payment cycles: people picked amounts just above the minimum.
// The couple is our story; no invented dollar figures. The move (full statement balance) is our tip, not the study.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Tap} from './reelkit';
import wordsJson from './words_s106.json';
import {makeWords, makeLines, makeHL, clock, Pair, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const RAW = wordsJson as Word[];
// [first word, last word, shown as]; checked against words_s106.json (v2 take)
const W = makeWords(RAW, [[25, 26, '40,000+']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['forever.', 'minimum.', 'removed', 'less?', '40,000+', 'third', 'ten.', 'too?', 'No.', 'same.', 'above', 'button,"',
  'both', 'full', 'balance.', 'partner.']);
const {at, ln, end} = clock(RAW);
export const END_S106 = end;
const S2 = at(19) - 6, S3 = at(25) - 6, S4 = at(41) - 6, S5 = at(64) - 6, S6 = at(72) - 6, S7 = at(81) - 6, LOOP = END_S106 - 12;
const COL = (CW - 30) / 2;

// ---------------- an autopay settings card (one person's phone screen) ----------------
type Opt = {t: string; on?: boolean; gone?: boolean};
const Autopay: React.FC<{who: string; opts: Opt[]; w: number; p?: number; hot?: boolean}> = ({who, opts, w, p = 1, hot}) => (
  <div style={{opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 50}px) scale(${0.9 + 0.1 * Math.min(p, 1.05)})`}}>
    <Box w={w} style={{padding: '22px 24px 16px'}}>
      <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>{who}</div>
      <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -0.8, color: C.ink, marginBottom: 8}}>Autopay</div>
      {opts.map((o, i) => (
        <div key={o.t} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '12px 0', borderTop: `2px solid ${DIV}`, opacity: o.gone ? 0.55 : 1}}>
          <div style={{width: 34, height: 34, borderRadius: 17, flexShrink: 0, boxSizing: 'border-box', border: o.on ? 'none' : `3px solid ${o.gone ? SOFT : C.muted}`,
            background: o.on ? (hot ? C.orange : C.ink) : WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            {o.on && <div style={{width: 12, height: 12, borderRadius: 6, background: WHITE}}/>}</div>
          <div style={{fontSize: 31, fontWeight: o.on ? 800 : 600, color: o.gone ? SOFT : C.ink, textDecoration: o.gone ? 'line-through' : 'none', lineHeight: 1.15}}>{o.t}</div>
        </div>))}
    </Box>
  </div>
);
const HIS: Opt[] = [{t: 'Minimum payment', on: true}, {t: 'Full balance'}, {t: 'Fixed amount'}];
const HERS: Opt[] = [{t: 'Minimum payment', gone: true}, {t: 'Full balance'}, {t: 'Fixed amount', on: true}];

// ---------------- scene 1 (and the loop frame): his card autopays the minimum; her bank removed that option ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const his = sp(f, -8, bounce), hers = sp(f, -4, bounce), test = sp(f, ln(16), bounce), bill = sp(f, ln(9), bounce);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 640, left: GRID.l, width: CW, display: 'flex', gap: 30}}>
        <Autopay who="His card" opts={HIS} w={COL} p={his}/>
        <Autopay who="Her card" opts={HERS} w={COL} p={hers}/>
      </div>
      <div style={{position: 'absolute', top: 985, left: GRID.l, width: COL, display: 'flex', justifyContent: 'center'}}>
        <Tag p={bill} t="card bill: $ ?" size={32}/></div>
      <div style={{position: 'absolute', top: 985, left: GRID.l + COL + 30, width: COL, display: 'flex', justifyContent: 'center'}}>
        <Tag p={test} t="her bank's test" orange size={32}/></div>
      <Float amp={5} period={80}><Pair y={1110} h={500} him="neutral" her="happy" from={-6}/></Float>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: seven months later, who owes less? ----------------
const MONTHS = ['1', '2', '3', '4', '5', '6', '7'];
const Bal: React.FC<{who: string; p: number}> = ({who, p}) => (
  <div style={{flex: 1, background: WHITE, borderRadius: 26, padding: '20px 26px', boxShadow: '0 14px 34px rgba(60,30,10,0.13)', opacity: Math.min(p * 1.6, 1),
    transform: `scale(${0.85 + 0.15 * Math.min(p, 1.05)})`}}>
    <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{who}</div>
    <div style={{fontSize: 64, fontWeight: 800, color: C.ink, letterSpacing: -1.5}}>$ ?</div>
  </div>
);
const Later: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650}><Box w={CW} style={{padding: '24px 26px'}}>
        <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -0.8}}>Seven monthly payments later</div>
        <div style={{display: 'flex', gap: 14, marginTop: 18}}>
          {MONTHS.map((m, i) => {
            const p = interpolate(f, [S2 + 4 + i * 3, S2 + 10 + i * 3], [0, 1], CL);
            return <div key={m} style={{flex: 1, height: 70, borderRadius: 16, background: p > 0.5 ? C.ink : ROW, color: p > 0.5 ? WHITE : SOFT,
              fontSize: 32, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.9 + 0.1 * p})`}}>{m}</div>;
          })}
        </div>
      </Box></At>
      <div style={{position: 'absolute', top: 920, left: GRID.l, width: CW, display: 'flex', gap: 30}}>
        <Bal who="His balance" p={sp(f, ln(22), bounce)}/><Bal who="Her balance" p={sp(f, ln(22) + 4, bounce)}/>
      </div>
      <Pair y={1150} h={460} him="worried" her="happy" from={S2 + 4}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: the bank's test, 40,708 cards: minimum autopay 36.9% -> 9.6% (true scale) ----------------
const BarLine: React.FC<{label: string; text: string; v: number; p: number; hot?: boolean}> = ({label, text, v, p, hot}) => (
  <div style={{marginTop: 22}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16}}>
      <span style={{flex: 1, fontSize: 31, fontWeight: 600, color: GREY, lineHeight: 1.2}}>{label}</span>
      <span style={{whiteSpace: 'nowrap', fontSize: 54, fontWeight: 700, letterSpacing: -1, color: hot ? C.orange : C.ink, opacity: Math.min(p * 1.6, 1)}}>{text}</span>
    </div>
    <div style={{height: 38, marginTop: 8, borderRadius: 12, background: ROW, overflow: 'hidden'}}>
      <div style={{height: '100%', width: `${v * Math.min(p, 1)}%`, borderRadius: 10, background: hot ? C.orange : C.ink}}/>
    </div>
  </div>
);
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [ln(28), ln(30) + 6], [0, 1], {...CL, easing: ease}), b = interpolate(f, [ln(36), ln(40) + 4], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S3 + 2, soft)}><Box w={CW} style={{padding: '26px 28px 30px'}}>
        <div style={{fontSize: 42, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.15}}>Cards set to autopay the minimum</div>
        <div style={{fontSize: 31, fontWeight: 500, color: GREY, marginTop: 6}}>field trial · 40,708 new UK cards</div>
        <div style={{height: 2, background: DIV, margin: '18px 0 0'}}/>
        <BarLine label="Minimum option offered" text="36.9%" v={36.9} p={a}/>
        <BarLine label="Minimum option removed" text="9.6%" v={9.6} p={b} hot/>
      </Box></At>
      <Pair y={1250} h={370} him="worried" her="happy" from={S3 + 4}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: so the debt fell too? No. Those cards owed about the same; people typed just above the minimum ----------------
const Debt: React.FC = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [ln(43), ln(45) + 4], [0, 1], {...CL, easing: ease}), same = sp(f, ln(46), bounce), slider = sp(f, ln(53), soft);
  const mark = interpolate(f, [ln(56), ln(58) + 8], [0, 1], {...CL, easing: ease});
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S4 + 2, soft)}><Box w={CW} style={{padding: '24px 28px 26px'}}>
        <div style={{fontSize: 40, fontWeight: 800, letterSpacing: -0.8}}>Card debt after 7 payments</div>
        <div style={{display: 'flex', gap: 24, marginTop: 16}}>
          {['Minimum offered', 'Minimum removed'].map((t, i) => (
            <div key={t} style={{flex: 1}}>
              <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>{t}</div>
              <div style={{height: 110, marginTop: 8, borderRadius: 14, background: ROW, display: 'flex', alignItems: 'flex-end'}}>
                <div style={{width: '100%', height: `${100 * rise}%`, borderRadius: 14, background: i ? C.orange : C.ink}}/></div>
              <div style={{fontSize: 34, fontWeight: 800, color: i ? C.orange : C.ink, marginTop: 8, opacity: same > 0.05 ? Math.min(same * 1.6, 1) : rise}}>{same > 0.05 ? 'about the same' : 'did it fall?'}</div>
            </div>))}
        </div>
      </Box></At>
      <At y={1080} p={slider}><Box w={CW} style={{padding: '20px 28px 24px'}}>
        <div style={{fontSize: 31, fontWeight: 700, color: C.ink}}>What people typed in</div>
        <div style={{position: 'relative', height: 92, marginTop: 10}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 30, height: 14, borderRadius: 7, background: ROW}}/>
          <div style={{position: 'absolute', left: '20%', top: 14, width: 6, height: 46, marginLeft: -3, borderRadius: 3, background: GREY}}/>
          <div style={{position: 'absolute', left: '20%', top: 62, transform: 'translateX(-50%)', fontSize: 28, fontWeight: 700, color: GREY}}>minimum</div>
          <div style={{position: 'absolute', left: `${20 + 6 * mark}%`, top: 19, width: 36, height: 36, marginLeft: -18, borderRadius: 18, background: C.orange, opacity: Math.min(mark * 3, 1)}}/>
          <div style={{position: 'absolute', right: 0, top: 62, fontSize: 28, fontWeight: 700, color: GREY}}>full balance</div>
        </div>
      </Box></At>
      <Pair y={1340} h={300} him={f >= ln(46) ? 'confused' : 'worried'} her={f >= ln(61) ? 'confused' : 'happy'} from={S4 + 4} changedAt={ln(46)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: "So it was never the button," he says ----------------
const Button: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S5 + 2, soft)}><Box w={CW} style={{padding: '22px 28px'}}>
        <div style={{fontSize: 30, fontWeight: 600, color: GREY}}>Her card · autopay</div>
        <div style={{fontSize: 44, fontWeight: 800, letterSpacing: -0.8}}>Fixed amount: <span style={{color: C.orange}}>just above the minimum</span></div>
      </Box></At>
      <Say p={sp(f, ln(64) - 3, bounce)} who="him" text="“So it was never the button.”" y={920} size={48}/>
      <Float amp={5} period={80}><Pair y={1100} h={510} him="neutral" her="confused" from={S5 + 4}/></Float>
    </AbsoluteFill>
  );
};

// ---------------- scene 6: tonight they both set autopay to the full balance (our tip) ----------------
const Fix: React.FC = () => {
  const f = useCurrentFrame();
  const t1 = ln(74), t2 = ln(79), on1 = f >= t1 + 2, on2 = f >= t2 + 2;
  const his: Opt[] = [{t: 'Minimum payment', on: !on1}, {t: 'Full balance', on: on1}, {t: 'Fixed amount'}];
  const hers: Opt[] = [{t: 'Minimum payment', gone: true}, {t: 'Full balance', on: on2}, {t: 'Fixed amount', on: !on2}];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 640, left: GRID.l, width: CW, display: 'flex', gap: 30}}>
        <div style={{position: 'relative'}}><Autopay who="His card" opts={his} w={COL} p={sp(f, S6 + 2, soft)} hot/><Tap x={46} y={232} at={t1}/></div>
        <div style={{position: 'relative'}}><Autopay who="Her card" opts={hers} w={COL} p={sp(f, S6 + 5, soft)} hot/><Tap x={46} y={232} at={t2}/></div>
      </div>
      <Center y={1000}><Tag p={sp(f, ln(80), bounce)} t="Our tip, not the study" size={32}/></Center>
      <Pair y={1110} h={500} him={on1 ? 'happy' : 'neutral'} her={on2 ? 'happy' : 'neutral'} from={S6 + 4} changedAt={t2 + 2}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 7: send this to your partner ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  const cite = sp(f, S7 + 12);
  return (
    <AbsoluteFill>
      <ShareSheet start={S7 + 2} tap={ln(85) + 4} title="Autopay: minimum or full balance?" sub="set ours to the full balance" thumbTop="autopay" thumbBottom="full"
        who="Your partner" whoSub="check ours tonight" initials="US"/>
      <div style={{position: 'absolute', left: GRID.l, top: 1180, fontFamily, opacity: cite}}>
        <div style={{fontSize: 30, fontWeight: 800, color: C.grey}}>Guttman-Kenney, Adams, Hunt, Laibson,</div>
        <div style={{fontSize: 30, fontWeight: 800, color: C.grey}}>Stewart & Leary</div>
        <div style={{fontSize: 28, fontWeight: 700, color: C.grey, marginTop: 4}}>AEJ: Economic Policy, 2025</div>
        <div style={{display: 'inline-block', marginTop: 16, fontSize: 30, fontWeight: 800, background: '#fff', color: C.ink, borderRadius: 999, padding: '10px 24px',
          boxShadow: '0 6px 16px rgba(60,30,10,0.12)'}}>Full study in the caption</div>
      </div>
      <Pair y={1360} h={280} him="happy" her="happy" from={S7 + 8}/>
    </AbsoluteFill>
  );
};

const SFX: [string, number, number][] = ([
  ['pop', 2, 0.3], ['pop', ln(9), 0.3], ['pop', ln(16), 0.3],
  ['whoosh', S2, 0.45], ['pop', ln(22), 0.3],
  ['whoosh', S3, 0.45], ['pop', ln(28), 0.3], ['thud', ln(36), 0.4],
  ['whoosh', S4, 0.45], ['pop', ln(43), 0.3], ['thud', ln(46), 0.45], ['pop', ln(56), 0.3],
  ['whoosh', S5, 0.4], ['pop', ln(64), 0.35],
  ['whoosh', S6, 0.4], ['pop', ln(74), 0.4], ['pop', ln(79), 0.4],
  ['whoosh', S7, 0.4], ['pop', ln(85) + 4, 0.5],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S106Autopay: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3}><Later/></Scene>
    <Scene from={S3} to={S4}><Study/></Scene>
    <Scene from={S4} to={S5}><Debt/></Scene>
    <Scene from={S5} to={S6}><Button/></Scene>
    <Scene from={S6} to={S7}><Fix/></Scene>
    <Scene from={S7} to={LOOP}><End/></Scene>
    <Scene from={LOOP} to={END_S106} last><Hook/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Audio src={staticFile('s106.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

export const S106Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 64, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>His card autopays the minimum.</div><div>Hers <span style={{color: C.orange}}>can't</span>.</div>
    </div>
    <div style={{position: 'absolute', top: 470, width: '100%', textAlign: 'center', fontWeight: 700, fontSize: 44, color: GREY}}>Seven months later, who owes less?</div>
    <div style={{position: 'absolute', top: 600, left: GRID.l, width: CW, display: 'flex', gap: 30}}>
      <Autopay who="His card" opts={HIS} w={COL}/><Autopay who="Her card" opts={HERS} w={COL}/>
    </div>
    <Pair y={1060} h={500} him="neutral" her="happy"/>
  </AbsoluteFill>
);
