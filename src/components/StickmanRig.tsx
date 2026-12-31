import React from 'react';
import { DEFAULT_RIG_DIMENSIONS, Pose, RigDimensions } from '../types/rig';

export interface StickmanRigProps {
  /** Joint angles and hip position */
  pose: Pose;
  /** 1 = facing right, -1 = facing left */
  facing?: 1 | -1;
  /** Overall scale factor */
  scale?: number;
  /** Base limb & body color */
  bodyColor?: string;
  /** Optional custom proportions */
  dimensions?: Partial<RigDimensions>;
  /** Custom head graphics (hair, hat, headband, eyes, mouth, scars) rendered centered at (0,0) */
  renderHead?: (frame: number) => React.ReactNode;
  /** Custom torso outfit graphics (hoodie collar, open jacket, vest, sash, pouch) */
  renderTorso?: (torsoLength: number) => React.ReactNode;
  /** Custom front hand effect (e.g. cursed energy flame, Rasengan) rendered centered at fist (0,0) */
  renderFrontHandEffect?: (frame: number) => React.ReactNode;
  /** Custom back hand effect rendered centered at fist (0,0) */
  renderBackHandEffect?: (frame: number) => React.ReactNode;
  /** Current animation frame passed to effect slots */
  frame?: number;
}

/**
 * Shared hierarchical SVG stickman rig with animated joints:
 * hip (root) -> torso -> head
 *             -> back/front thigh -> knee -> shin -> foot
 * torso -> shoulder -> upper arm -> elbow -> forearm -> fist (+ optional effect)
 */
export const StickmanRig: React.FC<StickmanRigProps> = ({
  pose,
  facing = 1,
  scale = 1,
  bodyColor = '#0f0f12',
  dimensions,
  renderHead,
  renderTorso,
  renderFrontHandEffect,
  renderBackHandEffect,
  frame = 0,
}) => {
  const d: RigDimensions = { ...DEFAULT_RIG_DIMENSIONS, ...dimensions };
  const shoulderY = -d.torsoLength + 6;
  const frontArmStretch = pose.frontArm.stretch ?? 1;
  const backArmStretch = pose.backArm.stretch ?? 1;

  const renderArm = (
    upper: number,
    lower: number,
    stretch: number,
    handEffect?: (f: number) => React.ReactNode
  ) => {
    const upperLen = d.upperArmLength * (stretch > 1.2 ? 1 + (stretch - 1) * 0.4 : 1);
    const foreLen = d.forearmLength * stretch;
    return (
      <g transform={`translate(0, ${shoulderY}) rotate(${upper})`}>
        <line
          x1={0}
          y1={0}
          x2={0}
          y2={upperLen}
          stroke={bodyColor}
          strokeWidth={d.limbWidth}
          strokeLinecap="round"
        />
        <g transform={`translate(0, ${upperLen}) rotate(${lower})`}>
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={foreLen}
            stroke={bodyColor}
            strokeWidth={d.limbWidth}
            strokeLinecap="round"
          />
          <g transform={`translate(0, ${foreLen})`}>
            <circle cx={0} cy={0} r={d.fistRadius} fill={bodyColor} />
            {handEffect ? handEffect(frame) : null}
          </g>
        </g>
      </g>
    );
  };

  const renderLeg = (upper: number, lower: number) => (
    <g transform={`rotate(${upper})`}>
      <line
        x1={0}
        y1={0}
        x2={0}
        y2={d.thighLength}
        stroke={bodyColor}
        strokeWidth={d.limbWidth}
        strokeLinecap="round"
      />
      <g transform={`translate(0, ${d.thighLength}) rotate(${lower})`}>
        <line
          x1={0}
          y1={0}
          x2={0}
          y2={d.shinLength}
          stroke={bodyColor}
          strokeWidth={d.limbWidth}
          strokeLinecap="round"
        />
        <line
          x1={0}
          y1={d.shinLength}
          x2={d.footLength}
          y2={d.shinLength}
          stroke={bodyColor}
          strokeWidth={d.limbWidth}
          strokeLinecap="round"
        />
      </g>
    </g>
  );

  return (
    <g transform={`translate(${pose.x}, ${pose.y}) scale(${facing * scale}, ${scale})`}>
      {/* Back leg */}
      {renderLeg(pose.backLeg.upper, pose.backLeg.lower)}

      {/* Torso + Back arm + Outfit + Head + Front arm */}
      <g transform={`rotate(${pose.torso})`}>
        {/* Back arm behind torso */}
        {renderArm(pose.backArm.upper, pose.backArm.lower, backArmStretch, renderBackHandEffect)}

        {/* Spine / Torso */}
        <line
          x1={0}
          y1={0}
          x2={0}
          y2={-d.torsoLength}
          stroke={bodyColor}
          strokeWidth={d.limbWidth + 1}
          strokeLinecap="round"
        />

        {/* Character outfit layer */}
        {renderTorso ? renderTorso(d.torsoLength) : null}

        {/* Head attached to top of torso */}
        <g transform={`translate(0, ${-d.torsoLength - d.headRadius + 6}) rotate(${pose.head})`}>
          {/* White round stickman head */}
          <circle
            cx={0}
            cy={0}
            r={d.headRadius}
            fill="#ffffff"
            stroke="#111111"
            strokeWidth={3.2}
          />
          {renderHead ? renderHead(frame) : null}
        </g>

        {/* Front leg attached at hip (drawn over torso base for clean silhouette) */}
      </g>

      {/* Front leg */}
      {renderLeg(pose.frontLeg.upper, pose.frontLeg.lower)}

      {/* Front arm drawn on top of torso for punch readability */}
      <g transform={`rotate(${pose.torso})`}>
        {renderArm(
          pose.frontArm.upper,
          pose.frontArm.lower,
          frontArmStretch,
          renderFrontHandEffect
        )}
      </g>
    </g>
  );
};
