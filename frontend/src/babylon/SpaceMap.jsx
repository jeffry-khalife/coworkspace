import { useEffect, useRef, useState } from 'react';
import '@babylonjs/core/Culling/ray.js';
import { ArcRotateCamera } from '@babylonjs/core/Cameras/arcRotateCamera.js';
import { Color3, Color4 } from '@babylonjs/core/Maths/math.color.js';
import { Engine } from '@babylonjs/core/Engines/engine.js';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight.js';
import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder.js';
import { PointerEventTypes } from '@babylonjs/core/Events/pointerEvents.js';
import { TransformNode } from '@babylonjs/core/Meshes/transformNode.js';
import { Scene } from '@babylonjs/core/scene.js';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial.js';
import { Vector3 } from '@babylonjs/core/Maths/math.vector.js';

function getSpaceColor(space, selectedId) {
  if (Number(space.id) === Number(selectedId)) return '#536fcb';
  return space.occupied ? '#d78368' : '#a9cbb9';
}

function makeMaterial(scene, name, color) {
  const material = new StandardMaterial(name, scene);
  material.diffuseColor = Color3.FromHexString(color);
  return material;
}

function makeBox(scene, name, size, position, material) {
  const box = MeshBuilder.CreateBox(name, {
    width: size[0],
    height: size[1],
    depth: size[2]
  }, scene);
  box.position.set(position[0], position[1], position[2]);
  box.material = material;
  return box;
}

function makeAvatar(scene) {
  const root = new TransformNode('person', scene);
  const shirt = makeMaterial(scene, 'person-shirt', '#3f6f9f');
  const skin = makeMaterial(scene, 'person-skin', '#bd8064');
  const trousers = makeMaterial(scene, 'person-trousers', '#344052');
  const hair = makeMaterial(scene, 'person-hair', '#3b302b');
  const shoes = makeMaterial(scene, 'person-shoes', '#252b33');
  const body = MeshBuilder.CreateCapsule('person-body', { height: 0.72, radius: 0.22 }, scene);
  body.position.set(0, 0.99, 0);
  body.material = shirt;
  body.parent = root;
  const neck = MeshBuilder.CreateCylinder('person-neck', { height: 0.13, diameter: 0.11 }, scene);
  neck.position.set(0, 1.41, 0);
  neck.material = skin;
  neck.parent = root;
  const head = MeshBuilder.CreateSphere('person-head', { diameter: 0.32 }, scene);
  head.position.set(0, 1.61, 0);
  head.material = skin;
  head.parent = root;
  const hairCap = MeshBuilder.CreateSphere('person-hair', { diameter: 0.33, arc: 1, slice: 0.52 }, scene);
  hairCap.position.set(0, 1.67, 0);
  hairCap.material = hair;
  hairCap.parent = root;
  const eyes = [-1, 1].map((side) => {
    const eye = MeshBuilder.CreateSphere('person-eye', { diameter: 0.035 }, scene);
    eye.position.set(side * 0.07, 1.63, 0.14);
    eye.material = shoes;
    eye.parent = root;
    return eye;
  });

  const arms = [];
  const legs = [];
  for (const side of [-1, 1]) {
    const shoulder = new TransformNode('person-shoulder', scene);
    shoulder.position.set(side * 0.22, 1.25, 0);
    shoulder.parent = root;
    const arm = MeshBuilder.CreateCapsule('person-arm', { height: 0.48, radius: 0.075 }, scene);
    arm.position.y = -0.24;
    arm.material = shirt;
    arm.parent = shoulder;

    const hip = new TransformNode('person-hip', scene);
    hip.position.set(side * 0.11, 0.7, 0);
    hip.parent = root;
    const leg = MeshBuilder.CreateCapsule('person-leg', { height: 0.52, radius: 0.09 }, scene);
    leg.position.y = -0.26;
    leg.material = trousers;
    leg.parent = hip;
    const shoe = makeBox(scene, 'person-shoe', [0.16, 0.09, 0.28], [0, -0.51, 0.06], shoes);
    shoe.parent = hip;

    arms.push(shoulder);
    legs.push(hip);
  }

  return {
    root,
    walk(time) {
      const step = Math.sin(time * 10) * 0.45;
      arms.forEach((arm, index) => {
        arm.rotation.x = index === 0 ? step : -step;
      });
      legs.forEach((leg, index) => {
        leg.rotation.x = index === 0 ? -step : step;
      });
    },
    stand() {
      body.position.y = 0.99;
      body.rotation.x = 0;
      head.position.y = 1.61;
      arms.forEach((arm) => { arm.rotation.x = 0; });
      legs.forEach((leg) => { leg.rotation.x = 0; });
    },
    sit() {
      body.position.y = 0.91;
      body.rotation.x = -0.12;
      head.position.y = 1.51;
      arms.forEach((arm) => { arm.rotation.x = -0.65; });
      legs.forEach((leg) => { leg.rotation.x = 1.15; });
    }
  };
}

export default function SpaceMap({ spaces, selectedId, reservedSpaceId, onReservationHandled, onSelect }) {
  const canvasRef = useRef(null);
  const onSelectRef = useRef(onSelect);
  const onReservationHandledRef = useRef(onReservationHandled);
  const materialsRef = useRef(new Map());
  const actionsRef = useRef(null);
  const [journey, setJourney] = useState({ status: 'idle', spaceId: null });

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    onReservationHandledRef.current = onReservationHandled;
  }, [onReservationHandled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const engine = new Engine(canvas, true);
    const scene = new Scene(engine);
    scene.clearColor = new Color4(0.92, 0.94, 0.94, 1);

    const camera = new ArcRotateCamera(
      'camera',
      -Math.PI / 2,
      Math.PI / 3,
      21,
      new Vector3(6.5, 0, 6.5),
      scene
    );
    camera.attachControl(canvas, true);
    camera.lowerRadiusLimit = 12;
    camera.upperRadiusLimit = 28;

    new HemisphericLight('light', new Vector3(0, 1, 0), scene);

    const floor = MeshBuilder.CreateGround('floor', { width: 16, height: 13 }, scene);
    floor.position.x = 6.5;
    floor.position.z = 6.5;
    const floorMaterial = new StandardMaterial('floor-material', scene);
    floorMaterial.diffuseColor = Color3.FromHexString('#d8d4c9');
    floor.material = floorMaterial;

    const aisle = MeshBuilder.CreateGround('aisle', { width: 1.1, height: 12.2 }, scene);
    aisle.position.set(9.2, 0.02, 6.5);
    aisle.material = makeMaterial(scene, 'aisle-material', '#c9d4cd');

    const metal = makeMaterial(scene, 'metal', '#59636a');
    const screen = makeMaterial(scene, 'screen', '#263440');
    const screenLight = makeMaterial(scene, 'screen-light', '#8eb8c2');
    const chair = makeMaterial(scene, 'chair', '#435568');
    const wall = makeMaterial(scene, 'room-wall', '#e5e0d7');
    const roomTable = makeMaterial(scene, 'room-table', '#9a6849');
    const materials = new Map();
    const positions = new Map();
    let deskIndex = 0;
    let roomIndex = 0;

    spaces.forEach((space) => {
      const isDesk = space.type === 'desk';
      const index = isDesk ? deskIndex++ : roomIndex++;
      const x = isDesk ? 0.5 + (index % 5) * 1.5 : 11.5;
      const z = isDesk ? 0.7 + Math.floor(index / 5) * 1.25 : 1.6 + index * 3;
      const material = makeMaterial(scene, `material-${space.id}`, getSpaceColor(space, selectedId));
      materials.set(space.id, material);
      positions.set(space.id, { x, z });

      let selectableParts;
      if (isDesk) {
        const top = makeBox(scene, `desk-${space.id}`, [0.9, 0.08, 0.65], [x, 0.76, z], material);
        const legs = [];
        for (const dx of [-0.35, 0.35]) {
          for (const dz of [-0.23, 0.23]) {
            legs.push(makeBox(scene, 'desk-leg', [0.05, 0.72, 0.05], [x + dx, 0.36, z + dz], metal));
          }
        }
        const monitor = makeBox(scene, 'monitor', [0.4, 0.27, 0.05], [x, 0.98, z - 0.19], screen);
        const monitorScreen = makeBox(scene, 'monitor-screen', [0.35, 0.21, 0.02], [x, 0.99, z - 0.15], screenLight);
        const keyboard = makeBox(scene, 'keyboard', [0.32, 0.025, 0.12], [x, 0.82, z + 0.1], metal);
        const seat = makeBox(scene, 'chair-seat', [0.48, 0.08, 0.45], [x, 0.48, z + 0.62], chair);
        const back = makeBox(scene, 'chair-back', [0.48, 0.42, 0.07], [x, 0.73, z + 0.83], chair);
        selectableParts = [top, ...legs, monitor, monitorScreen, keyboard, seat, back];
      } else {
        const roomFloor = makeBox(scene, `room-${space.id}`, [2.4, 0.08, 2.4], [x, 0.05, z], material);
        const backWall = makeBox(scene, 'room-back-wall', [2.4, 1.2, 0.08], [x, 0.64, z - 1.16], wall);
        const leftWall = makeBox(scene, 'room-left-wall', [0.08, 1.2, 2.4], [x - 1.16, 0.64, z], wall);
        const rightWall = makeBox(scene, 'room-right-wall', [0.08, 1.2, 2.4], [x + 1.16, 0.64, z], wall);
        const table = makeBox(scene, 'meeting-table', [1.2, 0.12, 0.7], [x, 0.7, z], roomTable);
        selectableParts = [roomFloor, backWall, leftWall, rightWall, table];
      }

      selectableParts.forEach((part) => {
        part.metadata = { spaceId: space.id };
      });
    });

    materialsRef.current = materials;
    const avatar = makeAvatar(scene);
    avatar.root.position.set(8.6, 0, 12.2);
    avatar.root.setEnabled(true);
    avatar.stand();
    let animationFrame = null;

    const walkToPoint = (target, { sit = false, onArrival = () => {} } = {}) => {
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);
      const start = avatar.root.isEnabled()
        ? avatar.root.position.clone()
        : new Vector3(8.6, 0, 12.2);
      const route = [start];

      if (avatar.root.isEnabled()) {
        route.push(new Vector3(start.x, 0, start.z + 0.5));
      }
      route.push(new Vector3(9.2, 0, start.z + 0.5));
      route.push(new Vector3(9.2, 0, target.z));
      route.push(target);
      avatar.root.setEnabled(true);
      avatar.stand();

      const lengths = route.slice(1).map((point, index) => point.subtract(route[index]).length());
      const totalLength = lengths.reduce((sum, length) => sum + length, 0);
      const duration = Math.max(1500, totalLength / 2.5 * 1000);
      const startedAt = performance.now();

      const move = (now) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        let distance = progress * totalLength;
        let segment = 0;

        while (segment < lengths.length - 1 && distance > lengths[segment]) {
          distance -= lengths[segment];
          segment += 1;
        }

        const from = route[segment];
        const to = route[segment + 1];
        const part = lengths[segment] === 0 ? 1 : Math.min(1, distance / lengths[segment]);
        avatar.root.position.copyFrom(Vector3.Lerp(from, to, part));
        avatar.root.rotation.y = Math.atan2(to.x - from.x, to.z - from.z);
        avatar.walk(now / 1000);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(move);
          return;
        }

        avatar.root.position.copyFrom(target);
        avatar.root.rotation.y = sit ? Math.PI : 0;
        if (sit) avatar.sit();
        animationFrame = null;
        onArrival();
      };

      animationFrame = requestAnimationFrame(move);
    };

    const walkToSpace = (spaceId, onArrival) => {
      const position = positions.get(Number(spaceId));
      if (!position) return;
      walkToPoint(new Vector3(position.x, 0, position.z + 0.62), {
        sit: true,
        onArrival
      });
    };

    actionsRef.current = { walkToSpace };

    const pointerObserver = scene.onPointerObservable.add((pointer) => {
      if (pointer.type !== PointerEventTypes.POINTERPICK) return;
      const pickedMesh = pointer.pickInfo?.pickedMesh;
      const spaceId = pickedMesh?.metadata?.spaceId;
      const space = spaces.find((item) => Number(item.id) === Number(spaceId));

      if (space && pickedMesh?.metadata?.spaceId !== undefined) {
        onSelectRef.current(space.id);
        const destination = positions.get(Number(space.id));
        if (!destination) return;
        const target = space.type === 'desk'
          ? new Vector3(destination.x, 0, destination.z + 0.62)
          : new Vector3(destination.x - 1.4, 0, destination.z);
        setJourney({ status: 'walking', spaceId: space.type === 'desk' ? space.id : null });
        walkToPoint(target, {
          sit: space.type === 'desk',
          onArrival: () => setJourney({
            status: space.type === 'desk' ? 'seated' : 'idle',
            spaceId: space.type === 'desk' ? space.id : null
          })
        });
        return;
      }

      const point = pointer.pickInfo?.pickedPoint;
      if (!point || (pickedMesh !== floor && pickedMesh !== aisle)) return;
      const target = new Vector3(point.x, 0, point.z);
      setJourney({ status: 'walking', spaceId: null });
      walkToPoint(target, {
        onArrival: () => setJourney({ status: 'idle', spaceId: null })
      });
    });

    engine.runRenderLoop(() => scene.render());
    const resize = () => engine.resize();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      scene.onPointerObservable.remove(pointerObserver);
      camera.detachControl();
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);
      actionsRef.current = null;
      engine.stopRenderLoop();
      scene.dispose();
      engine.dispose();
      materialsRef.current.clear();
    };
  }, [spaces]);

  useEffect(() => {
    if (reservedSpaceId === null || reservedSpaceId === undefined) return;
    const space = spaces.find((item) => Number(item.id) === Number(reservedSpaceId));
    if (space?.type !== 'desk') return;

    setJourney({ status: 'walking', spaceId: space.id });
    actionsRef.current?.walkToSpace(space.id, () => {
      setJourney({ status: 'seated', spaceId: space.id });
    });
    onReservationHandledRef.current?.();
  }, [reservedSpaceId, spaces]);

  useEffect(() => {
    spaces.forEach((space) => {
      const material = materialsRef.current.get(space.id);
      if (material) material.diffuseColor = Color3.FromHexString(getSpaceColor(space, selectedId));
    });
  }, [spaces, selectedId]);

  const selectedSpace = spaces.find((space) => Number(space.id) === Number(selectedId));
  const journeySpace = spaces.find((space) => Number(space.id) === journey.spaceId);

  const journeyText = journey.status === 'walking'
    ? `Le personnage se déplace vers ${journeySpace?.name || 'le curseur'}…`
    : journey.status === 'seated'
      ? `Le personnage est assis à ${journeySpace?.name || 'son poste'}`
      : selectedSpace
        ? `${selectedSpace.name} · ${selectedSpace.occupied ? 'Réservé' : 'Disponible'}`
        : 'Cliquez sur un espace pour le sélectionner';

  return (
    <div className="floor-plan">
      <div className="floor-toolbar">
        <div className="floor-legend">
          <span className="legend-free">Disponible</span>
          <span className="legend-busy">Réservé</span>
          <span className="legend-selected">Sélectionné</span>
        </div>
      </div>
      <div className="floor-zone-labels">
        <span><b>POSTES INDIVIDUELS</b></span>
        <span><b>SALLES DE RÉUNION</b></span>
      </div>
      <div className="floor-canvas">
        <canvas ref={canvasRef} aria-label="Plan 3D du coworking" />
      </div>
      <div className="floor-caption">
        <span>{journeyText}</span>
        <span>Cliquez pour déplacer le personnage · glissez pour tourner</span>
      </div>
    </div>
  );
}
