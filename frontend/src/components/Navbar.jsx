import { useAuth } from '../contexts/AuthContext.jsx';
import Button from './Button.jsx';

export default function Navbar({ view, onNavigate, search, onSearch }) {
  const { user, logout } = useAuth();
  const link = (target, label) => (
    <button className={view === target ? 'nav-active' : ''} onClick={() => onNavigate(target)}>{label}</button>
  );
  return (
    <header className="topbar">
      <a className="brand" href="#" onClick={() => onNavigate('espaces')}><span className="brand-icon">⌂</span> CoWork<span>'</span>Space</a>
      <nav>
        {link('espaces', 'Espaces')}
        {user && link('planning', 'Planning')}
        {user && link('mes-reservations', 'Mes réservations')}
        {user?.role === 'admin' && link('admin', 'Administration')}
      </nav>
      <input className="global-search" aria-label="Recherche globale" placeholder="Rechercher..." value={search} onChange={(e) => onSearch(e.target.value)} />
      <div className="account">
        {user ? <>
          <button className="profile-link" onClick={() => onNavigate('profil')}>{user.avatarUrl ? <img src={user.avatarUrl} alt="" /> : '◉'} {user.firstName}</button>
          <Button variant="light" onClick={() => { logout(); onNavigate('espaces'); }}>Déconnexion</Button>
        </> : <Button onClick={() => onNavigate('connexion')}>Se connecter</Button>}
      </div>
    </header>
  );
}
