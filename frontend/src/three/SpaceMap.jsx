import { useEffect, useRef, useState } from 'react';
import { createScene, disposeScene, observeResize } from './Scene.js';
import { createCameraController } from './CameraController.js';
import { buildWorkstations } from './Workstation.js';
import { buildMeetingRooms } from './MeetingRoom.js';
import { addOccupants, createAvatar } from './Avatar.js';
import { createSelectionManager } from './SelectionManager.js';

export default function SpaceMap({ spaces, selectedId, onSelect }) {
  const mountRef = useRef(null);
  const [journey, setJourney] = useState({ status: 'idle', spaceId: null });
  const [viewingRoomId, setViewingRoomId] = useState(null);
  const selectRef = useRef(onSelect);
  const selectedRef = useRef(selectedId);
  const viewingRoomRef = useRef(null);
  const journeyRef = useRef(journey);
  const sceneApi = useRef({});

  useEffect(() => { selectRef.current = onSelect; }, [onSelect]);
  useEffect(() => { viewingRoomRef.current = viewingRoomId; }, [viewingRoomId]);
  useEffect(() => { journeyRef.current = journey; }, [journey]);
  useEffect(() => {
    selectedRef.current = selectedId;
    sceneApi.current.refresh?.();
  }, [selectedId]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const { scene, camera, renderer, render } = createScene(mount);
    const cameraController = createCameraController(camera, renderer.domElement, render);
    const deskSpaces = spaces.filter((space) => space.type === 'desk');
    const roomSpaces = spaces.filter((space) => space.type === 'room');
    const workstations = buildWorkstations(scene, deskSpaces, selectedRef.current);
    const rooms = buildMeetingRooms(scene, roomSpaces);
    const walker = createAvatar(scene, render);

    const current = journeyRef.current;
    const seatedId = current.status === 'seated' ? current.spaceId : null;
    if (workstations.positions.has(seatedId)) walker.sitAt(workstations.positions.get(seatedId));
    addOccupants(scene, [
      ...deskSpaces.filter((space) => space.occupied && space.id !== seatedId).map((space) => {
        const { x, z } = workstations.positions.get(space.id);
        return [x, z + 0.42];
      }),
      ...roomSpaces.filter((space) => space.occupied && space.id !== seatedId).map((space) => {
        const { x, z } = rooms.locations.get(space.id);
        return [x - 0.58, z + 0.42];
      })
    ]);

    let activeAvatarSpaceId = current.spaceId;
    const walkToDesk = (spaceId, onArrival) => {
      const desk = deskSpaces.find((space) => space.id === Number(spaceId));
      if (!desk || desk.occupied) return;
      activeAvatarSpaceId = desk.id;
      walker.walkTo(workstations.positions.get(desk.id), onArrival);
    };
    const sitDown = (spaceId) => () => setJourney({ status: 'seated', spaceId });
    if (current.status === 'walking') walkToDesk(current.spaceId, sitDown(current.spaceId));

    const refresh = () => {
      workstations.refresh(selectedRef.current);
      rooms.refresh(selectedRef.current);
      render();
    };
    const enterRoom = (roomId) => {
      const room = rooms.locations.get(Number(roomId));
      if (room) cameraController.focus(room);
    };
    sceneApi.current = { refresh, enterRoom, exitRoom: cameraController.reset, walkToDesk };

    const stopSelection = createSelectionManager(renderer, camera, [...workstations.selectable, ...rooms.selectable], {
      onHover: (id) => {
        const space = spaces.find((item) => item.id === id);
        if (!space) return;
        selectRef.current(id);
        if (space.type === 'desk' && !space.occupied && activeAvatarSpaceId !== space.id) {
          setJourney({ status: 'walking', spaceId: space.id });
          walkToDesk(space.id, sitDown(space.id));
        }
      },
      onClick: (id) => selectRef.current(id)
    });
    const stopResize = observeResize(mount, camera, renderer, render);
    refresh();
    if (viewingRoomRef.current !== null) enterRoom(viewingRoomRef.current);

    return () => {
      stopResize();
      stopSelection();
      cameraController.dispose();
      walker.dispose();
      sceneApi.current = {};
      disposeScene(scene, renderer, mount);
    };
  }, [spaces]);

  const selectedSpace = spaces.find((space) => space.id === Number(selectedId));
  const isSelectedBusy = selectedSpace?.occupied;
  const availableDesk = selectedSpace?.type === 'desk' && !selectedSpace.occupied
    ? selectedSpace
    : spaces.find((space) => space.type === 'desk' && !space.occupied);
  const isViewingRoom = viewingRoomId !== null;
  const showExit = isViewingRoom && (viewingRoomId === selectedSpace?.id || selectedSpace?.type !== 'room');

  const enterSelectedRoom = () => {
    if (selectedSpace?.type !== 'room') return;
    setViewingRoomId(selectedSpace.id);
    sceneApi.current.enterRoom?.(selectedSpace.id);
  };
  const exitRoom = () => {
    setViewingRoomId(null);
    sceneApi.current.exitRoom?.();
  };
  const startJourney = (space) => {
    if (!space || space.occupied || journey.status === 'walking') return;
    exitRoom();
    onSelect(space.id);
    setJourney({ status: 'walking', spaceId: space.id });
    sceneApi.current.walkToDesk?.(space.id, () => setJourney({ status: 'seated', spaceId: space.id }));
  };
  const findFreeSeat = () => {
    if (availableDesk) startJourney(availableDesk);
    else setJourney({ status: 'none', spaceId: null });
  };

  const journeySpace = spaces.find((space) => space.id === journey.spaceId);
  const captions = {
    walking: 'Le personnage cherche une place libre…',
    seated: `Le personnage est assis à ${journeySpace?.name || 'sa place'}`,
    none: 'Aucune place libre pour le moment'
  };
  const captionText = captions[journey.status]
    || (isSelectedBusy ? 'Occupé · une personne est assise' : 'Disponible · choisissez votre place');

  return (
    <div className="floor-plan">
      <div className="floor-toolbar">
        <div className="floor-legend">
          <span className="legend-free">Disponible</span>
          <span className="legend-busy">Réservé</span>
          <span className="legend-selected">Sélectionné</span>
        </div>
        <div className="floor-actions">
          {(selectedSpace?.type === 'room' || isViewingRoom) && (
            <button type="button" className="floor-action" onClick={showExit ? exitRoom : enterSelectedRoom}>
              {showExit ? 'Retour au plan' : isViewingRoom ? 'Visiter cette salle' : 'Entrer dans la salle'}
            </button>
          )}
          {selectedSpace?.type === 'desk' && (
            <button
              type="button"
              className="floor-action"
              onClick={() => startJourney(selectedSpace)}
              disabled={selectedSpace.occupied || journey.status === 'walking'}
            >
              {selectedSpace.occupied
                ? 'Poste déjà occupé'
                : journey.status === 'seated' && journey.spaceId === selectedSpace.id ? 'Personnage assis ici' : 'S’asseoir ici'}
            </button>
          )}
          <button
            type="button"
            className="floor-action floor-action-primary"
            onClick={findFreeSeat}
            disabled={!availableDesk || journey.status === 'walking'}
          >
            {journey.status === 'walking' ? 'Recherche en cours…' : journey.status === 'seated' ? 'Chercher une autre place' : 'Trouver une place libre'}
          </button>
        </div>
      </div>
      <div className="floor-zone-labels">
        <span><b>POSTES INDIVIDUELS</b> · rangées aérées</span>
        <span><b>SALLES DE RÉUNION</b> · cliquez pour sélectionner</span>
      </div>
      <div className="floor-canvas" ref={mountRef} aria-label="Plan 3D interactif du coworking" />
      <div className="floor-caption">
        <span><i className={isSelectedBusy ? 'caption-dot dot-busy' : 'caption-dot'} /> {captionText}</span>
        <span>{isViewingRoom ? 'Vue intérieure · glissez pour tourner' : 'Glisser pour tourner · molette pour zoomer'}</span>
      </div>
    </div>
  );
}
