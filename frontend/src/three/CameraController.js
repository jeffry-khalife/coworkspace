import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const OVERVIEW_POSITION = new THREE.Vector3(17, 23, 24);
const OVERVIEW_TARGET = new THREE.Vector3(6.5, 0, 6.2);

export function createCameraController(camera, domElement, render) {
  camera.position.copy(OVERVIEW_POSITION);
  camera.lookAt(OVERVIEW_TARGET);

  const controls = new OrbitControls(camera, domElement);
  controls.target.copy(OVERVIEW_TARGET);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 15;
  controls.maxDistance = 36;
  controls.minPolarAngle = 0.3;
  controls.maxPolarAngle = 1.38;
  controls.update();
  controls.addEventListener('change', render);

  return {
    focus({ x, z }) {
      controls.target.set(x, 0.72, z);
      camera.position.set(x, 4, z + 5.5);
      controls.minDistance = 4;
      controls.maxDistance = 10;
      controls.update();
      render();
    },
    reset() {
      controls.target.copy(OVERVIEW_TARGET);
      camera.position.copy(OVERVIEW_POSITION);
      controls.minDistance = 15;
      controls.maxDistance = 36;
      controls.update();
      render();
    },
    dispose() {
      controls.removeEventListener('change', render);
      controls.dispose();
    }
  };
}
