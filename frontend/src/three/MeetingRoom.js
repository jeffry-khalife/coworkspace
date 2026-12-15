import * as THREE from 'three';
import { box, statusColor } from './ThreeConfig.js';

const ROOM_WIDTH = 2.65;
const ROOM_DEPTH = 2.7;

function roomSignTexture(space) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  context.fillStyle = '#27364a';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#f6f2e9';
  context.font = '600 37px Segoe UI, sans-serif';
  context.fillText(space.name, 24, 55, 460);
  context.fillStyle = '#a9cbb9';
  context.font = '24px Segoe UI, sans-serif';
  context.fillText(`${space.capacity} places  ·  SALLE`, 25, 96);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function buildMeetingRooms(scene, roomSpaces) {
  const locations = new Map(roomSpaces.map((space, index) => [space.id, { x: 11.55, z: 1.75 + index * 3 }]));
  const statusMaterials = new Map();
  const selectable = [];

  const floor = new THREE.MeshStandardMaterial({ color: '#cbd3cc', roughness: 0.92 });
  const partition = new THREE.MeshStandardMaterial({ color: '#e5e0d7', roughness: 0.78 });
  const glass = new THREE.MeshPhysicalMaterial({
    color: '#b9dbe0', roughness: 0.16, metalness: 0.06, transparent: true, opacity: 0.28, transmission: 0.18
  });
  const frame = new THREE.MeshStandardMaterial({ color: '#59666d', roughness: 0.34, metalness: 0.62 });
  const table = new THREE.MeshStandardMaterial({ color: '#9a6849', roughness: 0.42 });
  const tableDetail = new THREE.MeshStandardMaterial({ color: '#35424b', roughness: 0.28, metalness: 0.32 });
  const seat = new THREE.MeshStandardMaterial({ color: '#557b83', roughness: 0.76 });
  const leg = new THREE.MeshStandardMaterial({ color: '#4d595f', roughness: 0.42, metalness: 0.54 });
  const display = new THREE.MeshStandardMaterial({
    color: '#263440', emissive: '#18313d', emissiveIntensity: 0.32, roughness: 0.22, metalness: 0.18
  });

  roomSpaces.forEach((space) => {
    const { x, z } = locations.get(space.id);
    const halfWidth = ROOM_WIDTH / 2;
    const halfDepth = ROOM_DEPTH / 2;
    const status = new THREE.MeshStandardMaterial({
      color: '#a9cbb9', roughness: 0.56, metalness: 0.12, emissive: '#244331', emissiveIntensity: 0.16
    });
    statusMaterials.set(space.id, status);

    const pick = { spaceId: space.id };
    const pickGlass = { spaceId: space.id, castShadow: false, receiveShadow: false };
    const add = (size, material, position, options) => box(scene, new THREE.BoxGeometry(...size), material, position, options);
    const parts = [
      add([ROOM_WIDTH, 0.08, ROOM_DEPTH], floor, [x, 0.06, z], pick),
      add([ROOM_WIDTH, 0.66, 0.08], partition, [x, 0.39, z - halfDepth], pick),
      add([ROOM_WIDTH, 0.92, 0.045], glass, [x, 1.2, z - halfDepth], pickGlass),
      add([0.065, 1.65, 0.065], frame, [x - halfWidth, 0.86, z - halfDepth]),
      add([0.065, 1.65, 0.065], frame, [x + halfWidth, 0.86, z - halfDepth]),
      add([0.08, 0.66, ROOM_DEPTH], partition, [x - halfWidth, 0.39, z], pick),
      add([0.045, 0.92, ROOM_DEPTH], glass, [x - halfWidth, 1.2, z], pickGlass),
      add([0.08, 0.66, ROOM_DEPTH], partition, [x + halfWidth, 0.39, z], pick),
      add([0.045, 0.92, ROOM_DEPTH], glass, [x + halfWidth, 1.2, z], pickGlass),
      add([0.065, 1.65, 0.065], frame, [x - halfWidth, 0.86, z + halfDepth]),
      add([0.065, 1.65, 0.065], frame, [x + halfWidth, 0.86, z + halfDepth]),
      add([0.82, 0.66, 0.08], partition, [x - 0.89, 0.39, z + halfDepth], pick),
      add([0.82, 0.92, 0.045], glass, [x - 0.89, 1.2, z + halfDepth], pickGlass),
      add([0.48, 0.66, 0.08], partition, [x + 1.08, 0.39, z + halfDepth], pick),
      add([0.48, 0.92, 0.045], glass, [x + 1.08, 1.2, z + halfDepth], pickGlass),
      add([0.035, 1.58, 0.035], frame, [x - 1.28, 0.84, z]),
      add([0.035, 1.58, 0.035], frame, [x + 1.28, 0.84, z]),
      add([0.035, 1.58, 0.035], frame, [x + 0.84, 0.84, z + halfDepth]),
      add([1.35, 0.11, 0.76], table, [x, 0.73, z - 0.02], pick),
      add([0.72, 0.025, 0.07], tableDetail, [x, 0.79, z - 0.02]),
      add([0.07, 0.62, 0.07], leg, [x - 0.48, 0.37, z - 0.27]),
      add([0.07, 0.62, 0.07], leg, [x + 0.48, 0.37, z - 0.27]),
      add([0.07, 0.62, 0.07], leg, [x - 0.48, 0.37, z + 0.23]),
      add([0.07, 0.62, 0.07], leg, [x + 0.48, 0.37, z + 0.23]),
      add([0.92, 0.045, 0.045], status, [x, 1.56, z - halfDepth], pick),
      add([0.78, 0.48, 0.055], frame, [x, 1.35, z - halfDepth + 0.08]),
      add([0.7, 0.4, 0.018], display, [x, 1.35, z - halfDepth + 0.115], { spaceId: space.id, castShadow: false }),
      ...[-0.58, 0.58].flatMap((dx) => [
        add([0.62, 0.035, 0.35], seat, [x + dx, 0.51, z - 0.02], pick),
        add([0.62, 0.035, 0.35], seat, [x + dx, 0.51, z + 0.66], pick),
        add([0.62, 0.38, 0.07], seat, [x + dx, 0.7, z + 0.19], pick),
        add([0.62, 0.38, 0.07], seat, [x + dx, 0.7, z + 0.87], pick)
      ])
    ];
    selectable.push(...parts.filter((part) => part.userData.spaceId !== undefined));

    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(1.08, 0.27),
      new THREE.MeshBasicMaterial({ map: roomSignTexture(space), side: THREE.DoubleSide })
    );
    sign.position.set(x + halfWidth + 0.04, 1.52, z + 0.2);
    sign.rotation.y = -Math.PI / 2;
    sign.userData.spaceId = space.id;
    scene.add(sign);
    selectable.push(sign);
  });

  return {
    locations,
    selectable,
    refresh(selectedId) {
      roomSpaces.forEach((space) => {
        const color = statusColor(space, selectedId);
        const material = statusMaterials.get(space.id);
        material.color.copy(color);
        material.emissive.copy(color).multiplyScalar(0.2);
      });
    }
  };
}
