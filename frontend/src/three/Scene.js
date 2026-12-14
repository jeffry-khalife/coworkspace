import * as THREE from 'three';
import { FLOOR_DEPTH, FLOOR_WIDTH, box } from './ThreeConfig.js';

function addLights(scene) {
  scene.add(new THREE.HemisphereLight('#f7f8ff', '#7b817e', 2.1));
  const sunlight = new THREE.DirectionalLight('#fff0d6', 3.2);
  sunlight.position.set(-5, 13, 8);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(1536, 1536);
  Object.assign(sunlight.shadow.camera, { left: -12, right: 18, top: 15, bottom: -8 });
  sunlight.shadow.bias = -0.00025;
  scene.add(sunlight);

  const warmLight = new THREE.PointLight('#f5c995', 24, 16, 2);
  warmLight.position.set(5, 5, 5);
  scene.add(warmLight);

  const ceilingMetal = new THREE.MeshStandardMaterial({ color: '#414c54', roughness: 0.34, metalness: 0.68 });
  const lampGlow = new THREE.MeshStandardMaterial({
    color: '#ffe6ad', emissive: '#ffcb75', emissiveIntensity: 1.15, roughness: 0.35
  });
  const lamps = [[1.8, 2.5], [4.8, 2.5], [7.6, 2.5], [1.8, 7], [4.8, 7], [7.6, 7], [1.8, 11], [4.8, 11], [7.6, 11], [11.8, 2], [11.8, 6], [11.8, 10]];
  for (const [x, z] of lamps) {
    box(scene, new THREE.CylinderGeometry(0.012, 0.012, 0.48, 6), ceilingMetal, [x, 2.42, z], { castShadow: false });
    box(scene, new THREE.CylinderGeometry(0.09, 0.31, 0.17, 12, 1, true), ceilingMetal, [x, 2.16, z], { castShadow: false });
    box(scene, new THREE.CylinderGeometry(0.18, 0.24, 0.035, 12), lampGlow, [x, 2.08, z], { castShadow: false });
  }
}

function addBuilding(scene) {
  const floorMaterial = new THREE.MeshStandardMaterial({ color: '#d8d4c9', roughness: 0.88 });
  box(scene, new THREE.BoxGeometry(FLOOR_WIDTH, 0.22, FLOOR_DEPTH), floorMaterial, [6.5, -0.14, FLOOR_DEPTH / 2], { castShadow: false });

  const wallMaterial = new THREE.MeshStandardMaterial({ color: '#e8e2d7', roughness: 0.92 });
  const trimMaterial = new THREE.MeshStandardMaterial({ color: '#9b8d7b', roughness: 0.72 });
  box(scene, new THREE.BoxGeometry(FLOOR_WIDTH, 2.8, 0.18), wallMaterial, [6.5, 1.3, -0.05]);
  box(scene, new THREE.BoxGeometry(0.18, 2.8, FLOOR_DEPTH), wallMaterial, [-1.48, 1.3, FLOOR_DEPTH / 2]);
  box(scene, new THREE.BoxGeometry(0.18, 2.8, FLOOR_DEPTH), wallMaterial, [14.48, 1.3, FLOOR_DEPTH / 2]);
  box(scene, new THREE.BoxGeometry(FLOOR_WIDTH, 0.12, 0.16), trimMaterial, [6.5, 2.72, 0.05]);

  const windowFrame = new THREE.MeshStandardMaterial({ color: '#f7f4ed', roughness: 0.5 });
  const glass = new THREE.MeshPhysicalMaterial({
    color: '#b7d6df', roughness: 0.18, metalness: 0.08, transparent: true, opacity: 0.72
  });
  for (let index = 0; index < 5; index += 1) {
    const x = 1 + index * 2.7;
    box(scene, new THREE.BoxGeometry(2.15, 1.28, 0.045), glass, [x, 1.62, 0.07], { castShadow: false });
    box(scene, new THREE.BoxGeometry(0.055, 1.4, 0.09), windowFrame, [x - 1.1, 1.62, 0.04], { castShadow: false });
    box(scene, new THREE.BoxGeometry(0.055, 1.4, 0.09), windowFrame, [x + 1.1, 1.62, 0.04], { castShadow: false });
    box(scene, new THREE.BoxGeometry(2.2, 0.055, 0.09), windowFrame, [x, 1.62, 0.04], { castShadow: false });
  }

  const rugMaterial = new THREE.MeshStandardMaterial({ color: '#c4b8a4', roughness: 0.98 });
  box(scene, new THREE.BoxGeometry(8.35, 0.035, 12.15), rugMaterial, [3.8, 0.005, 6.5], { castShadow: false });
  const zoneMarkerMaterial = new THREE.MeshStandardMaterial({ color: '#b5c3b9', roughness: 0.92 });
  box(scene, new THREE.BoxGeometry(0.025, 0.012, 11.5), zoneMarkerMaterial, [8.45, 0.02, 6.5], { castShadow: false });
  const aisleMaterial = new THREE.MeshStandardMaterial({ color: '#c9d4cd', roughness: 0.94 });
  box(scene, new THREE.BoxGeometry(1.15, 0.025, 12.2), aisleMaterial, [9.25, 0.008, 6.5], { castShadow: false });
}

function addPlants(scene) {
  const potMaterial = new THREE.MeshStandardMaterial({ color: '#bc805c', roughness: 0.78 });
  const leafMaterial = new THREE.MeshStandardMaterial({ color: '#58836a', roughness: 0.8 });
  for (const [x, z] of [[-0.65, 0.7], [8.55, 0.7], [13.3, 12], [0.2, 12.1]]) {
    box(scene, new THREE.CylinderGeometry(0.2, 0.15, 0.35, 10), potMaterial, [x, 0.22, z]);
    for (let leaf = 0; leaf < 5; leaf += 1) {
      const angle = (leaf / 5) * Math.PI * 2;
      const foliage = box(scene, new THREE.ConeGeometry(0.1, 0.68, 6), leafMaterial,
        [x + Math.cos(angle) * 0.16, 0.69, z + Math.sin(angle) * 0.16]);
      foliage.rotation.z = Math.cos(angle) * 0.35;
      foliage.rotation.x = Math.sin(angle) * 0.35;
    }
  }
}

export function createScene(mount) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e9edf0');
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 120);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  mount.appendChild(renderer.domElement);

  addLights(scene);
  addBuilding(scene);
  addPlants(scene);

  const render = () => renderer.render(scene, camera);
  return { scene, camera, renderer, render };
}

export function observeResize(mount, camera, renderer, render) {
  const resize = () => {
    const width = mount.clientWidth || 700;
    const height = mount.clientHeight || Math.min(620, Math.max(440, Math.round(width * 0.62)));
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 600 ? 1.25 : 1.6));
    renderer.setSize(width, height);
    render();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(mount);
  window.addEventListener('resize', resize);
  resize();
  return () => {
    observer.disconnect();
    window.removeEventListener('resize', resize);
  };
}

export function disposeScene(scene, renderer, mount) {
  const disposeMaterial = (material) => {
    if (material.map) material.map.dispose();
    material.dispose();
  };
  scene.traverse((object) => {
    if (object.isMesh || object.isInstancedMesh) {
      object.geometry.dispose();
      if (Array.isArray(object.material)) object.material.forEach(disposeMaterial);
      else disposeMaterial(object.material);
    }
  });
  renderer.dispose();
  if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
}
