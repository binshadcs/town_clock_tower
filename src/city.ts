import * as THREE from 'three';
import { addBox, addCyl } from './helpers';
import { M, matIron, matGold, matStone, matStoneW, matGlass } from './materials';
import { colliders } from './collision';

/* ── City Materials ─────────────────────────────── */
const matRoad = M(0x333338, .95, .02);
const matSidewalk = M(0xBBBBB0, .85, .03);
const matLineY = M(0xDDCC44, .5, 0);
const matLineW = M(0xEEEEEE, .5, 0);
const matConcrete = M(0x888888, .75, .05);
const matWin = new THREE.MeshStandardMaterial({
  color: 0x88BBEE, roughness: .08, metalness: .5, transparent: true, opacity: .45,
});
const matWinDark = new THREE.MeshStandardMaterial({
  color: 0x334466, roughness: .1, metalness: .6, transparent: true, opacity: .55,
});
const matRoofFlat = M(0x555555, .8, .1);
const matRoofRed = M(0xAA3322, .7, .08);
const matRunway = M(0x222225, .95, .02);
const matCanopy = (c: number) => new THREE.MeshStandardMaterial({ color: c, roughness: .8, side: THREE.DoubleSide });

/* ── Helpers ─────────────────────────────── */
function addCol(x: number, z: number, w: number, d: number) {
  colliders.push({ x1: x - w / 2, z1: z - d / 2, x2: x + w / 2, z2: z + d / 2 });
}
function signBox(s: THREE.Scene, x: number, y: number, z: number, w: number, h: number, c: number, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .12),
    new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .4, roughness: .3 }));
  m.position.set(x, y, z); m.rotation.y = ry; s.add(m);
}
function winBand(s: THREE.Scene, x: number, y: number, z: number, w: number, h: number, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .06), matWin);
  m.position.set(x, y, z); m.rotation.y = ry; s.add(m);
}
function winBandDark(s: THREE.Scene, x: number, y: number, z: number, w: number, h: number, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .06), matWinDark);
  m.position.set(x, y, z); m.rotation.y = ry; s.add(m);
}

/* ── Roads ─────────────────────────────── */
function createRoads(s: THREE.Scene) {
  function road(x: number, z: number, w: number, d: number) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(w, .06, d), matRoad);
    r.position.set(x, .03, z); r.receiveShadow = true; s.add(r);
  }
  function sw(x: number, z: number, w: number, d: number) {
    const r = new THREE.Mesh(new THREE.BoxGeometry(w, .15, d), matSidewalk);
    r.position.set(x, .075, z); r.receiveShadow = true; s.add(r);
  }
  // Main roads (width 8)
  road(0, -20, 200, 8);   // E-W south
  road(0, 42, 200, 8);    // E-W north
  road(22, 11, 8, 132);   // N-S east (z=-20 to z=42 gap filled, extends further)
  road(-22, 11, 8, 132);  // N-S west
  // Secondary roads (width 6)
  road(0, -58, 200, 6);
  road(0, 78, 180, 6);
  road(60, 0, 6, 200);
  road(-58, 0, 6, 200);

  // Sidewalks on main roads
  sw(0, -25, 200, 1.2); sw(0, -15, 200, 1.2);
  sw(0, 47, 200, 1.2); sw(0, 37, 200, 1.2);
  sw(27, 11, 1.2, 132); sw(17, 11, 1.2, 132);
  sw(-27, 11, 1.2, 132); sw(-17, 11, 1.2, 132);

  // Center lane markings (solid yellow)
  addBox(200, .02, .12, matLineY, 0, .07, -20, s);
  addBox(200, .02, .12, matLineY, 0, .07, 42, s);
  addBox(.12, .02, 132, matLineY, 22, .07, 11, s);
  addBox(.12, .02, 132, matLineY, -22, .07, 11, s);

  // Crosswalks at major intersections
  function crosswalk(cx: number, cz: number, horiz: boolean) {
    for (let i = -3; i <= 3; i++) {
      if (horiz) addBox(5, .02, .4, matLineW, cx, .07, cz + i * .8, s);
      else addBox(.4, .02, 5, matLineW, cx + i * .8, .07, cz, s);
    }
  }
  crosswalk(22, -20, false); crosswalk(-22, -20, false);
  crosswalk(22, 42, false); crosswalk(-22, 42, false);
  crosswalk(22, -20, true); crosswalk(-22, -20, true);
  crosswalk(22, 42, true); crosswalk(-22, 42, true);
}

/* ── Supermarket ─────────────────────────────── */
function createSupermarket(s: THREE.Scene) {
  const x = 42, z = 10;
  addBox(20, 7, 14, M(0xE8E8E8, .6, .05), x, 3.5, z, s);
  addBox(20.4, .25, 14.4, matRoofFlat, x, 7.12, z, s);
  // Glass front
  winBand(s, x, 3.5, z + 7.03, 16, 5);
  // Entrance opening
  addBox(4, 5.5, .3, M(0x666666, .5, .3), x, 2.75, z + 7.15, s);
  // Sign
  signBox(s, x, 8, z + 7.1, 14, 1.5, 0x22AA22);
  // Awning
  const aw = new THREE.Mesh(new THREE.BoxGeometry(20, .1, 3), matCanopy(0x228822));
  aw.position.set(x, 6.5, z + 8.5); s.add(aw);
  // Side windows
  for (let f = 0; f < 2; f++) {
    winBand(s, x + 10.03, 3 + f * 3, z, 10, 1.5, Math.PI / 2);
    winBand(s, x - 10.03, 3 + f * 3, z, 10, 1.5, Math.PI / 2);
  }
  // Shopping carts
  for (let i = 0; i < 5; i++)
    addBox(.4, .5, .6, matIron, x + 8 + i * .7, .25, z + 9.5, s);
  // Parking lot
  const pk = new THREE.Mesh(new THREE.BoxGeometry(20, .04, 10), matRoad);
  pk.position.set(x, .02, z + 14); pk.receiveShadow = true; s.add(pk);
  for (let i = 0; i < 7; i++)
    addBox(.08, .02, 4, matLineW, x - 9 + i * 3, .05, z + 14, s);
  addCol(x, z, 21, 15);
}

/* ── ATM ─────────────────────────────── */
function createATM(s: THREE.Scene) {
  const x = 29, z = 6;
  addBox(1.5, 2.2, 1, M(0x2244AA, .4, .3), x, 1.1, z, s);
  addBox(1.2, .2, 1.1, matConcrete, x, .1, z, s);
  // Screen
  const scr = new THREE.Mesh(new THREE.BoxGeometry(.9, .7, .04),
    new THREE.MeshBasicMaterial({ color: 0x44AAFF }));
  scr.position.set(x, 1.5, z + .53); s.add(scr);
  // Keypad
  addBox(.5, .3, .04, M(0x444444, .6, .4), x, .95, z + .53, s);
  // Card slot
  addBox(.3, .05, .06, M(0x333333, .5, .5), x, 1.15, z + .55, s);
  // Sign
  signBox(s, x, 2.5, z + .52, 1.2, .4, 0x44AAFF);
  addCol(x, z, 2.5, 2);
}

/* ── Market Stalls ─────────────────────────────── */
function createMarketStalls(s: THREE.Scene) {
  const bx = -38, bz = 55;
  const colors = [0xCC2222, 0x2255CC, 0x22AA22, 0xCCAA22, 0xCC44AA, 0x22AAAA];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const sx = bx - 8 + col * 8, sz = bz - 4 + row * 9;
      // Table
      addBox(3.5, .08, 2, M(0x8B6040, .7, .05), sx, .85, sz, s);
      // Legs
      [[-1.5, -.8], [1.5, -.8], [-1.5, .8], [1.5, .8]].forEach(p =>
        addBox(.08, .85, .08, M(0x6B4020, .8, .05), sx + p[0], .43, sz + p[1], s));
      // Canopy
      const cv = new THREE.Mesh(new THREE.BoxGeometry(4.5, .08, 3), matCanopy(colors[(row * 3 + col) % 6]));
      cv.position.set(sx, 2.8, sz); s.add(cv);
      // Poles
      [[-1.8, -1.2], [1.8, -1.2], [-1.8, 1.2], [1.8, 1.2]].forEach(p =>
        addCyl(.04, .04, 2.8, 6, matIron, sx + p[0], 1.4, sz + p[1], s));
      // Goods
      for (let g = 0; g < 6; g++) {
        const gm = new THREE.Mesh(new THREE.SphereGeometry(.15 + Math.random() * .08, 5, 5),
          M(colors[(row * 3 + col + g) % 6], .7, 0));
        gm.position.set(sx - 1.2 + g * .5, 1.05, sz + (Math.random() - .5) * .8); s.add(gm);
      }
      addCol(sx, sz, 4, 3);
    }
  }
  // Market sign arch
  signBox(s, bx, 4.5, bz - 10, 8, 1.2, 0xFF8822);
}

/* ── Ladies Dress Shop ─────────────────────────────── */
function createDressShop(s: THREE.Scene) {
  const x = -40, z = 8;
  addBox(12, 7, 8, M(0xEDD5E0, .55, .05), x, 3.5, z, s);
  addBox(12.3, .25, 8.3, matRoofFlat, x, 7.12, z, s);
  // Pink awning
  const aw = new THREE.Mesh(new THREE.BoxGeometry(12, .1, 2.5), matCanopy(0xDD55AA));
  aw.position.set(x, 6, z + 5.2); s.add(aw);
  // Shop window
  winBand(s, x - 3, 3, z + 4.05, 4, 4.5);
  winBand(s, x + 3, 3, z + 4.05, 4, 4.5);
  // Sign
  signBox(s, x, 7.8, z + 4.1, 8, 1, 0xDD44AA);
  // Entrance
  addBox(2.5, 5, .3, M(0xDD88CC, .5, .2), x, 2.5, z + 4.15, s);
  // Mannequins in window (simple shapes)
  for (let i = 0; i < 2; i++) {
    const mx = x - 3 + i * 6;
    addCyl(.08, .06, 1, 6, M(0xF5DEB3, .5, .05), mx, 1.5, z + 3.5, s); // body
    const hd = new THREE.Mesh(new THREE.SphereGeometry(.12, 7, 7), M(0xF5DEB3, .5, .05));
    hd.position.set(mx, 2.2, z + 3.5); s.add(hd); // head
    // Dress (cone shape)
    const dr = new THREE.Mesh(new THREE.ConeGeometry(.35, 1, 8), M([0xDD2266, 0x6622DD][i], .5, .1));
    dr.position.set(mx, .8, z + 3.5); dr.rotation.x = Math.PI; s.add(dr);
  }
  // Side windows
  winBand(s, x + 6.03, 3.5, z, 5, 2, Math.PI / 2);
  winBand(s, x - 6.03, 3.5, z, 5, 2, Math.PI / 2);
  addCol(x, z, 13, 9);
}

/* ── Workspace / Office Building ─────────────────────────────── */
function createWorkspace(s: THREE.Scene) {
  const x = 42, z = -37;
  // Main structure - modern dark
  addBox(14, 20, 12, M(0x334455, .35, .2), x, 10, z, s);
  addBox(14.3, .3, 12.3, matConcrete, x, 20.15, z, s);
  // Glass curtain wall on all sides
  for (let f = 0; f < 5; f++) {
    const wy = 3 + f * 3.8;
    winBandDark(s, x, wy, z + 6.04, 12, 2.5);
    winBandDark(s, x, wy, z - 6.04, 12, 2.5);
    winBandDark(s, x + 7.04, wy, z, 10, 2.5, Math.PI / 2);
    winBandDark(s, x - 7.04, wy, z, 10, 2.5, Math.PI / 2);
  }
  // Entrance - glass lobby
  addBox(5, 4, 1, matWin, x, 2, z + 6.5, s);
  // Sign
  signBox(s, x, 18, z + 6.08, 6, 1, 0x44AAFF);
  // Rooftop structure
  addBox(4, 3, 4, matConcrete, x, 21.5, z, s);
  addCol(x, z, 15, 13);
}

/* ── Police Station ─────────────────────────────── */
function createPoliceStation(s: THREE.Scene) {
  const x = -42, z = -37;
  addBox(18, 8, 12, M(0xCCCCDD, .55, .08), x, 4, z, s);
  addBox(18.3, .25, 12.3, matRoofFlat, x, 8.12, z, s);
  // Blue accent stripe
  addBox(18.1, .8, 12.1, M(0x2244AA, .4, .2), x, 7.2, z, s);
  // Windows
  for (let i = 0; i < 4; i++) {
    winBand(s, x - 6 + i * 4, 5, z + 6.04, 2.5, 2.5);
  }
  winBand(s, x + 9.04, 5, z, 8, 2.5, Math.PI / 2);
  winBand(s, x - 9.04, 5, z, 8, 2.5, Math.PI / 2);
  // Entrance
  addBox(3, 6, .3, M(0x444466, .5, .3), x, 3, z + 6.15, s);
  // Sign
  signBox(s, x, 8.8, z + 6.1, 10, 1.2, 0x2244CC);
  // Badge/Star (octahedron as badge)
  const badge = new THREE.Mesh(new THREE.OctahedronGeometry(.8, 0), matGold);
  badge.position.set(x, 9.5, z + 6.15); badge.rotation.z = Math.PI / 8; s.add(badge);
  // Flagpole
  addCyl(.06, .06, 8, 6, matIron, x + 8, 4, z + 5, s);
  // Flag
  const flS = new THREE.Shape();
  flS.moveTo(0, 0); flS.lineTo(2, .15); flS.lineTo(1.8, .5); flS.lineTo(2, .85); flS.lineTo(0, .7);
  const fl = new THREE.Mesh(new THREE.ExtrudeGeometry(flS, { depth: .01, bevelEnabled: false }),
    new THREE.MeshStandardMaterial({ color: 0x2244AA, roughness: .5, side: THREE.DoubleSide }));
  fl.position.set(x + 8, 7.5, z + 5); fl.name = 'pflag'; s.add(fl);
  addCol(x, z, 19, 13);
}

/* ── City Garden ─────────────────────────────── */
function createCityGarden(s: THREE.Scene) {
  const x = -72, z = 55;
  // Grass base
  const grass = new THREE.Mesh(new THREE.BoxGeometry(28, .08, 24), M(0x4CAF50, .9, 0));
  grass.position.set(x, .04, z); grass.receiveShadow = true; s.add(grass);
  // Paths
  const pathMat = M(0xBEA882, .8, .05);
  addBox(24, .06, 2, pathMat, x, .07, z, s);
  addBox(2, .06, 20, pathMat, x, .07, z, s);
  addBox(16, .06, 2, pathMat, x, .07, z - 6, s);
  addBox(16, .06, 2, pathMat, x, .07, z + 6, s);
  // Pond
  const pond = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, .1, 20),
    new THREE.MeshStandardMaterial({ color: 0x3399CC, roughness: .1, metalness: .3, transparent: true, opacity: .6 }));
  pond.position.set(x + 5, .08, z + 4); pond.name = 'pond'; s.add(pond);
  const pondEdge = new THREE.Mesh(new THREE.TorusGeometry(4.2, .2, 8, 24), matStone);
  pondEdge.position.set(x + 5, .15, z + 4); pondEdge.rotation.x = Math.PI / 2; s.add(pondEdge);
  // Flower beds
  const fColors = [0xFF4466, 0xFFDD44, 0xDD66FF, 0xFF8844, 0x44BBFF];
  for (let i = 0; i < 20; i++) {
    const a = Math.random() * 6.28, r = 2 + Math.random() * 8;
    const fx = x - 5 + Math.cos(a) * r, fz = z - 2 + Math.sin(a) * r;
    addCyl(.015, .015, .35, 4, M(0x2D5A1E, .9, 0), fx, .2, fz, s);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(.1, 5, 5), M(fColors[i % 5], .7, 0));
    fl.position.set(fx, .42, fz); s.add(fl);
  }
  // Gazebo
  const gx = x - 6, gz = z - 5;
  addCyl(.15, .18, 3, 8, matStoneW, gx, 1.5, gz, s);
  addBox(5, .1, 5, matStoneW, gx, .05, gz, s); // floor
  [[-2, -2], [2, -2], [-2, 2], [2, 2]].forEach(p =>
    addCyl(.08, .08, 3, 6, matStoneW, gx + p[0], 1.5, gz + p[1], s));
  // Gazebo roof (cone)
  const gRoof = new THREE.Mesh(new THREE.ConeGeometry(3.5, 1.5, 8), matRoofRed);
  gRoof.position.set(gx, 3.75, gz); gRoof.castShadow = true; s.add(gRoof);
  // Benches in garden
  function gBench(bx: number, bz: number, ry: number) {
    const bg = new THREE.Group();
    addBox(1.6, .08, .5, M(0x8B5E3C, .7, .1), 0, .45, 0, bg);
    addBox(1.6, .5, .06, M(0x8B5E3C, .7, .1), 0, .72, -.22, bg);
    addBox(.06, .45, .4, matIron, -.65, .23, 0, bg);
    addBox(.06, .45, .4, matIron, .65, .23, 0, bg);
    bg.position.set(bx, 0, bz); bg.rotation.y = ry; s.add(bg);
  }
  gBench(x - 2, z + 8, 0); gBench(x + 8, z, Math.PI / 2);
  gBench(x - 8, z - 4, -Math.PI / 2);
  // Trees in garden
  function gTree(tx: number, tz: number) {
    addCyl(.12, .18, 3, 8, M(0x5D3A1A, .9, .05), tx, 1.5, tz, s);
    const cr = new THREE.Mesh(new THREE.SphereGeometry(2, 8, 6), M(0x3A7D2E, .82, .02));
    cr.position.set(tx, 3.8, tz); cr.scale.y = .8; cr.castShadow = true; s.add(cr);
  }
  gTree(x - 10, z + 8); gTree(x + 10, z - 8); gTree(x - 8, z - 9);
  gTree(x + 8, z + 9); gTree(x, z + 10); gTree(x + 12, z + 4);
  // Playground (small area)
  // Slide
  addBox(.8, 2.5, .08, M(0xFF5533, .5, .1), x + 10, 1.25, z + 8, s);
  addBox(.8, .08, 2, M(0xFF5533, .5, .1), x + 10, 2.5, z + 7, s);
  // Swing frame
  addBox(.08, 2.5, .08, matIron, x + 8, 1.25, z + 10, s);
  addBox(.08, 2.5, .08, matIron, x + 12, 1.25, z + 10, s);
  addBox(4.2, .08, .08, matIron, x + 10, 2.5, z + 10, s);
}

/* ── Airport ─────────────────────────────── */
function createAirport(s: THREE.Scene) {
  const x = 82, z = -68;
  // Terminal building
  addBox(22, 6, 12, M(0xDDDDDD, .55, .08), x - 2, 3, z, s);
  addBox(22.3, .25, 12.3, matRoofFlat, x - 2, 6.12, z, s);
  // Terminal glass front
  winBand(s, x - 2, 3, z + 6.04, 18, 4.5);
  winBand(s, x - 2, 3, z - 6.04, 18, 4.5);
  // Terminal sign
  signBox(s, x - 2, 7, z + 6.1, 10, 1.2, 0x44AAFF);
  // Entrance canopy
  const tc = new THREE.Mesh(new THREE.BoxGeometry(12, .15, 4), matCanopy(0x555555));
  tc.position.set(x - 2, 5.5, z + 8); s.add(tc);
  addCyl(.12, .12, 5.5, 6, matIron, x - 8, 2.75, z + 9.5, s);
  addCyl(.12, .12, 5.5, 6, matIron, x + 4, 2.75, z + 9.5, s);
  addCol(x - 2, z, 23, 13);

  // Control tower
  const tx = x - 18, tz = z;
  addCyl(.8, 1.2, 12, 10, matConcrete, tx, 6, tz, s);
  addCyl(2.5, 2.5, 3, 10, matConcrete, tx, 13.5, tz, s);
  // Tower glass
  const tGlass = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 2.2, 16),
    new THREE.MeshStandardMaterial({ color: 0x88CCEE, roughness: .05, metalness: .4, transparent: true, opacity: .5 }));
  tGlass.position.set(tx, 13.5, tz); s.add(tGlass);
  addBox(5.5, .2, 5.5, matConcrete, tx, 15.1, tz, s);
  // Antenna
  addCyl(.04, .02, 4, 4, matIron, tx, 17, tz, s);
  addCol(tx, tz, 6, 6);

  // Runway
  const rx = x + 5, rz = z - 18;
  const rw = new THREE.Mesh(new THREE.BoxGeometry(60, .05, 10), matRunway);
  rw.position.set(rx, .03, rz); rw.receiveShadow = true; s.add(rw);
  // Runway center line
  for (let i = 0; i < 20; i++) {
    addBox(1.5, .02, .2, matLineW, rx - 27 + i * 3, .06, rz, s);
  }
  // Runway edge lines
  addBox(60, .02, .15, matLineW, rx, .06, rz + 4.5, s);
  addBox(60, .02, .15, matLineW, rx, .06, rz - 4.5, s);
  // Threshold markings
  for (let i = -3; i <= 3; i++) {
    addBox(.3, .02, 4, matLineW, rx - 28 + i * 1.2, .06, rz, s);
    addBox(.3, .02, 4, matLineW, rx + 28 + i * 1.2, .06, rz, s);
  }

  // Hangars (2)
  for (let h = 0; h < 2; h++) {
    const hx = x + 20 + h * 16, hz = z + 5;
    addBox(12, 5, 8, M(0x777788, .7, .15), hx, 2.5, hz, s);
    // Curved roof (approximated with a half-cylinder look using a squished box)
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 8, 12, 1, false, 0, Math.PI),
      M(0x888899, .6, .2));
    roof.position.set(hx, 5, hz); roof.rotation.z = Math.PI / 2;
    roof.rotation.y = Math.PI / 2; roof.castShadow = true; s.add(roof);
    addCol(hx, hz, 13, 9);
  }

  // Windsock
  addCyl(.04, .04, 5, 6, matIron, x + 35, 2.5, rz + 6, s);
  const sock = new THREE.Mesh(new THREE.ConeGeometry(.3, 1.2, 6),
    new THREE.MeshStandardMaterial({ color: 0xFF6600, roughness: .8, side: THREE.DoubleSide }));
  sock.position.set(x + 35, 5.3, rz + 6); sock.rotation.z = Math.PI / 2; s.add(sock);
}

/* ── Skyscrapers ─────────────────────────────── */
function createSkyscrapers(s: THREE.Scene) {
  function skyscraper(x: number, z: number, w: number, d: number, h: number, color: number) {
    addBox(w, h, d, M(color, .35, .25), x, h / 2, z, s);
    addBox(w + .3, .3, d + .3, matConcrete, x, h + .15, z, s);
    // Glass bands
    const hw = w / 2, hd = d / 2;
    const floors = Math.floor(h / 3.5);
    for (let f = 0; f < floors; f++) {
      const wy = 2.5 + f * 3.5;
      if (wy > h - 1.5) break;
      winBandDark(s, x, wy, z + hd + .04, w * .75, 2);
      winBandDark(s, x, wy, z - hd - .04, w * .75, 2);
      winBandDark(s, x + hw + .04, wy, z, d * .75, 2, Math.PI / 2);
      winBandDark(s, x - hw - .04, wy, z, d * .75, 2, Math.PI / 2);
    }
    // Rooftop antenna
    addCyl(.04, .02, 3, 4, matIron, x, h + 1.5, z, s);
    // Rooftop structure
    addBox(w * .3, 2, d * .3, matConcrete, x, h + 1, z, s);
    addCol(x, z, w + 1, d + 1);
  }
  skyscraper(70, -10, 10, 10, 38, 0x334455);
  skyscraper(72, 15, 10, 10, 45, 0x3A3A4A);
  skyscraper(-68, -10, 10, 10, 32, 0x404450);
  skyscraper(70, 40, 8, 8, 28, 0x2A3545);
  skyscraper(-68, 30, 9, 9, 35, 0x35404A);
}

/* ── Hospital ─────────────────────────────── */
function createHospital(s: THREE.Scene) {
  const x = -72, z = -37;
  addBox(16, 10, 12, M(0xEEEEEE, .55, .05), x, 5, z, s);
  addBox(16.3, .25, 12.3, matRoofFlat, x, 10.12, z, s);
  // Red cross
  addBox(2, .5, .12, M(0xDD2222, .4, .1), x, 9, z + 6.08, s);
  addBox(.5, 2, .12, M(0xDD2222, .4, .1), x, 9, z + 6.08, s);
  // Windows
  for (let f = 0; f < 3; f++) {
    winBand(s, x, 3 + f * 3, z + 6.04, 12, 2);
    winBand(s, x, 3 + f * 3, z - 6.04, 12, 2);
    winBand(s, x + 8.04, 3 + f * 3, z, 8, 2, Math.PI / 2);
    winBand(s, x - 8.04, 3 + f * 3, z, 8, 2, Math.PI / 2);
  }
  // Entrance
  addBox(4, 4, 2, matWin, x, 2, z + 7, s);
  signBox(s, x, 10.8, z + 6.08, 8, 1, 0xDD2222);
  // Emergency canopy
  const ec = new THREE.Mesh(new THREE.BoxGeometry(8, .12, 3), matCanopy(0xEEEEEE));
  ec.position.set(x, 4.5, z + 8); s.add(ec);
  addCol(x, z, 17, 13);
}

/* ── Café ─────────────────────────────── */
function createCafe(s: THREE.Scene) {
  const x = 35, z = -28;
  addBox(8, 4, 6, M(0xCCBB99, .6, .05), x, 2, z, s);
  addBox(8.2, .2, 6.2, matRoofRed, x, 4.1, z, s);
  // Awning
  const aw = new THREE.Mesh(new THREE.BoxGeometry(8, .08, 2.5), matCanopy(0xBB4422));
  aw.position.set(x, 3.5, z + 4.2); s.add(aw);
  // Windows
  winBand(s, x - 2, 2.2, z + 3.04, 2.5, 2);
  winBand(s, x + 2, 2.2, z + 3.04, 2.5, 2);
  // Door
  addBox(1.5, 3, .2, M(0x6B4226, .6, .1), x, 1.5, z + 3.1, s);
  // Sign
  signBox(s, x, 4.5, z + 3.1, 4, .8, 0xFF8822);
  // Outdoor tables
  for (let t = 0; t < 3; t++) {
    const tx = x - 2.5 + t * 2.5, tz = z + 5.5;
    addCyl(.04, .04, .7, 6, matIron, tx, .35, tz, s);
    addBox(1, .04, 1, M(0x8B6040, .7, .05), tx, .72, tz, s);
    // Chairs
    addBox(.4, .4, .4, M(0x6B4226, .7, .05), tx - .5, .2, tz + .6, s);
    addBox(.4, .4, .4, M(0x6B4226, .7, .05), tx + .5, .2, tz + .6, s);
  }
  // Umbrella
  const umb = new THREE.Mesh(new THREE.ConeGeometry(1.2, .6, 8), matCanopy(0xDD5522));
  umb.position.set(x, 1.5, z + 5.5); s.add(umb);
  addCyl(.03, .03, 1.5, 4, matIron, x, .75, z + 5.5, s);
  addCol(x, z, 9, 7);
}

/* ── Gas Station ─────────────────────────────── */
function createGasStation(s: THREE.Scene) {
  const x = 50, z = -68;
  // Office building
  addBox(6, 3.5, 5, M(0xDDDDDD, .6, .05), x + 5, 1.75, z, s);
  winBand(s, x + 5, 2, z + 2.54, 4, 2);
  signBox(s, x + 5, 4, z + 2.58, 4, .8, 0xFF4422);
  // Canopy
  addBox(14, .2, 8, matConcrete, x - 2, 4, z, s);
  // Canopy pillars
  [[-7, -3], [-7, 3], [3, -3], [3, 3]].forEach(p =>
    addCyl(.15, .15, 4, 6, matIron, x - 2 + p[0], 2, z + p[1], s));
  // Pumps (3)
  for (let i = 0; i < 3; i++) {
    const px = x - 5 + i * 3;
    addBox(.8, 1.5, .5, M(0xCC3333, .5, .1), px, .75, z, s);
    addBox(.6, .4, .06, M(0x333333, .5, .3), px, 1.1, z + .28, s);
    // Hose
    addCyl(.03, .03, .6, 4, M(0x222222, .8, .1), px + .3, .8, z + .3, s);
  }
  addCol(x - 2, z, 16, 9);
  addCol(x + 5, z, 7, 6);
}

/* ── Residential Houses ─────────────────────────────── */
function createResidential(s: THREE.Scene) {
  const houseColors = [0xDDCCBB, 0xBBCCDD, 0xCCDDBB, 0xDDBBBB, 0xBBBBDD, 0xDDDDBB];
  const roofColors = [0x8B4513, 0x6B3A1E, 0x4A2810, 0x885533, 0x553322, 0x774422];

  function house(x: number, z: number, idx: number, ry = 0) {
    const g = new THREE.Group();
    const w = 5 + Math.random() * 2, d = 4 + Math.random() * 2, h = 3 + Math.random() * 1.5;
    addBox(w, h, d, M(houseColors[idx % 6], .65, .05), 0, h / 2, 0, g);
    // Pitched roof
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * .65, 2.5, 4),
      M(roofColors[idx % 6], .7, .05));
    roof.position.y = h + 1.25; roof.rotation.y = Math.PI / 4; roof.castShadow = true; g.add(roof);
    // Door
    addBox(.8, 1.8, .12, M(0x6B4226, .6, .1), 0, .9, d / 2 + .06, g);
    // Windows
    addBox(.8, .8, .06, matWin, -1.2, h * .6, d / 2 + .04, g);
    addBox(.8, .8, .06, matWin, 1.2, h * .6, d / 2 + .04, g);
    // Chimney
    if (Math.random() > .4) {
      addBox(.5, 1.5, .5, M(0x884422, .7, .05), w * .3, h + 1.5, 0, g);
    }
    g.position.set(x, 0, z); g.rotation.y = ry;
    g.traverse((c: THREE.Object3D) => { c.castShadow = true; });
    s.add(g);
    addCol(x, z, Math.max(w, d) + 1, Math.max(w, d) + 1);
  }

  // South row
  house(-38, -72, 0); house(-28, -72, 1); house(0, -72, 2, Math.PI);
  house(28, -72, 3);
  // North row
  house(-38, 68, 4); house(-28, 68, 5);
  house(32, 68, 0, Math.PI); house(42, 68, 1, Math.PI);
  // East houses
  house(72, 55, 2); house(80, 55, 3);
  // West house
  house(-80, 20, 4, Math.PI / 2);
  house(-80, 35, 5, Math.PI / 2);
}

/* ── Additional Buildings ─────────────────────────────── */
function createMoreBuildings(s: THREE.Scene) {
  // School
  const sx = -72, sz = -68;
  addBox(16, 7, 10, M(0xCCBB88, .6, .05), sx, 3.5, sz, s);
  addBox(16.3, .2, 10.3, matRoofFlat, sx, 7.1, sz, s);
  for (let f = 0; f < 2; f++) {
    winBand(s, sx, 3 + f * 3, sz + 5.04, 12, 2);
    winBand(s, sx, 3 + f * 3, sz - 5.04, 12, 2);
  }
  signBox(s, sx, 7.8, sz + 5.08, 6, .8, 0x22AA44);
  // Playground
  addBox(8, .06, 6, M(0xCC8844, .85, 0), sx + 12, .03, sz, s);
  addCol(sx, sz, 17, 11);

  // Church / Community building
  const cx = 0, cz = -72;
  addBox(8, 8, 12, M(0xE8DCC8, .6, .06), cx, 4, cz, s);
  addBox(8.3, .2, 12.3, matRoofFlat, cx, 8.1, cz, s);
  // Steeple
  addBox(3, 5, 3, M(0xE8DCC8, .6, .06), cx, 10.5, cz - 3, s);
  const steeple = new THREE.Mesh(new THREE.ConeGeometry(2.2, 5, 4), matRoofRed);
  steeple.position.set(cx, 15.5, cz - 3); steeple.rotation.y = Math.PI / 4;
  steeple.castShadow = true; s.add(steeple);
  // Rose window
  const rw = new THREE.Mesh(new THREE.TorusGeometry(.8, .06, 8, 16), matGold);
  rw.position.set(cx, 5.5, cz + 6.05); s.add(rw);
  const rwg = new THREE.Mesh(new THREE.CircleGeometry(.72, 16), matGlass);
  rwg.position.set(cx, 5.5, cz + 6.06); s.add(rwg);
  addBox(2, 4.5, .2, M(0x6B4226, .6, .1), cx, 2.25, cz + 6.1, s);
  addCol(cx, cz, 9, 13);

  // Small shops along roads
  // Bookstore
  const bx = 32, bz = 30;
  addBox(6, 4, 5, M(0x886644, .65, .05), bx, 2, bz, s);
  winBand(s, bx, 2.2, bz + 2.54, 4, 2);
  signBox(s, bx, 4.5, bz + 2.58, 4, .7, 0x4488AA);
  addCol(bx, bz, 7, 6);

  // Pharmacy
  const px = -38, pz = -8;
  addBox(7, 4.5, 6, M(0xEEEEEE, .6, .05), px, 2.25, pz, s);
  winBand(s, px, 2.5, pz + 3.04, 5, 2.5);
  signBox(s, px, 5, pz + 3.06, 5, .8, 0x22CC44);
  // Green cross
  addBox(1, .3, .12, M(0x22CC44, .4, .1), px, 5.8, pz + 3.08, s);
  addBox(.3, 1, .12, M(0x22CC44, .4, .1), px, 5.8, pz + 3.08, s);
  addCol(px, pz, 8, 7);

  // Electronics store
  const ex = 42, ez = 30;
  addBox(8, 5, 6, M(0x333344, .45, .15), ex, 2.5, ez, s);
  winBandDark(s, ex, 2.5, ez + 3.04, 6, 3);
  signBox(s, ex, 5.5, ez + 3.06, 6, .8, 0x00CCFF);
  addCol(ex, ez, 9, 7);

  // Restaurant
  const rx2 = -42, rz2 = 30;
  addBox(8, 4, 6, M(0xCCBB99, .6, .05), rx2, 2, rz2, s);
  const aw2 = new THREE.Mesh(new THREE.BoxGeometry(8, .08, 2), matCanopy(0xAA2222));
  aw2.position.set(rx2, 3.5, rz2 + 4); s.add(aw2);
  winBand(s, rx2 - 2, 2.2, rz2 + 3.04, 2.5, 2);
  winBand(s, rx2 + 2, 2.2, rz2 + 3.04, 2.5, 2);
  signBox(s, rx2, 4.5, rz2 + 3.06, 5, .8, 0xFF6622);
  addBox(1.5, 3, .2, M(0x6B4226, .6, .1), rx2, 1.5, rz2 + 3.1, s);
  addCol(rx2, rz2, 9, 7);
}

/* ── City Street Trees ─────────────────────────────── */
function createCityTrees(s: THREE.Scene) {
  function streetTree(x: number, z: number) {
    addCyl(.08, .12, 3, 6, M(0x5D3A1A, .9, .05), x, 1.5, z, s);
    const cr = new THREE.Mesh(new THREE.SphereGeometry(1.5, 7, 5), M(0x3A7D2E, .82, .02));
    cr.position.set(x, 3.5, z); cr.scale.y = .85; cr.castShadow = true; s.add(cr);
    addCol(x, z, .6, .6);
  }
  // Along south road (z=-20)
  for (let i = -8; i <= 8; i++) {
    if (Math.abs(i * 10) < 19 || Math.abs(i * 10 - 22) < 5 || Math.abs(i * 10 + 22) < 5) continue;
    streetTree(i * 10, -14);
  }
  // Along north road (z=42)
  for (let i = -8; i <= 8; i++) {
    if (Math.abs(i * 10) < 19 || Math.abs(i * 10 - 22) < 5 || Math.abs(i * 10 + 22) < 5) continue;
    streetTree(i * 10, 48);
  }
  // Along east road (x=22)
  for (let i = -8; i <= 8; i++) {
    const z = i * 10;
    if (Math.abs(z + 20) < 5 || Math.abs(z - 42) < 5 || (z > -15 && z < 38)) continue;
    streetTree(15, z);
  }
  // Along west road (x=-22)
  for (let i = -8; i <= 8; i++) {
    const z = i * 10;
    if (Math.abs(z + 20) < 5 || Math.abs(z - 42) < 5 || (z > -15 && z < 38)) continue;
    streetTree(-15, z);
  }
  // Additional trees between buildings
  streetTree(55, -50); streetTree(55, 50); streetTree(-50, 50); streetTree(-50, -50);
  streetTree(85, 10); streetTree(-85, 10); streetTree(85, -30); streetTree(-85, -55);
}

/* ── Street Lights ─────────────────────────────── */
function createStreetLights(s: THREE.Scene) {
  function sLight(x: number, z: number) {
    addCyl(.06, .08, 5, 6, matIron, x, 2.5, z, s);
    addBox(.5, .5, .5, matIron, x, 5.2, z, s);
    const gl = new THREE.Mesh(new THREE.BoxGeometry(.35, .3, .35),
      new THREE.MeshStandardMaterial({
        color: 0xFFEEAA, emissive: 0xFFDD66, emissiveIntensity: .7,
        transparent: true, opacity: .7,
      }));
    gl.position.set(x, 5.2, z); s.add(gl);
  }
  // At intersections
  sLight(16, -15); sLight(28, -15); sLight(-16, -15); sLight(-28, -15);
  sLight(16, 47); sLight(28, 47); sLight(-16, 47); sLight(-28, 47);
  sLight(16, -25); sLight(28, -25); sLight(-16, -25); sLight(-28, -25);
  sLight(16, 37); sLight(28, 37); sLight(-16, 37); sLight(-28, 37);
  // Along secondary roads
  sLight(55, -20); sLight(65, -20); sLight(75, -20);
  sLight(-55, -20); sLight(-65, -20); sLight(-75, -20);
  sLight(55, 42); sLight(65, 42);
  sLight(-55, 42); sLight(-65, 42);
  // Near buildings
  sLight(42, 22); sLight(-40, 15); sLight(42, -48); sLight(-42, -48);
  sLight(80, -60); sLight(-72, -48); sLight(-72, 45);
}

/* ── Traffic Lights ─────────────────────────────── */
function createTrafficLights(s: THREE.Scene) {
  function tLight(x: number, z: number, ry = 0) {
    const g = new THREE.Group();
    addCyl(.05, .05, 3.5, 6, matIron, 0, 1.75, 0, g);
    addBox(.25, .8, .2, M(0x333333, .5, .3), 0, 3.8, 0, g);
    // Red
    const red = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0xFF2222 }));
    red.position.set(0, 4.05, .12); g.add(red);
    // Yellow
    const yel = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0xFFCC22 }));
    yel.position.set(0, 3.8, .12); g.add(yel);
    // Green
    const grn = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0x22FF22 }));
    grn.position.set(0, 3.55, .12); g.add(grn);
    g.position.set(x, 0, z); g.rotation.y = ry; s.add(g);
  }
  // Major intersections
  tLight(18, -16, 0); tLight(26, -24, Math.PI);
  tLight(-18, -16, 0); tLight(-26, -24, Math.PI);
  tLight(18, 38, Math.PI); tLight(26, 46, 0);
  tLight(-18, 38, Math.PI); tLight(-26, 46, 0);
}

/* ── Fire Hydrants & Bins ─────────────────────────────── */
function createStreetFurniture(s: THREE.Scene) {
  function hydrant(x: number, z: number) {
    addCyl(.1, .12, .6, 6, M(0xCC2222, .5, .1), x, .3, z, s);
    addCyl(.05, .05, .15, 4, M(0xCC2222, .5, .1), x, .68, z, s);
  }
  function trashBin(x: number, z: number) {
    addCyl(.2, .22, .7, 8, M(0x336633, .7, .1), x, .35, z, s);
    addCyl(.23, .2, .05, 8, M(0x336633, .6, .15), x, .72, z, s);
  }
  // Hydrants near intersections
  hydrant(16, -13); hydrant(-16, -13); hydrant(16, 49); hydrant(-16, 49);
  hydrant(29, -28); hydrant(-29, -28); hydrant(29, 35); hydrant(-29, 35);
  // Trash bins along sidewalks
  trashBin(30, -14); trashBin(-30, -14); trashBin(30, 48); trashBin(-30, 48);
  trashBin(40, 22); trashBin(-40, 15); trashBin(35, -45); trashBin(-35, -45);
  trashBin(50, -60); trashBin(-65, 45);
}

/* ── Main Export ─────────────────────────────── */
export function createCity(scene: THREE.Scene) {
  createRoads(scene);
  createSupermarket(scene);
  createATM(scene);
  createMarketStalls(scene);
  createDressShop(scene);
  createWorkspace(scene);
  createPoliceStation(scene);
  createCityGarden(scene);
  createAirport(scene);
  createSkyscrapers(scene);
  createHospital(scene);
  createCafe(scene);
  createGasStation(scene);
  createResidential(scene);
  createMoreBuildings(scene);
  createCityTrees(scene);
  createStreetLights(scene);
  createTrafficLights(scene);
  createStreetFurniture(scene);
}
