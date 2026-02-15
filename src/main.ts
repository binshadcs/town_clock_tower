import './style.css';
import * as THREE from 'three';
import { createScene, createLighting } from './setup';
import { createEnvironment } from './environment';
import { createTower } from './tower';
import { createPlayer } from './player';
import { createPlane } from './plane';
import { createNPCs } from './npcs';
import { setupControls } from './controls';
import { startGameLoop } from './game';

// Scene
const { scene, camera, renderer } = createScene();

// Tower group
const T = new THREE.Group();
scene.add(T);

// Environment
createEnvironment(scene);

// Tower
const { doorLeftMesh, doorRightMesh, clockGroups } = createTower(T, scene);

// Player
const { player } = createPlayer(scene);

// Plane
const planeGroup = createPlane(scene);

// NPCs
const npcList = createNPCs(scene);

// Lighting (needs clockGroups)
const { beacon } = createLighting(scene, clockGroups);

// Controls
setupControls(renderer);

// Door message element
const doorMsgEl = document.getElementById('doorMsg')!;

// Start game loop
startGameLoop({
  scene, camera, renderer,
  player, planeGroup,
  doorLeftMesh, doorRightMesh,
  T, clockGroups, npcList,
  beacon, doorMsgEl,
});

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
