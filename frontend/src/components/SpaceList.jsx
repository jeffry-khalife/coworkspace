export default function SpaceList({ spaces, selectedId, onSelect }) {
  return (
    <div className="space-list">{spaces.map((space) => (
      <button key={space.id} className={`space-card ${Number(selectedId) === space.id ? 'space-card-selected' : ''}`} onClick={() => onSelect(space.id)}>
        <span className={`space-dot ${space.occupied ? 'dot-busy' : ''}`}></span>
        <span><b>{space.name}</b><small>{space.type === 'room' ? 'Salle' : 'Poste'} · {space.capacity} place{space.capacity > 1 ? 's' : ''}</small></span>
        <span className="card-arrow">↗</span>
      </button>
    ))}</div>
  );
}
