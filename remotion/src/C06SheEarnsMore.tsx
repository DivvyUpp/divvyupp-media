// C06 (2026-12-04): C02 part 2, "3 ways to split when she earns more". First Reel with the 3D animated couple
// (couple C, late 20s; Srini 2026-12-03) talking in their own voices, lip-synced in Runway. Story arc (Srini): he insists
// on paying half from pride; she walks him through #2 and offers #1; he thanks her; "We're a team." Same numbers as C02,
// earners flipped. The couple stays on screen the whole time: full panel in the opening, under the ranking card after.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {Background, ease} from './kit';
import {Box, Frost, Headline} from './reelkit';
import {Ranking, RankSpec} from './DRanked';
import raw from './words_c06.json';
import {makeWords, makeLines, makeHL, clock, Scene, Tag, Center, At, CW, WHITE, GREY, bounce, soft, sp, useCurrentFrame,
  interpolate, CL, C, fontFamily, GRID, Word} from './artifactkit';

type W6 = Word & {who: string; line: number};
const RAW = raw as W6[];
const W = makeWords(RAW, [[0, 1, '$3,000'], [11, 12, '$500.'], [27, 28, '$1,500.'], [46, 47, '$4,750,'], [50, 51, '$1,250,'], [56, 57, '$2,250.']]);
const GROUPS = makeLines(W);
const HL = makeHL(W, ['$3,000', 'half.', '$500.', 'fine.', 'worst:', 'income.', '$1,500.', 'twice', 'our', 'money.', '$4,750,', '$1,250,', '$2,250.', 'Equal.', 'Thank', 'team!']);
const {at, ln, end} = clock(RAW);
export const END_C06 = Math.min(end + 15, Math.round((RAW[RAW.length - 1].e + 1.0) * 30));   // hold the end card 1 s after the last word
const S3 = at(15) - 6, S2 = at(21) - 6, S1 = at(36) - 6, SE = at(76) - 6;
const HIM_X = 45;   // his face sits at ~48% of the landscape clip
const TITLE = '3 ways to split when she earns more';

const R: [RankSpec, RankSpec, RankSpec] = [
  {label: 'Equal money left', twist: 'She pays $4,750 · he pays $1,250 · $2,250 each', twistAt: 46, him: 'happy', her: 'happy'},
  {label: 'Split by income', twist: 'He keeps $1,500 · she keeps $3,000', twistAt: 27, him: 'neutral', her: 'worried'},
  {label: 'Half each', twist: 'He keeps $500 · she keeps $4,000', twistAt: 19, him: 'neutral', her: 'worried'},
];

// ---------------- who is on screen: the speaker's lip-synced close-up, a two-shot while the narrator talks ----------------
type Shot = 'him' | 'her' | 'two' | 'happy' | 'team';
// lip-sync: one short clip per line (a 31 s clip drifted and mouthed through silences), each started LEAD frames early so
// lips land a touch before the sound, never after it (Srini 2026-12-04: 'the lip sync is not exactly right')
const LEAD = 2;
const TEAM_F = Math.round(28.7 * 30) - LEAD;   // c06_team.mp4 starts at 28.7 s of the mix
const CLIPS: Record<string, number> = {0: 0, 1: 2.125, 2: 4.986, 5: 10.365, 7: 14.996, 8: 25.017};   // line -> clip start (s) in the mix
const clipLine = (f: number, who: 'him' | 'her') => {
  const mine = Object.keys(CLIPS).map(Number).filter(l => RAW.find(w => w.line === l)!.who === who);
  let best = mine[0]; for (const l of mine) if (Math.round(CLIPS[l] * 30) - LEAD <= f) best = l; return best;
};
const lineStart = (n: number) => ln(RAW.findIndex(w => w.line === n));
// cut the moment the previous speaker's last word ends, so nobody mouths silently on screen (Srini 2026-12-04)
const after = (i: number) => Math.round(RAW[i].e * 30) + 2;
const CUTS: [number, Shot][] = [
  [0, 'him'], [after(6), 'her'], [after(12), 'him'], [lineStart(3), 'two'], [lineStart(5), 'her'], [lineStart(6), 'two'],
  [lineStart(7), 'her'],   // no listening cut to him: his silent clip mouths words (Srini 2026-12-04)
  [lineStart(8), 'him'], [after(70), 'team'], [lineStart(10), 'happy'],
];
const shotAt = (f: number): Shot => { let s: Shot = 'him'; for (const [t, x] of CUTS) if (f >= t) s = x; return s; };


// ---------------- the raccoon (Srini 2026-12-04, v2): he is a still cut-out, so he never walks. He only peeks out from
// behind an edge (a box, a shoulder, the window frame, the panel edge) for under a second and hides again, the kind of
// thing a viewer catches on the second watch. Last beat: on the sill with the chips, then gone out the window.
const T = (s: number) => Math.round(s * 30);
const OVER_R = 787 / 1387, SIDE_R = 1409 / 882;   // height / width of the two peek cut-outs
const RAC_BOX = 236;   // top edge of the BOOKS box in the narrator two-shot
const RAC = {sillX: 620, sillY: 410, chipsH: 190};
type Peek = {shot: Shot; a: number; b: number; kind: 'over' | 'side'; x: number; line: number; w: number; flip?: boolean};
// over: ears + eyes rise above a horizontal line (x = left, line = the edge he hides behind, w = width)
// side: half a face slides in from the panel's right edge (line = top, w = height)
const PEEKS: Peek[] = [
  {shot: 'her', a: 3.75, b: 4.55, kind: 'over', x: 30, line: 1020, w: 190},                  // "...leaves you five hundred": bottom-left, behind his shoulder
  {shot: 'two', a: 8.1, b: 8.95, kind: 'over', x: 372, line: RAC_BOX, w: 118},                // "half each": over the BOOKS box
  {shot: 'her', a: 12.2, b: 12.95, kind: 'over', x: 95, line: 550, w: 150, flip: true},       // "twice as much": bottom-left, behind his shoulder
  {shot: 'her', a: 17.7, b: 18.45, kind: 'over', x: 600, line: 550, w: 150},                  // #1, "I pay forty-seven fifty": behind her shoulder
  {shot: 'her', a: 22.2, b: 23.0, kind: 'side', x: 0, line: 40, w: 200},                      // #1, "for savings": round the window frame
  {shot: 'him', a: 26.45, b: 27.15, kind: 'over', x: 18, line: 550, w: 160},                  // "that actually makes sense": next to his shoulder
];
const Raccoon: React.FC<{shot: Shot; h: number}> = ({shot, h}) => {
  const f = useCurrentFrame();
  const els: React.ReactNode[] = [];
  PEEKS.forEach((k, i) => {
    if (k.shot !== shot || f < T(k.a) - 1 || f > T(k.b) + 1) return;
    const p = interpolate(f, [T(k.a), T(k.a) + 5, T(k.b) - 4, T(k.b)], [0, 1, 1, 0], {...CL, easing: ease});
    if (k.kind === 'over') {
      const H = k.w * OVER_R;
      els.push(<div key={i} style={{position: 'absolute', left: 0, top: 0, width: '100%', height: Math.min(k.line, h), overflow: 'hidden'}}>
        <Img src={staticFile('c06_rac_over.png')} style={{position: 'absolute', left: k.x, top: k.line - H * p * 0.92, width: k.w,
          transform: k.flip ? 'scaleX(-1)' : undefined}}/></div>);
    } else {
      const W = k.w / SIDE_R;
      els.push(<Img key={i} src={staticFile('c06_rac_side.png')} style={{position: 'absolute', left: CW - W * p * 0.8, top: k.line, height: k.w}}/>);
    }
  });
  if (shot === 'happy') {                                  // on the sill with the chips, a beat, then gone out the window
    const pop = interpolate(f, [T(31.75), T(31.9)], [0, 1], CL);
    const gone = interpolate(f, [T(32.65), T(32.9)], [0, 1], {...CL, easing: ease});
    if (pop > 0) els.push(<Img key="chips" src={staticFile('c06_rac_chips.png')} style={{position: 'absolute', left: RAC.sillX + gone * 300,
      top: RAC.sillY - RAC.chipsH + (1 - pop) * 30, height: RAC.chipsH, opacity: pop, filter: gone > 0.05 && gone < 0.95 ? 'blur(3px)' : undefined}}/>);
  }
  return <>{els}</>;
};
const Panel: React.FC<{raccoon?: boolean}> = ({raccoon}) => {
  const f = useCurrentFrame();
  const shrink = interpolate(f, [S3 - 4, S3 + 10], [0, 1], {...CL, easing: ease});
  const top = 620, bottom = 1640 - shrink * 470;   // video on top, ranking card below it (Srini 2026-12-04)
  const shot = shotAt(f);
  const since = f - Math.max(...CUTS.filter(([t]) => t <= f).map(([t]) => t));
  const push = 1 + Math.min(since, 150) * 0.0006;                    // slow push-in so a held shot never freezes
  // close-ups are landscape (face off-centre): pan to the face in the tall opening panel; stills are portrait
  const POS: Record<Shot, string> = {him: `${HIM_X}% 40%`, her: `${67 - shrink * 17}% 40%`, two: '50% 50%', happy: '50% 56%', team: '50% 60%'};
  const pos = POS[shot];
  const fill: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${push})`};
  return (
    <div style={{position: 'absolute', left: GRID.l, width: CW, top, height: bottom - top, borderRadius: 36, overflow: 'hidden',
      boxShadow: '0 18px 40px rgba(60,30,10,0.22)', background: '#3a2a22'}}>
      {(shot === 'him' || shot === 'her') && (() => { const l = clipLine(f, shot); return (
        <Sequence from={Math.round(CLIPS[l] * 30) - LEAD} layout="none"><OffthreadVideo src={staticFile(`c06_l${l}.mp4`)} muted style={fill}/></Sequence>); })()}
      {shot === 'team' && <Sequence from={TEAM_F} layout="none"><OffthreadVideo src={staticFile('c06_team.mp4')} muted style={fill}/></Sequence>}
      {shot === 'two' && <Img src={staticFile('c06_two.jpg')} style={fill}/>}
      {shot === 'happy' && <Img src={staticFile('c06_happy.jpg')} style={fill}/>}
      {raccoon && <Raccoon shot={shot} h={bottom - top}/>}
    </div>
  );
};

// the numbers behind the argument, on screen before anyone says them
const Chips: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [S3 - 6, S3 + 2], [1, 0], CL);
  return (
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 650, display: 'flex', justifyContent: 'center', gap: 12, opacity: o}}>
      <Tag p={sp(f, 8, bounce)} t="She: $7,000/mo" orange size={30}/>
      <Tag p={sp(f, 14, bounce)} t="He: $3,500/mo" size={30}/>
      <Tag p={sp(f, 20, bounce)} t="Bills: $6,000" size={30}/>
    </div>
  );
};

const RankScene: React.FC<{idx: number}> = ({idx}) => {
  const f = useCurrentFrame();
  const starts = [36, 21, 15];
  const shown = [0, 1, 2].map(i => (f >= ln(starts[i]) ? 1 : 0));
  const twists = [0, 1, 2].map(i => sp(f, ln(R[i].twistAt), soft));
  const slots = idx === 2 ? [0, 1, 2].map(i => sp(f, S3 + 2 + (2 - i) * 4, soft)) : [1, 1, 1];
  return <At y={1200}><Ranking title={TITLE} ranks={R} shown={shown} twists={twists} hot={idx} slots={slots}/></At>;
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <At y={1200} p={sp(f, SE + 2, soft)}><Box w={CW} style={{padding: '24px 30px 26px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10}}>
          <div style={{width: 52, height: 52, borderRadius: 26, background: C.orange, color: WHITE, fontSize: 28, fontWeight: 800,
            display: 'flex', alignItems: 'center', justifyContent: 'center'}}>1</div>
          <div style={{fontSize: 30, fontWeight: 700, color: GREY}}>How to split when one earns more</div>
        </div>
        {['It\'s our money.', 'Pay so you both', 'keep the same.'].map((l, i) => (
          <div key={i} style={{fontSize: 54, fontWeight: 800, lineHeight: 1.12, letterSpacing: -1.4, color: i === 2 ? C.orange : C.ink}}>{l}</div>))}
      </Box></At>
    </AbsoluteFill>
  );
};

const Label: React.FC = () => {
  const f = useCurrentFrame();
  return <div style={{opacity: interpolate(f, [SE - 2, SE + 6], [1, 0], CL)}}>
    <Center y={556}><Tag p={sp(f, 4, bounce)} t={`${TITLE} · worst → best`} size={30}/></Center></div>;
};

const SendTag: React.FC = () => {
  const f = useCurrentFrame();
  return <Center y={1085}><Tag p={sp(f, ln(76), bounce)} t="Send this to whoever insists on half" size={34}/></Center>;
};

const SFX: [string, number, number][] = ([
  ['pop', 8, 0.25], ['pop', 14, 0.25], ['pop', 20, 0.25],
  ['whoosh', S3, 0.45], ['thud', ln(15), 0.4], ['pop', ln(19), 0.3],
  ['whoosh', S2, 0.35], ['pop', ln(21), 0.3], ['thud', ln(33), 0.35],
  ['whoosh', S1, 0.35], ['pop', ln(36), 0.35], ['pop', ln(46), 0.3], ['pop', ln(56), 0.3],
  ['whoosh', SE, 0.4], ['pop', ln(76), 0.35],
] as [string, number, number][]).map(([n, fr, v]) => [`${n}.wav`, Math.max(0, fr), v]);

export const C06: React.FC<{raccoon?: boolean}> = ({raccoon}) => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <Panel raccoon={raccoon}/>
    <Chips/>
    <Scene from={S3} to={S2} keep><RankScene idx={2}/></Scene>
    <Scene from={S2} to={S1} keep cut><RankScene idx={1}/></Scene>
    <Scene from={S1} to={SE} cut><RankScene idx={0}/></Scene>
    <Scene from={SE} to={END_C06} last><End/></Scene>
    <SendTag/>
    <Frost/>
    <Headline W={W} groups={GROUPS} hl={HL} size={60}/>
    <Label/>
    <Audio src={staticFile('c06.wav')}/>
    {SFX.map(([src, from, vol], i) => <Sequence key={i} from={from}><Audio src={staticFile(src)} volume={vol}/></Sequence>)}
  </AbsoluteFill>
);
export const C06Raccoon: React.FC = () => <C06 raccoon/>;

export const C06Cover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 230, width: '100%', textAlign: 'center', fontWeight: 800, fontSize: 74, lineHeight: 1.14, letterSpacing: -1.5,
      color: C.ink, padding: '0 70px', boxSizing: 'border-box'}}>
      She earns twice as much.<br/>He insists on <span style={{color: C.orange}}>half.</span>
    </div>
    <div style={{position: 'absolute', left: GRID.l, width: CW, top: 520, height: 1120, borderRadius: 36, overflow: 'hidden', boxShadow: '0 18px 40px rgba(60,30,10,0.22)'}}>
      <Img src={staticFile('c06_two.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 44%'}}/>
    </div>
  </AbsoluteFill>
);
