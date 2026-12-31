import React from 'react';
import { StickmanRig, StickmanRigProps } from '../StickmanRig';

export type LuffyProps = Omit<
  StickmanRigProps,
  'renderHead' | 'renderTorso' | 'renderFrontHandEffect' | 'renderBackHandEffect'
>;

export const Luffy: React.FC<LuffyProps> = (rigProps) => (
  <StickmanRig
    {...rigProps}
    bodyColor="#0f1115"
    renderTorso={(torsoLength) => (
      <g>
        {/* Open red vest */}
        <g transform={`translate(0, ${-torsoLength + 6})`}>
          <path
            d="M -6 0 L -20 4 L -26 46 L -10 50 L -6 20 Z"
            fill="#dc2626"
            stroke="#111111"
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
          <path
            d="M 6 0 L 18 4 L 22 46 L 8 48 L 6 20 Z"
            fill="#dc2626"
            stroke="#111111"
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
        </g>

        {/* Yellow waist sash */}
        <g transform="translate(0, -2)">
          <path
            d="M -18 -3 Q 0 4 16 -3 L 15 6 Q 0 12 -17 6 Z"
            fill="#facc15"
            stroke="#111111"
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          {/* Knot tail */}
          <path
            d="M 6 4 L 16 18 L 8 20 L 2 8 Z"
            fill="#eab308"
            stroke="#111111"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        </g>
      </g>
    )}
    renderHead={() => (
      <g>
        {/* Messy black hair under straw hat */}
        <path
          d="M -32 -4 L -38 8 L -28 6 L -24 14 L -18 -6 L -8 2 L 2 -8 L 12 2 L 20 -8 L 28 8 L 36 4 L 30 -10 L -28 -12 Z"
          fill="#111111"
        />

        {/* Yellow Straw Hat */}
        <g transform="translate(-2, -16) rotate(-8)">
          {/* Brim */}
          <ellipse
            cx={0}
            cy={4}
            rx={48}
            ry={14}
            fill="#e5bd5b"
            stroke="#111111"
            strokeWidth={2.8}
          />
          {/* Crown */}
          <path
            d="M -26 2 C -26 -28, 26 -28, 26 2 Z"
            fill="#f2cb64"
            stroke="#111111"
            strokeWidth={2.8}
          />
          {/* Red hat band */}
          <path
            d="M -26 -4 Q 0 2 26 -4 L 26 2 Q 0 8 -26 2 Z"
            fill="#c92a2a"
            stroke="#111111"
            strokeWidth={2.2}
          />
          {/* Subtle straw lines */}
          <path d="M -12 -16 L -10 -12 M 0 -19 L 0 -14 M 12 -16 L 10 -12" stroke="#926f1d" strokeWidth={1.6} strokeLinecap="round" />
        </g>

        {/* Eyes */}
        <circle cx={2} cy={6} r={3.4} fill="#111111" />
        <circle cx={19} cy={6} r={3.2} fill="#111111" />
        {/* Scar under eye */}
        <path d="M 14 13 Q 19 16 24 13" fill="none" stroke="#111111" strokeWidth={1.8} strokeLinecap="round" />
        <line x1={17} y1={12} x2={17} y2={16} stroke="#111111" strokeWidth={1.3} />
        <line x1={21} y1={12} x2={21} y2={16} stroke="#111111" strokeWidth={1.3} />

        {/* Big wide grin */}
        <path
          d="M -4 17 Q 10 30 22 17 Z"
          fill="#ffffff"
          stroke="#111111"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      </g>
    )}
  />
);
