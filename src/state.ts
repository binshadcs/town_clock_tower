export const gs = {
  t: 0,
  keys: {} as Record<string, boolean>,
  camAngleH: Math.PI,
  camAngleV: 0.3,
  camDist: 8,
  isPointerLocked: false,
  playerVelY: 0,
  playerOnGround: true,
  playerSpeed: 0,
  planeMode: false,
  planeSpeed: 0,
  planeThrottle: 0,
  planeYawAngle: 0,
  planePitchAngle: 0,
  planeRollAngle: 0,
  planeMouseDeltaX: 0,
  planeMouseRawX: 0,
  doorAngle: 0,
  doorTarget: 0,
};

export const WALK_SPEED = 0.15;
export const RUN_SPEED = 0.32;
export const JUMP_FORCE = 0.45;
export const GRAVITY = -0.018;
export const SUPER_JUMP = 0.7;
