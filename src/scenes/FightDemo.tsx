import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Itadori } from '../components/characters/Itadori';
import { Naruto } from '../components/characters/Naruto';
import { ImpactBurst } from '../components/effects/ImpactEffects';
import { interpolatePose, Pose, POSES } from '../types/rig';

const GROUND_Y = 535;
const IMPACT_FRAME = 74;

/**
 * 5-second (150 frames @ 30fps) 2D stickman fight demo:
 * 0-38:   Guard stance with idle breathing
 * 38-56:  Windup anticipation
 * 56-74:  Dash & clash (Itadori Cursed Energy punch vs Naruto Rasengan)
 * 74-86:  Impact burst, sparks, flash, and decaying camera shake
 * 86-150: Recoil and reset back to guard stance
 */
export const FightDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Subtle camera shake triggered on impact frame
  const shakeLocal = frame - IMPACT_FRAME;
  const shakeIntensity =
    shakeLocal >= 0 && shakeLocal < 20
      ? interpolate(shakeLocal, [0, 20], [16, 0], { extrapolateRight: 'clamp' })
      : 0;
  const shakeX = shakeIntensity * Math.sin(frame * 2.9);
  const shakeY = shakeIntensity * Math.cos(frame * 3.7);

  // Dynamic zoom punch on impact
  const zoom =
    frame >= IMPACT_FRAME - 4 && frame <= IMPACT_FRAME + 24
      ? interpolate(frame, [IMPACT_FRAME - 4, IMPACT_FRAME + 2, IMPACT_FRAME + 24], [1, 1.07, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 1;

  // Idle breathing offset
  const breathe = Math.sin(frame * 0.16) * 4;

  // Compute fighter pose using spring/interpolate phases
  const getFighterPose = (side: 'left' | 'right'): Pose => {
    const startX = side === 'left' ? 310 : 970;
    const clashX = side === 'left' ? 545 : 735;
    const recoilX = side === 'left' ? 375 : 905;

    let basePose: Pose;
    let x: number;

    if (frame < 38) {
      basePose = {
        ...POSES.guard,
        y: breathe,
        torso: POSES.guard.torso + Math.sin(frame * 0.16) * 2,
      };
      x = startX;
    } else if (frame < 56) {
      const t = spring({
        frame: frame - 38,
        fps,
        config: { damping: 14, stiffness: 160 },
      });
      basePose = interpolatePose(POSES.guard, POSES.windup, t);
      x = interpolate(frame, [38, 56], [startX, side === 'left' ? startX - 28 : startX + 28], {
        extrapolateRight: 'clamp',
      });
    } else if (frame < IMPACT_FRAME) {
      const t = interpolate(frame, [56, 66], [0, 1], { extrapolateRight: 'clamp' });
      basePose = interpolatePose(POSES.windup, frame < 68 ? POSES.dash : POSES.punch, t);
      x = interpolate(frame, [56, IMPACT_FRAME], [side === 'left' ? startX - 28 : startX + 28, clashX], {
        extrapolateRight: 'clamp',
      });
    } else if (frame < 84) {
      // Brief hitstop holding punch pose at clash point
      basePose = POSES.punch;
      x = clashX;
    } else if (frame < 118) {
      const t = spring({
        frame: frame - 84,
        fps,
        config: { damping: 11, stiffness: 120 },
      });
      basePose = interpolatePose(POSES.punch, POSES.recoil, t);
      x = interpolate(t, [0, 1], [clashX, recoilX]);
    } else {
      const t = spring({
        frame: frame - 118,
        fps,
        config: { damping: 16, stiffness: 110 },
      });
      basePose = interpolatePose(POSES.recoil, POSES.guard, t);
      x = interpolate(t, [0, 1], [recoilX, side === 'left' ? startX + 40 : startX - 40]);
    }

    return {
      ...basePose,
      x,
      y: GROUND_Y - 96 + basePose.y,
    };
  };

  const itadoriPose = getFighterPose('left');
  const narutoPose = getFighterPose('right');

  // Impact white flash overlay
  const flashOpacity =
    frame >= IMPACT_FRAME && frame < IMPACT_FRAME + 6
      ? interpolate(frame, [IMPACT_FRAME, IMPACT_FRAME + 6], [0.42, 0], { extrapolateRight: 'clamp' })
      : 0;

  // Speed lines during dash
  const showSpeedLines = frame >= 56 && frame < 78;

  return (
    <AbsoluteFill style={{ backgroundColor: '#f8fafc' }}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ display: 'block' }}
      >
        <defs>
          <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="72%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>

        <g transform={`translate(${width / 2 + shakeX}, ${height / 2 + shakeY}) scale(${zoom}) translate(${-width / 2}, ${-height / 2})`}>
          {/* Sky/Arena backdrop */}
          <rect x={-40} y={-40} width={width + 80} height={height + 80} fill="url(#bgGrad)" />

          {/* Horizon line & ground shadow */}
          <line x1={-40} y1={GROUND_Y} x2={width + 40} y2={GROUND_Y} stroke="#94a3b8" strokeWidth={4} />
          <ellipse cx={itadoriPose.x} cy={GROUND_Y + 4} rx={58} ry={10} fill="#0f172a" opacity={0.14} />
          <ellipse cx={narutoPose.x} cy={GROUND_Y + 4} rx={58} ry={10} fill="#0f172a" opacity={0.14} />

          {/* Action speed lines during dash */}
          {showSpeedLines ? (
            <g opacity={0.35}>
              {[180, 250, 320, 410, 470].map((y, idx) => (
                <line
                  key={y}
                  x1={idx % 2 === 0 ? 40 : 120}
                  y1={y}
                  x2={idx % 2 === 0 ? 440 : 1160}
                  y2={y}
                  stroke="#334155"
                  strokeWidth={idx % 2 === 0 ? 3 : 2}
                  strokeLinecap="round"
                />
              ))}
            </g>
          ) : null}

          {/* Fighters */}
          <Itadori pose={itadoriPose} facing={1} scale={1.18} frame={frame} />
          <Naruto pose={narutoPose} facing={-1} scale={1.18} frame={frame} />

          {/* Impact burst & sparks at center clash */}
          <ImpactBurst startFrame={IMPACT_FRAME} frame={frame} x={640} y={GROUND_Y - 148} />
        </g>

        {/* Brief impact screen flash */}
        {flashOpacity > 0 ? (
          <rect x={0} y={0} width={width} height={height} fill="#ffffff" opacity={flashOpacity} />
        ) : null}

        {/* Minimal title badge */}
        <g transform="translate(36, 36)">
          <rect x={0} y={0} width={270} height={42} rx={10} fill="#0f172a" opacity={0.82} />
          <text
            x={18}
            y={27}
            fill="#f8fafc"
            fontSize={18}
            fontWeight={700}
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            ITADORI vs NARUTO • RIG DEMO
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
