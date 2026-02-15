import * as THREE from 'three';
import { addBox, addCyl } from './helpers';
import { M, matIron } from './materials';

/* ── Vehicle Materials ─────────────────────────────── */
const matWheel = M(0x222222, .6, .15);
const matBumper = M(0x444444, .5, .3);
const matHeadlight = new THREE.MeshStandardMaterial({
  color: 0xFFFFCC, emissive: 0xFFEE88, emissiveIntensity: .5, roughness: .2,
});
const matTaillight = new THREE.MeshStandardMaterial({
  color: 0xFF2222, emissive: 0xCC0000, emissiveIntensity: .4, roughness: .3,
});
const matGlassV = new THREE.MeshStandardMaterial({
  color: 0x88BBDD, roughness: .05, metalness: .4, transparent: true, opacity: .5,
});

export interface VehicleData {
  group: THREE.Group;
  path: THREE.Vector3[];
  pathIdx: number;
  speed: number;
  progress: number;
  redL?: THREE.Mesh;
  blueL?: THREE.Mesh;
}

/* ── Car Builder ─────────────────────────────── */
function makeCar(scene: THREE.Scene, color: number): THREE.Group {
  const g = new THREE.Group();
  const mat = M(color, .4, .15);
  // Body
  addBox(2, .7, 1.2, mat, 0, .55, 0, g);
  // Cabin
  addBox(1.3, .55, 1.1, mat, -.1, 1.1, 0, g);
  // Windshield
  addBox(.02, .45, .95, matGlassV, .5, 1.05, 0, g);
  addBox(.02, .45, .95, matGlassV, -.7, 1.05, 0, g);
  // Side windows
  addBox(.6, .35, .02, matGlassV, -.1, 1.05, .56, g);
  addBox(.6, .35, .02, matGlassV, -.1, 1.05, -.56, g);
  // Headlights
  addBox(.06, .12, .3, matHeadlight, 1.02, .5, .35, g);
  addBox(.06, .12, .3, matHeadlight, 1.02, .5, -.35, g);
  // Taillights
  addBox(.06, .1, .25, matTaillight, -1.02, .5, .35, g);
  addBox(.06, .1, .25, matTaillight, -1.02, .5, -.35, g);
  // Bumpers
  addBox(.1, .2, 1.3, matBumper, 1.05, .3, 0, g);
  addBox(.1, .2, 1.3, matBumper, -1.05, .3, 0, g);
  // Wheels (rotated so axis is along Z — like real wheels)
  [[-0.6, -0.5], [-0.6, 0.5], [0.6, -0.5], [0.6, 0.5]].forEach(p => {
    const w = addCyl(.18, .18, .12, 8, matWheel, p[0], .18, p[1] + (p[1] > 0 ? .1 : -.1), g);
    w.rotation.x = Math.PI / 2;
  });
  g.traverse((c: THREE.Object3D) => { c.castShadow = true; });
  scene.add(g);
  return g;
}

/* ── Bus Builder ─────────────────────────────── */
function makeBus(scene: THREE.Scene): THREE.Group {
  const g = new THREE.Group();
  const mat = M(0xDD8822, .5, .1);
  // Body
  addBox(5, 1.8, 1.5, mat, 0, 1.2, 0, g);
  // Roof
  addBox(5.1, .1, 1.6, M(0xEEEEEE, .7, .05), 0, 2.15, 0, g);
  // Windshield
  addBox(.04, 1.2, 1.3, matGlassV, 2.52, 1.3, 0, g);
  addBox(.04, 1.2, 1.3, matGlassV, -2.52, 1.3, 0, g);
  // Side windows
  for (let w = 0; w < 5; w++) {
    addBox(.6, .6, .04, matGlassV, -1.5 + w * .85, 1.5, .76, g);
    addBox(.6, .6, .04, matGlassV, -1.5 + w * .85, 1.5, -.76, g);
  }
  // Door
  addBox(.04, 1.2, .6, M(0x444444, .5, .3), 1.8, .9, .78, g);
  // Headlights
  addBox(.06, .15, .3, matHeadlight, 2.53, .8, .45, g);
  addBox(.06, .15, .3, matHeadlight, 2.53, .8, -.45, g);
  // Taillights
  addBox(.06, .15, .25, matTaillight, -2.53, .8, .45, g);
  addBox(.06, .15, .25, matTaillight, -2.53, .8, -.45, g);
  // Wheels
  [[-1.5, -.65], [-1.5, .65], [1.5, -.65], [1.5, .65]].forEach(p => {
    const w = addCyl(.25, .25, .15, 8, matWheel, p[0], .25, p[1] + (p[1] > 0 ? .1 : -.1), g);
    w.rotation.x = Math.PI / 2;
  });
  g.traverse((c: THREE.Object3D) => { c.castShadow = true; });
  scene.add(g);
  return g;
}

/* ── Police Car ─────────────────────────────── */
function makePoliceCar(scene: THREE.Scene): THREE.Group {
  const g = new THREE.Group();
  // White body with blue
  addBox(2.2, .7, 1.3, M(0xEEEEEE, .4, .15), 0, .55, 0, g);
  addBox(1.3, .55, 1.2, M(0xEEEEEE, .4, .15), -.1, 1.1, 0, g);
  // Blue stripe
  addBox(2.25, .15, 1.32, M(0x2244AA, .4, .2), 0, .65, 0, g);
  // Light bar
  addBox(.6, .12, .3, M(0x333333, .5, .3), 0, 1.42, 0, g);
  const redL = new THREE.Mesh(new THREE.BoxGeometry(.15, .1, .15),
    new THREE.MeshStandardMaterial({ color: 0xFF0000, emissive: 0xFF0000, emissiveIntensity: .8 }));
  redL.position.set(-.15, 1.5, 0); redL.name = 'policeRedL'; g.add(redL);
  const blueL = new THREE.Mesh(new THREE.BoxGeometry(.15, .1, .15),
    new THREE.MeshStandardMaterial({ color: 0x0044FF, emissive: 0x0044FF, emissiveIntensity: .8 }));
  blueL.position.set(.15, 1.5, 0); blueL.name = 'policeBlueL'; g.add(blueL);
  // Windshield
  addBox(.02, .45, 1.05, matGlassV, .55, 1.05, 0, g);
  addBox(.02, .45, 1.05, matGlassV, -.75, 1.05, 0, g);
  // Headlights
  addBox(.06, .12, .3, matHeadlight, 1.12, .5, .4, g);
  addBox(.06, .12, .3, matHeadlight, 1.12, .5, -.4, g);
  addBox(.06, .1, .25, matTaillight, -1.12, .5, .4, g);
  addBox(.06, .1, .25, matTaillight, -1.12, .5, -.4, g);
  // Bumpers
  addBox(.1, .2, 1.35, matBumper, 1.15, .3, 0, g);
  addBox(.1, .2, 1.35, matBumper, -1.15, .3, 0, g);
  // Wheels
  [[-0.65, -0.55], [-0.65, 0.55], [0.65, -0.55], [0.65, 0.55]].forEach(p => {
    const w = addCyl(.18, .18, .12, 8, matWheel, p[0], .18, p[1] + (p[1] > 0 ? .1 : -.1), g);
    w.rotation.x = Math.PI / 2;
  });
  g.traverse((c: THREE.Object3D) => { c.castShadow = true; });
  scene.add(g);
  return g;
}

/* ── Truck ─────────────────────────────── */
function makeTruck(scene: THREE.Scene): THREE.Group {
  const g = new THREE.Group();
  // Cab
  addBox(1.5, 1.2, 1.4, M(0xCC4444, .45, .12), 1.2, .9, 0, g);
  addBox(1, .6, 1.3, M(0xCC4444, .45, .12), 1.2, 1.8, 0, g);
  addBox(.04, .5, 1.1, matGlassV, 1.97, 1.65, 0, g);
  // Cargo
  addBox(3, 1.8, 1.5, M(0xEEEEEE, .7, .05), -1, 1.2, 0, g);
  // Headlights
  addBox(.06, .15, .35, matHeadlight, 1.97, .7, .4, g);
  addBox(.06, .15, .35, matHeadlight, 1.97, .7, -.4, g);
  addBox(.06, .12, .3, matTaillight, -2.52, .7, .45, g);
  addBox(.06, .12, .3, matTaillight, -2.52, .7, -.45, g);
  // Wheels (6 wheels)
  [[-1.5, -.65], [-1.5, .65], [-.5, -.65], [-.5, .65], [1.2, -.6], [1.2, .6]].forEach(p => {
    const w = addCyl(.22, .22, .14, 8, matWheel, p[0], .22, p[1] + (p[1] > 0 ? .1 : -.1), g);
    w.rotation.x = Math.PI / 2;
  });
  g.traverse((c: THREE.Object3D) => { c.castShadow = true; });
  scene.add(g);
  return g;
}

/* ── Parked Vehicles (static, no paths) ─────────────────────────────── */
function createParkedVehicles(scene: THREE.Scene) {
  // Near supermarket parking lot
  const c1 = makeCar(scene, 0x3344AA); c1.position.set(36, 0, 24); c1.rotation.y = Math.PI / 2;
  const c2 = makeCar(scene, 0xAA3322); c2.position.set(39, 0, 24); c2.rotation.y = Math.PI / 2;
  const c3 = makeCar(scene, 0x333333); c3.position.set(45, 0, 24); c3.rotation.y = Math.PI / 2;
  // Near police station
  const pc2 = makePoliceCar(scene); pc2.position.set(-35, 0, -30); pc2.rotation.y = -.3;
  // Near office
  const c4 = makeCar(scene, 0x666666); c4.position.set(48, 0, -28); c4.rotation.y = Math.PI;
  // Near hospital
  const amb = makeCar(scene, 0xEEEEEE);
  // Make it look like ambulance: add red stripe
  addBox(2.3, .1, 1.25, M(0xFF2222, .4, .1), 0, .95, 0, amb);
  amb.position.set(-65, 0, -30); amb.rotation.y = Math.PI / 2;
  // Near gas station
  const c5 = makeCar(scene, 0x22AA44); c5.position.set(48, 0, -66); c5.rotation.y = 0;
}

/* ── Road Paths for Moving Vehicles ─────────────────────────────── */
function definePaths(): THREE.Vector3[][] {
  return [
    // Path along south road E-W
    [new THREE.Vector3(-90, 0, -18), new THREE.Vector3(90, 0, -18)],
    // Path along south road W-E
    [new THREE.Vector3(90, 0, -22), new THREE.Vector3(-90, 0, -22)],
    // Path along north road E-W
    [new THREE.Vector3(-90, 0, 40), new THREE.Vector3(90, 0, 40)],
    // Path along north road W-E
    [new THREE.Vector3(90, 0, 44), new THREE.Vector3(-90, 0, 44)],
    // Path along east road N-S
    [new THREE.Vector3(20, 0, -90), new THREE.Vector3(20, 0, 90)],
    // Path along east road S-N
    [new THREE.Vector3(24, 0, 90), new THREE.Vector3(24, 0, -90)],
    // Path along west road N-S
    [new THREE.Vector3(-20, 0, -90), new THREE.Vector3(-20, 0, 90)],
    // Path along west road S-N
    [new THREE.Vector3(-24, 0, 90), new THREE.Vector3(-24, 0, -90)],
  ];
}

/* ── Create All Vehicles ─────────────────────────────── */
export function createVehicles(scene: THREE.Scene): VehicleData[] {
  const vehicles: VehicleData[] = [];
  const paths = definePaths();
  const colors = [0x2255CC, 0xCC3322, 0x22AA55, 0x888888, 0xCCAA22, 0x9933CC, 0x33CCAA, 0xCC6633];

  // Moving cars (one per path lane)
  for (let i = 0; i < paths.length; i++) {
    const car = makeCar(scene, colors[i % colors.length]);
    const startT = Math.random();
    const p0 = paths[i][0], p1 = paths[i][1];
    car.position.lerpVectors(p0, p1, startT);
    vehicles.push({
      group: car,
      path: paths[i],
      pathIdx: i,
      speed: .08 + Math.random() * .06,
      progress: startT,
    });
  }

  // Bus on south road
  const bus = makeBus(scene);
  bus.position.copy(paths[0][0]);
  vehicles.push({ group: bus, path: paths[0], pathIdx: 0, speed: .05, progress: .2 });

  // Police car patrolling north road
  const pc = makePoliceCar(scene);
  pc.position.copy(paths[2][0]);
  const pcData: VehicleData = { group: pc, path: paths[2], pathIdx: 2, speed: .07, progress: .5 };
  pcData.redL = pc.getObjectByName('policeRedL') as THREE.Mesh;
  pcData.blueL = pc.getObjectByName('policeBlueL') as THREE.Mesh;
  vehicles.push(pcData);

  // Truck on west road
  const truck = makeTruck(scene);
  truck.position.copy(paths[6][0]);
  vehicles.push({ group: truck, path: paths[6], pathIdx: 6, speed: .04, progress: .3 });

  // Parked vehicles
  createParkedVehicles(scene);

  return vehicles;
}

/* ── Update Vehicles (called each frame) ─────────────────────────────── */
export function updateVehicles(vehicles: VehicleData[], t: number) {
  vehicles.forEach(v => {
    v.progress += v.speed * .005;
    if (v.progress > 1) v.progress -= 1;
    if (v.progress < 0) v.progress += 1;

    const p0 = v.path[0], p1 = v.path[1];
    v.group.position.lerpVectors(p0, p1, v.progress);

    // Face direction of travel (+X is front of vehicle)
    const dx = p1.x - p0.x, dz = p1.z - p0.z;
    v.group.rotation.y = Math.atan2(-dz, dx);

    // Animate police lights (cached refs, no traverse)
    if (v.redL) (v.redL.material as THREE.MeshStandardMaterial).emissiveIntensity = Math.sin(t * 8) > 0 ? 1.2 : .1;
    if (v.blueL) (v.blueL.material as THREE.MeshStandardMaterial).emissiveIntensity = Math.sin(t * 8) < 0 ? 1.2 : .1;
  });
}
