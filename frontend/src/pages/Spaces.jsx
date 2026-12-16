import SpaceMap from '../babylon/SpaceMap.jsx';
import Sidebar from '../components/Sidebar.jsx';
import SpaceFilters from '../components/SpaceFilters.jsx';
import SpaceList from '../components/SpaceList.jsx';

export default function Spaces({
  count, spaces, filters, onFiltersChange, selectedId, reservedSpaceId,
  onReservationHandled, onSelect, onBook, onLogin
}) {
  const selected = spaces.find((space) => space.id === Number(selectedId));
  return <>
    <div className="section-heading"><div><p className="eyebrow">PLAN INTERACTIF</p><h2>Choisissez votre espace</h2></div>
      <span className="space-count">{count} espaces affichés</span></div>
    <SpaceFilters filters={filters} onChange={onFiltersChange} />
    <div className="workspace-grid">
      <SpaceMap
        spaces={spaces}
        selectedId={selectedId}
        reservedSpaceId={reservedSpaceId}
        onReservationHandled={onReservationHandled}
        onSelect={onSelect}
      />
      <Sidebar space={selected} onBook={onBook} onLogin={onLogin} />
    </div>
    <SpaceList spaces={spaces} selectedId={selectedId} onSelect={onSelect} />
  </>;
}
