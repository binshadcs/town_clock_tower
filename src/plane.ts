import * as THREE from 'three';
import { M, matIron } from './materials';
import { addBox } from './helpers';

export function createPlane(scene: THREE.Scene): THREE.Group {
  const planeGroup = new THREE.Group();

  // Inner group rotated so HTML's X-forward becomes our Z-forward, scaled up
  const inner = new THREE.Group();
  inner.rotation.y = -Math.PI / 2;
  inner.scale.set(3, 3, 3);
  planeGroup.add(inner);

  // ── Arcane Colors ──
  const C = {
    body: 0x1a0a33,
    bodyLight: 0x2d1555,
    gold: 0xc9a04e,
    goldBright: 0xf7e088,
    hexBlue: 0x2af0ea,
    hexGlow: 0x00d4ff,
    purple: 0x7b4fbf,
    magenta: 0xff2d75,
    dark: 0x0a0518,
  };

  // ── Materials (exact from HTML) ──
  const bodyMat = new THREE.MeshStandardMaterial({
    color: C.body, roughness: 0.3, metalness: 0.85,
    emissive: C.bodyLight, emissiveIntensity: 0.08,
  });

  const goldMat = new THREE.MeshStandardMaterial({
    color: C.gold, roughness: 0.25, metalness: 0.95,
    emissive: C.gold, emissiveIntensity: 0.15,
  });

  const hexGlowMat = new THREE.MeshBasicMaterial({
    color: C.hexBlue, transparent: true, opacity: 0.9,
  });

  const engineGlowMat = new THREE.MeshBasicMaterial({
    color: C.hexBlue, transparent: true, opacity: 0.85,
  });

  const wingMat = new THREE.MeshStandardMaterial({
    color: 0x120830, roughness: 0.35, metalness: 0.9,
    emissive: 0x1a0a40, emissiveIntensity: 0.05,
  });

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x1a3a5c, roughness: 0.05, metalness: 0.3,
    transparent: true, opacity: 0.5,
    emissive: C.hexBlue, emissiveIntensity: 0.2,
  });

  const circuitMat = new THREE.MeshBasicMaterial({
    color: C.hexBlue, transparent: true, opacity: 0.5,
  });

  const runeMat = new THREE.MeshBasicMaterial({
    color: C.hexBlue, side: THREE.DoubleSide, transparent: true, opacity: 0.7,
  });

  // ── Fuselage ──
  const fuselageGeo = new THREE.CylinderGeometry(0.22, 0.15, 3.2, 12, 1);
  const fuselage = new THREE.Mesh(fuselageGeo, bodyMat);
  fuselage.rotation.z = Math.PI / 2;
  fuselage.castShadow = true;
  inner.add(fuselage);

  // Nose cone
  const noseGeo = new THREE.ConeGeometry(0.22, 0.9, 12);
  const nose = new THREE.Mesh(noseGeo, bodyMat);
  nose.rotation.z = -Math.PI / 2;
  nose.position.x = 2.05;
  nose.castShadow = true;
  inner.add(nose);

  // Gold nose tip
  const noseTipGeo = new THREE.ConeGeometry(0.06, 0.35, 8);
  const noseTip = new THREE.Mesh(noseTipGeo, goldMat);
  noseTip.rotation.z = -Math.PI / 2;
  noseTip.position.x = 2.6;
  inner.add(noseTip);

  // Cockpit glass
  const cockpitGeo = new THREE.SphereGeometry(0.2, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const cockpit = new THREE.Mesh(cockpitGeo, glassMat);
  cockpit.position.set(1.1, 0.18, 0);
  cockpit.scale.set(1.4, 0.9, 0.9);
  inner.add(cockpit);

  // Gold cockpit frame
  const frameGeo = new THREE.TorusGeometry(0.19, 0.015, 8, 20, Math.PI);
  const frame = new THREE.Mesh(frameGeo, goldMat);
  frame.position.set(1.1, 0.19, 0);
  frame.rotation.y = Math.PI / 2;
  frame.scale.set(1.4, 1, 0.9);
  inner.add(frame);

  // ── Wings ──
  function createWing(side: string) {
    const wingGroup = new THREE.Group();
    const s = side === 'left' ? 1 : -1;

    // Main wing — swept back
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0.6, s * 2.2);
    shape.lineTo(-0.3, s * 2.4);
    shape.lineTo(-1.2, s * 0.8);
    shape.lineTo(-0.8, 0);
    shape.closePath();

    const extrudeSettings = {
      depth: 0.06, bevelEnabled: true,
      bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3,
    };
    const wingGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    const wing = new THREE.Mesh(wingGeo, wingMat);
    wing.rotation.x = -Math.PI / 2;
    wing.position.y = -0.03;
    wing.castShadow = true;
    wingGroup.add(wing);

    // Gold wing edge trim
    const edgeGeo = new THREE.CylinderGeometry(0.012, 0.012, 2.3, 6);
    const edge = new THREE.Mesh(edgeGeo, goldMat);
    edge.position.set(0.3, 0, s * 1.2);
    edge.rotation.x = Math.PI / 2;
    edge.rotation.z = s * -0.15;
    wingGroup.add(edge);

    // Hextech energy line on wing
    const lineGeo = new THREE.CylinderGeometry(0.008, 0.008, 2.0, 4);
    const line = new THREE.Mesh(lineGeo, hexGlowMat);
    line.position.set(-0.1, 0.04, s * 1.1);
    line.rotation.x = Math.PI / 2;
    line.rotation.z = s * -0.1;
    wingGroup.add(line);

    // Wingtip rune node
    const nodeGeo = new THREE.OctahedronGeometry(0.06, 0);
    const node = new THREE.Mesh(nodeGeo, hexGlowMat);
    node.position.set(0.15, 0.03, s * 2.3);
    wingGroup.add(node);

    // Wing-mounted engine nacelle
    const nacGeo = new THREE.CylinderGeometry(0.1, 0.12, 0.5, 10);
    const nacelle = new THREE.Mesh(nacGeo, bodyMat);
    nacelle.rotation.z = Math.PI / 2;
    nacelle.position.set(-0.1, -0.08, s * 1.3);
    nacelle.castShadow = true;
    wingGroup.add(nacelle);

    // Engine glow ring
    const glowRingGeo = new THREE.TorusGeometry(0.1, 0.015, 8, 20);
    const glowRing = new THREE.Mesh(glowRingGeo, hexGlowMat);
    glowRing.position.set(-0.36, -0.08, s * 1.3);
    glowRing.rotation.y = Math.PI / 2;
    wingGroup.add(glowRing);

    // Engine exhaust glow
    const exGeo = new THREE.CylinderGeometry(0.08, 0.04, 0.3, 10);
    const exhaust = new THREE.Mesh(exGeo, engineGlowMat);
    exhaust.rotation.z = Math.PI / 2;
    exhaust.position.set(-0.5, -0.08, s * 1.3);
    wingGroup.add(exhaust);

    return wingGroup;
  }

  const leftWing = createWing('left');
  leftWing.position.set(-0.2, 0, 0);
  inner.add(leftWing);

  const rightWing = createWing('right');
  rightWing.position.set(-0.2, 0, 0);
  inner.add(rightWing);

  // ── Tail Section ──
  // Vertical stabilizer
  const vStabShape = new THREE.Shape();
  vStabShape.moveTo(0, 0);
  vStabShape.lineTo(0.2, 0.9);
  vStabShape.lineTo(-0.4, 1.1);
  vStabShape.lineTo(-0.6, 0.3);
  vStabShape.closePath();

  const vStabGeo = new THREE.ExtrudeGeometry(vStabShape, {
    depth: 0.04, bevelEnabled: true,
    bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2,
  });
  const vStab = new THREE.Mesh(vStabGeo, wingMat);
  vStab.position.set(-1.5, 0.15, -0.02);
  vStab.castShadow = true;
  inner.add(vStab);

  // Gold trim on vertical stab
  const vTrimGeo = new THREE.CylinderGeometry(0.01, 0.01, 1.0, 4);
  const vTrim = new THREE.Mesh(vTrimGeo, goldMat);
  vTrim.position.set(-1.4, 0.7, 0);
  vTrim.rotation.z = 0.15;
  inner.add(vTrim);

  // Hextech rune on tail
  const rune = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.1, 6), runeMat);
  rune.position.set(-1.35, 0.65, 0.05);
  inner.add(rune);

  // Horizontal stabilizers
  function createHStab(side: string) {
    const s = side === 'left' ? 1 : -1;
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0.15, s * 0.7);
    shape.lineTo(-0.3, s * 0.8);
    shape.lineTo(-0.45, s * 0.2);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.03, bevelEnabled: true,
      bevelThickness: 0.01, bevelSize: 0.01,
    });
    const mesh = new THREE.Mesh(geo, wingMat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(-1.45, 0.12, 0);
    return mesh;
  }

  inner.add(createHStab('left'));
  inner.add(createHStab('right'));

  // ── Main Engine Exhaust (rear) ──
  const mainExGeo = new THREE.CylinderGeometry(0.13, 0.08, 0.4, 12);
  const mainEx = new THREE.Mesh(mainExGeo, engineGlowMat);
  mainEx.rotation.z = Math.PI / 2;
  mainEx.position.x = -1.8;
  inner.add(mainEx);

  const mainExRingGeo = new THREE.TorusGeometry(0.14, 0.018, 8, 24);
  const mainExRing = new THREE.Mesh(mainExRingGeo, goldMat);
  mainExRing.position.x = -1.6;
  mainExRing.rotation.y = Math.PI / 2;
  inner.add(mainExRing);

  // ── Gold detail lines along fuselage ──
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2;
    const stripGeo = new THREE.CylinderGeometry(0.005, 0.005, 2.8, 4);
    const strip = new THREE.Mesh(stripGeo, goldMat);
    strip.rotation.z = Math.PI / 2;
    strip.position.y = Math.cos(angle) * 0.2;
    strip.position.z = Math.sin(angle) * 0.2;
    inner.add(strip);
  }

  // ── Hextech circuit lines on fuselage ──
  for (let i = 0; i < 6; i++) {
    const cGeo = new THREE.BoxGeometry(0.3 + Math.random() * 0.4, 0.003, 0.003);
    const c = new THREE.Mesh(cGeo, circuitMat);
    c.position.set(-0.5 + i * 0.35, 0.22, (Math.random() - 0.5) * 0.15);
    inner.add(c);
  }

  // ── Landing gear ──
  const matWheel = M(0x222222, .6, .2);
  addBox(.06, .4, .06, matIron, 0, -.45, -.8, inner);
  addBox(.06, .4, .06, matIron, 0, -.45, .8, inner);
  addBox(.06, .35, .06, matIron, -1.5, -.4, 0, inner);
  addBox(.12, .16, .16, matWheel, 0, -.7, -.8, inner);
  addBox(.12, .16, .16, matWheel, 0, -.7, .8, inner);
  addBox(.1, .12, .12, matWheel, -1.5, -.6, 0, inner);

  planeGroup.position.set(65, .8, -86);
  planeGroup.traverse((c: THREE.Object3D) => { c.castShadow = true; });
  scene.add(planeGroup);

  return planeGroup;
}
