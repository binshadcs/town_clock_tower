import * as THREE from 'three';
import { addBox, addCyl } from './helpers';
import { M } from './materials';
import { colliders } from './collision';

/* ── Farm Materials ─────────────────────────────── */
const matWood = M(0x8B5E3C, .85, .05);
const matWoodDk = M(0x5C3A1E, .88, .04);
const matBarnRed = M(0xAA2222, .75, .05);
const matBarnRoof = M(0x555555, .6, .1);
const matHay = M(0xCCBB44, .9, .02);
const matDirt = M(0x8B7355, .92, .02);
const matWheat = M(0xDAA520, .85, .02);
const matCorn = M(0x5B8C2A, .8, .02);
const matCornStalk = M(0x3D6B1A, .85, .02);
const matVeg = M(0x228B22, .82, .02);
const matFence = M(0x9B7653, .85, .05);
const matSilo = M(0xBBBBBB, .5, .2);
const matBlade = M(0xDDCCAA, .6, .08);
const matStone = M(0xAA9988, .7, .08);

// Animal materials
const matCowBrown = M(0x8B4513, .8, .05);
const matCowWhite = M(0xF5F5DC, .75, .05);
const matSheepWool = M(0xF0EAD6, .9, .02);
const matSheepFace = M(0x333333, .7, .05);
const matPigPink = M(0xFFB6C1, .75, .05);
const matPigSnout = M(0xFF9999, .7, .05);
const matChickenBody = M(0xFFFACD, .8, .02);
const matChickenComb = M(0xCC2222, .6, .05);
const matChickenBeak = M(0xFFAA00, .7, .05);
const matHorseBrown = M(0x6B3A2A, .75, .06);
const matHorseMane = M(0x1A0A00, .85, .03);
const matGoatGray = M(0x999988, .8, .04);
const matGoatHorn = M(0xCCBBAA, .6, .1);

/* ── Data Interfaces ─────────────────────────────── */
export interface AnimalData {
  group: THREE.Group;
  centerX: number;
  centerZ: number;
  wanderRadius: number;
  wanderSpeed: number;
  phase: number;
  legs: THREE.Object3D[];
}

export interface FarmData {
  animals: AnimalData[];
  windmillBlades: THREE.Object3D[];
}

function addCol(x1: number, z1: number, x2: number, z2: number) {
  colliders.push({ x1, z1, x2, z2 });
}

/* ══════════════════════════════════════════════════
   ANIMAL BUILDERS
   ══════════════════════════════════════════════════ */

function makeCow(scene: THREE.Scene, x: number, z: number, spotted = false): AnimalData {
  const g = new THREE.Group();
  // Body
  addBox(1.0, .55, .5, matCowBrown, 0, .7, 0, g);
  if (spotted) {
    addBox(.25, .2, .52, matCowWhite, .15, .75, 0, g);
    addBox(.2, .15, .52, matCowWhite, -.25, .65, 0, g);
  }
  // Head
  addBox(.3, .3, .35, matCowBrown, .6, .85, 0, g);
  // Snout
  addBox(.12, .1, .2, matCowWhite, .78, .78, 0, g);
  // Eyes
  addBox(.04, .04, .04, M(0x111111, .3, .1), .72, .92, .12, g);
  addBox(.04, .04, .04, M(0x111111, .3, .1), .72, .92, -.12, g);
  // Horns
  addCyl(.03, .015, .12, 5, matGoatHorn, .65, 1.05, .12, g);
  addCyl(.03, .015, .12, 5, matGoatHorn, .65, 1.05, -.12, g);
  // Ears
  addBox(.06, .04, .08, matCowBrown, .55, 1.0, .2, g);
  addBox(.06, .04, .08, matCowBrown, .55, 1.0, -.2, g);
  // Tail
  addCyl(.02, .015, .5, 4, matCowBrown, -.55, .8, 0, g);
  // Udder
  addBox(.15, .08, .12, matPigPink, -.1, .42, 0, g);
  // Legs
  const legs: THREE.Object3D[] = [];
  [[ .3, .2], [.3, -.2], [-.3, .2], [-.3, -.2]].forEach(p => {
    const leg = addCyl(.05, .045, .42, 5, matCowBrown, p[0], .21, p[1], g);
    legs.push(leg);
  });
  g.position.set(x, 0, z);
  g.rotation.y = Math.random() * Math.PI * 2;
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  return {
    group: g, centerX: x, centerZ: z,
    wanderRadius: 3 + Math.random() * 3, wanderSpeed: .15 + Math.random() * .1,
    phase: Math.random() * 6.28, legs,
  };
}

function makeSheep(scene: THREE.Scene, x: number, z: number): AnimalData {
  const g = new THREE.Group();
  // Woolly body
  addBox(.6, .4, .4, matSheepWool, 0, .55, 0, g);
  // Extra wool puff
  addBox(.5, .35, .38, matSheepWool, 0, .6, 0, g);
  // Head
  addBox(.18, .2, .22, matSheepFace, .38, .6, 0, g);
  // Eyes
  addBox(.03, .03, .03, M(0xEEEEEE, .3, .1), .48, .65, .06, g);
  addBox(.03, .03, .03, M(0xEEEEEE, .3, .1), .48, .65, -.06, g);
  // Ears
  addBox(.08, .03, .05, matSheepFace, .35, .72, .14, g);
  addBox(.08, .03, .05, matSheepFace, .35, .72, -.14, g);
  // Legs
  const legs: THREE.Object3D[] = [];
  [[.18, .12], [.18, -.12], [-.18, .12], [-.18, -.12]].forEach(p => {
    const leg = addCyl(.035, .03, .35, 5, matSheepFace, p[0], .175, p[1], g);
    legs.push(leg);
  });
  g.position.set(x, 0, z);
  g.rotation.y = Math.random() * Math.PI * 2;
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  return {
    group: g, centerX: x, centerZ: z,
    wanderRadius: 2 + Math.random() * 3, wanderSpeed: .12 + Math.random() * .08,
    phase: Math.random() * 6.28, legs,
  };
}

function makeChicken(scene: THREE.Scene, x: number, z: number): AnimalData {
  const g = new THREE.Group();
  // Body
  addBox(.15, .12, .12, matChickenBody, 0, .2, 0, g);
  // Head
  const hd = new THREE.Mesh(new THREE.SphereGeometry(.055, 6, 5), matChickenBody);
  hd.position.set(.1, .32, 0); g.add(hd);
  // Comb
  addBox(.04, .04, .02, matChickenComb, .12, .38, 0, g);
  // Beak
  addBox(.04, .02, .02, matChickenBeak, .16, .3, 0, g);
  // Tail
  addBox(.06, .1, .02, matChickenBody, -.1, .28, 0, g);
  // Legs
  const legs: THREE.Object3D[] = [];
  [[.03, .03], [.03, -.03]].forEach(p => {
    const leg = addCyl(.012, .01, .14, 4, matChickenBeak, p[0], .07, p[1], g);
    legs.push(leg);
  });
  g.position.set(x, 0, z);
  g.rotation.y = Math.random() * Math.PI * 2;
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  return {
    group: g, centerX: x, centerZ: z,
    wanderRadius: 1.5 + Math.random() * 2, wanderSpeed: .3 + Math.random() * .2,
    phase: Math.random() * 6.28, legs,
  };
}

function makeHorse(scene: THREE.Scene, x: number, z: number): AnimalData {
  const g = new THREE.Group();
  // Body
  addBox(1.2, .55, .45, matHorseBrown, 0, .85, 0, g);
  // Neck (angled)
  const neck = addBox(.15, .5, .2, matHorseBrown, .6, 1.15, 0, g);
  neck.rotation.z = -.3;
  // Head
  addBox(.35, .2, .2, matHorseBrown, .85, 1.3, 0, g);
  // Mane
  addBox(.08, .4, .04, matHorseMane, .5, 1.2, 0, g);
  // Eyes
  addBox(.04, .04, .04, M(0x111111, .3, .1), .98, 1.35, .08, g);
  addBox(.04, .04, .04, M(0x111111, .3, .1), .98, 1.35, -.08, g);
  // Ears
  addBox(.04, .08, .03, matHorseBrown, .82, 1.45, .06, g);
  addBox(.04, .08, .03, matHorseBrown, .82, 1.45, -.06, g);
  // Tail
  addCyl(.03, .02, .6, 4, matHorseMane, -.65, .75, 0, g);
  // Legs
  const legs: THREE.Object3D[] = [];
  [[.35, .15], [.35, -.15], [-.35, .15], [-.35, -.15]].forEach(p => {
    const leg = addCyl(.05, .04, .58, 5, matHorseBrown, p[0], .29, p[1], g);
    legs.push(leg);
  });
  // Hooves
  [[.35, .15], [.35, -.15], [-.35, .15], [-.35, -.15]].forEach(p => {
    addCyl(.05, .055, .06, 5, M(0x222222, .5, .1), p[0], .03, p[1], g);
  });
  g.position.set(x, 0, z);
  g.rotation.y = Math.random() * Math.PI * 2;
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  return {
    group: g, centerX: x, centerZ: z,
    wanderRadius: 4 + Math.random() * 3, wanderSpeed: .2 + Math.random() * .15,
    phase: Math.random() * 6.28, legs,
  };
}

function makePig(scene: THREE.Scene, x: number, z: number): AnimalData {
  const g = new THREE.Group();
  // Body
  addBox(.55, .35, .35, matPigPink, 0, .4, 0, g);
  // Head
  addBox(.2, .22, .25, matPigPink, .35, .45, 0, g);
  // Snout
  addCyl(.06, .06, .06, 6, matPigSnout, .48, .4, 0, g);
  // Eyes
  addBox(.03, .03, .03, M(0x111111, .3, .1), .42, .52, .08, g);
  addBox(.03, .03, .03, M(0x111111, .3, .1), .42, .52, -.08, g);
  // Ears
  addBox(.06, .06, .04, matPigPink, .32, .58, .1, g);
  addBox(.06, .06, .04, matPigPink, .32, .58, -.1, g);
  // Curly tail (just a small cylinder)
  addCyl(.015, .01, .1, 4, matPigPink, -.32, .48, 0, g);
  // Legs
  const legs: THREE.Object3D[] = [];
  [[.15, .1], [.15, -.1], [-.15, .1], [-.15, -.1]].forEach(p => {
    const leg = addCyl(.035, .03, .22, 5, matPigPink, p[0], .11, p[1], g);
    legs.push(leg);
  });
  g.position.set(x, 0, z);
  g.rotation.y = Math.random() * Math.PI * 2;
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  return {
    group: g, centerX: x, centerZ: z,
    wanderRadius: 2 + Math.random() * 2, wanderSpeed: .1 + Math.random() * .1,
    phase: Math.random() * 6.28, legs,
  };
}

function makeGoat(scene: THREE.Scene, x: number, z: number): AnimalData {
  const g = new THREE.Group();
  // Body
  addBox(.7, .4, .35, matGoatGray, 0, .6, 0, g);
  // Head
  addBox(.2, .2, .2, matGoatGray, .42, .7, 0, g);
  // Horns
  const lh = addCyl(.025, .012, .15, 5, matGoatHorn, .42, .85, .06, g);
  lh.rotation.z = .4;
  const rh = addCyl(.025, .012, .15, 5, matGoatHorn, .42, .85, -.06, g);
  rh.rotation.z = .4;
  // Beard
  addBox(.03, .08, .03, matGoatGray, .5, .55, 0, g);
  // Eyes
  addBox(.03, .03, .03, M(0xCCAA00, .4, .1), .52, .73, .06, g);
  addBox(.03, .03, .03, M(0xCCAA00, .4, .1), .52, .73, -.06, g);
  // Ears
  addBox(.07, .03, .04, matGoatGray, .4, .82, .12, g);
  addBox(.07, .03, .04, matGoatGray, .4, .82, -.12, g);
  // Tail
  addCyl(.02, .01, .12, 4, matGoatGray, -.4, .7, 0, g);
  // Legs
  const legs: THREE.Object3D[] = [];
  [[.2, .1], [.2, -.1], [-.2, .1], [-.2, -.1]].forEach(p => {
    const leg = addCyl(.035, .03, .4, 5, matGoatGray, p[0], .2, p[1], g);
    legs.push(leg);
  });
  g.position.set(x, 0, z);
  g.rotation.y = Math.random() * Math.PI * 2;
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  return {
    group: g, centerX: x, centerZ: z,
    wanderRadius: 3 + Math.random() * 2, wanderSpeed: .18 + Math.random() * .1,
    phase: Math.random() * 6.28, legs,
  };
}

/* ══════════════════════════════════════════════════
   FARM STRUCTURES
   ══════════════════════════════════════════════════ */

function makeBarn(scene: THREE.Scene, x: number, z: number, ry = 0) {
  const g = new THREE.Group();
  // Walls
  addBox(10, 5, 7, matBarnRed, 0, 2.5, 0, g);
  // Roof (two angled planes simulated with boxes)
  const roofL = addBox(10.5, .2, 4.2, matBarnRoof, 0, 5.5, -1.5, g);
  roofL.rotation.x = -.35;
  const roofR = addBox(10.5, .2, 4.2, matBarnRoof, 0, 5.5, 1.5, g);
  roofR.rotation.x = .35;
  // Ridge
  addBox(10.5, .3, .3, matBarnRoof, 0, 6.1, 0, g);
  // Doors
  addBox(2.5, 3.5, .15, matWoodDk, 0, 1.75, 3.55, g);
  addBox(2.5, 3.5, .15, matWoodDk, 0, 1.75, -3.55, g);
  // Door frames
  addBox(.2, 3.8, .2, matWood, -1.3, 1.9, 3.5, g);
  addBox(.2, 3.8, .2, matWood, 1.3, 1.9, 3.5, g);
  addBox(2.8, .2, .2, matWood, 0, 3.8, 3.5, g);
  // Windows
  addBox(.04, .8, .6, M(0x88AACC, .2, .3), 5.02, 3, 1.5, g);
  addBox(.04, .8, .6, M(0x88AACC, .2, .3), 5.02, 3, -1.5, g);
  addBox(.04, .8, .6, M(0x88AACC, .2, .3), -5.02, 3, 1.5, g);
  addBox(.04, .8, .6, M(0x88AACC, .2, .3), -5.02, 3, -1.5, g);
  // Hay loft opening
  addBox(1.5, 1.2, .15, matWoodDk, 0, 4.5, 3.55, g);

  g.position.set(x, 0, z);
  g.rotation.y = ry;
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  // Collider (approximate rotated bounds)
  const hw = 5.5, hd = 4;
  if (Math.abs(ry) < .1 || Math.abs(ry - Math.PI) < .1) {
    addCol(x - hw, z - hd, x + hw, z + hd);
  } else {
    addCol(x - hd, z - hw, x + hd, z + hw);
  }
}

function makeSilo(scene: THREE.Scene, x: number, z: number) {
  const g = new THREE.Group();
  addCyl(2, 2, 8, 12, matSilo, 0, 4, 0, g);
  // Dome top
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), matSilo);
  dome.position.set(0, 8, 0); g.add(dome);
  // Bands
  addCyl(2.05, 2.05, .15, 12, matStone, 0, 2, 0, g);
  addCyl(2.05, 2.05, .15, 12, matStone, 0, 5, 0, g);
  g.position.set(x, 0, z);
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  addCol(x - 2.2, z - 2.2, x + 2.2, z + 2.2);
}

function makeFarmhouse(scene: THREE.Scene, x: number, z: number, ry = 0) {
  const g = new THREE.Group();
  // Main structure
  addBox(6, 3.5, 5, M(0xF5DEB3, .8, .04), 0, 1.75, 0, g);
  // Roof
  const roofL = addBox(6.5, .15, 3.2, M(0x6B4226, .7, .05), 0, 3.8, -1.2, g);
  roofL.rotation.x = -.35;
  const roofR = addBox(6.5, .15, 3.2, M(0x6B4226, .7, .05), 0, 3.8, 1.2, g);
  roofR.rotation.x = .35;
  addBox(6.5, .25, .25, M(0x6B4226, .7, .05), 0, 4.3, 0, g);
  // Porch
  addBox(6.2, .1, 1.5, matWood, 0, .3, 3.2, g);
  addCyl(.08, .08, 2.5, 5, matWood, -2.8, 1.55, 3.8, g);
  addCyl(.08, .08, 2.5, 5, matWood, 2.8, 1.55, 3.8, g);
  addBox(6.2, .1, .3, matWood, 0, 2.8, 3.8, g);
  // Door
  addBox(.8, 2.2, .15, matWoodDk, 0, 1.1, 2.55, g);
  // Windows
  addBox(.04, .8, .6, M(0xAADDFF, .15, .3), 3.02, 2, 1, g);
  addBox(.04, .8, .6, M(0xAADDFF, .15, .3), 3.02, 2, -1, g);
  addBox(.04, .8, .6, M(0xAADDFF, .15, .3), -3.02, 2, 1, g);
  addBox(.8, .6, .04, M(0xAADDFF, .15, .3), -1.5, 2, 2.55, g);
  addBox(.8, .6, .04, M(0xAADDFF, .15, .3), 1.5, 2, 2.55, g);
  // Chimney
  addBox(.5, 2, .5, M(0x884422, .8, .05), -2, 4.5, -1.5, g);

  g.position.set(x, 0, z);
  g.rotation.y = ry;
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  const hw = 3.5, hd = 3;
  if (Math.abs(ry) < .1 || Math.abs(ry - Math.PI) < .1) {
    addCol(x - hw, z - hd, x + hw, z + hd);
  } else {
    addCol(x - hd, z - hw, x + hd, z + hw);
  }
}

function makeWindmill(scene: THREE.Scene, x: number, z: number): THREE.Object3D {
  const g = new THREE.Group();
  // Tower (tapered)
  addCyl(2, 2.8, 10, 8, matStone, 0, 5, 0, g);
  // Cap
  const cap = new THREE.Mesh(new THREE.ConeGeometry(2.5, 2.5, 8), matWoodDk);
  cap.position.set(0, 11.25, 0); g.add(cap);
  // Door
  addBox(.8, 2, .15, matWoodDk, 0, 1, 2.85, g);
  // Windows
  addBox(.04, .5, .4, M(0xAADDFF, .15, .3), 2.05, 4, 0, g);
  addBox(.04, .5, .4, M(0xAADDFF, .15, .3), -2.05, 7, 0, g);
  // Blade hub
  addCyl(.3, .3, .5, 8, matWoodDk, 0, 9, 2.2, g);
  // Blades group (for rotation)
  const blades = new THREE.Group();
  blades.position.set(0, 9, 2.5);
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Group();
    // Arm
    addBox(.12, 4, .06, matWood, 0, 2.2, 0, blade);
    // Sail
    addBox(.04, 3.5, .8, matBlade, 0, 2.2, .45, blade);
    blade.rotation.z = (Math.PI / 2) * i;
    blades.add(blade);
  }
  blades.name = 'windmillBlades';
  g.add(blades);

  g.position.set(x, 0, z);
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  addCol(x - 3, z - 3, x + 3, z + 3);
  return blades;
}

function makeChickenCoop(scene: THREE.Scene, x: number, z: number) {
  const g = new THREE.Group();
  // Base
  addBox(3, 1.5, 2.5, matWood, 0, .75, 0, g);
  // Roof
  const roofL = addBox(3.3, .1, 1.6, matBarnRoof, 0, 1.7, -.5, g);
  roofL.rotation.x = -.3;
  const roofR = addBox(3.3, .1, 1.6, matBarnRoof, 0, 1.7, .5, g);
  roofR.rotation.x = .3;
  // Wire mesh (simulated with thin semi-transparent box)
  const wire = new THREE.MeshStandardMaterial({
    color: 0x888888, roughness: .3, metalness: .6, transparent: true, opacity: .3,
  });
  addBox(.04, 1.2, 2, wire, 1.52, .6, 0, g);
  // Door
  addBox(.6, 1, .06, matWoodDk, 0, .5, 1.28, g);
  // Perch
  addCyl(.04, .04, 2.5, 4, matWood, 0, .4, 0, g);

  g.position.set(x, 0, z);
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  addCol(x - 1.8, z - 1.5, x + 1.8, z + 1.5);
}

/* ══════════════════════════════════════════════════
   FARM FURNITURE & DETAILS
   ══════════════════════════════════════════════════ */

function makeHayBale(scene: THREE.Scene, x: number, z: number, ry = 0) {
  const g = new THREE.Group();
  addCyl(.5, .5, .8, 8, matHay, 0, .4, 0, g);
  g.position.set(x, 0, z);
  g.rotation.y = ry;
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
}

function makeWaterTrough(scene: THREE.Scene, x: number, z: number, ry = 0) {
  const g = new THREE.Group();
  // Trough body
  addBox(1.5, .4, .6, matWood, 0, .4, 0, g);
  // Water
  addBox(1.3, .05, .45, M(0x3388CC, .1, .3), 0, .55, 0, g);
  // Legs
  addBox(.1, .2, .1, matWood, -.6, .1, 0, g);
  addBox(.1, .2, .1, matWood, .6, .1, 0, g);
  g.position.set(x, 0, z);
  g.rotation.y = ry;
  scene.add(g);
}

function makeScarecrow(scene: THREE.Scene, x: number, z: number) {
  const g = new THREE.Group();
  // Post
  addCyl(.06, .06, 2.5, 5, matWood, 0, 1.25, 0, g);
  // Crossbar
  addBox(1.8, .08, .08, matWood, 0, 2.0, 0, g);
  // Head (sack)
  const hd = new THREE.Mesh(new THREE.SphereGeometry(.2, 6, 5), matHay);
  hd.position.set(0, 2.5, 0); g.add(hd);
  // Hat
  addCyl(.3, .25, .2, 6, matWoodDk, 0, 2.75, 0, g);
  addCyl(.15, .2, .15, 6, matWoodDk, 0, 2.85, 0, g);
  // Shirt
  addBox(.5, .6, .2, M(0xDD5533, .7, .05), 0, 1.8, 0, g);
  // Arm sleeves
  addBox(.5, .12, .12, M(0xDD5533, .7, .05), -.65, 2.0, 0, g);
  addBox(.5, .12, .12, M(0xDD5533, .7, .05), .65, 2.0, 0, g);
  g.position.set(x, 0, z);
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
}

function makeTractor(scene: THREE.Scene, x: number, z: number, ry = 0) {
  const g = new THREE.Group();
  const matTractor = M(0x227722, .5, .1);
  // Body
  addBox(2.5, 1.2, 1.3, matTractor, 0, 1.2, 0, g);
  // Hood
  addBox(1.2, .8, 1.2, matTractor, 1.3, .9, 0, g);
  // Cab roof
  addBox(1.5, .1, 1.4, matTractor, -.3, 2.35, 0, g);
  // Cab pillars
  addCyl(.05, .05, 1, 4, matTractor, .4, 1.85, .6, g);
  addCyl(.05, .05, 1, 4, matTractor, .4, 1.85, -.6, g);
  addCyl(.05, .05, 1, 4, matTractor, -1, 1.85, .6, g);
  addCyl(.05, .05, 1, 4, matTractor, -1, 1.85, -.6, g);
  // Windshield
  addBox(.04, .7, 1.1, M(0x88BBCC, .1, .4), .45, 1.7, 0, g);
  // Exhaust
  addCyl(.06, .05, .8, 5, M(0x333333, .4, .6), .8, 2.0, .4, g);
  // Big rear wheels
  [-.5, .5].forEach(side => {
    const w = addCyl(.55, .55, .25, 10, M(0x222222, .6, .1), -.5, .55, side * .8, g);
    w.rotation.x = Math.PI / 2;
  });
  // Small front wheels
  [-.5, .5].forEach(side => {
    const w = addCyl(.3, .3, .18, 8, M(0x222222, .6, .1), 1.4, .3, side * .65, g);
    w.rotation.x = Math.PI / 2;
  });
  // Hitch
  addBox(.3, .15, .15, M(0x444444, .4, .6), -1.5, .5, 0, g);

  g.position.set(x, 0, z);
  g.rotation.y = ry;
  g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
  scene.add(g);
  addCol(x - 2, z - 1, x + 2, z + 1);
}

/* ══════════════════════════════════════════════════
   FENCES & FIELDS
   ══════════════════════════════════════════════════ */

function makeFenceRun(scene: THREE.Scene, x1: number, z1: number, x2: number, z2: number) {
  const dx = x2 - x1, dz = z2 - z1;
  const len = Math.sqrt(dx * dx + dz * dz);
  const angle = Math.atan2(dx, dz);
  const postCount = Math.floor(len / 2);
  for (let i = 0; i <= postCount; i++) {
    const t = i / postCount;
    const px = x1 + dx * t, pz = z1 + dz * t;
    addCyl(.05, .06, 1.2, 5, matFence, px, .6, pz, scene);
  }
  // Rails
  const g = new THREE.Group();
  addBox(len, .06, .06, matFence, 0, .9, 0, g);
  addBox(len, .06, .06, matFence, 0, .5, 0, g);
  g.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2);
  g.rotation.y = angle;
  scene.add(g);
}

function makeFencedPen(scene: THREE.Scene, x1: number, z1: number, x2: number, z2: number) {
  // Four sides with a gap for gate on one side
  makeFenceRun(scene, x1, z1, x2, z1); // front
  makeFenceRun(scene, x1, z2, x2, z2); // back
  makeFenceRun(scene, x1, z1, x1, z2); // left
  // Right side with gate gap
  const midZ = (z1 + z2) / 2;
  makeFenceRun(scene, x2, z1, x2, midZ - 1.5);
  makeFenceRun(scene, x2, midZ + 1.5, x2, z2);
}

function makeCropField(scene: THREE.Scene, x: number, z: number, w: number, d: number, type: 'wheat' | 'corn' | 'veg') {
  // Dirt ground
  addBox(w, .05, d, matDirt, x, .025, z, scene);
  // Crop rows
  const rowSpacing = type === 'corn' ? 1.5 : .8;
  const rows = Math.floor(d / rowSpacing);
  for (let r = 0; r < rows; r++) {
    const rz = z - d / 2 + .5 + r * rowSpacing;
    if (type === 'wheat') {
      addBox(w - .5, .5 + Math.random() * .2, .3, matWheat, x, .35, rz, scene);
    } else if (type === 'corn') {
      const stalks = Math.floor(w / 1.2);
      for (let s = 0; s < stalks; s++) {
        const sx = x - w / 2 + .6 + s * 1.2;
        addCyl(.04, .04, 1.8, 4, matCornStalk, sx, .9, rz, scene);
        addBox(.3, .25, .15, matCorn, sx, 1.2, rz, scene);
      }
    } else {
      // Vegetable garden - small green clumps
      const plants = Math.floor(w / .6);
      for (let p = 0; p < plants; p++) {
        const px = x - w / 2 + .3 + p * .6;
        const hue = Math.random() > .5 ? 0x228B22 : 0x44AA22;
        addBox(.25, .15 + Math.random() * .1, .25, M(hue, .8, .02), px, .1, rz, scene);
      }
    }
  }
}

function makeOrchardRow(scene: THREE.Scene, x: number, z: number, count: number, spacing: number, along: 'x' | 'z') {
  for (let i = 0; i < count; i++) {
    const tx = along === 'x' ? x + i * spacing : x;
    const tz = along === 'z' ? z + i * spacing : z;
    const g = new THREE.Group();
    // Trunk
    addCyl(.12, .15, 1.5, 6, matWood, 0, .75, 0, g);
    // Canopy
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(.8, 7, 6), M(0x2D7A2D, .85, .02));
    canopy.position.set(0, 2.0, 0); canopy.scale.y = .7; g.add(canopy);
    // Fruits (small red dots)
    for (let f = 0; f < 4; f++) {
      const fa = Math.random() * Math.PI * 2;
      const fr = .3 + Math.random() * .4;
      const fruit = new THREE.Mesh(new THREE.SphereGeometry(.06, 4, 4), M(0xCC2222, .6, .05));
      fruit.position.set(Math.cos(fa) * fr, 1.7 + Math.random() * .4, Math.sin(fa) * fr);
      g.add(fruit);
    }
    g.position.set(tx, 0, tz);
    g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
    scene.add(g);
  }
}

/* ══════════════════════════════════════════════════
   DIRT ROADS connecting city to farms
   ══════════════════════════════════════════════════ */

function makeDirtRoad(scene: THREE.Scene, x: number, z: number, w: number, d: number) {
  addBox(w, .02, d, matDirt, x, .01, z, scene);
}

/* ══════════════════════════════════════════════════
   MAIN CREATE FUNCTION
   ══════════════════════════════════════════════════ */

export function createFarm(scene: THREE.Scene): FarmData {
  const animals: AnimalData[] = [];
  const windmillBlades: THREE.Object3D[] = [];

  /* ── Dirt roads from city to farms ── */
  // Road north from city (extending existing north road)
  makeDirtRoad(scene, 22, 90, 6, 20);
  makeDirtRoad(scene, 22, 110, 6, 20);
  // Road east to NE farm
  makeDirtRoad(scene, 50, 100, 50, 5);
  makeDirtRoad(scene, 100, 100, 50, 5);
  // Road west to NW farm
  makeDirtRoad(scene, -50, 100, 50, 5);
  makeDirtRoad(scene, -100, 100, 50, 5);
  // Road south from city
  makeDirtRoad(scene, 0, -90, 6, 20);
  makeDirtRoad(scene, 0, -110, 6, 20);

  /* ══════════════════════════════════════════
     NORTH-EAST FARM — Crop Farm with Cows & Horses
     ══════════════════════════════════════════ */

  // Buildings
  makeBarn(scene, 130, 105, 0);
  makeSilo(scene, 120, 103);
  makeFarmhouse(scene, 142, 102, 0);
  makeTractor(scene, 136, 108, .3);

  // Wheat field
  makeCropField(scene, 125, 125, 25, 15, 'wheat');
  makeScarecrow(scene, 118, 122);
  makeScarecrow(scene, 132, 128);

  // Corn field
  makeCropField(scene, 125, 148, 25, 12, 'corn');

  // Hay bales near barn
  makeHayBale(scene, 122, 108, 0);
  makeHayBale(scene, 123, 108, .5);
  makeHayBale(scene, 122.5, 108, 0);
  makeHayBale(scene, 138, 106, .8);
  makeHayBale(scene, 139, 106.5, .2);

  // Cow pen
  makeFencedPen(scene, 148, 108, 170, 128);
  makeWaterTrough(scene, 150, 110);
  animals.push(makeCow(scene, 155, 115, true));
  animals.push(makeCow(scene, 160, 118, false));
  animals.push(makeCow(scene, 158, 112, true));
  animals.push(makeCow(scene, 163, 122, false));
  animals.push(makeCow(scene, 152, 120, true));
  animals.push(makeCow(scene, 166, 116, false));

  // Horse pen
  makeFencedPen(scene, 148, 132, 170, 152);
  makeWaterTrough(scene, 150, 134);
  animals.push(makeHorse(scene, 155, 138));
  animals.push(makeHorse(scene, 160, 142));
  animals.push(makeHorse(scene, 158, 146));
  animals.push(makeHorse(scene, 164, 140));

  /* ══════════════════════════════════════════
     NORTH-WEST FARM — Livestock Farm
     ══════════════════════════════════════════ */

  // Buildings
  makeBarn(scene, -130, 105, Math.PI);
  makeFarmhouse(scene, -142, 102, Math.PI);
  makeChickenCoop(scene, -118, 108);

  // Sheep pen
  makeFencedPen(scene, -155, 112, -125, 138);
  makeWaterTrough(scene, -150, 114);
  animals.push(makeSheep(scene, -140, 118));
  animals.push(makeSheep(scene, -135, 122));
  animals.push(makeSheep(scene, -145, 125));
  animals.push(makeSheep(scene, -138, 130));
  animals.push(makeSheep(scene, -148, 120));
  animals.push(makeSheep(scene, -132, 128));
  animals.push(makeSheep(scene, -142, 134));
  animals.push(makeSheep(scene, -150, 130));

  // Pig pen
  makeFencedPen(scene, -155, 140, -130, 158);
  makeWaterTrough(scene, -150, 142);
  animals.push(makePig(scene, -145, 145));
  animals.push(makePig(scene, -140, 150));
  animals.push(makePig(scene, -148, 152));
  animals.push(makePig(scene, -135, 148));
  animals.push(makePig(scene, -142, 155));

  // Chicken area (near coop)
  makeFencedPen(scene, -124, 104, -112, 115);
  animals.push(makeChicken(scene, -120, 107));
  animals.push(makeChicken(scene, -118, 109));
  animals.push(makeChicken(scene, -116, 106));
  animals.push(makeChicken(scene, -119, 111));
  animals.push(makeChicken(scene, -115, 108));
  animals.push(makeChicken(scene, -121, 110));
  animals.push(makeChicken(scene, -117, 113));
  animals.push(makeChicken(scene, -114, 112));

  // Vegetable garden
  makeCropField(scene, -118, 135, 12, 10, 'veg');

  // Hay bales
  makeHayBale(scene, -135, 105, .3);
  makeHayBale(scene, -134, 105.5, .7);
  makeHayBale(scene, -125, 106, 0);

  /* ══════════════════════════════════════════
     SOUTH FARM — Windmill, Orchard & Goats
     ══════════════════════════════════════════ */

  // Windmill
  const blades = makeWindmill(scene, 0, -115);
  windmillBlades.push(blades);

  // Small farmhouse
  makeFarmhouse(scene, 12, -112, Math.PI);

  // Orchard
  makeOrchardRow(scene, -20, -125, 8, 5, 'x');
  makeOrchardRow(scene, -20, -130, 8, 5, 'x');
  makeOrchardRow(scene, -20, -135, 8, 5, 'x');
  makeOrchardRow(scene, -20, -140, 8, 5, 'x');

  // Goat pen
  makeFencedPen(scene, -22, -150, -5, -162);
  makeWaterTrough(scene, -20, -152);
  animals.push(makeGoat(scene, -15, -155));
  animals.push(makeGoat(scene, -12, -158));
  animals.push(makeGoat(scene, -18, -157));
  animals.push(makeGoat(scene, -10, -154));

  // More crops near south farm
  makeCropField(scene, 20, -130, 15, 10, 'wheat');
  makeCropField(scene, 20, -148, 15, 10, 'veg');

  // Tractor parked near windmill
  makeTractor(scene, -8, -108, -.5);

  // Extra hay bales
  makeHayBale(scene, 5, -110, 0);
  makeHayBale(scene, 6, -110, .4);
  makeHayBale(scene, 5.5, -111, 0);

  /* ══════════════════════════════════════════
     FARM TREES (scattered around farm areas)
     ══════════════════════════════════════════ */
  const farmTreePositions = [
    [105, 100], [170, 100], [175, 130], [175, 155],
    [-110, 100], [-160, 100], [-160, 145], [-160, 160],
    [30, -105], [-30, -105], [35, -155], [-30, -165],
    [110, 160], [-110, 160], [10, -170],
  ];
  farmTreePositions.forEach(([tx, tz]) => {
    const g = new THREE.Group();
    const h = 3 + Math.random() * 3;
    addCyl(.2, .3, h, 6, matWood, 0, h / 2, 0, g);
    const canopy = new THREE.Mesh(
      new THREE.SphereGeometry(1.2 + Math.random() * .8, 7, 6),
      M(0x2D8B37, .85, .02)
    );
    canopy.position.set(0, h + .5, 0);
    canopy.scale.y = .7;
    g.add(canopy);
    g.position.set(tx, 0, tz);
    g.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
    scene.add(g);
  });

  return { animals, windmillBlades };
}

/* ══════════════════════════════════════════════════
   ANIMATION UPDATE (called each frame)
   ══════════════════════════════════════════════════ */

export function updateFarm(data: FarmData, t: number) {
  // Animate animals — slow wander within pen
  data.animals.forEach(a => {
    const angle = t * a.wanderSpeed + a.phase;
    a.group.position.x = a.centerX + Math.cos(angle) * a.wanderRadius;
    a.group.position.z = a.centerZ + Math.sin(angle) * a.wanderRadius;
    a.group.rotation.y = -angle - Math.PI / 2;

    // Animate legs
    const swing = Math.sin(t * a.wanderSpeed * 8 + a.phase) * .25;
    for (let i = 0; i < a.legs.length; i++) {
      a.legs[i].rotation.x = swing * (i % 2 === 0 ? 1 : -1);
    }
  });

  // Animate windmill blades
  data.windmillBlades.forEach(b => {
    b.rotation.z = t * .5;
  });
}
