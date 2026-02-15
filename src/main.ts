import './style.css';
import * as THREE from 'three';
import { createScene, createLighting } from './setup';
import { createEnvironment } from './environment';
import { createTower } from './tower';
import { createCity } from './city';
import { createPlayer } from './player';
import { createPlane } from './plane';
import { createNPCs } from './npcs';
import { createVehicles } from './vehicles';
import { createFarm } from './farm';
import { setupControls } from './controls';
import { startGameLoop } from './game';

// Scene
const { scene, camera, renderer } = createScene();

// Tower group
const T = new THREE.Group();
scene.add(T);

// Environment
createEnvironment(scene);

// City (roads, buildings, infrastructure)
createCity(scene);

// Tower
const { doorLeftMesh, doorRightMesh, clockGroups } = createTower(T, scene);

// Player
const { player } = createPlayer(scene);

// Plane
const planeGroup = createPlane(scene);

// NPCs
const npcList = createNPCs(scene);

// Vehicles
const vehicleList = createVehicles(scene);

// Farm (agriculture & animals beyond the city)
const farmData = createFarm(scene);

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
  vehicleList,
  farmData,
  beacon, doorMsgEl,
});

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
