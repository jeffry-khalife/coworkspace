import * as THREE from 'three';
import { addInstances, setInstance, statusColor } from './ThreeConfig.js';

export function buildWorkstations(scene, deskSpaces, selectedId) {
  const positions = new Map(deskSpaces.map((space, index) => [
    space.id,
    { x: 0.45 + (index % 5) * 1.55, z: 0.68 + Math.floor(index / 5) * 1.22 }
  ]));
  const at = (y, dz = 0) => (space) => {
    const { x, z } = positions.get(space.id);
    return [x, y, z + dz];
  };

  const statusMaterial = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.46 });
  const legMaterial = new THREE.MeshStandardMaterial({ color: '#555b60', roughness: 0.48, metalness: 0.56 });
  const screenMaterial = new THREE.MeshStandardMaterial({ color: '#263440', roughness: 0.24, metalness: 0.28 });
  const screenGlowMaterial = new THREE.MeshStandardMaterial({
    color: '#9fc4c9', emissive: '#518994', emissiveIntensity: 0.22, roughness: 0.22
  });
  const keyboardMaterial = new THREE.MeshStandardMaterial({ color: '#59616b', roughness: 0.62 });
  const chairMaterial = new THREE.MeshStandardMaterial({ color: '#435568', roughness: 0.82 });

  const desks = addInstances(scene, deskSpaces, new THREE.BoxGeometry(0.82, 0.075, 0.58), statusMaterial, at(0.76),
    { color: (space) => statusColor(space, selectedId) });

  const legPositions = deskSpaces.flatMap((space) => {
    const { x, z } = positions.get(space.id);
    return [[x - 0.34, 0.39, z - 0.22], [x + 0.34, 0.39, z - 0.22], [x - 0.34, 0.39, z + 0.22], [x + 0.34, 0.39, z + 0.22]];
  });
  const legs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.7, 0.035), legMaterial, legPositions.length);
  legPositions.forEach((position, index) => setInstance(legs, index, position));
  legs.computeBoundingSphere();
  legs.castShadow = true;
  scene.add(legs);

  const selectable = [
    desks,
    addInstances(scene, deskSpaces, new THREE.BoxGeometry(0.32, 0.23, 0.035), screenMaterial, at(0.94, -0.18)),
    addInstances(scene, deskSpaces, new THREE.BoxGeometry(0.275, 0.18, 0.012), screenGlowMaterial, at(0.945, -0.154)),
    addInstances(scene, deskSpaces, new THREE.BoxGeometry(0.035, 0.12, 0.035), legMaterial, at(0.84, -0.18)),
    addInstances(scene, deskSpaces, new THREE.BoxGeometry(0.28, 0.018, 0.09), keyboardMaterial, at(0.81, 0.07)),
    addInstances(scene, deskSpaces, new THREE.BoxGeometry(0.42, 0.09, 0.4), chairMaterial, at(0.52, 0.45)),
    addInstances(scene, deskSpaces, new THREE.BoxGeometry(0.4, 0.42, 0.075), chairMaterial, at(0.78, 0.63)),
    addInstances(scene, deskSpaces, new THREE.CylinderGeometry(0.035, 0.035, 0.4, 8), legMaterial, at(0.27, 0.45))
  ];

  return {
    positions,
    selectable,
    refresh(currentId) {
      deskSpaces.forEach((space, index) => desks.setColorAt(index, statusColor(space, currentId)));
      if (desks.instanceColor) desks.instanceColor.needsUpdate = true;
    }
  };
}
