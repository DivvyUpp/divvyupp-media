// Study Reel S162 (2026-12-10-s162-good-mood). Source: Polman, E. (2025), "Do happy people shop more? A
// replication-extension field study on spending", Marketing Letters 36:1029-1040, doi 10.1007/s11002-025-09794-2
// (open access, full text read). 350 US undergraduates recruited, 339 picked up $10, 307 reported back a week later:
// the sample behind every result. General happiness (1-5) was rated before they knew about the money. Happier people
// spent more (beta = 0.200, 95% CI 0.090-0.310). The link depended on what was bought: positive for ordinary-to-
// indulgent purchases (rated 4.03+ of 7), negative for practical ones (2.34 or less), so on practical items the less
// happy spent more. Correlational; students; $10 stakes; self-reported.
// Sam and Alex are an illustrative example (their receipt items are illustrative, no prices: the paper reports no
// per-person amounts). The tip is ours, not the study's. No bars: there is no group-mean figure to draw to scale.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {Background} from './kit';
import {Box, Frost, Headline, ShareSheet, Cap} from './reelkit';
import wordsJson from './words_s162.json';
import {makeHL, clock, Pair, Say, Scene, Tag, Center, At, CW, WHITE, GREY, DIV, SOFT, ROW,
  bounce, soft, sp, useCurrentFrame, interpolate, CL, ease, Float, C, fontFamily, GRID, Word} from './artifactkit';

const W = wordsJson as Word[];
// one sentence per headline line (the kit's auto-splitter doesn't see a sentence end inside closing quotes)
const GROUPS: [number, number][] = [[0, 3], [4, 10], [11, 16], [17, 20], [21, 25], [26, 30], [31, 34], [35, 39], [40, 41], [42, 49], [50, 50], [51, 56], [57, 57], [58, 64]];
const HL = makeHL(W, ['ten', 'great', "hasn't.", 'more,', 'what?', '"Retail', 'therapy,"', '307', 'happier', 'more.', 'now?"', 'bought.', 'treats.',
  'less', 'practical', 'fun-money', 'good', 'weeks', '"Deal."', 'roommate']);
const {at, ln, end} = clock(W);
export const END_S162 = end;
const S2 = at(21) - 6, S3 = at(35) - 6, S4 = at(50) - 6, S5 = at(58) - 6;

// ---------------- pieces ----------------
const PH = 430, PW = PH * 600 / 810;            // the pair in the opening: Alex left, Sam right
const XL = 540 - 40 - PW / 2, XR = 540 + 40 + PW / 2;   // centre of each person

// a $10 bill, drawn (no green: cream paper, ink border, orange figure)
const Bill: React.FC<{p: number; hot?: boolean}> = ({p, hot}) => (
  <div style={{width: 250, height: 112, borderRadius: 16, background: '#FFF8EE', border: `4px solid ${C.ink}`, boxSizing: 'border-box', position: 'relative',
    opacity: Math.min(p * 1.6, 1), transform: `scale(${0.75 + 0.25 * Math.min(p, 1.06)}) rotate(${hot ? 3 : -3}deg)`, boxShadow: '0 8px 20px rgba(60,30,10,0.12)'}}>
    <div style={{position: 'absolute', inset: 9, borderRadius: 10, border: `2px solid ${C.muted}`}}/>
    <div style={{position: 'absolute', left: 0, right: 0, top: 14, textAlign: 'center', fontFamily, fontSize: 64, fontWeight: 800, letterSpacing: -2, color: C.orange, lineHeight: 1.1}}>$10</div>
  </div>
);
const Under: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => (
  <div style={{position: 'absolute', left: x - 200, width: 400, top: y, display: 'flex', justifyContent: 'center'}}>{children}</div>
);

// a receipt: header, items that print one by one, a tag at the foot
const Receipt: React.FC<{p: number; who: string; items: string[]; fills: number[]; tag: string; tagP: number; hot?: boolean}> = ({p, who, items, fills, tag, tagP, hot}) => (
  <div style={{width: 405, opacity: Math.min(p * 1.6, 1), transform: `translateY(${(1 - Math.min(p, 1)) * 50}px)`}}>
    <Box w={405} style={{padding: '22px 26px 24px', borderRadius: 18}}>
      <Cap t={`${who}'s $10`}/>
      <div style={{height: 3, background: DIV, margin: '12px 0 4px'}}/>
      {items.map((it, i) => (
        <div key={it} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '13px 0', borderBottom: `2px dashed ${DIV}`}}>
          <div style={{width: 16, height: 16, borderRadius: 8, flexShrink: 0, background: fills[i] > 0.5 ? (hot ? C.orange : C.ink) : DIV}}/>
          <div style={{fontSize: 36, fontWeight: 700, color: fills[i] > 0.5 ? C.ink : SOFT, opacity: 0.35 + 0.65 * Math.min(fills[i], 1),
            transform: `translateX(${(1 - Math.min(fills[i], 1)) * 20}px)`}}>{fills[i] > 0.5 ? it : '· · ·'}</div>
        </div>))}
      <div style={{marginTop: 18, minHeight: 64}}>
        <div style={{display: 'inline-block', fontSize: 30, fontWeight: 800, color: WHITE, background: hot ? C.orange : C.ink, borderRadius: 999, padding: '10px 22px',
          opacity: Math.min(tagP * 1.6, 1), transform: `scale(${0.7 + 0.3 * Math.min(tagP, 1.06)})`, transformOrigin: 'left center'}}>{tag}</div>
      </div>
    </Box>
  </div>
);
const pulseAt = (f: number, a: number) => interpolate(f, [a, a + 5, a + 12], [0, 1, 0], CL);

// ---------------- scene 1: same $10, opposite months; who spends more? ----------------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const eyes = f >= ln(17);
  return (
    <AbsoluteFill>
      <Say p={sp(f, ln(9), bounce)} who="him" text="“I need a treat.”" y={650} size={46} o={interpolate(f, [ln(17) - 6, ln(17)], [1, 0], CL)}/>
      <Say p={sp(f, ln(17), bounce)} who="her" text="“Retail therapy.”" y={650} size={46}/>
      <Float amp={4} period={80}><Pair y={790} h={PH} him="sad" her={eyes ? 'confused' : 'happy'} changedAt={ln(17)}/></Float>
      <Under x={XL} y={1232}><div style={{transform: `scale(${1 + 0.12 * pulseAt(f, ln(9))})`}}><Tag p={1} t="Alex · rough month" size={30}/></div></Under>
      <Under x={XR} y={1232}><div style={{transform: `scale(${1 + 0.12 * pulseAt(f, ln(7))})`}}><Tag p={1} t="Sam · great month" orange size={30}/></div></Under>
      <Under x={XL} y={1330}><Bill p={1 + 0.3 * pulseAt(f, ln(2))}/></Under>
      <Under x={XR} y={1330}><Bill p={1 + 0.3 * pulseAt(f, ln(2) + 4)} hot/></Under>
      <Center y={1500}><div style={{transform: `scale(${1 + 0.1 * pulseAt(f, ln(11))})`}}><Tag p={1} t={f >= ln(14) ? 'Who spends more, and on what?' : 'Same $10. Who spends more?'} orange={f >= ln(11)} size={36}/></div></Center>
      <Center y={1585}><Tag p={1} t="Roommates · they split the rent" size={26}/></Center>
    </AbsoluteFill>
  );
};

// ---------------- scene 2: the study; the happier ones spent more ----------------
const Study: React.FC = () => {
  const f = useCurrentFrame();
  const res = sp(f, ln(27), soft);
  const caught = f >= ln(29);
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S2, soft)}>
        <Box w={CW} style={{padding: '22px 28px'}}>
          <Cap t="Real study · one week, a free $10"/>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}>
            <div style={{fontSize: 120, fontWeight: 800, letterSpacing: -4, color: C.ink, lineHeight: 1.05}}>307</div>
            <div style={{fontSize: 40, fontWeight: 800, color: C.ink, lineHeight: 1.2, opacity: Math.min(sp(f, ln(23), bounce) * 1.6, 1)}}>US college students<br/><span style={{color: GREY, fontWeight: 700, fontSize: 32}}>reported what they did with it</span></div>
          </div>
        </Box>
      </At>
      <At y={935} p={res}>
        <Box w={CW} style={{padding: '22px 28px'}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16}}>
            <div style={{fontSize: 40, fontWeight: 800, color: C.ink}}>Happier students</div>
            <div style={{fontSize: 52, fontWeight: 800, letterSpacing: -1, color: C.orange, opacity: Math.min(sp(f, ln(29), bounce) * 1.6, 1),
              transform: `scale(${0.8 + 0.2 * Math.min(sp(f, ln(29), bounce), 1.05)})`, transformOrigin: 'right center'}}>spent more</div>
          </div>
          <div style={{marginTop: 12, display: 'inline-block', fontSize: 28, fontWeight: 700, color: GREY, background: ROW, borderRadius: 999, padding: '8px 20px',
            opacity: Math.min(sp(f, ln(29) + 8, soft) * 1.6, 1)}}>307 students · $10 · correlational</div>
        </Box>
      </At>
      <Say p={sp(f, ln(31), bounce)} who="him" text="“Who needs therapy now?”" y={1150} size={40}/>
      <Pair y={1300} h={310} him={caught ? 'happy' : 'sad'} her={caught ? 'worried' : 'confused'} changedAt={ln(29)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 3: what they bought ----------------
const Bought: React.FC = () => {
  const f = useCurrentFrame();
  const t = [ln(40), ln(40) + 7, ln(41)];
  const p = [ln(43), ln(45), ln(48)];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: GRID.l, top: 650, width: CW, display: 'flex', justifyContent: 'space-between'}}>
        <Receipt p={sp(f, S3 + 2, soft)} who="Alex" items={['Laundry pods', 'Notebook', 'Dish soap']} fills={p.map(a => sp(f, a, bounce))}
          tag="Less happy: more" tagP={sp(f, ln(45), bounce)}/>
        <Receipt p={sp(f, S3 + 6, soft)} who="Sam" items={['Iced latte', 'Cookies', 'Candle']} fills={t.map(a => sp(f, a, bounce))}
          tag="Happier: more" tagP={sp(f, ln(41), bounce)} hot/>
      </div>
      <div style={{position: 'absolute', left: GRID.l, width: 405, top: 1180, textAlign: 'center', fontSize: 34, fontWeight: 800, color: C.ink,
        opacity: Math.min(sp(f, ln(48), bounce) * 1.6, 1)}}>Practical stuff</div>
      <div style={{position: 'absolute', left: GRID.l + 430, width: 405, top: 1180, textAlign: 'center', fontSize: 34, fontWeight: 800, color: C.orange,
        opacity: Math.min(sp(f, ln(41), bounce) * 1.6, 1)}}>Mostly treats</div>
      <Pair y={1260} h={340} him="neutral" her={f >= ln(41) ? 'confused' : 'worried'} changedAt={ln(41)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 4: our tip, said by Sam; Alex agrees ----------------
const Tip: React.FC = () => {
  const f = useCurrentFrame();
  const deal = f >= ln(57);
  const blink = Math.floor(f / 15) % 2 === 0;
  return (
    <AbsoluteFill>
      <At y={650} p={sp(f, S4, soft)}>
        <Box w={CW} style={{padding: '22px 28px 26px'}}>
          <Cap t="Our tip, not the study" c={C.orange}/>
          <div style={{fontSize: 52, fontWeight: 800, letterSpacing: -1.2, marginTop: 4}}>One fun-money number</div>
          <div style={{fontSize: 32, fontWeight: 700, color: GREY, marginTop: 2}}>picked together, for good weeks too</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 18, padding: '16px 22px', borderRadius: 20, background: ROW}}>
            <div style={{fontSize: 34, fontWeight: 800, color: C.ink}}>Weekend fun money</div>
            <div style={{marginLeft: 'auto', fontSize: 52, fontWeight: 800, color: C.orange, letterSpacing: -1}}>$<span style={{opacity: blink ? 1 : 0.2}}>__</span></div>
          </div>
        </Box>
      </At>
      <Say p={sp(f, ln(50), bounce)} who="her" text="“Okay. A fun-money number, good weeks too.”" y={1000} size={40}/>
      <Say p={sp(f, ln(57), bounce)} who="him" text="“Deal.”" y={1130} size={44}/>
      <Pair y={1290} h={320} him={deal ? 'happy' : 'neutral'} her={deal ? 'happy' : 'confused'} changedAt={ln(57)}/>
    </AbsoluteFill>
  );
};

// ---------------- scene 5: send it to the roommate ----------------
const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ShareSheet start={S5 + 2} tap={at(64)} w={835} title="Happy or in a funk: who spends more?" sub="307 students, $10 each" thumbTop="$10" thumbBottom="who?"
        who="Roommate" whoSub="“Fun-money number, good weeks too?”" initials="R"/>
      <Pair y={1170} h={320} him="happy" her="happy"/>
      <div style={{position: 'absolute', left: GRID.l, width: CW, top: 1515, textAlign: 'center', fontSize: 30, fontWeight: 700, color: GREY,
        opacity: interpolate(f, [at(64) + 6, at(64) + 14], [0, 1], CL)}}>Polman · Marketing Letters, 2025</div>
      <Center y={1572}><Tag p={sp(f, at(64) + 10, soft)} t="Full study in the caption" size={28}/></Center>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => <div style={{position: 'absolute', left: GRID.l, top: 578, fontFamily, fontSize: 30, fontWeight: 800, color: GREY, letterSpacing: 1.2}}>REAL STUDY · ILLUSTRATIVE EXAMPLE</div>;

const SFX: [string, number, number][] = ([
  ['pop', ln(2), 0.25], ['pop', ln(7), 0.3], ['pop', ln(9), 0.35], ['pop', ln(11), 0.35], ['pop', ln(14), 0.3], ['pop', ln(17), 0.35],
  ['whoosh', S2, 0.45], ['pop', ln(23), 0.3], ['pop', ln(27), 0.3], ['thud', ln(29), 0.4], ['pop', ln(31), 0.35],
  ['whoosh', S3, 0.45], ['pop', ln(40), 0.3], ['pop', ln(40) + 7, 0.3], ['pop', ln(41), 0.35], ['pop', ln(43), 0.3], ['pop', ln(45), 0.3], ['pop', ln(48), 0.35],
  ['whoosh', S4, 0.45], ['pop', ln(50), 0.3], ['pop', ln(57), 0.35],
  ['whoosh', S5, 0.4], ['pop', at(64), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, fr, v]);

export const S162GoodMood: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Scene from={0} to={S2} first><Hook/></Scene>
    <Scene from={S2} to={S3} cut><Study/></Scene>
    <Scene from={S3} to={S4} cut><Bought/></Scene>
    <Scene from={S4} to={S5} cut><Tip/></Scene>
    <Scene from={S5} to={END_S162} last cut><End/></Scene>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL}/>
    <Label/>
    <Sequence from={END_S162 - 8}><AbsoluteFill><Background/><Hook/><Frost/><Headline W={W} groups={GROUPS} hl={HL}/><Label/></AbsoluteFill></Sequence>
    <Audio src={staticFile('s162.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);

// designed cover: the hook plus the result (the "what they bought" twist stays for the video)
export const S162Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 310, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 72, lineHeight: 1.14, letterSpacing: -1.5, color: C.ink}}>
      <div>Same free $10.</div><div><span style={{color: C.orange}}>Great month</span> or <span style={{color: C.orange}}>rough month:</span></div><div>who spends more?</div>
      <div style={{fontSize: 44, marginTop: 16, color: C.ink}}>307 students: <span style={{color: C.orange}}>the happier ones spent more.</span></div><div style={{fontSize: 40, marginTop: 6, color: GREY}}>But on what?</div>
    </div>
    <Pair y={880} h={PH} him="sad" her="happy"/>
    <Under x={XL} y={1322}><Tag p={1} t="Alex · rough month" size={30}/></Under>
    <Under x={XR} y={1322}><Tag p={1} t="Sam · great month" orange size={30}/></Under>
    <Under x={XL} y={1420}><Bill p={1}/></Under>
    <Under x={XR} y={1420}><Bill p={1} hot/></Under>
  </AbsoluteFill>
);
