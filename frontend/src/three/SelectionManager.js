import * as THREE from 'three';

export function createSelectionManager(renderer, camera, objects, { onHover, onClick }) {
  const canvas = renderer.domElement;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDown = null;

  const pick = (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(objects, false)[0];
    if (!hit) return null;
    return hit.object.isInstancedMesh ? hit.object.userData.spaceIds[hit.instanceId] : hit.object.userData.spaceId;
  };

  const handleMove = (event) => {
    const id = pick(event);
    canvas.style.cursor = id === null ? 'grab' : 'pointer';
    if (id !== null) onHover(id);
  };
  const handleDown = (event) => { pointerDown = { x: event.clientX, y: event.clientY }; };
  const handleClick = (event) => {
    if (pointerDown && Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) > 5) return;
    const id = pick(event);
    if (id !== null && id !== undefined) onClick(id);
  };

  canvas.addEventListener('pointermove', handleMove);
  canvas.addEventListener('pointerdown', handleDown);
  canvas.addEventListener('click', handleClick);
  return () => {
    canvas.removeEventListener('pointermove', handleMove);
    canvas.removeEventListener('pointerdown', handleDown);
    canvas.removeEventListener('click', handleClick);
  };
}
