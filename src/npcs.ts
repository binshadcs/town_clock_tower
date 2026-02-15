import * as THREE from 'three';
import { addBox, addCyl } from './helpers';
import { M, matSkin, matBoot, matEye } from './materials';

export interface NpcData {
  group: THREE.Group;
  startX: number;
  startZ: number;
  walkRadius: number;
  walkSpeed: number;
  phase: number;
  goToDoor: boolean;
  doorPhase: number;
  atDoor: boolean;
  hidden: boolean;
}

export function createNPCs(scene: THREE.Scene): NpcData[] {
  const npcList: NpcData[] = [];

  function makeNPC(
    x: number, z: number, shirt: number, pant: number, hair: number,
    facing: number, walkRad: number, walkSpd: number, goToDoor = false
  ): NpcData {
    const npc = new THREE.Group();
    const ll = new THREE.Group(); ll.position.set(-.12, .65, 0);
    addCyl(.08, .07, .6, 6, M(pant, .7, .05), 0, -.3, 0, ll);
    addBox(.11, .05, .17, matBoot, 0, -.63, .02, ll);
    ll.name = 'leftLeg'; npc.add(ll);
    const rl = new THREE.Group(); rl.position.set(.12, .65, 0);
    addCyl(.08, .07, .6, 6, M(pant, .7, .05), 0, -.3, 0, rl);
    addBox(.11, .05, .17, matBoot, 0, -.63, .02, rl);
    rl.name = 'rightLeg'; npc.add(rl);
    addBox(.32, .42, .18, M(shirt, .6, .05), 0, 1.08, 0, npc);
    const la = new THREE.Group(); la.position.set(-.22, 1.15, 0);
    addCyl(.05, .045, .42, 6, M(shirt, .6, .05), 0, -.21, 0, la);
    la.name = 'leftArm'; npc.add(la);
    const ra = new THREE.Group(); ra.position.set(.22, 1.15, 0);
    addCyl(.05, .045, .42, 6, M(shirt, .6, .05), 0, -.21, 0, ra);
    ra.name = 'rightArm'; npc.add(ra);
    addCyl(.05, .055, .08, 6, matSkin, 0, 1.32, 0, npc);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 7), matSkin);
    hd.position.set(0, 1.48, 0); hd.scale.y = 1.05; npc.add(hd);
    const hr = new THREE.Mesh(new THREE.SphereGeometry(.135, 8, 7), M(hair, .85, .05));
    hr.position.set(0, 1.52, -.01); hr.scale.set(1, .55, 1); npc.add(hr);
    const eL = new THREE.Mesh(new THREE.SphereGeometry(.018, 4, 4), matEye);
    eL.position.set(-.04, 1.48, .12); npc.add(eL);
    const eR = new THREE.Mesh(new THREE.SphereGeometry(.018, 4, 4), matEye);
    eR.position.set(.04, 1.48, .12); npc.add(eR);

    npc.position.set(x, 0, z); npc.rotation.y = facing;
    npc.traverse((c: THREE.Object3D) => { (c as THREE.Mesh).castShadow = true; });
    scene.add(npc);

    const data: NpcData = {
      group: npc, startX: x, startZ: z,
      walkRadius: walkRad || 0, walkSpeed: walkSpd || 1,
      phase: Math.random() * 6.28, goToDoor: goToDoor,
      doorPhase: 0, atDoor: false, hidden: false,
    };
    npcList.push(data);
    return data;
  }

  // Standing NPCs
  makeNPC(3, 13, 0x2255AA, 0x333355, 0x3A1A00, -.3, 0, 0);
  makeNPC(4.5, 13.5, 0xCC2244, 0x222244, 0x1A0A00, -.5, 0, 0);
  makeNPC(-2, 23, 0xFF8800, 0x333333, 0x000000, 1.5, 0, 0);
  makeNPC(2.5, 21, 0x6633AA, 0x222233, 0x443322, -.8, 0, 0);

  // Walking NPCs
  makeNPC(8, 22, 0x3377CC, 0x444455, 0x221100, 0, 5, .6);
  makeNPC(-8, 22, 0xCC5588, 0x333344, 0x553300, Math.PI, 4, .7);
  makeNPC(15, -3, 0x5555CC, 0x444444, 0x000000, -.3, 5, .7);
  makeNPC(-15, 3, 0xAAAA22, 0x555544, 0x332211, .2, 6, .9);

  // NPCs that walk to the door
  makeNPC(-5, 28, 0x44AA44, 0x444444, 0x553311, 0, 0, .8, true);
  makeNPC(6, 30, 0xDD6622, 0x333333, 0x442200, 0, 0, .7, true);
  makeNPC(-8, 25, 0x22AADD, 0x444455, 0x331100, 0, 0, .6, true);

  // Kids
  makeNPC(6, 9, 0xFF6633, 0x3355AA, 0x331100, .3, 3, 1.4);
  makeNPC(-5, 10, 0xFFBB00, 0x3355AA, 0x000000, .8, 2.5, 1.3);

  return npcList;
}
