import * as THREE from 'three';
import { addBox, addCyl } from './helpers';
import {
  M, matBrick, matBrickLt, matBrickDk, matStone, matStoneW, matStoneCr,
  matGold, matBronze, matIron, matGlass, matGlassGlow, matDoor, matDoorPnl,
  matClkFace, matClkHand, matRoof, matRedFlag, fMats,
} from './materials';

export interface FloorData {
  y: number; h: number; w: number; mat: THREE.MeshStandardMaterial;
}

export function createTower(T: THREE.Group, scene: THREE.Scene) {
  const clockGroups: THREE.Group[] = [];

  // Foundation
  addBox(18, .5, 18, matStone, 0, .25, 0, T);
  addBox(16.5, .4, 16.5, matStoneCr, 0, .7, 0, T);
  addBox(15.5, .35, 15.5, matStoneW, 0, 1.08, 0, T);
  for (let i = 0; i < 6; i++) addBox(6.5 - i * .12, .18, .9, matStoneW, 0, .1 + i * .18, 9 + i * .5, T);
  addBox(.5, 1.3, 3.5, matStone, -3.2, .65, 10.5, T);
  addBox(.5, 1.3, 3.5, matStone, 3.2, .65, 10.5, T);

  // Floors
  const floors: FloorData[] = [
    { y: 1.3, h: 9.5, w: 14, mat: matBrick },
    { y: 11.3, h: 8.5, w: 13, mat: matBrickLt },
    { y: 20.3, h: 8, w: 12, mat: matBrick },
    { y: 28.8, h: 7.5, w: 11, mat: matBrickDk },
    { y: 36.8, h: 8.5, w: 10, mat: matBrickLt },
    { y: 45.8, h: 7, w: 9, mat: matBrickDk },
  ];

  floors.forEach((fl, fi) => {
    const hw = fl.w / 2;
    addBox(fl.w, fl.h, .55, fl.mat, 0, fl.y + fl.h / 2, hw, T);
    addBox(fl.w, fl.h, .55, fl.mat, 0, fl.y + fl.h / 2, -hw, T);
    addBox(.55, fl.h, fl.w, fl.mat, hw, fl.y + fl.h / 2, 0, T);
    addBox(.55, fl.h, fl.w, fl.mat, -hw, fl.y + fl.h / 2, 0, T);
    [[hw, hw], [-hw, hw], [hw, -hw], [-hw, -hw]].forEach(c => {
      addBox(.9, fl.h, .9, matStone, c[0], fl.y + fl.h / 2, c[1], T);
      addBox(1.1, .25, 1.1, matStoneW, c[0], fl.y + fl.h + .12, c[1], T);
    });
    addBox(fl.w + 2, .35, fl.w + 2, matStoneW, 0, fl.y + fl.h + .18, 0, T);
    addBox(fl.w + 1.6, .15, fl.w + 1.6, matStoneCr, 0, fl.y + fl.h + .43, 0, T);
    addBox(fl.w + 1.2, .18, fl.w + 1.2, matStoneCr, 0, fl.y + .09, 0, T);
    if (fl.h >= 7) {
      addBox(fl.w + .5, .1, .06, matStoneCr, 0, fl.y + fl.h * .5, hw + .3, T);
      addBox(fl.w + .5, .1, .06, matStoneCr, 0, fl.y + fl.h * .5, -hw - .3, T);
      addBox(.06, .1, fl.w + .5, matStoneCr, hw + .3, fl.y + fl.h * .5, 0, T);
      addBox(.06, .1, fl.w + .5, matStoneCr, -hw - .3, fl.y + fl.h * .5, 0, T);
    }
  });

  // Windows
  function makeWindow(x: number, y: number, z: number, ry: number, sc: number) {
    const s = sc || 1, g = new THREE.Group();
    const fS = new THREE.Shape();
    fS.moveTo(-.5 * s, 0); fS.lineTo(-.5 * s, .6 * s);
    fS.quadraticCurveTo(-.5 * s, 1.1 * s, 0, 1.1 * s);
    fS.quadraticCurveTo(.5 * s, 1.1 * s, .5 * s, .6 * s); fS.lineTo(.5 * s, 0);
    const fH = new THREE.Path();
    fH.moveTo(-.38 * s, 0); fH.lineTo(-.38 * s, .55 * s);
    fH.quadraticCurveTo(-.38 * s, .95 * s, 0, .95 * s);
    fH.quadraticCurveTo(.38 * s, .95 * s, .38 * s, .55 * s); fH.lineTo(.38 * s, 0);
    fS.holes.push(fH);
    g.add(new THREE.Mesh(new THREE.ExtrudeGeometry(fS, { depth: .18, bevelEnabled: false }), matStone));
    const gS = new THREE.Shape();
    gS.moveTo(-.36 * s, .02); gS.lineTo(-.36 * s, .53 * s);
    gS.quadraticCurveTo(-.36 * s, .92 * s, 0, .92 * s);
    gS.quadraticCurveTo(.36 * s, .92 * s, .36 * s, .53 * s); gS.lineTo(.36 * s, .02);
    const gl = new THREE.Mesh(new THREE.ExtrudeGeometry(gS, { depth: .03, bevelEnabled: false }), matGlass);
    gl.position.z = .07; g.add(gl);
    addBox(.04, 1 * s, .05, matStoneW, 0, .45 * s, .13, g);
    addBox(.7 * s, .04, .05, matStoneW, 0, .4 * s, .13, g);
    addBox(1.15 * s, .1, .25, matStoneW, 0, -.04, .12, g);
    g.position.set(x, y, z); g.rotation.y = ry; T.add(g);
  }
  function makeRoseWindow(x: number, y: number, z: number, ry: number, sc: number) {
    const s = sc || 1, g = new THREE.Group(), R = .9 * s;
    g.add(new THREE.Mesh(new THREE.TorusGeometry(R, .1, 10, 24), matStone));
    g.add(new THREE.Mesh(new THREE.CircleGeometry(R - .08, 24), matGlassGlow));
    g.add(new THREE.Mesh(new THREE.TorusGeometry(R + .1, .05, 8, 24), matGold));
    for (let i = 0; i < 6; i++) {
      const dv = addBox(.035, R * 1.8, .05, matStone, 0, 0, .04, g);
      dv.rotation.z = i / 6 * Math.PI * 2;
    }
    g.position.set(x, y, z); g.rotation.y = ry; T.add(g);
  }

  floors.forEach((fl, fi) => {
    const hw = fl.w / 2, wy = fl.y + fl.h * .52, sc = .9 + fi * .02;
    if (fi === 4) return;
    const off = fl.w >= 13 ? [-3.5, 0, 3.5] : fl.w >= 11 ? [-2.8, 0, 2.8] : [-2.2, 0, 2.2];
    const soff = fl.w >= 13 ? [-3, 0, 3] : fl.w >= 11 ? [-2.5, 0, 2.5] : [-2, 0, 2];
    off.forEach(ox => {
      if (fi === 0 && Math.abs(ox) < 1) return;
      makeWindow(ox, wy - .5, hw + .05, 0, sc);
      makeWindow(ox, wy - .5, -hw - .05, Math.PI, sc);
    });
    soff.forEach(oz => {
      makeWindow(hw + .05, wy - .5, oz, Math.PI / 2, sc);
      makeWindow(-hw - .05, wy - .5, oz, -Math.PI / 2, sc);
    });
    if (fi === 2) {
      makeRoseWindow(0, fl.y + fl.h * .55, hw + .08, 0, 1.1);
      makeRoseWindow(0, fl.y + fl.h * .55, -hw - .08, Math.PI, 1.1);
    }
  });

  // Balustrades
  function makeBalustrade(y: number, w: number) {
    const hw = w / 2 + .6;
    for (let side = 0; side < 4; side++) {
      const len = w + 1.2, cnt = Math.floor(len / 1.2);
      for (let i = 0; i <= cnt; i++) {
        const t2 = -len / 2 + i * (len / cnt);
        let bx: number, bz: number;
        if (side === 0) { bx = t2; bz = hw; }
        else if (side === 1) { bx = t2; bz = -hw; }
        else if (side === 2) { bx = hw; bz = t2; }
        else { bx = -hw; bz = t2; }
        addCyl(.05, .07, .6, 5, matStoneW, bx!, y + .3, bz!, T);
      }
      const isX = side < 2;
      addBox(
        isX ? len : .12, .08, isX ? .12 : len, matStoneCr,
        isX ? 0 : (side === 2 ? hw : -hw), y + .65,
        isX ? (side === 0 ? hw : -hw) : 0, T
      );
    }
  }
  floors.forEach((fl, fi) => {
    if (fi > 0 && fi < 5) makeBalustrade(fl.y + fl.h + .5, fl.w);
  });

  // Animated doors
  let doorLeftMesh: THREE.Mesh;
  let doorRightMesh: THREE.Mesh;
  {
    const dy = floors[0].y, hw = floors[0].w / 2;
    // Arch frame
    const aS = new THREE.Shape();
    aS.moveTo(-1.6, 0); aS.lineTo(-1.6, 4);
    aS.quadraticCurveTo(-1.6, 5.6, 0, 5.6);
    aS.quadraticCurveTo(1.6, 5.6, 1.6, 4); aS.lineTo(1.6, 0);
    const aH = new THREE.Path();
    aH.moveTo(-1.3, 0); aH.lineTo(-1.3, 3.8);
    aH.quadraticCurveTo(-1.3, 5.1, 0, 5.1);
    aH.quadraticCurveTo(1.3, 5.1, 1.3, 3.8); aH.lineTo(1.3, 0);
    aS.holes.push(aH);
    const arch = new THREE.Mesh(
      new THREE.ExtrudeGeometry(aS, { depth: .7, bevelEnabled: true, bevelSize: .04, bevelThickness: .04 }),
      matStone
    );
    arch.position.set(0, dy, hw - .1); T.add(arch);

    // Door panels
    const dS = new THREE.Shape();
    dS.moveTo(0, 0); dS.lineTo(0, 3.6);
    dS.quadraticCurveTo(0, 4.8, 1.15, 4.8); dS.lineTo(1.15, 0);
    const dGeo = new THREE.ExtrudeGeometry(dS, { depth: .15, bevelEnabled: true, bevelSize: .02, bevelThickness: .02 });

    const leftPivot = new THREE.Group();
    leftPivot.position.set(-1.25, dy, hw + .25);
    doorLeftMesh = new THREE.Mesh(dGeo, matDoor);
    doorLeftMesh.castShadow = true;
    leftPivot.add(doorLeftMesh);
    T.add(leftPivot);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(1.25, dy, hw + .25);
    doorRightMesh = new THREE.Mesh(dGeo, matDoor);
    doorRightMesh.scale.x = -1;
    doorRightMesh.castShadow = true;
    rightPivot.add(doorRightMesh);
    T.add(rightPivot);

    // Door panel decoration
    [-.6, .6].forEach(dx => {
      [1, 2.3, 3.5].forEach(py => { addBox(.45, .65, .05, matDoorPnl, dx, dy + py, hw + .48, T); });
    });
    // Door handles
    [-.35, .35].forEach(dx => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.1, .02, 8, 12), matBronze);
      ring.position.set(dx, dy + 2.3, hw + .55); T.add(ring);
    });
    // Flanking columns
    [-2.2, 2.2].forEach(dx => {
      addCyl(.18, .22, 5.2, 10, matStoneW, dx, dy + 2.6, hw + .35, T);
      addBox(.6, .2, .6, matStoneW, dx, dy + 5.3, hw + .35, T);
      addBox(.55, .15, .55, matStoneCr, dx, dy + .08, hw + .35, T);
    });
    // Transom
    const tsR = 1.1;
    const tsRing = new THREE.Mesh(new THREE.TorusGeometry(tsR, .07, 8, 24, Math.PI), matGold);
    tsRing.position.set(0, dy + 3.8, hw + .55); T.add(tsRing);
    const tsG = new THREE.Mesh(new THREE.CircleGeometry(tsR - .05, 24, 0, Math.PI), matGlassGlow);
    tsG.position.set(0, dy + 3.8, hw + .57); T.add(tsG);
    // Shield
    const shS = new THREE.Shape();
    shS.moveTo(-.45, .5); shS.lineTo(-.45, 0);
    shS.quadraticCurveTo(-.45, -.5, 0, -.7);
    shS.quadraticCurveTo(.45, -.5, .45, 0); shS.lineTo(.45, .5);
    const sh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shS, { depth: .1, bevelEnabled: true, bevelSize: .02, bevelThickness: .02 }),
      matBronze
    );
    sh.position.set(0, dy + 7, hw + .35); T.add(sh);
  }

  // Floor 2 balconies
  {
    const fl = floors[1], hw = fl.w / 2;
    function makeBalcony(x: number, y: number, z: number, ry: number) {
      const bg = new THREE.Group();
      addBox(3, .15, 1.2, matStoneW, 0, 0, .6, bg);
      for (let b = -1; b <= 1; b++) {
        const br = new THREE.Mesh(new THREE.BoxGeometry(.25, .5, .8), matStoneCr);
        br.position.set(b * 1.1, -.3, .5); bg.add(br);
      }
      for (let p = -1.2; p <= 1.2; p += .5) addCyl(.04, .05, .5, 5, matStoneW, p, .25, 1.1, bg);
      addBox(2.6, .06, .08, matStoneCr, 0, .52, 1.1, bg);
      addBox(2, .2, .3, M(0x6B3A1E, .8, .1), 0, .1, 1.1, bg);
      for (let f = 0; f < 5; f++) {
        const ff = new THREE.Mesh(new THREE.SphereGeometry(.06, 4, 4), fMats[f % 5]);
        ff.position.set(-.8 + f * .4, .28, 1.1); bg.add(ff);
      }
      bg.position.set(x, y, z); bg.rotation.y = ry; T.add(bg);
    }
    makeBalcony(-3.5, fl.y + fl.h * .45, hw + .3, 0);
    makeBalcony(3.5, fl.y + fl.h * .45, hw + .3, 0);
    makeBalcony(hw + .3, fl.y + fl.h * .45, 0, Math.PI / 2);
    makeBalcony(-hw - .3, fl.y + fl.h * .45, 0, -Math.PI / 2);
  }

  // Floor 3 statue niches
  {
    const fl = floors[2], hw = fl.w / 2;
    function makeNiche(x: number, y: number, z: number, ry: number) {
      const ng = new THREE.Group();
      const nS = new THREE.Shape();
      nS.moveTo(-.4, 0); nS.lineTo(-.4, .6);
      nS.quadraticCurveTo(-.4, .95, 0, .95);
      nS.quadraticCurveTo(.4, .95, .4, .6); nS.lineTo(.4, 0);
      ng.add(new THREE.Mesh(new THREE.ExtrudeGeometry(nS, { depth: .15, bevelEnabled: false }), matStoneCr));
      addBox(.35, .15, .15, matStoneW, 0, .08, .2, ng);
      addCyl(.1, .08, .35, 7, matStoneW, 0, .38, .2, ng);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(.08, 7, 7), matStoneW);
      hd.position.set(0, .62, .2); ng.add(hd);
      const archRing = new THREE.Mesh(new THREE.TorusGeometry(.42, .04, 6, 10, Math.PI), matGold);
      archRing.position.set(0, .58, .16); ng.add(archRing);
      ng.position.set(x, y, z); ng.rotation.y = ry; T.add(ng);
    }
    [-3, 3].forEach(ox => {
      makeNiche(ox, fl.y + fl.h * .25, hw + .3, 0);
      makeNiche(ox, fl.y + fl.h * .25, -hw - .3, Math.PI);
    });
    makeNiche(hw + .3, fl.y + fl.h * .25, 0, Math.PI / 2);
    makeNiche(-hw - .3, fl.y + fl.h * .25, 0, -Math.PI / 2);
  }

  // Clock faces
  {
    const fl = floors[4], hw = fl.w / 2, cy = fl.y + fl.h / 2;
    function makeClock(x: number, y: number, z: number, ry: number) {
      const cg = new THREE.Group(), R = 2.5;
      cg.add(new THREE.Mesh(new THREE.TorusGeometry(R + .1, .14, 12, 40), matGold));
      cg.add(new THREE.Mesh(new THREE.TorusGeometry(R - .2, .04, 8, 32), matBronze));
      const face = new THREE.Mesh(new THREE.CircleGeometry(R, 40), matClkFace);
      face.position.z = .04; cg.add(face);
      for (let h = 0; h < 12; h++) {
        const ha = h / 12 * Math.PI * 2;
        const mk = new THREE.Mesh(new THREE.BoxGeometry(.09, .32, .05), matClkHand);
        mk.position.set(Math.sin(ha) * (R - .22), -Math.cos(ha) * (R - .22), .06);
        mk.rotation.z = -ha; cg.add(mk);
      }
      for (let mm = 0; mm < 60; mm++) {
        if (mm % 5 === 0) continue;
        const ma = mm / 60 * Math.PI * 2;
        const mk2 = new THREE.Mesh(new THREE.BoxGeometry(.025, .15, .03), matClkHand);
        mk2.position.set(Math.sin(ma) * (R - .15), -Math.cos(ma) * (R - .15), .06);
        mk2.rotation.z = -ma; cg.add(mk2);
      }
      const hhS = new THREE.Shape();
      hhS.moveTo(-.09, -.15); hhS.lineTo(-.05, 1.2); hhS.lineTo(0, 1.4);
      hhS.lineTo(.05, 1.2); hhS.lineTo(.09, -.15);
      const hh = new THREE.Mesh(new THREE.ExtrudeGeometry(hhS, { depth: .05, bevelEnabled: false }), matClkHand);
      hh.position.z = .08; hh.name = 'hourHand'; cg.add(hh);
      const mhS = new THREE.Shape();
      mhS.moveTo(-.05, -.2); mhS.lineTo(-.03, 1.7); mhS.lineTo(0, 1.9);
      mhS.lineTo(.03, 1.7); mhS.lineTo(.05, -.2);
      const mh = new THREE.Mesh(new THREE.ExtrudeGeometry(mhS, { depth: .04, bevelEnabled: false }), matClkHand);
      mh.position.z = .12; mh.name = 'minuteHand'; cg.add(mh);
      const shG = new THREE.BoxGeometry(.025, 2.2, .025); shG.translate(0, 1, 0);
      const sh = new THREE.Mesh(shG, M(0xCC0000, .3, .5));
      sh.position.z = .16; sh.name = 'secondHand'; cg.add(sh);
      const boss = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 10), matGold);
      boss.position.z = .18; cg.add(boss);
      cg.position.set(x, y, z); cg.rotation.y = ry; T.add(cg);
      clockGroups.push(cg);
    }
    makeClock(0, cy, hw + .3, 0);
    makeClock(0, cy, -hw - .3, Math.PI);
    makeClock(hw + .3, cy, 0, Math.PI / 2);
    makeClock(-hw - .3, cy, 0, -Math.PI / 2);
  }

  // Belfry & Spire
  {
    const bY = floors[5].y + floors[5].h + .8, bH = 6.5, bW = 8, bHW = bW / 2;
    addBox(bW + 2, .45, bW + 2, matStoneW, 0, bY - .22, 0, T);
    function belfCol(x: number, z: number) {
      addCyl(.2, .26, bH, 12, matStoneW, x, bY + bH / 2, z, T);
      addBox(.7, .18, .7, matStoneW, x, bY + bH + .09, z, T);
      addBox(.6, .12, .6, matStoneCr, x, bY + .06, z, T);
    }
    for (let s = 0; s < 4; s++) for (let ci = -1; ci <= 1; ci++) {
      const p = ci * bW * .35;
      if (s === 0) belfCol(p, bHW); else if (s === 1) belfCol(p, -bHW);
      else if (s === 2) belfCol(bHW, p); else belfCol(-bHW, p);
    }
    belfCol(bHW, bHW); belfCol(-bHW, bHW); belfCol(bHW, -bHW); belfCol(-bHW, -bHW);
    addBox(bW + 2.5, .4, bW + 2.5, matStoneW, 0, bY + bH + .36, 0, T);

    // Bells
    function makeBell(x: number, y: number, z: number, sc: number) {
      const pts = [
        new THREE.Vector2(0, 0), new THREE.Vector2(sc * .75, 0),
        new THREE.Vector2(sc * .7, sc * .1), new THREE.Vector2(sc * .33, sc * .55),
        new THREE.Vector2(sc * .28, sc * .75), new THREE.Vector2(sc * .32, sc * .95),
        new THREE.Vector2(sc * .08, sc * 1.05), new THREE.Vector2(0, sc * 1.05),
      ];
      const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 16), matGold);
      m.position.set(x, y, z); m.rotation.x = Math.PI; m.castShadow = true; T.add(m);
    }
    makeBell(0, bY + 3.2, 0, 1.6);
    makeBell(-1.5, bY + 2.8, -1, .85);
    makeBell(1.5, bY + 2.8, 1, .85);

    // Spire
    const spY = bY + bH + .76, spH = 14;
    const t1 = new THREE.Mesh(new THREE.ConeGeometry(5, 3.5, 8), matRoof);
    t1.position.y = spY + 1.75; t1.rotation.y = Math.PI / 8; t1.castShadow = true; T.add(t1);
    const t2 = new THREE.Mesh(new THREE.ConeGeometry(3.8, spH, 8), matRoof);
    t2.position.y = spY + 3.5 + spH / 2; t2.rotation.y = Math.PI / 8; t2.castShadow = true; T.add(t2);
    for (let ri = 0; ri < 8; ri++) {
      const rA = ri / 8 * Math.PI * 2 + Math.PI / 8;
      const pts2: THREE.Vector3[] = [];
      for (let tt = 0; tt <= 1; tt += .12) {
        pts2.push(new THREE.Vector3(
          Math.cos(rA) * 3.8 * (1 - tt), spY + 3.5 + tt * spH, Math.sin(rA) * 3.8 * (1 - tt)
        ));
      }
      T.add(new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts2), 12, .04, 5, false), matGold
      ));
    }
    const finY = spY + 3.5 + spH;
    addCyl(.05, .05, 1.5, 6, matGold, 0, finY + .75, 0, T);
    const fb = new THREE.Mesh(new THREE.SphereGeometry(.35, 12, 12), matGold);
    fb.position.set(0, finY + 1.7, 0); T.add(fb);
    addBox(.06, 1.6, .06, matGold, 0, finY + 2.9, 0, T);
    addBox(.8, .06, .06, matGold, 0, finY + 3.3, 0, T);
    addBox(.06, .06, .8, matGold, 0, finY + 3.3, 0, T);
    addCyl(.02, .02, 2.2, 4, matGold, 0, finY + 4.7, 0, T);
    const flS = new THREE.Shape();
    flS.moveTo(0, 0); flS.lineTo(1.8, .15); flS.lineTo(1.6, .4);
    flS.lineTo(1.8, .65); flS.lineTo(0, .5);
    const flM = new THREE.Mesh(
      new THREE.ExtrudeGeometry(flS, { depth: .012, bevelEnabled: false }), matRedFlag
    );
    flM.position.set(0, finY + 5.2, 0); flM.name = 'flag'; T.add(flM);
  }

  return { doorLeftMesh: doorLeftMesh!, doorRightMesh: doorRightMesh!, clockGroups, floors };
}
