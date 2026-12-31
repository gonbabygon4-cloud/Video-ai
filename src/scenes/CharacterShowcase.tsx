import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Itadori } from '../components/characters/Itadori';
import { Luffy } from '../components/characters/Luffy';
import { Naruto } from '../components/characters/Naruto';
import { interpolatePose, POSES } from '../types/rig';

/**
 * Side-by-side showcase of all 3 StickmanRig characters:
 * Itadori (cursed energy punch), Naruto (Rasengan), Luffy (stretching punch).
 */
export const CharacterShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const cycle = (Math.sin(frame * 0.1) + 1) / 2;
  const itadoriPose = interpolatePose(POSES.guard, POSES.punch, cycle);
  const narutoPose = interpolatePose(POSES.guard, POSES.punch, cycle);
  const luffyT = interpolate(frame % 75, [0, 22, 42, 75], [0, 1, 1, 0], {
    extrapolateRight: 'clamp',
  });
  const luffyPose = interpolatePose(POSES.guard, POSES.stretchPunch, luffyT);

  const groundY = 520;

  return (
    <AbsoluteFill style={{ backgroundColor: '#f8fafc' }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <line x1={0} y1={groundY} x2={width} y2={groundY} stroke="#cbd5e1" strokeWidth={4} />

        <Itadori pose={{ ...itadoriPose, x: 250, y: groundY - 96 }} facing={1} scale={1.15} frame={frame} />
        <text x={250} y={585} textAnchor="middle" fontSize={22} fontWeight={700} fill="#0f172a" fontFamily="system-ui, sans-serif">
          1. Itadori
        </text>

        <Naruto pose={{ ...narutoPose, x: 640, y: groundY - 96 }} facing={1} scale={1.15} frame={frame} />
        <text x={640} y={585} textAnchor="middle" fontSize={22} fontWeight={700} fill="#0f172a" fontFamily="system-ui, sans-serif">
          2. Naruto
        </text>

        <Luffy pose={{ ...luffyPose, x: 960, y: groundY - 96 }} facing={1} scale={1.15} frame={frame} />
        <text x={960} y={585} textAnchor="middle" fontSize={22} fontWeight={700} fill="#0f172a" fontFamily="system-ui, sans-serif">
          3. Luffy (Stretch)
        </text>
      </svg>
    </AbsoluteFill>
  );
};
