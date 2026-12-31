import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Itadori } from '../components/characters/Itadori';
import { Luffy } from '../components/characters/Luffy';
import { ImpactBurst } from '../components/effects/ImpactEffects';
import { interpolatePose, Pose, POSES } from '../types/rig';

const GROUND_Y = 555;
const DIVERGENT_HIT = 78;
const CLIMAX_HIT = 218;

/**
 * 10-second (300 frames @ 30fps) battle following STYLE_BLUEPRINT.md & camera_vfx_presets.json:
 * - Shot 1 (0-45):    Clean dojo standoff
 * - Shot 2 (45-95):   Itadori Divergent Fist (2-beat blue cursed energy impact)
 * - Shot 3 (95-155):  Luffy activates Gear 3 (giant fist expansion, Slate palette)
 * - Shot 4 (155-218): Buildup (Black Flash dark-red lightning vs Gear 3 giant fist)
 * - Shot 5 (218-242): CLIMAX Black Flash x Gear 3 (blackFlash impactFrame, hitStop 7f, heavy shake)
 * - Shot 6 (242-300): Recoil, ground crack, dust settle, title card
 */
export const ItadoriVsLuffyGear3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Screen shake matching config/camera_vfx_presets.json
  const shakeAt = (impactFrame: number, amplitude: number, duration: number, fx: number, fy: number) => {
    const local = frame - impactFrame;
    if (local < 0 || local >= duration) return { x: 0, y: 0 };
    const amp = interpolate(local, [0, duration], [amplitude, 0], { extrapolateRight: 'clamp' });
    return {
      x: amp * Math.sin(frame * fx),
      y: amp * Math.cos(frame * fy),
    };
  };

  const s1 = shakeAt(DIVERGENT_HIT, 10, 10, 2.9, 3.7);
  const s2 = shakeAt(DIVERGENT_HIT + 10, 16, 14, 3.1, 3.9);
  const s3 = shakeAt(CLIMAX_HIT, 26, 26, 3.4, 4.2);
  const shakeX = s1.x + s2.x + s3.x;
  const shakeY = s1.y + s2.y + s3.y;

  // Zoom punch matching presets
  const zoom =
    frame >= CLIMAX_HIT - 4 && frame <= CLIMAX_HIT + 24
      ? interpolate(frame, [CLIMAX_HIT - 4, CLIMAX_HIT + 2, CLIMAX_HIT + 24], [1.0, 1.13, 1.0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : frame >= DIVERGENT_HIT - 3 && frame <= DIVERGENT_HIT + 14
        ? interpolate(frame, [DIVERGENT_HIT - 3, DIVERGENT_HIT + 1, DIVERGENT_HIT + 14], [1.0, 1.05, 1.0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        : 1.0;

  const breathe = Math.sin(frame * 0.16) * 4;

  // --- ITADORI POSE (left, facing right) ---
  const getItadoriPose = (): Pose => {
    let p: Pose = POSES.guard;
    let x = 290;

    if (frame < 45) {
      p = { ...POSES.guard, y: breathe };
      x = 290;
    } else if (frame < DIVERGENT_HIT) {
      const t = interpolate(frame, [45, 62], [0, 1], { extrapolateRight: 'clamp' });
      p = interpolatePose(POSES.guard, frame < 62 ? POSES.dash : POSES.punch, t);
      x = interpolate(frame, [45, DIVERGENT_HIT], [290, 565], { extrapolateRight: 'clamp' });
    } else if (frame < 95) {
      p = POSES.punch;
      x = 565;
    } else if (frame < 155) {
      const t = spring({ frame: frame - 95, fps, config: { damping: 14, stiffness: 120 } });
      p = interpolatePose(POSES.punch, POSES.recoil, t);
      x = interpolate(t, [0, 1], [565, 290]);
    } else if (frame < 192) {
      const t = spring({ frame: frame - 155, fps, config: { damping: 13, stiffness: 150 } });
      p = interpolatePose(POSES.guard, POSES.windup, t);
      x = interpolate(t, [0, 1], [290, 230]);
    } else if (frame < CLIMAX_HIT) {
      const t = interpolate(frame, [192, 208], [0, 1], { extrapolateRight: 'clamp' });
      p = interpolatePose(POSES.windup, POSES.punch, t);
      x = interpolate(frame, [192, CLIMAX_HIT], [230, 520], { extrapolateRight: 'clamp' });
    } else if (frame < CLIMAX_HIT + 7) {
      // 7-frame climax hitStop
      p = POSES.punch;
      x = 520;
    } else {
      const t = spring({ frame: frame - (CLIMAX_HIT + 7), fps, config: { damping: 12, stiffness: 110 } });
      p = interpolatePose(POSES.recoil, POSES.guard, t);
      x = interpolate(t, [0, 1], [520, 300]);
    }

    return { ...p, x, y: GROUND_Y - 96 + p.y };
  };

  // --- LUFFY POSE (right, facing left) ---
  const getLuffyPose = (): Pose => {
    let p: Pose = POSES.guard;
    let x = 980;

    if (frame < 45) {
      p = { ...POSES.guard, y: breathe * 0.9 };
      x = 980;
    } else if (frame < DIVERGENT_HIT) {
      p = POSES.guard;
      x = 980;
    } else if (frame < 95) {
      const t = spring({ frame: frame - DIVERGENT_HIT, fps, config: { damping: 12, stiffness: 160 } });
      p = interpolatePose(POSES.guard, POSES.recoil, t);
      x = interpolate(t, [0, 1], [980, 1020]);
    } else if (frame < 155) {
      const t = spring({ frame: frame - 95, fps, config: { damping: 13, stiffness: 130 } });
      p = interpolatePose(POSES.recoil, POSES.windup, t);
      x = interpolate(t, [0, 1], [1020, 960]);
    } else if (frame < CLIMAX_HIT) {
      const t = interpolate(frame, [180, 212], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
      p = interpolatePose(POSES.windup, POSES.punch, t);
      x = interpolate(frame, [180, CLIMAX_HIT], [960, 790], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    } else if (frame < CLIMAX_HIT + 7) {
      p = POSES.punch;
      x = 790;
    } else {
      const t = spring({ frame: frame - (CLIMAX_HIT + 7), fps, config: { damping: 12, stiffness: 110 } });
      p = interpolatePose(POSES.recoil, POSES.guard, t);
      x = interpolate(t, [0, 1], [790, 980]);
    }

    return { ...p, x, y: GROUND_Y - 96 + p.y };
  };

  const itadoriPose = getItadoriPose();
  const luffyPose = getLuffyPose();

  // Black Flash inverted frame (3 frames right at climax)
  const isBlackFlashFrame = frame >= CLIMAX_HIT && frame < CLIMAX_HIT + 3;

  // Background transitions according to STYLE_BLUEPRINT.md
  const bgTop = isBlackFlashFrame
    ? '#09090b'
    : frame < 95
      ? '#ffffff'
      : frame < 190
        ? '#94a3b8'
        : '#0f172a';
  const bgBottom = isBlackFlashFrame
    ? '#09090b'
    : frame < 95
      ? '#e5e7eb'
      : frame < 190
        ? '#7c6f8a'
        : '#0b1120';

  // Gear 3 giant fist radius growth
  const gear3Scale =
    frame < 105
      ? 0
      : frame < 145
        ? interpolate(frame, [105, 145], [0.2, 1], { extrapolateRight: 'clamp' })
        : frame < CLIMAX_HIT + 30
          ? 1
          : interpolate(frame, [CLIMAX_HIT + 30, CLIMAX_HIT + 60], [1, 0], { extrapolateRight: 'clamp' });

  const gear3X = luffyPose.x - 108;
  const gear3Y = luffyPose.y - 36;

  // Black Flash lightning visibility
  const showBlackFlash = frame >= 182 && frame <= CLIMAX_HIT + 18;
  const showSpeedLines = (frame >= 48 && frame <= 80) || (frame >= 190 && frame <= 232);
  const showGroundCrack = frame >= CLIMAX_HIT;

  const endTitleOpacity =
    frame >= 256 ? interpolate(frame, [256, 276], [0, 1], { extrapolateRight: 'clamp' }) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: bgTop }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
        <defs>
          <linearGradient id="arenaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={bgTop} />
            <stop offset="76%" stopColor={bgBottom} />
            <stop offset="100%" stopColor={bgBottom} />
          </linearGradient>
        </defs>

        <g
          transform={`translate(${width / 2 + shakeX}, ${height / 2 + shakeY}) scale(${zoom}) translate(${-width / 2}, ${-height / 2})`}
        >
          {/* Background */}
          <rect x={-60} y={-60} width={width + 120} height={height + 120} fill="url(#arenaGrad)" />

          {/* Horizon line */}
          <line
            x1={-60}
            y1={GROUND_Y}
            x2={width + 60}
            y2={GROUND_Y}
            stroke={isBlackFlashFrame ? '#ef4444' : frame >= 190 ? '#dc2626' : '#64748b'}
            strokeWidth={3.5}
          />

          {/* Ground crack decal after climax */}
          {showGroundCrack ? (
            <g transform={`translate(640, ${GROUND_Y + 4})`} stroke={isBlackFlashFrame ? '#ef4444' : '#0f172a'} strokeWidth={4} strokeLinecap="round">
              <path d="M -92 18 L -42 2 L -8 24 L 36 0 L 92 20" fill="none" />
              <path d="M -60 -2 L -20 12 M 20 -2 L 62 10 M -8 24 L 6 48" fill="none" />
            </g>
          ) : null}

          {/* Speed lines */}
          {showSpeedLines ? (
            <g opacity={isBlackFlashFrame ? 0.85 : 0.42}>
              {[120, 200, 285, 375, 455, 515].map((y, idx) => (
                <line
                  key={y}
                  x1={idx % 2 === 0 ? -20 : 140}
                  y1={y}
                  x2={idx % 2 === 0 ? 500 : 1300}
                  y2={y}
                  stroke={isBlackFlashFrame ? '#ef4444' : frame >= 190 ? '#7dd3fc' : '#334155'}
                  strokeWidth={idx % 2 === 0 ? 4 : 2.5}
                  strokeLinecap="round"
                />
              ))}
            </g>
          ) : null}

          {/* Shadows */}
          <ellipse cx={itadoriPose.x} cy={GROUND_Y + 6} rx={58} ry={10} fill="#000000" opacity={0.28} />
          <ellipse cx={luffyPose.x} cy={GROUND_Y + 6} rx={62} ry={11} fill="#000000" opacity={0.28} />

          {/* Characters */}
          <Itadori pose={itadoriPose} facing={1} scale={1.18} frame={frame} />
          <Luffy pose={luffyPose} facing={-1} scale={1.18} frame={frame} />

          {/* Luffy Gear 3 giant fist overlay */}
          {gear3Scale > 0 ? (
            <g transform={`translate(${gear3X}, ${gear3Y}) scale(${gear3Scale})`}>
              <circle cx={0} cy={0} r={58} fill="#111111" stroke="#dc2626" strokeWidth={5} />
              <path d="M -32 -18 Q -18 -38 10 -32 M -26 6 Q -6 -10 22 -4 M -18 28 Q 2 18 26 22" fill="none" stroke="#3f3f46" strokeWidth={5} strokeLinecap="round" />
            </g>
          ) : null}

          {/* Black Flash dark-red lightning bolts */}
          {showBlackFlash ? (
            <g transform={`translate(${itadoriPose.x + 110}, ${itadoriPose.y - 36})`} strokeLinecap="round" strokeLinejoin="round">
              <path
                d="M -20 -90 L 10 -30 L -15 -10 L 28 55"
                fill="none"
                stroke="#ef4444"
                strokeWidth={10}
              />
              <path
                d="M -20 -90 L 10 -30 L -15 -10 L 28 55"
                fill="none"
                stroke="#09090b"
                strokeWidth={5}
              />
              <path
                d="M 55 -70 L 8 -18 L 36 12 L -32 76"
                fill="none"
                stroke="#ef4444"
                strokeWidth={8}
              />
              <path
                d="M 55 -70 L 8 -18 L 36 12 L -32 76"
                fill="none"
                stroke="#09090b"
                strokeWidth={4}
              />
            </g>
          ) : null}

          {/* Impact bursts */}
          <ImpactBurst startFrame={DIVERGENT_HIT} frame={frame} x={645} y={GROUND_Y - 148} />
          <ImpactBurst startFrame={DIVERGENT_HIT + 10} frame={frame} x={665} y={GROUND_Y - 144} />
          <g transform="translate(640, 405) scale(1.8) translate(-640, -405)">
            <ImpactBurst startFrame={CLIMAX_HIT} frame={frame} x={640} y={405} />
          </g>
        </g>

        {/* Title badge */}
        <g transform="translate(36, 32)">
          <rect x={0} y={0} width={376} height={42} rx={10} fill="#0f172a" stroke="#ef4444" strokeWidth={1.6} opacity={0.9} />
          <text
            x={18}
            y={27}
            fill="#f8fafc"
            fontSize={16.5}
            fontWeight={700}
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            ITADORI BLACK FLASH × LUFFY GEAR 3
          </text>
        </g>

        {/* End title */}
        {endTitleOpacity > 0 ? (
          <g opacity={endTitleOpacity} transform="translate(640, 150)">
            <text
              x={0}
              y={0}
              textAnchor="middle"
              fill="#f8fafc"
              fontSize={44}
              fontWeight={800}
              letterSpacing={3}
              fontFamily="system-ui, -apple-system, sans-serif"
            >
              BLACK FLASH × GEAR 3
            </text>
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};
