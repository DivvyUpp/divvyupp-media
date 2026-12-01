// House kit for DivvyUpp Reels built in Remotion (Srini, 2026-11-29: every Reel uses this style).
// Brand: cream background, orange #E04A1A, near-black #15100F, Plus Jakarta Sans (bundled in public/fonts, so a
// render needs no font download). Reels import these, plus Scene / Pill / Person / Couple / Notice from S10Person.tsx.
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, staticFile, useCurrentFrame} from 'remotion';

export const fontFamily = 'Plus Jakarta Sans';
if (typeof document !== 'undefined' && !(window as unknown as {__djFonts?: boolean}).__djFonts) {
  (window as unknown as {__djFonts?: boolean}).__djFonts = true;
  const handle = delayRender('Loading Plus Jakarta Sans');
  Promise.all([500, 600, 700, 800].map(w => new FontFace(fontFamily, `url(${staticFile(`fonts/plus-jakarta-sans-latin-${w}-normal.woff2`)}) format('woff2')`,
    {weight: String(w)}).load().then(face => document.fonts.add(face))))
    .then(() => continueRender(handle))
    .catch(err => { console.error(err); continueRender(handle); });
}

export const C = {cream: '#F9F5EF', ink: '#15100F', orange: '#E04A1A', tint: '#FCE2D4', grey: '#706A65', muted: '#D9D1C8',
  red: '#CD2D23', white: '#FFFFFF', line: '#E8E1D8'};
export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);

export const Card: React.FC<{w: number; h: number; children: React.ReactNode; style?: React.CSSProperties}> = ({w, h, children, style}) => (
  <div style={{width: w, height: h, background: C.white, borderRadius: 26, boxShadow: '0 18px 40px rgba(60,30,10,0.16), 0 3px 8px rgba(60,30,10,0.08)',
    padding: 20, boxSizing: 'border-box', fontFamily, color: C.ink, overflow: 'hidden', ...style}}>{children}</div>
);
export const Label: React.FC<{t: string; c?: string}> = ({t, c = C.grey}) => (
  <div style={{fontSize: 18, fontWeight: 800, letterSpacing: 1.5, color: c, textTransform: 'uppercase'}}>{t}</div>
);

// warm cream with two slow-drifting peach glows: the frame is never perfectly still
export const Background: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.cream, overflow: 'hidden'}}>
      <div style={{position: 'absolute', width: 900, height: 900, borderRadius: '50%', background: '#FFD9C4', filter: 'blur(160px)', opacity: 0.6,
        left: 500 + 60 * Math.sin(f / 70), top: -300 + 40 * Math.cos(f / 60)}}/>
      <div style={{position: 'absolute', width: 800, height: 800, borderRadius: '50%', background: '#FFE7D8', filter: 'blur(160px)', opacity: 0.7,
        left: -400 + 50 * Math.cos(f / 80), top: 1300 + 40 * Math.sin(f / 65)}}/>
    </AbsoluteFill>
  );
};
