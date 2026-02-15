import * as THREE from 'three';
import { gs, WALK_SPEED, RUN_SPEED, JUMP_FORCE, GRAVITY, SUPER_JUMP } from './state';
import { checkCollision } from './collision';
import type { NpcData } from './npcs';
import { updateVehicles, type VehicleData } from './vehicles';
import { updateFarm, type FarmData } from './farm';

export interface GameRefs {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  player: THREE.Group;
  planeGroup: THREE.Group;
  doorLeftMesh: THREE.Mesh;
  doorRightMesh: THREE.Mesh;
  T: THREE.Group;
  clockGroups: THREE.Group[];
  npcList: NpcData[];
  vehicleList: VehicleData[];
  farmData: FarmData;
  beacon: THREE.PointLight;
  doorMsgEl: HTMLElement;
}

let r: GameRefs;

/* ── Cached references (populated once, used every frame) ── */
const pCache: {
  ll?: THREE.Object3D; rl?: THREE.Object3D;
  la?: THREE.Object3D; ra?: THREE.Object3D;
  emblem?: THREE.Mesh; hpL?: THREE.Mesh; hpR?: THREE.Mesh; muzzle?: THREE.Mesh;
} = {};
let clouds: THREE.Object3D[] = [];
let waterMeshes: THREE.Mesh[] = [];
let flagObj: THREE.Object3D | null = null;
let clockHands: { h: THREE.Object3D; m: THREE.Object3D; s: THREE.Object3D }[] = [];

export function startGameLoop(refs: GameRefs) {
  r = refs;

  // Cache player limbs (avoids traverse every frame)
  pCache.ll = r.player.getObjectByName('leftLeg') ?? undefined;
  pCache.rl = r.player.getObjectByName('rightLeg') ?? undefined;
  pCache.la = r.player.getObjectByName('leftArm') ?? undefined;
  pCache.ra = r.player.getObjectByName('rightArm') ?? undefined;
  pCache.emblem = r.player.getObjectByName('emblem') as THREE.Mesh ?? undefined;
  pCache.hpL = r.player.getObjectByName('hpGlowL') as THREE.Mesh ?? undefined;
  pCache.hpR = r.player.getObjectByName('hpGlowR') as THREE.Mesh ?? undefined;
  pCache.muzzle = r.player.getObjectByName('muzzleGlow') as THREE.Mesh ?? undefined;

  // Cache clouds, water, flag (avoids scene.traverse every frame)
  r.scene.traverse((c: THREE.Object3D) => {
    if (c.name === 'cloud') clouds.push(c);
    if (c.name === 'water' || c.name === 'pond') waterMeshes.push(c as THREE.Mesh);
  });
  r.T.traverse((c: THREE.Object3D) => {
    if (c.name === 'flag') flagObj = c;
  });

  // Cache clock hands (avoids clockGroup.traverse every frame)
  r.clockGroups.forEach(cg => {
    const hh = cg.getObjectByName('hourHand');
    const mh = cg.getObjectByName('minuteHand');
    const sh = cg.getObjectByName('secondHand');
    if (hh && mh && sh) clockHands.push({ h: hh, m: mh, s: sh });
  });

  animate();
}

function updatePlayer() {
  if (gs.planeMode) return;

  const isRunning = gs.keys['ShiftLeft'] || gs.keys['ShiftRight'];
  const spd = isRunning ? RUN_SPEED : WALK_SPEED;
  let moving = false;
  let moveX = 0, moveZ = 0;

  if (gs.keys['ArrowUp'] || gs.keys['KeyW']) { moveZ -= 1; moving = true; }
  if (gs.keys['ArrowDown'] || gs.keys['KeyS']) { moveZ += 1; moving = true; }
  if (gs.keys['ArrowLeft'] || gs.keys['KeyA']) { moveX -= 1; moving = true; }
  if (gs.keys['ArrowRight'] || gs.keys['KeyD']) { moveX += 1; moving = true; }

  if (moving) {
    const angle = gs.camAngleH;
    let dx = moveX * Math.cos(angle) + moveZ * Math.sin(angle);
    let dz = -moveX * Math.sin(angle) + moveZ * Math.cos(angle);
    const len = Math.sqrt(dx * dx + dz * dz);
    if (len > 0) { dx /= len; dz /= len; }

    const newX = r.player.position.x + dx * spd;
    const newZ = r.player.position.z + dz * spd;
    if (!checkCollision(newX, newZ, gs.doorAngle)) {
      r.player.position.x = newX;
      r.player.position.z = newZ;
    } else if (!checkCollision(newX, r.player.position.z, gs.doorAngle)) {
      r.player.position.x = newX;
    } else if (!checkCollision(r.player.position.x, newZ, gs.doorAngle)) {
      r.player.position.z = newZ;
    }

    r.player.rotation.y = Math.atan2(dx, dz);
    gs.playerSpeed = spd;
  } else {
    gs.playerSpeed = 0;
  }

  // Jump
  if (gs.keys['Space'] && gs.playerOnGround) {
    const jumpPower = isRunning ? SUPER_JUMP : JUMP_FORCE;
    gs.playerVelY = jumpPower;
    gs.playerOnGround = false;
  }

  // Gravity
  gs.playerVelY += GRAVITY;
  r.player.position.y += gs.playerVelY;
  if (r.player.position.y <= 0) {
    r.player.position.y = 0;
    gs.playerVelY = 0;
    gs.playerOnGround = true;
  }

  // Animate limbs (cached refs — no traverse)
  const limbSpeed = isRunning ? 12 : 6;
  const limbAmp = isRunning ? .6 : .35;
  if (pCache.ll) pCache.ll.rotation.x = moving ? Math.sin(gs.t * limbSpeed) * limbAmp : 0;
  if (pCache.rl) pCache.rl.rotation.x = moving ? Math.sin(gs.t * limbSpeed + Math.PI) * limbAmp : 0;
  if (pCache.la) pCache.la.rotation.x = moving ? Math.sin(gs.t * limbSpeed + Math.PI) * limbAmp * .7 : 0;
  if (pCache.ra) pCache.ra.rotation.x = moving ? Math.sin(gs.t * limbSpeed) * limbAmp * .5 : 0;
  if (pCache.emblem) (pCache.emblem.material as THREE.MeshStandardMaterial).emissiveIntensity = .4 + Math.sin(gs.t * 3) * .3;
  if (pCache.hpL) (pCache.hpL.material as THREE.MeshStandardMaterial).emissiveIntensity = .5 + Math.sin(gs.t * 2) * .4;
  if (pCache.hpR) (pCache.hpR.material as THREE.MeshStandardMaterial).emissiveIntensity = .5 + Math.sin(gs.t * 2) * .4;
  if (pCache.muzzle) (pCache.muzzle.material as THREE.MeshStandardMaterial).emissiveIntensity = .3 + Math.sin(gs.t * 5) * .5;

  // Clamp to city bounds
  r.player.position.x = Math.max(-180, Math.min(180, r.player.position.x));
  r.player.position.z = Math.max(-180, Math.min(180, r.player.position.z));

  // Check near door or plane
  const doorDist = Math.sqrt(
    r.player.position.x * r.player.position.x + Math.pow(r.player.position.z - 7.5, 2)
  );
  const pldx = r.player.position.x - r.planeGroup.position.x;
  const pldz = r.player.position.z - r.planeGroup.position.z;
  const planeDist = Math.sqrt(pldx * pldx + pldz * pldz);

  if (doorDist < 4 && r.player.position.y < 2) {
    r.doorMsgEl.style.opacity = '1';
    r.doorMsgEl.textContent = 'Press E to open door';
    if (gs.keys['KeyE']) { gs.doorTarget = 1; }
  } else if (planeDist < 10 && r.player.position.y < 2) {
    r.doorMsgEl.style.opacity = '1';
    r.doorMsgEl.textContent = 'Press F to fly plane';
    if (gs.keys['KeyF']) {
      gs.planeMode = true;
      r.player.visible = false;
      gs.planeSpeed = 0;
      gs.planeYawAngle = r.planeGroup.rotation.y;
      gs.planePitchAngle = 0;
      gs.planeRollAngle = 0;
      gs.keys['KeyF'] = false;
    }
  } else {
    r.doorMsgEl.style.opacity = '0';
  }
}

function updatePlane() {
  if (!gs.planeMode) return;

  const GROUND_Y = .8;
  const onGround = r.planeGroup.position.y < GROUND_Y + .2;
  const TAKEOFF_SPEED = .3;
  const MAX_SPEED = 1.5;

  // ── Throttle ──
  if (gs.keys['Space']) {
    gs.planeThrottle = Math.min(gs.planeThrottle + .02, 1);
  } else {
    gs.planeThrottle = Math.max(gs.planeThrottle - .01, 0);
  }

  // Engine thrust
  gs.planeSpeed += gs.planeThrottle * .008;
  // Drag
  gs.planeSpeed *= onGround ? .995 : .998;
  gs.planeSpeed = Math.max(0, Math.min(MAX_SPEED, gs.planeSpeed));

  // Brake
  if (gs.keys['ShiftLeft'] || gs.keys['ShiftRight']) {
    gs.planeSpeed *= onGround ? .96 : .99;
  }

  // ── Steering ──
  const steerRate = onGround ? .015 : .025;

  // Mouse yaw
  if (gs.isPointerLocked) {
    gs.planeYawAngle -= gs.planeMouseDeltaX * .002;
  }
  gs.planeMouseDeltaX = 0;

  // A/Left & D/Right steer yaw
  if (gs.keys['ArrowLeft'] || gs.keys['KeyA']) gs.planeYawAngle += steerRate;
  if (gs.keys['ArrowRight'] || gs.keys['KeyD']) gs.planeYawAngle -= steerRate;

  // W/Up = pitch up, S/Down = pitch down (only in air)
  if (!onGround) {
    if (gs.keys['ArrowUp'] || gs.keys['KeyW']) gs.planePitchAngle = Math.min(gs.planePitchAngle + .02, .7);
    if (gs.keys['ArrowDown'] || gs.keys['KeyS']) gs.planePitchAngle = Math.max(gs.planePitchAngle - .02, -.7);
  }

  // Roll
  let targetRoll = 0;
  if (gs.keys['ArrowLeft'] || gs.keys['KeyA']) targetRoll = -.4;
  if (gs.keys['ArrowRight'] || gs.keys['KeyD']) targetRoll = .4;
  if (gs.isPointerLocked && Math.abs(gs.planeMouseRawX) > 2) {
    targetRoll = Math.max(-.5, Math.min(.5, -gs.planeMouseRawX * .01));
  }
  gs.planeMouseRawX = 0;
  if (onGround) targetRoll *= .2;
  gs.planeRollAngle += (targetRoll - gs.planeRollAngle) * .1;

  // Pitch decays toward neutral
  gs.planePitchAngle *= .97;

  // ── On ground physics ──
  if (onGround) {
    gs.planePitchAngle *= .8;
    r.planeGroup.position.y = GROUND_Y;

    // Takeoff: fast enough → lift off
    if (gs.planeSpeed >= TAKEOFF_SPEED) {
      r.planeGroup.position.y = GROUND_Y + .25;
      gs.planePitchAngle = .1;
    }
  }

  // ── Apply rotation ──
  r.planeGroup.rotation.order = 'YXZ';
  r.planeGroup.rotation.y = gs.planeYawAngle;
  r.planeGroup.rotation.x = -gs.planePitchAngle;
  r.planeGroup.rotation.z = gs.planeRollAngle;

  // ── Forward movement ──
  const cp = Math.cos(gs.planePitchAngle);
  r.planeGroup.position.x += Math.sin(gs.planeYawAngle) * cp * gs.planeSpeed;
  r.planeGroup.position.z += Math.cos(gs.planeYawAngle) * cp * gs.planeSpeed;

  // ── Vertical movement (in air only) ──
  if (!onGround) {
    // Pitch controls climb/dive
    r.planeGroup.position.y += Math.sin(gs.planePitchAngle) * gs.planeSpeed * .8;

    // Gravity — countered by speed (lift)
    const lift = Math.min(gs.planeSpeed / TAKEOFF_SPEED, 1);
    r.planeGroup.position.y -= .03 * (1 - lift);

    // Stall: too slow → fall
    if (gs.planeSpeed < .1) {
      r.planeGroup.position.y -= .08;
    }
  }

  // Clamps
  if (r.planeGroup.position.y < GROUND_Y) {
    r.planeGroup.position.y = GROUND_Y;
    gs.planePitchAngle = Math.max(gs.planePitchAngle, 0);
  }
  if (r.planeGroup.position.y > 150) r.planeGroup.position.y = 150;
  r.planeGroup.position.x = Math.max(-190, Math.min(190, r.planeGroup.position.x));
  r.planeGroup.position.z = Math.max(-190, Math.min(190, r.planeGroup.position.z));

  // ── Exit plane ──
  if (gs.keys['KeyF'] && r.planeGroup.position.y < GROUND_Y + .3 && gs.planeSpeed < .1) {
    gs.planeMode = false;
    r.player.visible = true;
    r.player.position.set(r.planeGroup.position.x + 4, 0, r.planeGroup.position.z);
    gs.playerVelY = 0;
    gs.playerOnGround = true;
    gs.keys['KeyF'] = false;
    gs.planeSpeed = 0;
    gs.planeThrottle = 0;
    gs.planePitchAngle = 0;
    gs.planeRollAngle = 0;
    r.planeGroup.rotation.set(0, gs.planeYawAngle, 0);
  }

  // ── HUD ──
  const throttlePct = Math.round(gs.planeThrottle * 100);
  const speedKts = Math.round(gs.planeSpeed * 100);
  const alt = Math.round(r.planeGroup.position.y);
  let hud = 'THR: ' + throttlePct + '% | SPD: ' + speedKts + ' | ALT: ' + alt;
  if (onGround && gs.planeSpeed < TAKEOFF_SPEED) {
    hud += ' | HOLD SPACE for throttle';
  } else if (onGround) {
    hud += ' | Liftoff!';
  } else if (gs.planeSpeed < .1) {
    hud += ' | STALL!';
  }
  if (r.planeGroup.position.y < GROUND_Y + .3 && gs.planeSpeed < .1) hud += ' | F exit';
  r.doorMsgEl.style.opacity = '1';
  r.doorMsgEl.textContent = hud;
}

function updateCamera() {
  if (gs.planeMode) {
    const bd = 14, ad = 4;
    const pitch = gs.planePitchAngle;
    const pcx = r.planeGroup.position.x - Math.sin(gs.planeYawAngle) * Math.cos(pitch) * bd;
    let pcy = r.planeGroup.position.y + ad - Math.sin(pitch) * bd * .5;
    const pcz = r.planeGroup.position.z - Math.cos(gs.planeYawAngle) * Math.cos(pitch) * bd;
    if (pcy < 2) pcy = 2;
    r.camera.position.lerp(new THREE.Vector3(pcx, pcy, pcz), .08);
    const lookY = r.planeGroup.position.y + Math.sin(pitch) * 3;
    const lookX = r.planeGroup.position.x + Math.sin(gs.planeYawAngle) * 4;
    const lookZ = r.planeGroup.position.z + Math.cos(gs.planeYawAngle) * 4;
    r.camera.lookAt(lookX, lookY, lookZ);
  } else {
    const px = r.player.position.x, py = r.player.position.y, pz = r.player.position.z;
    const cx = px + Math.sin(gs.camAngleH) * Math.cos(gs.camAngleV) * gs.camDist;
    let cy = py + 1.5 + Math.sin(gs.camAngleV) * gs.camDist;
    const cz = pz + Math.cos(gs.camAngleH) * Math.cos(gs.camAngleV) * gs.camDist;
    if (cy < 0.3) cy = 0.3;
    r.camera.position.set(cx, cy, cz);
    r.camera.lookAt(px, py + 1.3, pz);
  }
}

function updateDoor() {
  gs.doorAngle += (gs.doorTarget - gs.doorAngle) * .05;
  if (gs.doorTarget === 1) {
    setTimeout(() => { gs.doorTarget = 0; }, 4000);
    gs.doorTarget = 1.001;
  }
  const a = gs.doorAngle * Math.PI * .45;
  r.doorLeftMesh.parent!.rotation.y = a;
  r.doorRightMesh.parent!.rotation.y = -a;
}

function updateNPCs() {
  r.npcList.forEach(npc => {
    if (npc.hidden) return;
    const g = npc.group;
    const spd = npc.walkSpeed;
    const ph = npc.phase;

    if (npc.goToDoor) {
      npc.doorPhase += .003 * spd;
      if (npc.doorPhase < 1) {
        const tx = 0, tz = 8;
        const cx = npc.startX + (tx - npc.startX) * npc.doorPhase;
        const cz = npc.startZ + (tz - npc.startZ) * npc.doorPhase;
        g.position.x = cx; g.position.z = cz;
        g.rotation.y = Math.atan2(tx - npc.startX, tz - npc.startZ);
        const sw = Math.sin(gs.t * 5 + ph) * .4;
        if (npc.ll) npc.ll.rotation.x = sw;
        if (npc.rl) npc.rl.rotation.x = -sw;
        if (npc.la) npc.la.rotation.x = -sw * .6;
        if (npc.ra) npc.ra.rotation.x = sw * .6;
        if (npc.doorPhase > .85 && !npc.atDoor) {
          npc.atDoor = true;
          gs.doorTarget = 1;
        }
      } else if (npc.doorPhase < 1.5) {
        const thru = (npc.doorPhase - 1) * 2;
        g.position.z = 8 - thru * 5;
        g.rotation.y = Math.PI;
      } else {
        g.visible = false;
        npc.hidden = true;
      }
    } else if (npc.walkRadius > 0) {
      const angle = gs.t * spd * .5 + ph;
      g.position.x = npc.startX + Math.cos(angle) * npc.walkRadius;
      g.position.z = npc.startZ + Math.sin(angle) * npc.walkRadius;
      g.rotation.y = -angle + Math.PI / 2;
      const swing = Math.sin(gs.t * spd * 4 + ph) * .4;
      if (npc.ll) npc.ll.rotation.x = swing;
      if (npc.rl) npc.rl.rotation.x = -swing;
      if (npc.la) npc.la.rotation.x = -swing * .6;
      if (npc.ra) npc.ra.rotation.x = swing * .6;
      g.position.y = Math.abs(Math.sin(gs.t * spd * 4 + ph)) * .04;
    }
  });
}

function updateClocks() {
  const now = new Date();
  const h = now.getHours() % 12, m = now.getMinutes(), s = now.getSeconds(), ms = now.getMilliseconds();
  const ha = -((h + m / 60) / 12) * Math.PI * 2;
  const ma = -((m + s / 60) / 60) * Math.PI * 2;
  const sa = -((s + ms / 1000) / 60) * Math.PI * 2;
  clockHands.forEach(ch => {
    ch.h.rotation.z = ha;
    ch.m.rotation.z = ma;
    ch.s.rotation.z = sa;
  });
}

function animate() {
  requestAnimationFrame(animate);
  gs.t += .016;

  updatePlayer();
  updatePlane();
  updateCamera();
  updateDoor();
  updateNPCs();
  updateClocks();
  updateVehicles(r.vehicleList, gs.t);
  updateFarm(r.farmData, gs.t);

  // Animate cached objects directly (no traverse)
  if (flagObj) flagObj.rotation.y = Math.sin(gs.t * 4) * .2;
  clouds.forEach(c => {
    c.position.x += Math.sin(gs.t * .5 + c.position.z * .01) * .012;
    c.position.z += Math.cos(gs.t * .3) * .008;
  });
  waterMeshes.forEach(w => {
    (w.material as THREE.MeshStandardMaterial).opacity = .5 + Math.sin(gs.t * 3) * .1;
  });
  r.beacon.intensity = 10 + Math.sin(gs.t * 2) * 4;

  r.renderer.render(r.scene, r.camera);
}
