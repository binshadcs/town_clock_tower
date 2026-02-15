import * as THREE from 'three';
import { addBox, addCyl } from './helpers';
import {
  M, matGrass, matPath, matIron, matStone, matStoneW, matStoneCr,
  matBronze, matGold, fMats,
} from './materials';

export function createEnvironment(scene: THREE.Scene) {
  // Ground (expanded for city)
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), matGrass);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Cobblestone path
  for (let i = 0; i < 40; i++) {
    const s = .4 + Math.random() * .5;
    const st = new THREE.Mesh(new THREE.BoxGeometry(s, .06, s * .8), matPath);
    st.position.set((Math.random() - .5) * 2.8, .03, 8.5 + i * .7);
    st.rotation.y = Math.random() * .5;
    st.receiveShadow = true;
    scene.add(st);
  }

  // Trees
  function makeTree(x: number, z: number, h: number, r: number) {
    addCyl(r * .12, r * .18, h * .4, 8, M(0x5D3A1A, .9, .05), x, h * .2, z, scene);
    for (let i = 0; i < 4; i++) {
      const leaf = new THREE.Mesh(
        new THREE.ConeGeometry(r * (1.1 - i * .22), h * .22, 8),
        M(0x2D6B30, .85, .02)
      );
      leaf.position.set(x, h * .35 + i * h * .17, z);
      leaf.castShadow = true;
      scene.add(leaf);
    }
  }
  function makeRoundTree(x: number, z: number, h: number, r: number) {
    addCyl(r * .1, r * .15, h * .45, 8, M(0x6B4226, .85, .05), x, h * .22, z, scene);
    const cr = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), M(0x3A7D2E, .82, .02));
    cr.position.set(x, h * .55, z);
    cr.castShadow = true;
    cr.scale.y = .8;
    scene.add(cr);
  }
  // Trees (cleared from road paths, city adds more street trees)
  makeTree(-10, 12, 14, 4.5); makeTree(12, 8, 12, 4); makeTree(-12, -12, 16, 5);
  makeTree(-28, -2, 10, 3.5); makeTree(12, -12, 11, 3.8);
  makeTree(-10, -8, 12, 3.8);
  makeTree(10, -8, 14, 4.5); makeTree(0, -12, 11, 3.5);
  makeRoundTree(-12, -8, 8, 3); makeRoundTree(12, -10, 9, 3.5);
  makeRoundTree(-15, 6, 7, 2.8);
  makeRoundTree(-8, 35, 9, 3); makeRoundTree(8, 35, 7, 2.5);

  // Bushes
  function makeBush(x: number, z: number, s: number) {
    for (let i = 0; i < 3; i++) {
      const sp = new THREE.Mesh(
        new THREE.SphereGeometry(s * (.5 + Math.random() * .5), 6, 5),
        M(0x2D6B30 + Math.floor(Math.random() * 0x101010), .88, .02)
      );
      sp.position.set(x + (Math.random() - .5) * s, s * .5, z + (Math.random() - .5) * s);
      sp.castShadow = true;
      scene.add(sp);
    }
  }
  makeBush(-10, 8, 1.4); makeBush(10, 8, 1.3); makeBush(-10, -8, 1.2); makeBush(10, -8, 1.5);
  makeBush(-13, 0, 1); makeBush(13, 0, 1.1); makeBush(-16, 16, 1.2); makeBush(16, 16, 1.1);

  // Flowers
  function makeFlowers(cx: number, cz: number, n: number) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.28, r = Math.random() * 2;
      const fx = cx + Math.cos(a) * r, fz = cz + Math.sin(a) * r;
      addCyl(.015, .015, .4, 4, M(0x2D5A1E, .9, 0), fx, .2, fz, scene);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(.12, 5, 5), fMats[i % 5]);
      fl.position.set(fx, .45, fz);
      scene.add(fl);
    }
  }
  makeFlowers(-9, 10, 12); makeFlowers(9, 10, 12);
  makeFlowers(-8, -10, 10); makeFlowers(8, -10, 10);

  // Lamp posts
  function makeLamp(x: number, z: number) {
    addCyl(.1, .14, 4.5, 8, matIron, x, 2.25, z, scene);
    const h2 = new THREE.Mesh(new THREE.BoxGeometry(.5, .7, .5), matIron);
    h2.position.set(x, 4.8, z); scene.add(h2);
    const gl = new THREE.Mesh(
      new THREE.BoxGeometry(.35, .45, .35),
      new THREE.MeshStandardMaterial({
        color: 0xFFEEAA, emissive: 0xFFDD66, emissiveIntensity: .8,
        transparent: true, opacity: .7,
      })
    );
    gl.position.set(x, 4.8, z); scene.add(gl);
    const pl = new THREE.PointLight(0xFFDD88, 6, 12);
    pl.position.set(x, 5, z); scene.add(pl);
  }
  makeLamp(-6, 14); makeLamp(6, 14); makeLamp(-10, 22); makeLamp(10, 22); makeLamp(0, -16);

  // Tower garden fence (small decorative fence around the tower garden only)
  function makeFence(x1: number, z1: number, x2: number, z2: number) {
    const dx = x2 - x1, dz = z2 - z1;
    const len = Math.sqrt(dx * dx + dz * dz);
    const cnt = Math.floor(len / 1.5);
    for (let i = 0; i <= cnt; i++) {
      const tt = i / cnt;
      addCyl(.03, .03, 1.4, 5, matIron, x1 + dx * tt, .7, z1 + dz * tt, scene);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(.05, .15, 5), matGold);
      tip.position.set(x1 + dx * tt, 1.48, z1 + dz * tt);
      scene.add(tip);
    }
    const ang = Math.atan2(dz, dx);
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(len, .04, .04), matIron);
    r1.position.set((x1 + x2) / 2, .45, (z1 + z2) / 2); r1.rotation.y = ang; scene.add(r1);
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(len, .04, .04), matIron);
    r2.position.set((x1 + x2) / 2, 1.1, (z1 + z2) / 2); r2.rotation.y = ang; scene.add(r2);
  }
  // Just around the tower garden area
  makeFence(-13, 32, 13, 32); makeFence(-13, 13, 13, 13);

  // Fountain
  const fX = 0, fZ = 22;
  addCyl(3.5, 3.8, .6, 20, matStone, fX, .3, fZ, scene);
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.2, .05, 20),
    new THREE.MeshStandardMaterial({
      color: 0x3399CC, roughness: .1, metalness: .3, transparent: true, opacity: .6,
    })
  );
  water.position.set(fX, .55, fZ); water.name = 'water'; scene.add(water);
  addCyl(.6, .8, 1.8, 10, matStoneW, fX, 1.5, fZ, scene);
  addCyl(.15, .2, .8, 8, matStoneW, fX, 3.1, fZ, scene);
  const tb = new THREE.Mesh(new THREE.SphereGeometry(.2, 10, 10), matBronze);
  tb.position.set(fX, 3.6, fZ); scene.add(tb);

  // Hedges
  function makeHedge(x: number, z: number, w: number, d: number, h: number) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(0x1B5E20, .88, .02));
    m.position.set(x, h / 2, z); m.castShadow = true; scene.add(m);
  }
  makeHedge(-12, 22, 1, 14, .8); makeHedge(12, 22, 1, 14, .8);
  makeHedge(0, 14.5, 22, 1, .8); makeHedge(0, 30, 22, 1, .8);

  // Garden flowers
  makeFlowers(-8, 18, 10); makeFlowers(8, 18, 10);
  makeFlowers(-8, 26, 10); makeFlowers(8, 26, 10);

  // Benches
  function makeBench(x: number, z: number, ry: number) {
    const bg = new THREE.Group();
    addBox(1.8, .08, .6, M(0x8B5E3C, .7, .1), 0, .55, 0, bg);
    addBox(1.8, .6, .08, M(0x8B5E3C, .7, .1), 0, .9, -.26, bg);
    addBox(.08, .55, .5, matIron, -.75, .28, 0, bg);
    addBox(.08, .55, .5, matIron, .75, .28, 0, bg);
    bg.position.set(x, 0, z); bg.rotation.y = ry; scene.add(bg);
  }
  makeBench(-8, 22, Math.PI / 2); makeBench(8, 22, -Math.PI / 2); makeBench(0, 28, 0);

  // Lion statues
  function makeLion(x: number, z: number, ry: number) {
    const lg = new THREE.Group();
    addBox(1.2, .6, 1.2, matStone, 0, .3, 0, lg);
    addBox(1.4, .15, 1.4, matStoneCr, 0, .08, 0, lg);
    addBox(.5, .4, .8, matStoneW, 0, .82, 0, lg);
    const lh = new THREE.Mesh(new THREE.SphereGeometry(.22, 8, 8), matStoneW);
    lh.position.set(0, 1.15, .3); lh.scale.set(1, .85, 1); lg.add(lh);
    addBox(.12, .35, .12, matStoneW, -.15, .42, .25, lg);
    addBox(.12, .35, .12, matStoneW, .15, .42, .25, lg);
    addBox(.12, .3, .12, matStoneW, -.15, .42, -.25, lg);
    addBox(.12, .3, .12, matStoneW, .15, .42, -.25, lg);
    lg.position.set(x, 0, z); lg.rotation.y = ry;
    lg.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
    scene.add(lg);
  }
  makeLion(-5, 15, 0); makeLion(5, 15, 0);
}
