import * as THREE from 'three';

export function addBox(
  w: number, h: number, d: number,
  mat: THREE.Material,
  x: number, y: number, z: number,
  parent: THREE.Object3D
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

export function addCyl(
  rt: number, rb: number, h: number, seg: number,
  mat: THREE.Material,
  x: number, y: number, z: number,
  parent: THREE.Object3D
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
