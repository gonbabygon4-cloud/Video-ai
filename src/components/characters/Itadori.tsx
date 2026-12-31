import React from 'react';
import { StickmanRig, StickmanRigProps } from '../StickmanRig';

export type ItadoriProps = Omit<
  StickmanRigProps,
  'renderHead' | 'renderTorso' | 'renderFrontHandEffect' | 'renderBackHandEffect'
> & {
  /** Whether to show blue cursed energy flames on fists */
  showEnergy?: boolean;
};

const CursedEnergyFlame: React.FC<{ frame: number; scale?: number }> = ({ frame, scale = 1 }) => {
  const flicker = 1 + Math.sin(frame * 0.9) * 0.14;
  const rot = Math.sin(frame * 0.6) * 8;
  return (
    <g transform={`scale(${scale * flicker}) rotate(${rot})`}>
      {/* Outer cyan glow */}
      <circle cx={0} cy={0} r={22} fill="#38bdf8" opacity={0.28} />
      {/* Flame wisps */}
      <path
        d="M -10 -4 C -20 -18, -8 -28, 0 -18 C 8 -32, 22 -22, 14 -6 C 24 0, 20 18, 6 16 C 0 24, -14 20, -14 6 C -22 4, -18 -6, -10 -4 Z"
        fill="#7dd3fc"
        stroke="#0ea5e9"
        strokeWidth={2}
        opacity={0.78}
      />
      <path
        d="M -6 -2 C -12 -10, -4 -16, 2 -10 C 8 -18, 14 -10, 8 -2 C 14 2, 10 10, 2 10 C -6 14, -10 4, -6 -2 Z"
        fill="#e0f2fe"
        opacity={0.85}
      />
    </g>
  );
};

export const Itadori: React.FC<ItadoriProps> = ({ showEnergy = true, ...rigProps }) => (
  <StickmanRig
    {...rigProps}
    bodyColor="#0f1115"
    renderTorso={(torsoLength) => (
      <g transform={`translate(0, ${-torsoLength + 8})`}>
        {/* Red hoodie collar */}
        <path
          d="M -22 -4 C -24 -16, -6 -16, 0 -12 C 10 -16, 24 -12, 20 0 C 14 14, -16 14, -22 -4 Z"
          fill="#d63b3b"
          stroke="#111111"
          strokeWidth={2.8}
          strokeLinejoin="round"
        />
        <path
          d="M -12 4 C -4 10, 10 8, 14 2"
          fill="none"
          stroke="#8f1d1d"
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        {/* Two small hoodie collar buttons */}
        <circle cx={4} cy={6} r={2} fill="#f4b4b4" stroke="#111111" strokeWidth={1.2} />
        <circle cx={9} cy={3} r={2} fill="#f4b4b4" stroke="#111111" strokeWidth={1.2} />
      </g>
    )}
    renderHead={() => (
      <g>
        {/* Black undercut sides */}
        <path
          d="M -32 -4 L -34 -18 L -20 -18 L -14 -4 L -24 6 Z"
          fill="#111111"
        />
        <path
          d="M 28 -10 L 34 -16 L 26 -20 L 20 -10 Z"
          fill="#111111"
        />
        {/* Spiky pink hair */}
        <path
          d="M -35 -10 L -42 -20 L -31 -22 L -36 -34 L -22 -30 L -20 -44 L -8 -34 L 2 -46 L 8 -34 L 22 -42 L 22 -28 L 36 -32 L 28 -18 L 38 -12 L 24 -10 L 18 -18 L 10 -12 L 2 -20 L -6 -12 L -16 -20 L -24 -10 Z"
          fill="#ee9ca0"
          stroke="#111111"
          strokeWidth={2.8}
          strokeLinejoin="round"
        />
        {/* Inner hair highlight lines */}
        <path d="M -18 -26 L -12 -32 M 6 -28 L 12 -34 M -2 -24 L 4 -28" stroke="#111111" strokeWidth={1.6} strokeLinecap="round" />

        {/* Determined eyebrows */}
        <path d="M -6 -6 L 5 -2" stroke="#111111" strokeWidth={3} strokeLinecap="round" />
        <path d="M 24 -6 L 14 -2" stroke="#111111" strokeWidth={3} strokeLinecap="round" />
        {/* Eyes */}
        <ellipse cx={2} cy={3} rx={3.5} ry={4.2} fill="#111111" />
        <ellipse cx={18} cy={3} rx={3.2} ry={4} fill="#111111" />
        <circle cx={3} cy={1.5} r={1.2} fill="#ffffff" />
        <circle cx={19} cy={1.5} r={1.1} fill="#ffffff" />
        {/* Small curved marks under eyes (Sukuna marks) */}
        <path d="M -4 10 Q 1 14 6 10" fill="none" stroke="#111111" strokeWidth={1.8} strokeLinecap="round" />
        <path d="M 13 10 Q 18 14 23 10" fill="none" stroke="#111111" strokeWidth={1.8} strokeLinecap="round" />
        {/* Clenched teeth mouth */}
        <path
          d="M 0 18 Q 10 15 18 18 L 17 24 Q 9 27 1 24 Z"
          fill="#ffffff"
          stroke="#111111"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <line x1={1} y1={21} x2={17} y2={21} stroke="#111111" strokeWidth={1.5} />
      </g>
    )}
    renderFrontHandEffect={showEnergy ? (frame) => <CursedEnergyFlame frame={frame} scale={1.15} /> : undefined}
    renderBackHandEffect={showEnergy ? (frame) => <CursedEnergyFlame frame={frame + 12} scale={0.9} /> : undefined}
  />
);
