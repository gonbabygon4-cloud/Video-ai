import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Itadori } from '../components/characters/Itadori';
import { Luffy } from '../components/characters/Luffy';
import { Naruto } from '../components/characters/Naruto';
import { ImpactBurst } from '../components/effects/ImpactEffects';
import { interpolatePose, Pose, POSES } from '../types/rig';

const GROUND_Y = 555;
const CLASH_1 = 64;
const CLASH_2 = 102;
const LUFFY_LAND = 142;
const CLIMAX = 228;

/**
 * 10-second (300 frames @ 30fps) epic 3-way combat scene:
 *   0-36:    Dramatic standoff & aura charge
 *  36-72:    Dash & Clash #1 (Itadori vs Naruto)
 *  72-118:   Rapid close-quarters exchange & Clash #2
 * 118-168:   Luffy slams down from the sky between them
 * 168-228:   3-way buildup (Luffy stretch punch, Itadori cursed fist, Naruto Rasengan)
 * 228-252:   CLIMAX 3-way impact, hitstop, flash, giant shockwaves & camera shake
 * 252-300:   Heroic recoil & settle
 */
export const EpicCombat10s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Compute combined camera shake from all major impacts
  const shakeAt = (impactFrame: number, power: number, duration: number) => {
    const local = frame - impactFrame;
    if (local < 0 || local >= duration) return 0;
    return interpolate(local, [0, duration], [power, 0], { extrapolateRight: 'clamp' });
  };
  const shakePower =
    shakeAt(CLASH_1, 14, 16) +
    shakeAt(CLASH_2, 16, 16) +
    shakeAt(LUFFY_LAND, 18, 18) +
    shakeAt(CLIMAX, 26, 26);

  const shakeX = shakePower * Math.sin(frame * 3.1);
  const shakeY = shakePower * Math.cos(frame * 3.9);

  // Dynamic camera zoom
  const zoom =
    frame >= CLIMAX - 10 && frame <= CLIMAX + 24
      ? interpolate(frame, [CLIMAX - 10, CLIMAX, CLIMAX + 24], [1.02, 1.13, 1.0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : frame >= CLASH_1 - 6 && frame <= CLASH_2 + 12
        ? 1.05
        : 1.0;

  const breathe = Math.sin(frame * 0.16) * 4;

  // --- ITADORI POSE (Left side, facing right) ---
  const getItadoriPose = (): Pose => {
    let p: Pose = POSES.guard;
    let x = 280;

    if (frame < 36) {
      p = { ...POSES.guard, y: breathe };
      x = 280;
    } else if (frame < CLASH_1) {
      const t = interpolate(frame, [36, 52], [0, 1], { extrapolateRight: 'clamp' });
      p = interpolatePose(POSES.guard, frame < 52 ? POSES.dash : POSES.punch, t);
      x = interpolate(frame, [36, CLASH_1], [280, 540], { extrapolateRight: 'clamp' });
    } else if (frame < 74) {
      p = POSES.punch;
      x = 540;
    } else if (frame < CLASH_2) {
      const t = spring({ frame: frame - 74, fps, config: { damping: 12, stiffness: 180 } });
      p = interpolatePose(POSES.recoil, POSES.punch, t);
      x = interpolate(frame, [74, CLASH_2], [440, 560], { extrapolateRight: 'clamp' });
    } else if (frame < 142) {
      const t = spring({ frame: frame - CLASH_2, fps, config: { damping: 13, stiffness: 130 } });
      p = interpolatePose(POSES.punch, POSES.recoil, t);
      x = interpolate(t, [0, 1], [560, 290]);
    } else if (frame < 192) {
      const t = spring({ frame: frame - 142, fps, config: { damping: 14, stiffness: 140 } });
      p = interpolatePose(POSES.guard, POSES.windup, t);
      x = interpolate(t, [0, 1], [290, 240]);
    } else if (frame < CLIMAX) {
      const t = interpolate(frame, [192, 212], [0, 1], { extrapolateRight: 'clamp' });
      p = interpolatePose(POSES.windup, POSES.punch, t);
      x = interpolate(frame, [192, CLIMAX], [240, 525], { extrapolateRight: 'clamp' });
    } else if (frame < 242) {
      p = POSES.punch;
      x = 525;
    } else {
      const t = spring({ frame: frame - 242, fps, config: { damping: 13, stiffness: 110 } });
      p = interpolatePose(POSES.recoil, POSES.guard, t);
      x = interpolate(t, [0, 1], [525, 290]);
    }

    return { ...p, x, y: GROUND_Y - 96 + p.y };
  };

  // --- NARUTO POSE (Right side, facing left) ---
  const getNarutoPose = (): Pose => {
    let p: Pose = POSES.guard;
    let x = 1000;

    if (frame < 36) {
      p = { ...POSES.guard, y: breathe * 0.9 };
      x = 1000;
    } else if (frame < CLASH_1) {
      const t = interpolate(frame, [36, 52], [0, 1], { extrapolateRight: 'clamp' });
      p = interpolatePose(POSES.guard, frame < 52 ? POSES.dash : POSES.punch, t);
      x = interpolate(frame, [36, CLASH_1], [1000, 740], { extrapolateRight: 'clamp' });
    } else if (frame < 74) {
      p = POSES.punch;
      x = 740;
    } else if (frame < CLASH_2) {
      const t = spring({ frame: frame - 74, fps, config: { damping: 12, stiffness: 180 } });
      p = interpolatePose(POSES.recoil, POSES.punch, t);
      x = interpolate(frame, [74, CLASH_2], [840, 720], { extrapolateRight: 'clamp' });
    } else if (frame < 142) {
      const t = spring({ frame: frame - CLASH_2, fps, config: { damping: 13, stiffness: 130 } });
      p = interpolatePose(POSES.punch, POSES.recoil, t);
      x = interpolate(t, [0, 1], [720, 990]);
    } else if (frame < 192) {
      const t = spring({ frame: frame - 142, fps, config: { damping: 14, stiffness: 140 } });
      p = interpolatePose(POSES.guard, POSES.windup, t);
      x = interpolate(t, [0, 1], [990, 1040]);
    } else if (frame < CLIMAX) {
      const t = interpolate(frame, [192, 212], [0, 1], { extrapolateRight: 'clamp' });
      p = interpolatePose(POSES.windup, POSES.punch, t);
      x = interpolate(frame, [192, CLIMAX], [1040, 755], { extrapolateRight: 'clamp' });
    } else if (frame < 242) {
      p = POSES.punch;
      x = 755;
    } else {
      const t = spring({ frame: frame - 242, fps, config: { damping: 13, stiffness: 110 } });
      p = interpolatePose(POSES.recoil, POSES.guard, t);
      x = interpolate(t, [0, 1], [755, 990]);
    }

    return { ...p, x, y: GROUND_Y - 96 + p.y };
  };

  // --- LUFFY POSE (Drops from sky at frame 118, joins 3-way climax with stretching punch) ---
  const showLuffy = frame >= 118;
  const getLuffyPose = (): Pose => {
    let p: Pose = POSES.guard;
    let x = 640;
    let yOffset = 0;

    if (frame < LUFFY_LAND) {
      p = POSES.dash;
      x = 640;
      yOffset = interpolate(frame, [118, LUFFY_LAND], [-520, 0], { extrapolateRight: 'clamp' });
    } else if (frame < 176) {
      const t = spring({ frame: frame - LUFFY_LAND, fps, config: { damping: 12, stiffness: 140 } });
      p = interpolatePose(POSES.windup, POSES.guard, t);
      x = interpolate(t, [0, 1], [640, 420]);
    } else if (frame < CLIMAX) {
      const t = interpolate(frame, [176, 206], [0, 1], { extrapolateRight: 'clamp' });
      p = interpolatePose(POSES.windup, POSES.stretchPunch, t);
      x = 420;
      yOffset = -18;
    } else if (frame < 242) {
      p = POSES.stretchPunch;
      x = 420;
      yOffset = -18;
    } else {
      const t = spring({ frame: frame - 242, fps, config: { damping: 14, stiffness: 115 } });
      p = interpolatePose(POSES.stretchPunch, POSES.guard, t);
      x = interpolate(t, [0, 1], [420, 640]);
    }

    return { ...p, x, y: GROUND_Y - 96 + p.y + yOffset };
  };

  const itadoriPose = getItadoriPose();
  const narutoPose = getNarutoPose();
  const luffyPose = getLuffyPose();

  // Impact white flash
  const flashOpacity = Math.max(
    frame >= CLASH_1 && frame < CLASH_1 + 5
      ? interpolate(frame, [CLASH_1, CLASH_1 + 5], [0.35, 0], { extrapolateRight: 'clamp' })
      : 0,
    frame >= CLASH_2 && frame < CLASH_2 + 5
      ? interpolate(frame, [CLASH_2, CLASH_2 + 5], [0.35, 0], { extrapolateRight: 'clamp' })
      : 0,
    frame >= CLIMAX && frame < CLIMAX + 10
      ? interpolate(frame, [CLIMAX, CLIMAX + 10], [0.75, 0], { extrapolateRight: 'clamp' })
      : 0
  );

  // Action speed lines during dashes and climax
  const showSpeedLines =
    (frame >= 42 && frame <= 68) ||
    (frame >= 82 && frame <= 108) ||
    (frame >= 198 && frame <= 246);

  // Ending title opacity
  const endCardOpacity =
    frame >= 260 ? interpolate(frame, [260, 280], [0, 1], { extrapolateRight: 'clamp' }) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0f172a' }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
        <defs>
          <linearGradient id="epicSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="52%" stopColor="#1e293b" />
            <stop offset="78%" stopColor="#475569" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
          <radialGradient id="climaxGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g
          transform={`translate(${width / 2 + shakeX}, ${height / 2 + shakeY}) scale(${zoom}) translate(${-width / 2}, ${-height / 2})`}
        >
          {/* Dramatic night-arena sky */}
          <rect x={-60} y={-60} width={width + 120} height={height + 120} fill="url(#epicSky)" />

          {/* Arena moon / energy glow behind center */}
          <circle cx={640} cy={270} r={190} fill="#38bdf8" opacity={0.1} />
          {frame >= 192 && frame <= 252 ? (
            <circle cx={640} cy={GROUND_Y - 140} r={340} fill="url(#climaxGlow)" />
          ) : null}

          {/* Ground plane */}
          <rect x={-60} y={GROUND_Y} width={width + 120} height={240} fill="#0b1120" />
          <line x1={-60} y1={GROUND_Y} x2={width + 60} y2={GROUND_Y} stroke="#38bdf8" strokeWidth={3} opacity={0.65} />

          {/* Speed lines */}
          {showSpeedLines ? (
            <g opacity={0.42}>
              {[130, 210, 290, 380, 460, 520].map((y, idx) => (
                <line
                  key={y}
                  x1={idx % 2 === 0 ? -20 : 120}
                  y1={y}
                  x2={idx % 2 === 0 ? 480 : 1300}
                  y2={y}
                  stroke={idx % 3 === 0 ? '#7dd3fc' : '#f8fafc'}
                  strokeWidth={idx % 2 === 0 ? 3.5 : 2}
                  strokeLinecap="round"
                />
              ))}
            </g>
          ) : null}

          {/* Ground shadows */}
          <ellipse cx={itadoriPose.x} cy={GROUND_Y + 6} rx={58} ry={10} fill="#000000" opacity={0.45} />
          <ellipse cx={narutoPose.x} cy={GROUND_Y + 6} rx={58} ry={10} fill="#000000" opacity={0.45} />
          {showLuffy ? (
            <ellipse cx={luffyPose.x} cy={GROUND_Y + 6} rx={54} ry={10} fill="#000000" opacity={0.45} />
          ) : null}

          {/* Characters */}
          <Itadori pose={itadoriPose} facing={1} scale={1.16} frame={frame} />
          <Naruto pose={narutoPose} facing={-1} scale={1.16} frame={frame} />
          {showLuffy ? <Luffy pose={luffyPose} facing={1} scale={1.12} frame={frame} /> : null}

          {/* Impact bursts */}
          <ImpactBurst startFrame={CLASH_1} frame={frame} x={640} y={GROUND_Y - 148} />
          <ImpactBurst startFrame={CLASH_2} frame={frame} x={640} y={GROUND_Y - 140} />
          <ImpactBurst startFrame={LUFFY_LAND} frame={frame} x={640} y={GROUND_Y - 10} />
          <g transform="translate(640, 405) scale(1.75) translate(-640, -405)">
            <ImpactBurst startFrame={CLIMAX} frame={frame} x={640} y={405} />
          </g>
        </g>

        {/* Impact flash overlay */}
        {flashOpacity > 0 ? (
          <rect x={0} y={0} width={width} height={height} fill="#e0f2fe" opacity={flashOpacity} />
        ) : null}

        {/* Top badge */}
        <g transform="translate(36, 32)">
          <rect x={0} y={0} width={356} height={42} rx={10} fill="#0f172a" stroke="#38bdf8" strokeWidth={1.5} opacity={0.88} />
          <text
            x={18}
            y={27}
            fill="#f8fafc"
            fontSize={17}
            fontWeight={700}
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            ITADORI × NARUTO × LUFFY • 10S COMBAT
          </text>
        </g>

        {/* Subtle end title */}
        {endCardOpacity > 0 ? (
          <g opacity={endCardOpacity} transform="translate(640, 145)">
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fill="#f8fafc"
              fontSize={44}
              fontWeight={800}
              letterSpacing={4}
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              TRIPLE CLASH!
            </text>
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
