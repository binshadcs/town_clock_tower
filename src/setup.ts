import * as THREE from 'three';

export function createScene() {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x88BBEE, 0.0012);

  const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 800);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  document.body.appendChild(renderer.domElement);

  return { scene, camera, renderer };
}

export function createLighting(scene: THREE.Scene, clockGroups: THREE.Group[]) {
  scene.add(new THREE.AmbientLight(0x7799CC, 1.2));

  const sun = new THREE.DirectionalLight(0xFFF0D0, 3);
  sun.position.set(30, 65, 25);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 2048;
  sun.shadow.mapSize.height = 2048;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 250;
  sun.shadow.camera.left = -100;
  sun.shadow.camera.right = 100;
  sun.shadow.camera.top = 100;
  sun.shadow.camera.bottom = -10;
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  const fill1 = new THREE.DirectionalLight(0xFFE0B0, .8);
  fill1.position.set(-20, 30, -15);
  scene.add(fill1);

  const fill2 = new THREE.DirectionalLight(0x88AAFF, .6);
  fill2.position.set(-15, 40, -25);
  scene.add(fill2);

  clockGroups.forEach(cg => {
    const pl = new THREE.PointLight(0xFFEECC, 8, 14);
    pl.position.copy(cg.position);
    scene.add(pl);
  });

  const dLight = new THREE.PointLight(0xFFCC66, 8, 15);
  dLight.position.set(0, 5, 10);
  scene.add(dLight);

  const beacon = new THREE.PointLight(0xFFDD44, 12, 35);
  beacon.position.set(0, 88, 0);
  scene.add(beacon);

  // Sky shader
  const skyMat = new THREE.ShaderMaterial({
    uniforms: {
      topCol: { value: new THREE.Color(0x2255AA) },
      midCol: { value: new THREE.Color(0x77BBEE) },
      botCol: { value: new THREE.Color(0xDDEEFF) },
      sunDir: { value: new THREE.Vector3(.5, .3, .4).normalize() },
    },
    vertexShader: `
      varying vec3 vWP;
      void main() {
        vWP = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 topCol, midCol, botCol, sunDir;
      varying vec3 vWP;
      void main() {
        float h = normalize(vWP).y;
        vec3 c;
        if (h > 0.0) c = mix(midCol, topCol, h);
        else c = mix(botCol, midCol, h + 1.0);
        float sd = max(dot(normalize(vWP), sunDir), 0.0);
        c += vec3(1.0, .9, .7) * pow(sd, 32.0) * .4 + vec3(1.0, .95, .85) * pow(sd, 4.0) * .15;
        gl_FragColor = vec4(c, 1.0);
      }
    `,
    side: THREE.BackSide,
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(350, 32, 32), skyMat));

  // Clouds
  for (let i = 0; i < 8; i++) {
    const cld = new THREE.Mesh(
      new THREE.PlaneGeometry(18 + Math.random() * 25, 3 + Math.random() * 5),
      new THREE.MeshBasicMaterial({
        color: 0xFFFFFF, transparent: true,
        opacity: .12 + Math.random() * .1, side: THREE.DoubleSide,
      })
    );
    const a = Math.random() * 6.28;
    cld.position.set(Math.cos(a) * 160, 55 + Math.random() * 45, Math.sin(a) * 160);
    cld.lookAt(0, cld.position.y, 0);
    cld.name = 'cloud';
    scene.add(cld);
  }

  return { beacon };
}
