import * as THREE from 'three';

export function M(c: number, r: number, m: number): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
}

export const matBrick = M(0xA0522D, .88, .04);
export const matBrickLt = M(0xC47035, .85, .04);
export const matBrickDk = M(0x7B3F1D, .9, .05);
export const matStone = M(0xD4C9A8, .7, .08);
export const matStoneW = M(0xF2EDE0, .55, .05);
export const matStoneCr = M(0xE8DCC8, .6, .06);
export const matRoof = M(0x2C3E50, .35, .4);
export const matDoor = M(0x3E1A05, .55, .15);
export const matDoorPnl = M(0x2A1200, .5, .2);

export const matGlass = new THREE.MeshStandardMaterial({
  color: 0x7FBFDF, roughness: .05, metalness: .8, transparent: true, opacity: .5,
});
export const matGlassGlow = new THREE.MeshStandardMaterial({
  color: 0xFFEEAA, roughness: .1, metalness: .3, transparent: true, opacity: .4,
  emissive: 0xFFEE88, emissiveIntensity: .3,
});

export const matGold = M(0xFFD700, .25, .92);
export const matBronze = M(0xCD7F32, .35, .85);
export const matIron = M(0x3A3A3A, .4, .8);
export const matClkFace = M(0xFFFFF5, .35, .08);
export const matClkHand = M(0x111111, .25, .75);
export const matGrass = M(0x3D8B37, .92, 0);
export const matPath = M(0xBEA882, .8, .05);

export const matRedFlag = new THREE.MeshStandardMaterial({
  color: 0xCC1111, roughness: .4, side: THREE.DoubleSide,
});
export const fMats = [
  M(0xFF4466, .7, 0), M(0xFFDD44, .7, 0), M(0xDD66FF, .7, 0),
  M(0xFF8844, .7, 0), M(0x44BBFF, .7, 0),
];

// Player character materials - Arcane style
export const matSkin = M(0xC68642, .55, .05);
export const matJacket = M(0x1A1020, .5, .12);
export const matJacketAccent = new THREE.MeshStandardMaterial({
  color: 0x6633CC, roughness: .35, metalness: .3, emissive: 0x3311AA, emissiveIntensity: .2,
});
export const matGlowCyan = new THREE.MeshStandardMaterial({
  color: 0x00FFEE, roughness: .15, metalness: .5, emissive: 0x00DDCC, emissiveIntensity: .6,
  transparent: true, opacity: .9,
});
export const matGlowPurple = new THREE.MeshStandardMaterial({
  color: 0xAA44FF, roughness: .2, metalness: .4, emissive: 0x8822DD, emissiveIntensity: .5,
});
export const matPants = M(0x15131A, .6, .08);
export const matPantsStripe = new THREE.MeshStandardMaterial({
  color: 0x5522AA, roughness: .35, metalness: .25, emissive: 0x3311AA, emissiveIntensity: .15,
});
export const matHair = M(0x0A0A12, .7, .08);
export const matHairTip = new THREE.MeshStandardMaterial({
  color: 0x4422BB, roughness: .5, metalness: .15, emissive: 0x3311AA, emissiveIntensity: .25,
});
export const matBoot = M(0x1A1A22, .45, .25);
export const matBootAccent = new THREE.MeshStandardMaterial({
  color: 0x00EEDD, roughness: .2, metalness: .6, emissive: 0x00BBAA, emissiveIntensity: .3,
});
export const matGunMetal = M(0x444455, .3, .85);
export const matGunGlow = new THREE.MeshStandardMaterial({
  color: 0x44FF88, roughness: .15, metalness: .4, emissive: 0x22DD66, emissiveIntensity: .7,
});
export const matGunGrip = M(0xDD9922, .5, .2);
export const matHeadphone = M(0x222233, .35, .7);
export const matHeadphoneGlow = new THREE.MeshStandardMaterial({
  color: 0x00FFCC, roughness: .15, metalness: .5, emissive: 0x00DDAA, emissiveIntensity: .8,
});
export const matEye = M(0x1A1A1A, .3, .1);
export const matEyeIris = new THREE.MeshStandardMaterial({
  color: 0x33BBFF, roughness: .2, metalness: .3, emissive: 0x2299DD, emissiveIntensity: .4,
});
