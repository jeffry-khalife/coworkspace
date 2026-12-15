import { useAuth } from '../contexts/AuthContext.jsx';
import Button from './Button.jsx';

export default function Sidebar({ space, onBook, onLogin }) {
  const { user } = useAuth();
  if (!space) return <div className="space-detail"><p>Aucun espace trouvé avec ces filtres.</p></div>;
  return (
    <div className="space-detail">
      <div className="detail-top">
        <span className={`pill ${space.occupied ? 'pill-busy' : 'pill-free'}`}>{space.occupied ? 'Occupé maintenant' : 'Disponible'}</span>
        <span className="detail-id">#{String(space.id).padStart(2, '0')}</span>
      </div>
      <h3>{space.name}</h3>
      <p className="muted">{space.type === 'room' ? 'Salle de réunion' : 'Poste en open space'} · {space.capacity} {space.capacity === 1 ? 'place' : 'places'}</p>
      <div className="equipment">{space.equipment.length ? space.equipment.map((item) => <span key={item}>{item}</span>) : <span>Équipement standard</span>}</div>
      {user
        ? <Button full onClick={onBook}>Réserver cet espace <span>→</span></Button>
        : <Button full onClick={onLogin}>Connectez-vous pour réserver</Button>}
    </div>
  );
}
