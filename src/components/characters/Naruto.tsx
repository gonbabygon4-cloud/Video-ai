import React from 'react';
import { StickmanRig, StickmanRigProps } from '../StickmanRig';

export type NarutoProps = Omit<
  StickmanRigProps,
  'renderHead' | 'renderTorso' | 'renderFrontHandEffect' | 'renderBackHandEffect'
> & {
  /** Whether to show the swirling Rasengan orb on the front hand */
  showRasengan?: boolean;
};

const Rasengan: React.FC<{ frame: number }> = ({ frame }) => {
  const rot = frame * 18;
  const pulse = 1 + Math.sin(frame * 0.5) * 0.08;
  return (
    <g transform={`translate(10, -4) scale(${pulse})`}>
      <circle cx={0} cy={0} r={24} fill="#38bdf8" opacity={0.32} />
      <circle cx={0} cy={0} r={16} fill="#7dd3fc" stroke="#0284c7" strokeWidth={1.8} />
      <circle cx={0} cy={0} r={10} fill="#e0f2fe" opacity={0.9} />
      <g transform={`rotate(${rot})`}>
        <path
          d="M -18 -6 A 19 19 0 0 1 12 -15"
          fill="none"
          stroke="#bae6fd"
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <path
          d="M 18 6 A 19 19 0 0 1 -12 15"
          fill="none"
          stroke="#38bdf8"
          strokeWidth={2.5}
          strokeLinecap="round"
        />
        <path
          d="M -6 -10 Q 6 -4 10 6"
          fill="none"
          stroke="#ffffff"
          strokeWidth={2}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};

export const Naruto: React.FC<NarutoProps> = ({ showRasengan = true, ...rigProps }) => (
  <StickmanRig
    {...rigProps}
    bodyColor="#0f1115"
    renderTorso={(torsoLength) => (
      <g>
        {/* Open orange-and-black jacket */}
        <g transform={`translate(0, ${-torsoLength + 6})`}>
          {/* Left jacket flap */}
          <path
            d="M -6 0 L -22 6 L -28 48 L -12 52 L -6 22 Z"
            fill="#f97316"
            stroke="#111111"
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
          <path
            d="M -6 0 L -22 6 L -24 20 L -6 18 Z"
            fill="#27272a"
            stroke="#111111"
            strokeWidth={2.2}
          />
          {/* Right jacket flap */}
          <path
            d="M 6 0 L 18 6 L 22 48 L 10 50 L 6 20 Z"
            fill="#f97316"
            stroke="#111111"
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
          <path
            d="M 6 0 L 18 6 L 19 18 L 6 16 Z"
            fill="#27272a"
            stroke="#111111"
            strokeWidth={2.2}
          />
        </g>

        {/* Hip pouch + tan sash */}
        <g transform="translate(-4, -2)">
          <path
            d="M -16 -2 Q 0 4 14 -2"
            fill="none"
            stroke="#c2a378"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <rect
            x={-24}
            y={0}
            width={15}
            height={16}
            rx={4}
            fill="#b89463"
            stroke="#111111"
            strokeWidth={2.2}
            transform="rotate(14 -16 8)"
          />
          <line x1={-22} y1={6} x2={-11} y2={8} stroke="#111111" strokeWidth={1.6} />
        </g>
      </g>
    )}
    renderHead={(frame) => {
      const wave = Math.sin(frame * 0.35) * 6;
      return (
        <g>
          {/* Flowing blue headband ribbon tails */}
          <path
            d={`M -30 -12 Q -48 ${-18 + wave} -64 ${-8 - wave}`}
            fill="none"
            stroke="#1e3a8a"
            strokeWidth={7}
            strokeLinecap="round"
          />
          <path
            d={`M -30 -8 Q -46 ${-2 - wave} -58 ${8 + wave}`}
            fill="none"
            stroke="#2563eb"
            strokeWidth={6}
            strokeLinecap="round"
          />

          {/* Spiky yellow hair */}
          <path
            d="M -32 -14 L -40 -26 L -28 -28 L -32 -42 L -16 -36 L -8 -50 L 2 -38 L 14 -48 L 18 -34 L 34 -40 L 26 -24 L 36 -18 L 28 -10 L -28 -10 Z"
            fill="#facc15"
            stroke="#111111"
            strokeWidth={2.8}
            strokeLinejoin="round"
          />

          {/* Blue headband */}
          <path
            d="M -33 -16 Q 0 -22 33 -16 L 32 -6 Q 0 -12 -32 -6 Z"
            fill="#2563eb"
            stroke="#111111"
            strokeWidth={2.6}
          />
          {/* Silver metal Konoha plate */}
          <rect
            x={-11}
            y={-21}
            width={28}
            height={14}
            rx={3}
            fill="#cbd5e1"
            stroke="#111111"
            strokeWidth={2.2}
          />
          <circle cx={3} cy={-14} r={3.5} fill="none" stroke="#111111" strokeWidth={1.6} />

          {/* Eyebrows & eyes */}
          <path d="M -5 -1 L 5 1" stroke="#111111" strokeWidth={2.6} strokeLinecap="round" />
          <path d="M 22 -1 L 13 1" stroke="#111111" strokeWidth={2.6} strokeLinecap="round" />
          <circle cx={2} cy={5} r={3.2} fill="#111111" />
          <circle cx={18} cy={5} r={3} fill="#111111" />

          {/* Whisker marks */}
          <path d="M -18 10 L -10 11 M -19 14 L -10 14 M -17 18 L -9 17" stroke="#111111" strokeWidth={1.6} strokeLinecap="round" />
          <path d="M 23 10 L 30 9 M 23 14 L 31 14 M 22 18 L 29 18" stroke="#111111" strokeWidth={1.6} strokeLinecap="round" />

          {/* Confident grin */}
          <path
            d="M -2 17 Q 10 26 20 17 Z"
            fill="#ffffff"
            stroke="#111111"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        </g>
      );
    }}
    renderFrontHandEffect={showRasengan ? (frame) => <Rasengan frame={frame} /> : undefined}
  />
);
