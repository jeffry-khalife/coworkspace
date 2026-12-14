import * as THREE from 'three';

export const FLOOR_WIDTH = 16;
export const FLOOR_DEPTH = 13;
export const AISLE_X = 9.25;
export const ENTRANCE_Z = 12.35;

const colors = {
  free: new THREE.Color('#a9cbb9'),
  busy: new THREE.Color('#d78368'),
  selected: new THREE.Color('#536fcb')
};

export function statusColor(space, selectedId) {
  if (space.id === selectedId) return colors.selected;
  return space.occupied ? colors.busy : colors.free;
}

export function box(scene, geometry, material, position, options = {}) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.castShadow = options.castShadow !== false;
  mesh.receiveShadow = options.receiveShadow !== false;
  if (options.spaceId !== undefined) mesh.userData.spaceId = options.spaceId;
  scene.add(mesh);
  return mesh;
}

export function setInstance(mesh, index, position, rotation = [0, 0, 0]) {
  const object = new THREE.Object3D();
  object.position.set(...position);
  object.rotation.set(...rotation);
  object.updateMatrix();
  mesh.setMatrixAt(index, object.matrix);
}

export function addInstances(scene, items, geometry, material, getPosition, options = {}) {
  const mesh = new THREE.InstancedMesh(geometry, material, items.length);
  mesh.castShadow = options.castShadow !== false;
  mesh.receiveShadow = true;
  mesh.userData.spaceIds = items.map((item) => item.id);
  items.forEach((item, index) => {
    setInstance(mesh, index, getPosition(item));
    if (options.color) mesh.setColorAt(index, options.color(item));
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere();
  scene.add(mesh);
  return mesh;
}
