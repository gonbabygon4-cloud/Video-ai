/**
 * Joint angles in degrees for the shared StickmanRig.
 * 0° means pointing straight down (for limbs) or straight up (for torso/head).
 * Positive angles rotate clockwise (forward when facing right).
 */
export interface LimbAngles {
  /** Upper segment angle (shoulder or hip) in degrees */
  upper: number;
  /** Lower segment bend angle relative to upper segment (elbow or knee) in degrees */
  lower: number;
  /** Optional length multiplier for stretching attacks (e.g. Luffy's Gomu Gomu punch) */
  stretch?: number;
}

export interface Pose {
  /** Root hip translation relative to stage */
  x: number;
  y: number;
  /** Torso lean angle in degrees (positive = lean forward) */
  torso: number;
  /** Head tilt angle relative to torso in degrees */
  head: number;
  /** Back arm (shoulder -> elbow -> hand) */
  backArm: LimbAngles;
  /** Front arm (shoulder -> elbow -> hand) */
  frontArm: LimbAngles;
  /** Back leg (hip -> knee -> foot) */
  backLeg: LimbAngles;
  /** Front leg (hip -> knee -> foot) */
  frontLeg: LimbAngles;
}

export interface RigDimensions {
  torsoLength: number;
  headRadius: number;
  upperArmLength: number;
  forearmLength: number;
  thighLength: number;
  shinLength: number;
  limbWidth: number;
  footLength: number;
  fistRadius: number;
}

export const DEFAULT_RIG_DIMENSIONS: RigDimensions = {
  torsoLength: 68,
  headRadius: 34,
  upperArmLength: 42,
  forearmLength: 42,
  thighLength: 48,
  shinLength: 48,
  limbWidth: 11,
  footLength: 18,
  fistRadius: 9,
};

export type CharacterId = 'itadori' | 'naruto' | 'luffy';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const lerpLimb = (a: LimbAngles, b: LimbAngles, t: number): LimbAngles => ({
  upper: lerp(a.upper, b.upper, t),
  lower: lerp(a.lower, b.lower, t),
  stretch: lerp(a.stretch ?? 1, b.stretch ?? 1, t),
});

/**
 * Smoothly interpolate between two Pose objects at progress t in [0, 1].
 */
export const interpolatePose = (from: Pose, to: Pose, t: number): Pose => {
  const clamped = Math.max(0, Math.min(1, t));
  return {
    x: lerp(from.x, to.x, clamped),
    y: lerp(from.y, to.y, clamped),
    torso: lerp(from.torso, to.torso, clamped),
    head: lerp(from.head, to.head, clamped),
    backArm: lerpLimb(from.backArm, to.backArm, clamped),
    frontArm: lerpLimb(from.frontArm, to.frontArm, clamped),
    backLeg: lerpLimb(from.backLeg, to.backLeg, clamped),
    frontLeg: lerpLimb(from.frontLeg, to.frontLeg, clamped),
  };
};

/**
 * Reusable base combat poses (relative x=0, y=0).
 */
export const POSES = {
  guard: {
    x: 0,
    y: 0,
    torso: 10,
    head: -8,
    backArm: { upper: -35, lower: -85, stretch: 1 },
    frontArm: { upper: -55, lower: -95, stretch: 1 },
    backLeg: { upper: 32, lower: 22 },
    frontLeg: { upper: -28, lower: 32 },
  } satisfies Pose,

  windup: {
    x: 0,
    y: 4,
    torso: -12,
    head: 10,
    backArm: { upper: 58, lower: -42, stretch: 1 },
    frontArm: { upper: 45, lower: -60, stretch: 1 },
    backLeg: { upper: 42, lower: 28 },
    frontLeg: { upper: -34, lower: 38 },
  } satisfies Pose,

  dash: {
    x: 0,
    y: 12,
    torso: 30,
    head: -22,
    backArm: { upper: 55, lower: -25, stretch: 1 },
    frontArm: { upper: -72, lower: -35, stretch: 1 },
    backLeg: { upper: 55, lower: 15 },
    frontLeg: { upper: -45, lower: 65 },
  } satisfies Pose,

  punch: {
    x: 0,
    y: 6,
    torso: 22,
    head: -16,
    backArm: { upper: 48, lower: -52, stretch: 1 },
    frontArm: { upper: -92, lower: -4, stretch: 1.15 },
    backLeg: { upper: 44, lower: 12 },
    frontLeg: { upper: -36, lower: 44 },
  } satisfies Pose,

  recoil: {
    x: 0,
    y: 4,
    torso: -22,
    head: -14,
    backArm: { upper: -125, lower: -30, stretch: 1 },
    frontArm: { upper: -110, lower: -45, stretch: 1 },
    backLeg: { upper: 38, lower: 30 },
    frontLeg: { upper: -24, lower: 18 },
  } satisfies Pose,

  stretchPunch: {
    x: 0,
    y: 6,
    torso: 20,
    head: -14,
    backArm: { upper: 50, lower: -38, stretch: 1 },
    frontArm: { upper: -90, lower: 0, stretch: 2.3 },
    backLeg: { upper: 42, lower: 12 },
    frontLeg: { upper: -38, lower: 42 },
  } satisfies Pose,
};
