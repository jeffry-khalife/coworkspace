import { useEffect, useRef, useState } from 'react';
import '@babylonjs/core/Culling/ray.js';
import { ArcRotateCamera } from '@babylonjs/core/Cameras/arcRotateCamera.js';
import { Color3, Color4 } from '@babylonjs/core/Maths/math.color.js';
import { DynamicTexture } from '@babylonjs/core/Materials/Textures/dynamicTexture.js';
import { Engine } from '@babylonjs/core/Engines/engine.js';
import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight.js';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight.js';
import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder.js';
import { PointerEventTypes } from '@babylonjs/core/Events/pointerEvents.js';
import { TransformNode } from '@babylonjs/core/Meshes/transformNode.js';
import { Scene } from '@babylonjs/core/scene.js';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial.js';
import { Vector3 } from '@babylonjs/core/Maths/math.vector.js';

const CORRIDOR_Z = 20;
const ENTRANCE = { x: 35.2, z: CORRIDOR_Z };

const ZONE_COLORS = {
  bleue: '#bcd6ef',
  rouge: '#f0c2bb',
  jaune: '#f2e2a6',
  verte: '#cfe6bd'
};

const ZONES = [
  { zone: 'jaune', x0: 0, x1: 9, z0: 13, z1: 34 },
  { zone: 'rouge', x0: 9, x1: 36, z0: 21, z1: 34 },
  { zone: 'bleue', x0: 9, x1: 36, z0: 13, z1: 19 },
  { zone: 'verte', x0: 0, x1: 36, z0: 0, z1: 13 }
];

const PLAN_ROOMS = [
  { zone: 'jaune', number: '14', name: 'Marketing', x0: 0, x1: 9, z0: 29.5, z1: 34 },
  { zone: 'jaune', number: '19', name: 'Direction', x0: 0, x1: 9, z0: 25.5, z1: 29.5 },
  { zone: 'jaune', number: '20', name: 'Direction pédagogique', x0: 0, x1: 9, z0: 13, z1: 19 },
  { zone: 'rouge', number: '21', name: 'Lab cyber et IA', x0: 32, x1: 36, z0: 27.5, z1: 34 },
  { zone: 'rouge', number: '22', name: 'Service informatique', x0: 32, x1: 36, z0: 21, z1: 27.5 },
  { zone: 'bleue', number: '13', name: 'Pédagogie', x0: 18, x1: 22.5, z0: 13, z1: 19 },
  { zone: 'bleue', number: '16', name: 'Finance', x0: 22.5, x1: 27, z0: 13, z1: 19 },
  { zone: 'bleue', number: '17', name: 'RH', x0: 27, x1: 31.5, z0: 13, z1: 19 },
  ...Array.from({ length: 10 }, (_, index) => ({
    zone: 'verte',
    number: String(index + 1),
    name: 'Salle de cours',
    x0: (index % 5) * 7.2,
    x1: (index % 5) * 7.2 + 7.2,
    z0: index < 5 ? 0 : 8,
    z1: index < 5 ? 5 : 13
  }))
];

const MEETING_SLOTS = [
  { zone: 'jaune', number: '15', name: 'Salle de réunion', x0: 0, x1: 9, z0: 21, z1: 25.5, door: 'south' },
  { zone: 'bleue', number: '11', name: 'Salle de cours', x0: 9, x1: 13.5, z0: 13, z1: 19, door: 'north' },
  { zone: 'bleue', number: '12', name: 'Salle de cours', x0: 13.5, x1: 18, z0: 13, z1: 19, door: 'north' },
  { zone: 'bleue', number: '18', name: 'Innovation', x0: 31.5, x1: 36, z0: 13, z1: 19, door: 'north' }
];

const OPEN_SPACES = [
  { name: 'OPEN SPACE CDPI', x0: 9, x1: 23, cols: 5, rows: 6, startX: 11, pitchX: 2.4, pitchZ: 1.9 },
  { name: 'OPEN SPACE STAFF', x0: 23, x1: 32, cols: 4, rows: 5, startX: 24.4, pitchX: 2.1, pitchZ: 2.2 }
];

const DESK_SLOTS = OPEN_SPACES.flatMap((area) => Array.from({ length: area.cols * area.rows }, (_, index) => {
  const x = area.startX + (index % area.cols) * area.pitchX;
  return { x, z: 22.3 + Math.floor(index / area.cols) * area.pitchZ, aisle: x + area.pitchX / 2 };
}));

const OTHER_AREAS = [
  { name: 'ACTIVITÉS EXTRASCOLAIRES', x0: -34, x1: -26, z0: 29, z1: 34 },
  { name: 'RESTAURANT', x0: -22, x1: -15, z0: 29, z1: 34 },
  { name: 'WC', x0: -13, x1: -10, z0: 30, z1: 34 },
  { name: 'SALLE PLAZA', x0: -34, x1: -25, z0: 15, z1: 28 },
  { name: "L'ATELIER", x0: -25, x1: -16, z0: 18, z1: 28 },
  { name: 'SALLE DES SUCRES', x0: -16, x1: 0, z0: 16, z1: 29 },
  { name: 'SALON', x0: -24, x1: -16, z0: 2, z1: 11 },
  { name: 'PETIT SALON', x0: -12, x1: -4, z0: 3, z1: 11 }
];

const STREETS = [
  { name: 'RUE PEYSSONNEL', x0: -37, x1: 42, z0: 34, z1: 37 },
  { name: 'BD DE PARIS', x0: -37, x1: 42, z0: -3, z1: 0 },
  { name: 'RUE URBAIN V', x0: -37, x1: -34, z0: 0, z1: 34, vertical: true },
  { name: 'BD MIRABEAU', x0: 36, x1: 42, z0: 0, z1: 34, vertical: true }
];

const ZONE_LEGEND = [
  { zone: 'bleue', title: 'ZONE BLEUE', items: ['11 et 12 : Salles de cours · réservables', '13 : Pédagogie', '16 : Finance', '17 : RH · Alternance / Handicap', '18 : Innovation · réservable'] },
  { zone: 'rouge', title: 'ZONE ROUGE', items: ['Open space CDPI · postes', 'Open space Staff · postes', '21 : Lab cyber et IA', '22 : Service informatique'] },
  { zone: 'jaune', title: 'ZONE JAUNE', items: ['14 : Marketing / Relations entreprises', '15 : Salle de réunion · réservable', '19 : Direction', '20 : Direction pédagogique'] },
  { zone: 'verte', title: 'ZONE VERTE', items: ['1 à 10 : Salles de cours'] }
];

function getSpaceColor(space, selectedId) {
  if (Number(space.id) === Number(selectedId)) return '#536fcb';
  return space.occupied ? '#d78368' : '#a9cbb9';
}

function makeMaterial(scene, name, color) {
  const material = new StandardMaterial(name, scene);
  material.diffuseColor = Color3.FromHexString(color);
  material.specularColor = Color3.Black();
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

function makeTile(scene, name, area, y, material) {
  const tile = MeshBuilder.CreateGround(name, { width: area.x1 - area.x0, height: area.z1 - area.z0 }, scene);
  tile.position.set((area.x0 + area.x1) / 2, y, (area.z0 + area.z1) / 2);
  tile.material = material;
  return tile;
}

function makeLabel(scene, lines, { x, z, width, depth, y = 0.08, color = '#34465b', rotation = 0 }) {
  const scale = 96;
  const pixelWidth = Math.round(width * scale);
  const pixelHeight = Math.round(depth * scale);
  const texture = new DynamicTexture('label-texture', { width: pixelWidth, height: pixelHeight }, scene, true);
  texture.hasAlpha = true;
  const context = texture.getContext();
  context.clearRect(0, 0, pixelWidth, pixelHeight);
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = color;
  const lineHeight = pixelHeight / lines.length;
  lines.forEach((line, index) => {
    const weight = index === 0 ? 700 : 500;
    let size = lineHeight * (index === 0 ? 0.62 : 0.5);
    context.font = `${weight} ${size}px Arial`;
    const measured = context.measureText(line).width;
    if (measured > pixelWidth * 0.92) {
      size *= (pixelWidth * 0.92) / measured;
      context.font = `${weight} ${size}px Arial`;
    }
    context.fillText(line, pixelWidth / 2, lineHeight * (index + 0.5));
  });
  texture.update();

  const material = new StandardMaterial('label-material', scene);
  material.diffuseTexture = texture;
  material.useAlphaFromDiffuseTexture = true;
  material.disableLighting = true;
  material.emissiveColor = Color3.White();

  const label = MeshBuilder.CreateGround('label', { width, height: depth }, scene);
  label.position.set(x, y, z);
  label.rotation.y = rotation;
  label.material = material;
  label.isPickable = false;
  return label;
}

function makeRoomWalls(scene, area, height, material, door) {
  const width = area.x1 - area.x0;
  const depth = area.z1 - area.z0;
  const cx = (area.x0 + area.x1) / 2;
  const cz = (area.z0 + area.z1) / 2;
  const y = height / 2;
  const walls = [
    makeBox(scene, 'wall', [0.1, height, depth], [area.x0, y, cz], material),
    makeBox(scene, 'wall', [0.1, height, depth], [area.x1, y, cz], material)
  ];
  for (const side of ['north', 'south']) {
    const z = side === 'north' ? area.z1 : area.z0;
    if (side !== door) {
      walls.push(makeBox(scene, 'wall', [width, height, 0.1], [cx, y, z], material));
      continue;
    }
    const segment = (width - 1.6) / 2;
    walls.push(makeBox(scene, 'wall', [segment, height, 0.1], [area.x0 + segment / 2, y, z], material));
    walls.push(makeBox(scene, 'wall', [segment, height, 0.1], [area.x1 - segment / 2, y, z], material));
  }
  return walls;
}

function makeBadgeMaterial(scene, text) {
  const texture = new DynamicTexture('badge-texture', { width: 256, height: 96 }, scene, true);
  texture.hasAlpha = true;
  const context = texture.getContext();
  context.clearRect(0, 0, 256, 96);
  context.fillStyle = '#d1372c';
  context.beginPath();
  context.roundRect(4, 8, 248, 80, 40);
  context.fill();
  context.fillStyle = '#ffffff';
  context.font = '700 44px Arial';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, 128, 50);
  texture.update();
  const material = new StandardMaterial('badge-material', scene);
  material.diffuseTexture = texture;
  material.useAlphaFromDiffuseTexture = true;
  material.disableLighting = true;
  material.emissiveColor = Color3.White();
  material.backFaceCulling = false;
  return material;
}

function makeBadge(scene, material, position, width) {
  const badge = MeshBuilder.CreatePlane('badge', { width, height: width * 0.375 }, scene);
  badge.position.copyFrom(position);
  badge.billboardMode = TransformNode.BILLBOARDMODE_ALL;
  badge.material = material;
  badge.isPickable = false;
  return badge;
}

function makeOccupant(scene, spaceId, x, z, facing) {
  const occupant = makeAvatar(scene, '#8a5a9e');
  occupant.root.position.set(x, 0, z);
  occupant.root.rotation.y = facing;
  occupant.sit();
  occupant.root.getChildMeshes().forEach((mesh) => {
    mesh.metadata = { spaceId };
  });
}

function makeAvatar(scene, shirtColor = '#3f6f9f') {
  const root = new TransformNode('person', scene);
  const shirt = makeMaterial(scene, 'person-shirt', shirtColor);
  const skin = makeMaterial(scene, 'person-skin', '#ffffff');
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
  [-1, 1].forEach((side) => {
    const eye = MeshBuilder.CreateSphere('person-eye', { diameter: 0.035 }, scene);
    eye.position.set(side * 0.07, 1.63, 0.14);
    eye.material = shoes;
    eye.parent = root;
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

function slotIndex(space, fallback, count) {
  const match = String(space.name).match(/(\d+)\s*$/);
  const index = match ? Number(match[1]) - 1 : fallback;
  return ((index % count) + count) % count;
}

function applyView(camera, mode) {
  camera.setTarget(new Vector3(mode === 'plan' ? 2.5 : 18, 0, 17));
  camera.alpha = -Math.PI / 2;
  camera.beta = mode === 'plan' ? 0.01 : 0.8;
  camera.radius = mode === 'plan' ? 66 : 50;
}

export default function SpaceMap({ spaces, selectedId, reservedSpaceId, onReservationHandled, onSelect }) {
  const canvasRef = useRef(null);
  const onSelectRef = useRef(onSelect);
  const onReservationHandledRef = useRef(onReservationHandled);
  const materialsRef = useRef(new Map());
  const actionsRef = useRef(null);
  const viewRef = useRef('3d');
  const [view, setView] = useState('3d');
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

    const camera = new ArcRotateCamera('camera', -Math.PI / 2, 0.01, 66, Vector3.Zero(), scene);
    camera.attachControl(canvas, true);
    camera.lowerRadiusLimit = 10;
    camera.upperRadiusLimit = 95;
    camera.upperBetaLimit = 1.35;
    camera.wheelPrecision = 8;
    applyView(camera, viewRef.current);

    new HemisphericLight('light', new Vector3(0, 1, 0), scene).intensity = 0.7;
    new DirectionalLight('sun', new Vector3(-0.5, -1, 0.7), scene).intensity = 0.55;

    const pavement = makeTile(scene, 'pavement', { x0: -42, x1: 47, z0: -7, z1: 41 }, 0, makeMaterial(scene, 'pavement', '#e4e6e3'));
    pavement.isPickable = false;

    const streetMaterial = makeMaterial(scene, 'street', '#c8ccd0');
    STREETS.forEach((street) => {
      makeTile(scene, 'street', street, 0.02, streetMaterial).isPickable = false;
      const length = street.vertical ? 14 : 16;
      makeLabel(scene, [street.name], {
        x: street.vertical ? (street.x0 > 0 ? 41.2 : (street.x0 + street.x1) / 2) : 2.5,
        z: street.vertical ? 8 : (street.z0 + street.z1) / 2,
        width: length,
        depth: 1.3,
        color: '#5b6672',
        rotation: street.vertical ? Math.PI / 2 : 0
      });
    });

    const otherMaterial = makeMaterial(scene, 'other-area', '#dcd9d2');
    const otherWall = makeMaterial(scene, 'other-wall', '#b9b4aa');
    makeTile(scene, 'other-building', { x0: -34, x1: 0, z0: 0, z1: 34 }, 0.03, makeMaterial(scene, 'other-building', '#ebe8e2')).isPickable = false;
    OTHER_AREAS.forEach((area) => {
      makeTile(scene, 'other-area', area, 0.05, otherMaterial).isPickable = false;
      makeRoomWalls(scene, area, 1.5, otherWall).forEach((wall) => { wall.isPickable = false; });
      makeLabel(scene, [area.name], {
        x: (area.x0 + area.x1) / 2,
        z: (area.z0 + area.z1) / 2,
        width: Math.min(area.x1 - area.x0 - 0.4, 9),
        depth: 1.1,
        color: '#7a828b'
      });
    });

    const walkable = new Set();
    const zoneMaterials = Object.fromEntries(Object.entries(ZONE_COLORS).map(([zone, color]) => [zone, makeMaterial(scene, `zone-${zone}`, color)]));
    const roomMaterials = Object.fromEntries(Object.entries(ZONE_COLORS).map(([zone, color]) => [
      zone,
      makeMaterial(scene, `room-${zone}`, Color3.FromHexString(color).scale(0.92).toHexString())
    ]));

    ZONES.forEach((area) => walkable.add(makeTile(scene, `zone-${area.zone}`, area, 0.04, zoneMaterials[area.zone])));
    const corridor = makeTile(scene, 'corridor', { x0: 0, x1: 36, z0: 19, z1: 21 }, 0.06, makeMaterial(scene, 'corridor', '#f4f1ea'));
    walkable.add(corridor);
    makeLabel(scene, ['COULOIR'], { x: 4.5, z: CORRIDOR_Z, width: 4, depth: 0.9, color: '#8a8f96' });

    const outerWall = makeMaterial(scene, 'outer-wall', '#8f969d');
    [
      [[36, 2, 0.2], [18, 1, 34]],
      [[36, 2, 0.2], [18, 1, 0]],
      [[0.2, 2, 19], [36, 1, 9.5]],
      [[0.2, 2, 13], [36, 1, 27.5]]
    ].forEach(([size, position]) => {
      makeBox(scene, 'outer-wall', size, position, outerWall).isPickable = false;
    });

    const planWall = makeMaterial(scene, 'plan-wall', '#d9d3c7');
    const drawPlanRoom = (room) => {
      walkable.add(makeTile(scene, 'plan-room', room, 0.06, roomMaterials[room.zone]));
      makeRoomWalls(scene, room, 1.6, planWall).forEach((wall) => { wall.isPickable = false; });
      makeLabel(scene, [room.number, room.name], {
        x: (room.x0 + room.x1) / 2,
        z: (room.z0 + room.z1) / 2,
        width: room.x1 - room.x0 - 0.4,
        depth: 1.8
      });
    };
    PLAN_ROOMS.forEach(drawPlanRoom);

    OPEN_SPACES.forEach((area) => {
      makeLabel(scene, [area.name], {
        x: (area.x0 + area.x1) / 2,
        z: 33.4,
        width: area.x1 - area.x0 - 1,
        depth: 0.9,
        color: '#a8473b'
      });
    });

    const metal = makeMaterial(scene, 'metal', '#59636a');
    const screen = makeMaterial(scene, 'screen', '#263440');
    const screenLight = makeMaterial(scene, 'screen-light', '#8eb8c2');
    const chair = makeMaterial(scene, 'chair', '#435568');
    const wall = makeMaterial(scene, 'room-wall', '#e5e0d7');
    const roomTable = makeMaterial(scene, 'room-table', '#9a6849');
    const materials = new Map();
    const positions = new Map();
    const usedSlots = new Set();
    const deskBadge = makeBadgeMaterial(scene, 'OCCUPÉ');
    const roomBadge = makeBadgeMaterial(scene, 'OCCUPÉE');
    let deskIndex = 0;
    let roomIndex = 0;

    spaces.forEach((space) => {
      const isDesk = space.type === 'desk';
      const material = makeMaterial(scene, `material-${space.id}`, getSpaceColor(space, selectedId));
      materials.set(space.id, material);
      let selectableParts;

      if (isDesk) {
        const slot = DESK_SLOTS[slotIndex(space, deskIndex++, DESK_SLOTS.length)];
        const { x, z } = slot;
        positions.set(space.id, space.occupied
          ? { aisle: slot.aisle, point: new Vector3(slot.aisle, 0, z + 0.62), facing: -Math.PI / 2, sit: false }
          : { aisle: slot.aisle, point: new Vector3(x, 0, z + 0.62), facing: Math.PI, sit: true });
        if (space.occupied) {
          makeOccupant(scene, space.id, x, z + 0.62, Math.PI);
          makeBadge(scene, deskBadge, new Vector3(x, 2.7, z + 0.3), 2.1);
        }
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
        const index = slotIndex(space, roomIndex++, MEETING_SLOTS.length);
        const slot = MEETING_SLOTS[index];
        usedSlots.add(index);
        const cx = (slot.x0 + slot.x1) / 2;
        const cz = (slot.z0 + slot.z1) / 2;
        const width = slot.x1 - slot.x0 - 0.3;
        const depth = slot.z1 - slot.z0 - 0.3;
        const toDoor = slot.door === 'north' ? 1 : -1;
        positions.set(space.id, {
          aisle: cx,
          point: new Vector3(cx, 0, cz + toDoor * (depth / 2 - 0.9)),
          facing: slot.door === 'north' ? Math.PI : 0,
          sit: false
        });
        const roomFloor = makeBox(scene, `room-${space.id}`, [width, 0.08, depth], [cx, 0.05, cz], material);
        const walls = makeRoomWalls(scene, slot, 1.6, wall, slot.door);
        const tableWidth = Math.min(2.4, width - 1.6);
        const table = makeBox(scene, 'meeting-table', [tableWidth, 0.12, 1], [cx, 0.7, cz], roomTable);
        const tableFoot = makeBox(scene, 'meeting-table-foot', [0.2, 0.64, 0.2], [cx, 0.32, cz], metal);
        const seats = [-1, 0, 1].flatMap((column) => [-1, 1].map((row) => makeBox(
          scene,
          'meeting-chair',
          [0.45, 0.45, 0.4],
          [cx + column * (tableWidth / 3), 0.25, cz + row * 0.85],
          chair
        )));
        makeLabel(scene, [`${slot.number} · ${space.name}`], {
          x: cx,
          z: cz - toDoor * (depth / 2 - 0.55),
          width: width - 0.4,
          depth: 0.8,
          y: 0.12
        });
        if (space.occupied) {
          makeOccupant(scene, space.id, cx - tableWidth / 3, cz - 0.85, 0);
          makeOccupant(scene, space.id, cx + tableWidth / 3, cz + 0.85, Math.PI);
          makeBadge(scene, roomBadge, new Vector3(cx, 3.2, cz), 3.2);
        }
        selectableParts = [roomFloor, ...walls, table, tableFoot, ...seats];
      }

      selectableParts.forEach((part) => {
        part.metadata = { spaceId: space.id };
      });
    });

    MEETING_SLOTS.forEach((slot, index) => {
      if (!usedSlots.has(index)) drawPlanRoom(slot);
    });

    const pinMaterial = makeMaterial(scene, 'pin', '#d1372c');
    const pinPole = MeshBuilder.CreateCylinder('pin-pole', { height: 1.6, diameter: 0.12 }, scene);
    pinPole.position.set(37.6, 0.8, CORRIDOR_Z);
    pinPole.material = pinMaterial;
    const pinHead = MeshBuilder.CreateSphere('pin-head', { diameter: 0.55 }, scene);
    pinHead.position.set(37.6, 1.75, CORRIDOR_Z);
    pinHead.material = pinMaterial;
    makeLabel(scene, ['VOUS ÊTES ICI'], { x: 40.3, z: CORRIDOR_Z + 1.3, width: 4.6, depth: 0.9, color: '#d1372c' });
    makeLabel(scene, ['ENTRÉE ÉCOLE'], { x: 40.3, z: CORRIDOR_Z - 1.3, width: 4.6, depth: 0.9, color: '#294b96' });

    materialsRef.current = materials;
    const avatar = makeAvatar(scene);
    avatar.root.position.set(ENTRANCE.x, 0, ENTRANCE.z);
    avatar.root.rotation.y = -Math.PI / 2;
    avatar.stand();
    let currentAisle = ENTRANCE.x;
    let animationFrame = null;

    const walkToPoint = (target, targetAisle, { sit = false, facing = 0, onArrival = () => {} } = {}) => {
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);
      const start = avatar.root.position.clone();
      const startAisle = Math.abs(start.z - CORRIDOR_Z) < 0.6 ? start.x : currentAisle;
      currentAisle = targetAisle;
      avatar.stand();

      const route = [
        start,
        new Vector3(startAisle, 0, start.z),
        new Vector3(startAisle, 0, CORRIDOR_Z),
        new Vector3(targetAisle, 0, CORRIDOR_Z),
        new Vector3(targetAisle, 0, target.z),
        target
      ].filter((point, index, points) => index === 0 || Vector3.Distance(point, points[index - 1]) > 0.01);

      const lengths = route.slice(1).map((point, index) => point.subtract(route[index]).length());
      const totalLength = lengths.reduce((sum, length) => sum + length, 0);
      const duration = Math.max(1200, totalLength / 4 * 1000);
      const startedAt = performance.now();

      const finish = () => {
        avatar.root.position.copyFrom(target);
        avatar.root.rotation.y = facing;
        if (sit) avatar.sit();
        else avatar.stand();
        animationFrame = null;
        onArrival();
      };

      if (lengths.length === 0) {
        finish();
        return;
      }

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
        const part = Math.min(1, distance / lengths[segment]);
        avatar.root.position.copyFrom(Vector3.Lerp(from, to, part));
        avatar.root.rotation.y = Math.atan2(to.x - from.x, to.z - from.z);
        avatar.walk(now / 1000);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(move);
          return;
        }
        finish();
      };

      animationFrame = requestAnimationFrame(move);
    };

    const walkToSpace = (spaceId, onArrival) => {
      const position = positions.get(Number(spaceId));
      if (!position) return;
      walkToPoint(position.point, position.aisle, { sit: position.sit, facing: position.facing, onArrival });
    };

    actionsRef.current = {
      walkToSpace,
      setView: (mode) => applyView(camera, mode)
    };

    const pointerObserver = scene.onPointerObservable.add((pointer) => {
      if (pointer.type !== PointerEventTypes.POINTERPICK) return;
      const pickedMesh = pointer.pickInfo?.pickedMesh;
      const spaceId = pickedMesh?.metadata?.spaceId;
      const space = spaces.find((item) => Number(item.id) === Number(spaceId));

      if (space) {
        onSelectRef.current(space.id);
        const seated = positions.get(Number(space.id))?.sit;
        setJourney({ status: 'walking', spaceId: space.id });
        walkToSpace(space.id, () => setJourney({
          status: seated ? 'seated' : 'arrived',
          spaceId: space.id
        }));
        return;
      }

      const point = pointer.pickInfo?.pickedPoint;
      if (!point || !walkable.has(pickedMesh)) return;
      setJourney({ status: 'walking', spaceId: null });
      walkToPoint(new Vector3(point.x, 0, point.z), point.x, {
        facing: avatar.root.rotation.y,
        onArrival: () => setJourney({ status: 'idle', spaceId: null })
      });
    });

    engine.runRenderLoop(() => scene.render());
    const resizeObserver = new ResizeObserver(() => engine.resize());
    resizeObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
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
      setJourney({ status: space.occupied ? 'arrived' : 'seated', spaceId: space.id });
    });
    onReservationHandledRef.current?.();
  }, [reservedSpaceId, spaces]);

  useEffect(() => {
    spaces.forEach((space) => {
      const material = materialsRef.current.get(space.id);
      if (material) material.diffuseColor = Color3.FromHexString(getSpaceColor(space, selectedId));
    });
  }, [spaces, selectedId]);

  const changeView = (mode) => {
    viewRef.current = mode;
    setView(mode);
    actionsRef.current?.setView(mode);
  };

  const selectedSpace = spaces.find((space) => Number(space.id) === Number(selectedId));
  const journeySpace = spaces.find((space) => Number(space.id) === journey.spaceId);

  const journeyText = journey.status === 'walking'
    ? `Le personnage se déplace vers ${journeySpace?.name || 'le curseur'}…`
    : journey.status === 'seated'
      ? `Le personnage est assis à ${journeySpace?.name || 'son poste'}`
      : journey.status === 'arrived'
        ? journeySpace?.occupied
          ? `${journeySpace.name} est occupé en ce moment`
          : `Le personnage est dans ${journeySpace?.name || 'la salle'}`
        : selectedSpace
          ? `${selectedSpace.name} · ${selectedSpace.occupied ? 'Occupé maintenant' : 'Disponible'}`
          : 'Cliquez sur un espace pour le sélectionner';

  return (
    <div className="floor-plan">
      <div className="floor-toolbar">
        <div className="floor-legend">
          <span className="legend-free">Disponible</span>
          <span className="legend-busy">Occupé</span>
          <span className="legend-selected">Sélectionné</span>
        </div>
        <div className="floor-actions">
          <button type="button" className={`floor-action${view === 'plan' ? ' floor-action-primary' : ''}`} onClick={() => changeView('plan')}>Vue plan</button>
          <button type="button" className={`floor-action${view === '3d' ? ' floor-action-primary' : ''}`} onClick={() => changeView('3d')}>Vue 3D</button>
        </div>
      </div>
      <div className="floor-canvas">
        <canvas ref={canvasRef} aria-label="Plan de La Plateforme" />
      </div>
      <div className="floor-caption">
        <span>{journeyText}</span>
        <span>Cliquez pour déplacer le personnage · glissez pour tourner · molette pour zoomer</span>
      </div>
      <div className="plan-zones">
        {ZONE_LEGEND.map((group) => (
          <div key={group.zone} className={`plan-zone zone-${group.zone}`}>
            <h4>{group.title}</h4>
            <ul>
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
