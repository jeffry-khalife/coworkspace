export default function SpaceFilters({ filters, onChange }) {
  const set = (key) => (event) => onChange({ ...filters, [key]: event.target.value });
  return (
    <div className="filters">
      <label>Type<select value={filters.type} onChange={set('type')}><option value="">Tous les types</option><option value="desk">Poste de travail</option><option value="room">Salle de réunion</option></select></label>
      <label>Équipement<select value={filters.equipment} onChange={set('equipment')}><option value="">Tous</option><option>Écran</option><option>Whiteboard</option><option>Vidéoprojecteur</option></select></label>
      <label>Places min.<input type="number" min="1" placeholder="Indifférent" value={filters.capacity} onChange={set('capacity')} /></label>
    </div>
  );
}
