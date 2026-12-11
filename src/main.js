import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

const canvas = document.querySelector('#world');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9ba0a5);
scene.fog = new THREE.FogExp2(0x9ba0a5, 0.0028);

const camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 1400);
camera.position.set(112, 76, 132);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 17, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.minDistance = 12;
controls.maxDistance = 330;
controls.maxPolarAngle = Math.PI * 0.49;

scene.add(new THREE.HemisphereLight(0xcbd8ed, 0x35302a, 1.7));
const sun = new THREE.DirectionalLight(0xffdfb0, 3.2);
sun.position.set(-90, 150, 80);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -180; sun.shadow.camera.right = 180;
sun.shadow.camera.top = 180; sun.shadow.camera.bottom = -180;
scene.add(sun);

const exterior = new THREE.Group();
const interior = new THREE.Group();
scene.add(exterior, interior);
interior.visible = false;
const materials = {
  stone: new THREE.MeshStandardMaterial({ color: 0x77716b, roughness: .92 }),
  stoneLight: new THREE.MeshStandardMaterial({ color: 0x9a9081, roughness: .9 }),
  roof: new THREE.MeshStandardMaterial({ color: 0x343943, roughness: .82 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x282a31, roughness: .95 }),
  grass: new THREE.MeshStandardMaterial({ color: 0x3e5144, roughness: 1 }),
  path: new THREE.MeshStandardMaterial({ color: 0x77736d, roughness: 1 }),
  water: new THREE.MeshStandardMaterial({ color: 0x263d4a, roughness: .24, metalness: .24 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xc6a15e, metalness: .68, roughness: .32 }),
  window: new THREE.MeshStandardMaterial({ color: 0xe4ad62, emissive: 0x9c5c23, emissiveIntensity: 1.2 })
};

function addMesh(parent, geometry, material, position, scale, cast = true) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  if (scale) mesh.scale.set(...scale);
  mesh.castShadow = cast; mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function box(parent, position, size, material = materials.stone) {
  return addMesh(parent, new THREE.BoxGeometry(...size), material, position);
}
function tower(parent, x, z, radius, height, y = 0) {
  const shaft = addMesh(parent, new THREE.CylinderGeometry(radius, radius * 1.12, height, 10), materials.stoneLight, [x, y + height / 2, z]);
  const roof = addMesh(parent, new THREE.ConeGeometry(radius * 1.42, height * .34, 10), materials.roof, [x, y + height * 1.17, z]);
  roof.rotation.y = Math.PI / 10;
  const band = addMesh(parent, new THREE.CylinderGeometry(radius * 1.03, radius * 1.03, .55, 10), materials.dark, [x, y + height * .76, z]);
  return [shaft, roof, band];
}
function building(parent, x, z, w, d, h, opts = {}) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
  box(g, [0, h / 2, 0], [w, h, d], opts.material || materials.stone);
  box(g, [0, h + .35, 0], [w + 1.5, .7, d + 1.5], materials.stoneLight);
  const roof = addMesh(g, new THREE.ConeGeometry(Math.max(w, d) * .72, h * .34, 4), materials.roof, [0, h + h * .18, 0]);
  roof.rotation.y = Math.PI / 4;
  for (let side = -1; side <= 1; side += 2) {
    for (let i = -1; i <= 1; i++) {
      const win = box(g, [i * w * .29, h * .58, side * (d / 2 + .035)], [.9, 2.3, .12], materials.window);
    }
  }
  if (opts.towers) {
    tower(g, -w * .42, -d * .42, 2.2, h * 1.05, h * .65);
    tower(g, w * .42, -d * .42, 2.2, h * .92, h * .65);
    tower(g, -w * .42, d * .42, 1.9, h * .85, h * .65);
    tower(g, w * .42, d * .42, 2.4, h * 1.1, h * .65);
  }
  return g;
}

// Grounds and distant landscape
const ground = addMesh(exterior, new THREE.PlaneGeometry(900, 900), materials.grass, [0, -.8, 0], [1, 1, 1], false);
ground.rotation.x = -Math.PI / 2;
const lake = addMesh(exterior, new THREE.CircleGeometry(76, 72), materials.water, [-145, -.35, 65], [1.25, 1, .76], false);
lake.rotation.x = -Math.PI / 2;
const path = box(exterior, [0, -.25, 62], [18, .25, 100], materials.path);
path.rotation.y = .12;

// Castle base, keep, wings and clustered towers
box(exterior, [0, 3, 0], [84, 6, 65], materials.dark);
building(exterior, 0, 0, 42, 34, 48, { towers: true });
building(exterior, -42, 8, 25, 30, 31, { towers: true });
building(exterior, 43, 5, 27, 31, 35, { towers: true });
building(exterior, -12, -34, 30, 22, 27, { towers: true });
building(exterior, 25, -33, 27, 23, 30, { towers: true });
tower(exterior, 0, 0, 6, 78, 48);
tower(exterior, -20, 2, 4.4, 57, 30);
tower(exterior, 20, 2, 4.8, 63, 34);
tower(exterior, 0, -26, 3.8, 48, 25);
tower(exterior, 58, -8, 3.5, 48, 20);
tower(exterior, -57, -8, 3.5, 48, 20);

// Courtyard walls and entrance gate
box(exterior, [-58, 7, 48], [3, 14, 54], materials.stone);
box(exterior, [58, 7, 48], [3, 14, 54], materials.stone);
box(exterior, [0, 15, 74], [119, 30, 3], materials.stone);
box(exterior, [-9, 15, 74], [13, 32, 5], materials.stone);
box(exterior, [9, 15, 74], [13, 32, 5], materials.stone);
tower(exterior, -9, 74, 5, 25, 30);
tower(exterior, 9, 74, 5, 25, 30);

// Small surrounding structures, trees and lanterns
for (let i = 0; i < 32; i++) {
  const angle = i * 2.399;
  const radius = 100 + (i % 5) * 13;
  const x = Math.cos(angle) * radius, z = Math.sin(angle) * radius;
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.7, 1.1, 9, 7), materials.dark);
  trunk.position.set(x, 4.5, z); trunk.castShadow = true; exterior.add(trunk);
  const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(5 + (i % 3), 1), new THREE.MeshStandardMaterial({ color: i % 2 ? 0x34483d : 0x425344, roughness: 1 }));
  crown.position.set(x, 11, z); crown.castShadow = true; exterior.add(crown);
}
building(exterior, -105, -42, 17, 15, 13);
building(exterior, 103, 30, 19, 17, 14);
building(exterior, -82, 95, 14, 13, 11);

// Interactive portal marker at the main entrance
const portal = new THREE.Mesh(new THREE.TorusGeometry(5.4, .22, 12, 48), materials.gold);
portal.position.set(0, 9, 76); portal.rotation.y = Math.PI; portal.userData.action = 'hall'; exterior.add(portal);
const portalLight = new THREE.PointLight(0xd7ae67, 26, 30);
portalLight.position.set(0, 10, 77); exterior.add(portalLight);

// Great Hall interior
const hall = new THREE.Group(); interior.add(hall);
const hallStone = new THREE.MeshStandardMaterial({ color: 0x625c55, roughness: .9 });
const hallFloor = new THREE.MeshStandardMaterial({ color: 0x393a3d, roughness: .58 });
box(hall, [0, -.5, 0], [46, 1, 92], hallFloor);
box(hall, [-23, 13, 0], [1.2, 27, 92], hallStone);
box(hall, [23, 13, 0], [1.2, 27, 92], hallStone);
box(hall, [0, 13, -46], [46, 27, 1.2], hallStone);
box(hall, [0, 27, 0], [46, 1, 92], materials.dark);
for (const x of [-22.25, 22.25]) {
  for (let z = -34; z <= 34; z += 17) {
    box(hall, [x, 15, z], [1, 15, 3.4], materials.window);
    box(hall, [x * 1.005, 15, z], [1.5, .45, 4.2], materials.gold);
  }
}
for (const z of [-31, -10, 10, 31]) {
  for (const x of [-16, 16]) {
    box(hall, [x, 13, z], [2.5, 26, 2.5], materials.stoneLight);
    tower(hall, x, z, 1.7, 4, 26);
  }
}
for (const z of [-25, -8, 9, 26]) {
  box(hall, [-9, 1.3, z], [4.2, 1.1, 12], materials.stoneLight);
  box(hall, [9, 1.3, z], [4.2, 1.1, 12], materials.stoneLight);
  for (const x of [-9, 9]) {
    for (const dz of [-4, 4]) {
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(.13, .16, 1.1, 8), materials.gold);
      candle.position.set(x + (Math.random() - .5) * .7, 2.4, z + dz); hall.add(candle);
      const flame = new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffc66b }));
      flame.position.set(candle.position.x, 3.05, candle.position.z); hall.add(flame);
      const glow = new THREE.PointLight(0xffbd69, 2.5, 9); glow.position.copy(flame.position); hall.add(glow);
    }
  }
}
for (let z = -30; z <= 30; z += 15) {
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 8, 6), materials.gold);
  chain.position.set(0, 22, z); hall.add(chain);
  const chandelier = new THREE.Mesh(new THREE.TorusGeometry(2.3, .18, 8, 24), materials.gold);
  chandelier.position.set(0, 17.8, z); chandelier.rotation.x = Math.PI / 2; hall.add(chandelier);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    const flame = new THREE.Mesh(new THREE.SphereGeometry(.22, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffc16c }));
    flame.position.set(Math.cos(a) * 2.3, 17.8, z + Math.sin(a) * 2.3); hall.add(flame);
  }
}
const returnDoor = box(hall, [0, 5, 44.8], [9, 10, .8], materials.gold);
returnDoor.userData.action = 'castle';
const hallLight = new THREE.PointLight(0xffc77b, 24, 75); hallLight.position.set(0, 18, 0); hall.add(hallLight);

// Raycast selection and navigation
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let currentPlace = 'castle';
function setPlace(place) {
  currentPlace = place;
  const isHall = place === 'hall';
  exterior.visible = !isHall;
  interior.visible = isHall;
  document.querySelector('#scene-name').textContent = isHall ? '大礼堂' : '城堡全景';
  document.querySelector('#location-title').textContent = isHall ? '霍格沃茨 · 大礼堂' : '霍格沃茨 · 城堡庭院';
  document.querySelector('#location-description').textContent = isHall ? '烛光悬浮在高耸的拱顶之下，长桌静候来客。' : '古老的石墙在暮色中静静伫立。';
  document.querySelector('#intro').style.display = 'none';
  if (isHall) {
    camera.position.set(0, 11, 38);
    controls.target.set(0, 11, -3);
    controls.minDistance = 5; controls.maxDistance = 65;
  } else {
    camera.position.set(112, 76, 132);
    controls.target.set(0, 17, 0);
    controls.minDistance = 12; controls.maxDistance = 330;
  }
  controls.update();
  document.querySelector('#map-panel').classList.remove('open');
}
document.querySelector('#enter-button').addEventListener('click', () => setPlace('castle'));
document.querySelector('.brand').addEventListener('click', e => { e.preventDefault(); setPlace('castle'); });
document.querySelector('#map-button').addEventListener('click', () => document.querySelector('#map-panel').classList.toggle('open'));
document.querySelector('#close-map').addEventListener('click', () => document.querySelector('#map-panel').classList.remove('open'));
document.querySelectorAll('[data-place]').forEach(button => button.addEventListener('click', () => setPlace(button.dataset.place)));
renderer.domElement.addEventListener('pointerdown', event => {
  if (event.button !== 0) return;
  pointer.x = (event.clientX / innerWidth) * 2 - 1;
  pointer.y = -(event.clientY / innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const targets = currentPlace === 'castle' ? [portal] : [returnDoor];
  const hit = raycaster.intersectObjects(targets, true)[0];
  if (hit?.object.userData.action) setPlace(hit.object.userData.action);
});

// Keyboard navigation; orbit remains mouse-driven.
const keys = new Set();
addEventListener('keydown', e => { if (['w','a','s','d','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) keys.add(e.key.toLowerCase()); });
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
function moveWithKeyboard(delta) {
  if (!keys.size) return;
  const forward = new THREE.Vector3(); camera.getWorldDirection(forward); forward.y = 0; forward.normalize();
  const right = new THREE.Vector3().crossVectors(forward, camera.up).normalize().negate();
  const speed = (currentPlace === 'hall' ? 13 : 26) * delta;
  if (keys.has('w') || keys.has('arrowup')) camera.position.addScaledVector(forward, speed);
  if (keys.has('s') || keys.has('arrowdown')) camera.position.addScaledVector(forward, -speed);
  if (keys.has('d') || keys.has('arrowright')) camera.position.addScaledVector(right, speed);
  if (keys.has('a') || keys.has('arrowleft')) camera.position.addScaledVector(right, -speed);
  controls.target.addScaledVector(forward, (keys.has('w') || keys.has('arrowup') ? speed : 0) - (keys.has('s') || keys.has('arrowdown') ? speed : 0));
  controls.target.addScaledVector(right, (keys.has('d') || keys.has('arrowright') ? speed : 0) - (keys.has('a') || keys.has('arrowleft') ? speed : 0));
}
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), .04);
  moveWithKeyboard(delta);
  controls.update();
  portal.rotation.z += delta * .35;
  renderer.render(scene, camera);
}
animate();
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
});
setTimeout(() => document.querySelector('#loading').classList.add('done'), 900);
