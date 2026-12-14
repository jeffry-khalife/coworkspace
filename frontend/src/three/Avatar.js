import * as THREE from 'three';
import { AISLE_X, ENTRANCE_Z, addInstances } from './ThreeConfig.js';

export function addOccupants(scene, points) {
  if (!points.length) return;
  const clothing = new THREE.MeshStandardMaterial({ color: '#d47a52', roughness: 0.8 });
  const skin = new THREE.MeshStandardMaterial({ color: '#c88f70', roughness: 0.88 });
  const trousers = new THREE.MeshStandardMaterial({ color: '#3e4a5c', roughness: 0.86 });
  const at = (height, depth = 0) => ([x, z]) => [x, height, z + depth];
  addInstances(scene, points, new THREE.CylinderGeometry(0.14, 0.2, 0.5, 8), clothing, at(1.02));
  addInstances(scene, points, new THREE.SphereGeometry(0.145, 10, 8), skin, at(1.42, -0.035));
  addInstances(scene, points, new THREE.BoxGeometry(0.24, 0.24, 0.28), trousers, at(0.68, 0.08));
}

function buildBody(scene) {
  const avatar = new THREE.Group();
  avatar.visible = false;
  const shirt = new THREE.MeshStandardMaterial({ color: '#d47a52', roughness: 0.82 });
  const skin = new THREE.MeshStandardMaterial({ color: '#c88f70', roughness: 0.88 });
  const hair = new THREE.MeshStandardMaterial({ color: '#3e332e', roughness: 0.9 });
  const trousers = new THREE.MeshStandardMaterial({ color: '#3e4a5c', roughness: 0.86 });
  const shoes = new THREE.MeshStandardMaterial({ color: '#303b46', roughness: 0.78 });
  const addPart = (parent, geometry, material, position) => {
    const part = new THREE.Mesh(geometry, material);
    part.position.set(...position);
    part.castShadow = true;
    part.receiveShadow = true;
    parent.add(part);
    return part;
  };
  addPart(avatar, new THREE.CapsuleGeometry(0.14, 0.3, 4, 8), shirt, [0, 0.93, 0]);
  addPart(avatar, new THREE.CylinderGeometry(0.055, 0.06, 0.09, 8), skin, [0, 1.14, 0]);
  addPart(avatar, new THREE.SphereGeometry(0.125, 10, 8), skin, [0, 1.31, -0.015]);
  addPart(avatar, new THREE.SphereGeometry(0.128, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2.4), hair, [0, 1.36, -0.005]);
  avatar.scale.setScalar(1.15);

  const arms = [];
  const legs = [];
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * 0.16, 1.08, 0);
    addPart(arm, new THREE.BoxGeometry(0.095, 0.31, 0.11), shirt, [0, -0.15, 0]);
    avatar.add(arm);
    arms.push(arm);

    const hip = new THREE.Group();
    hip.position.set(side * 0.075, 0.72, 0.035);
    addPart(hip, new THREE.BoxGeometry(0.12, 0.32, 0.13), trousers, [0, -0.16, 0]);
    const knee = new THREE.Group();
    knee.position.y = -0.31;
    addPart(knee, new THREE.BoxGeometry(0.095, 0.28, 0.105), trousers, [0, -0.13, 0]);
    addPart(knee, new THREE.BoxGeometry(0.1, 0.07, 0.18), shoes, [0, -0.28, -0.035]);
    hip.add(knee);
    avatar.add(hip);
    legs.push({ hip, knee });
  }
  scene.add(avatar);

  const pose = (phase, time = 0) => {
    if (phase === 'sitting') {
      avatar.position.y = 0;
      arms.forEach((arm) => { arm.rotation.x = 0.58; });
      legs.forEach(({ hip, knee }) => {
        hip.rotation.x = 1.05;
        knee.rotation.x = -1.05;
      });
      return;
    }
    const step = Math.sin(time * 9) * 0.42;
    avatar.position.y = Math.abs(Math.sin(time * 9)) * 0.035;
    arms.forEach((arm, index) => { arm.rotation.x = (index === 0 ? step : -step) * 0.65; });
    legs.forEach(({ hip, knee }, index) => {
      const swing = index === 0 ? step : -step;
      hip.rotation.x = swing;
      knee.rotation.x = Math.max(0, -swing) * 0.85;
    });
  };
  return { avatar, pose };
}

function routeTo(avatar, seat) {
  const start = avatar.visible ? avatar.position.clone().setY(0) : new THREE.Vector3(AISLE_X, 0, ENTRANCE_Z);
  const path = [start];
  if (avatar.visible && Math.abs(start.x - AISLE_X) > 0.05) {
    path.push(new THREE.Vector3(start.x, 0, start.z + 0.55), new THREE.Vector3(AISLE_X, 0, start.z + 0.55));
  }
  path.push(new THREE.Vector3(AISLE_X, 0, seat.z + 0.55), new THREE.Vector3(seat.x, 0, seat.z + 0.55), seat);
  return path.filter((point, index) => index === 0 || point.distanceTo(path[index - 1]) > 0.01);
}

export function createAvatar(scene, render) {
  const { avatar, pose } = buildBody(scene);
  let frame = null;

  const seatOf = ({ x, z }) => new THREE.Vector3(x, 0, z + 0.45);

  const sitAt = (desk) => {
    avatar.position.copy(seatOf(desk));
    pose('sitting');
    avatar.visible = true;
  };

  const walkTo = (desk, onArrival) => {
    if (frame !== null) cancelAnimationFrame(frame);
    const seat = seatOf(desk);
    const route = routeTo(avatar, seat);
    const lengths = route.slice(1).map((point, index) => point.distanceTo(route[index]));
    const total = lengths.reduce((sum, length) => sum + length, 0);
    const duration = Math.max(2200, (total / 3.8) * 1000);
    const startedAt = performance.now();
    avatar.position.copy(route[0]);
    avatar.visible = true;

    const animate = (now) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      let distance = progress * total;
      let segment = 0;
      while (segment < lengths.length - 1 && distance > lengths[segment]) {
        distance -= lengths[segment];
        segment += 1;
      }
      const from = route[segment];
      const to = route[segment + 1];
      avatar.position.lerpVectors(from, to, Math.min(1, distance / lengths[segment]));
      const direction = to.clone().sub(from);
      avatar.rotation.y = Math.atan2(-direction.x, -direction.z);

      if (progress < 1) {
        pose('walking', now / 1000);
        render();
        frame = requestAnimationFrame(animate);
        return;
      }
      avatar.position.copy(seat);
      avatar.rotation.y = 0;
      pose('sitting');
      render();
      frame = null;
      onArrival?.();
    };
    frame = requestAnimationFrame(animate);
  };

  return {
    sitAt,
    walkTo,
    dispose() {
      if (frame !== null) cancelAnimationFrame(frame);
    }
  };
}
