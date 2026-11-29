// Designed cover for 2026-11-29-two-plans: the whole story in one image, kept inside y 300-1600 for the 3:4 grid crop.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Background, C, fontFamily} from './kit';
import {Pill, Person} from './S10Person';
import {Acct} from './TwoPlans';

const Mk: React.FC<{t: string}> = ({t}) => (
  <span style={{position: 'relative', display: 'inline-block', padding: '0 8px', isolation: 'isolate'}}>
    <span style={{position: 'absolute', inset: '6px -4px', borderRadius: 16, background: C.tint, border: `4px solid ${C.orange}`, zIndex: -1}}/>{t}</span>
);

export const TwoPlansCover: React.FC = () => (
  <AbsoluteFill style={{fontFamily}}>
    <Background/>
    <div style={{position: 'absolute', top: 300, left: 50, right: 50, textAlign: 'center', fontWeight: 800, fontSize: 70, lineHeight: 1.2, letterSpacing: -1.5, color: C.ink}}>
      He looks at his <Mk t="balance."/><br/>She looks at her <Mk t="safe to spend."/>
    </div>
    <div style={{position: 'absolute', left: 538, top: 640, width: 4, height: 920, background: `repeating-linear-gradient(${C.muted} 0 18px, transparent 18px 32px)`}}/>
    <div style={{position: 'absolute', left: 70, top: 650}}><Acct p={1} label="His balance" value="$2,000" sub="looks like plenty" w={420}/></div>
    <div style={{position: 'absolute', left: 590, top: 650}}><Acct p={1} label="Her safe to spend" value="$40" sub="today" tone={C.orange} w={420} hot/></div>
    <div style={{position: 'absolute', left: 540, top: 940, transform: 'translateX(-50%)'}}><Pill p={1} text="📅 Dec 20 · rent day" bg={C.ink} size={34}/></div>
    <div style={{position: 'absolute', left: 290, top: 1040, transform: 'translateX(-50%)'}}><Pill p={1} text="⚠ $200 short" bg={C.orange} size={36}/></div>
    <div style={{position: 'absolute', left: 790, top: 1040, transform: 'translateX(-50%)'}}><Pill p={1} text="✓ she's fine" bg={C.ink} size={36}/></div>
    <div style={{position: 'absolute', left: 290 - 118, top: 1230}}><Person who="him" mood="worried" h={320}/></div>
    <div style={{position: 'absolute', left: 790 - 118, top: 1230}}><Person who="her" mood="happy" h={320}/></div>
    <div style={{position: 'absolute', left: 540, top: 1560, transform: 'translateX(-50%)'}}><Pill p={1} text="illustrative example" bg="#fff" color={C.ink} size={22}/></div>
  </AbsoluteFill>
);
