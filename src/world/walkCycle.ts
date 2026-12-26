export interface WalkPose {
  legL: number;
  legR: number;
  armL: number;
  armR: number;
  /** 0 stands tall. 1 is the shortest, widest body. */
  squat: number;
}

export interface FoxWalkPose {
  fl: number;
  fr: number;
  bl: number;
  br: number;
}

/** Seconds for one human walk cycle. A run uses half of this. */
export const WALK_CYCLE = 0.64;
/** Equal stride step in radians between neighbouring human walk poses. */
export const WALK_STRIDE_STEP = 0.4;

/** One stride per foot. Equal 0.40 rad steps, second half mirrors the first. Held, not blended. */
function stride(legL: number, squat: number): WalkPose {
  const legR = -legL;
  return { legL, legR, armL: -0.75 * legL, armR: -0.75 * legR, squat };
}

export const WALK_POSES: WalkPose[] = [
  stride(0.6, 0.55),
  stride(0.2, 1),
  stride(-0.2, 0),
  stride(-0.6, 0.55),
  stride(-0.2, 1),
  stride(0.2, 0),
];

export const WALK_STAND: WalkPose = { legL: 0, legR: 0, armL: 0, armR: 0, squat: 0 };
/** Hips rest on a log. Both legs bend forward; arms hang. */
export const WALK_SIT: WalkPose = { legL: 1.35, legR: 1.35, armL: 0.25, armR: 0.25, squat: 0 };

/** Diagonal trot. Held, not blended. */
export const FOX_WALK_POSES: FoxWalkPose[] = [
  { fl: 0.7, fr: -0.7, bl: -0.7, br: 0.7 },
  { fl: 0.25, fr: -0.25, bl: -0.25, br: 0.25 },
  { fl: -0.7, fr: 0.7, bl: 0.7, br: -0.7 },
  { fl: -0.25, fr: 0.25, bl: 0.25, br: -0.25 },
];
export const FOX_WALK_STAND: FoxWalkPose = { fl: 0, fr: 0, bl: 0, br: 0 };
/** Low crouch: all four legs tuck. */
export const FOX_WALK_SIT: FoxWalkPose = { fl: 1.15, fr: 1.15, bl: 1.15, br: 1.15 };
