import * as THREE from 'three';
import { gs } from './state';

export function setupControls(renderer: THREE.WebGLRenderer) {
  document.addEventListener('keydown', (e) => {
    gs.keys[e.code] = true;
    if (e.code === 'Space') e.preventDefault();
  });

  document.addEventListener('keyup', (e) => {
    gs.keys[e.code] = false;
  });

  renderer.domElement.addEventListener('click', () => {
    renderer.domElement.requestPointerLock();
  });

  document.addEventListener('pointerlockchange', () => {
    gs.isPointerLocked = !!document.pointerLockElement;
  });

  document.addEventListener('mousemove', (e) => {
    if (gs.isPointerLocked) {
      if (gs.planeMode) {
        // In plane mode: mouse X steers yaw, mouse Y adjusts pitch
        gs.planeMouseDeltaX += e.movementX;
        gs.planeMouseRawX = e.movementX;
        gs.planePitchAngle = Math.max(-.6, Math.min(.6, gs.planePitchAngle - e.movementY * .002));
      } else {
        // Walking: mouse controls camera angle
        gs.camAngleH -= e.movementX * .003;
        gs.camAngleV = Math.max(-1.2, Math.min(1.45, gs.camAngleV + e.movementY * .003));
      }
    }
  });

  renderer.domElement.addEventListener('wheel', (e: WheelEvent) => {
    gs.camDist = Math.max(3, Math.min(20, gs.camDist + e.deltaY * .01));
  });
}
