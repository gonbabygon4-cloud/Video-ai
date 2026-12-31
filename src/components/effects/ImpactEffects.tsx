import React from 'react';
import { interpolate } from 'remotion';

interface ImpactBurstProps {
  /** Frame when impact occurs */
  startFrame: number;
  /** Current composition frame */
  frame: number;
  /** Center X on stage */
  x: number;
  /** Center Y on stage */
  y: number;
}

export const ImpactBurst: React.FC<ImpactBurstProps> = ({ startFrame, frame, x, y }) => {
  const local = frame - startFrame;
  if (local < 0 || local > 26) return null;

  const progress = local / 26;
  const opacity = interpolate(local, [0, 3, 26], [1, 1, 0], {
    extrapolateRight: 'clamp',
  });
  const ringRadius = interpolate(local, [0, 26], [18, 175], {
    extrapolateRight: 'clamp',
  });
  const starScale = interpolate(local, [0, 4, 16], [0.4, 1.35, 0.2], {
    extrapolateRight: 'clamp',
  });

  const sparkAngles = [12, 42, 76, 110, 148, 188, 224, 258, 295, 332];

  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity}>
      {/* Shockwave ring */}
      <circle
        cx={0}
        cy={0}
        r={ringRadius}
        fill="none"
        stroke="#e0f2fe"
        strokeWidth={interpolate(local, [0, 26], [10, 1], { extrapolateRight: 'clamp' })}
      />
      <circle
        cx={0}
        cy={0}
        r={ringRadius * 0.72}
        fill="none"
        stroke="#38bdf8"
        strokeWidth={interpolate(local, [0, 26], [6, 0.5], { extrapolateRight: 'clamp' })}
      />

      {/* Comic impact star */}
      <g transform={`scale(${starScale}) rotate(${local * 4})`}>
        <polygon
          points="0,-58 14,-18 54,-22 22,4 42,42 4,20 -26,48 -18,8 -56,-6 -16,-16"
          fill="#fef08a"
          stroke="#f97316"
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <polygon
          points="0,-32 8,-10 30,-12 12,2 22,22 2,10 -14,26 -10,4 -30,-4 -8,-8"
          fill="#ffffff"
        />
      </g>

      {/* Flying sparks */}
      {sparkAngles.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const dist = 30 + progress * (130 + (idx % 3) * 35);
        const len = 18 + (idx % 2) * 14;
        const x1 = Math.cos(rad) * dist;
        const y1 = Math.sin(rad) * dist;
        const x2 = Math.cos(rad) * (dist + len);
        const y2 = Math.sin(rad) * (dist + len);
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={idx % 2 === 0 ? '#7dd3fc' : '#fde047'}
            strokeWidth={4}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};
