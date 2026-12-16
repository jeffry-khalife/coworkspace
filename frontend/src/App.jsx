import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from './contexts/AuthContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Alert from './components/Alert.jsx';
import BookingForm from './pages/BookingForm.jsx';
import Home from './pages/Home.jsx';
import Spaces from './pages/Spaces.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Calendar from './pages/Calendar.jsx';
import Bookings from './pages/Bookings.jsx';
import Admin from './pages/Admin.jsx';
import Profile from './pages/Profile.jsx';
import { verifyEmail } from './services/authService.js';
import { getSpaces } from './services/spaceService.js';
import { createBooking, getBookings, updateBooking } from './services/bookingService.js';

export default function App() {
  const { token } = useAuth();
  const [view, setView] = useState('espaces');
  const [spaces, setSpaces] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [reservedSpaceId, setReservedSpaceId] = useState(null);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ type: '', equipment: '', capacity: '' });
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [editBooking, setEditBooking] = useState(null);

  const query = search.trim().toLowerCase();
  const visibleSpaces = useMemo(() => spaces.filter((space) =>
    `${space.name} ${space.type} ${space.equipment.join(' ')}`.toLowerCase().includes(query)), [spaces, query]);
  const visibleBookings = bookings.filter((booking) => `${booking.title} ${booking.space_name}`.toLowerCase().includes(query));

  const loadData = useCallback(async () => {
    try {
      const [spaceData, bookingData] = await Promise.all([getSpaces(filters), token ? getBookings(token) : []]);
      setSpaces(spaceData);
      setBookings(bookingData);
    } catch (e) { setError(e.message); }
  }, [filters, token]);
  useEffect(() => { loadData(); }, [loadData]);

  useEffect(() => {
    if (visibleSpaces.length && !visibleSpaces.some((space) => space.id === Number(selectedId))) {
      setSelectedId(visibleSpaces[0].id);
    }
  }, [visibleSpaces, selectedId]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('verify')) {
      verifyEmail(params.get('verify')).then((result) => setNotice(result.message)).catch((e) => setError(e.message));
    }
    if (params.get('reset')) {
      sessionStorage.setItem('cowork-reset-token', params.get('reset'));
      setView('connexion');
      setNotice('Lien de réinitialisation détecté : entrez votre nouveau mot de passe.');
    }
    if (params.has('verify') || params.has('reset')) window.history.replaceState({}, '', '/');
  }, []);

  const act = async (callback) => {
    setError('');
    setNotice('');
    try { await callback(); } catch (e) { setError(e.message); }
  };

  const saveBooking = (data) => act(async () => {
    if (editBooking) await updateBooking(token, editBooking.id, data);
    else {
      await createBooking(token, data);
      setSelectedId(data.spaceId);
      const reservedSpace = spaces.find((space) => Number(space.id) === data.spaceId);
      setReservedSpaceId(reservedSpace?.type === 'desk' ? data.spaceId : null);
    }
    setNotice(editBooking ? 'Réservation modifiée.' : 'Réservation créée.');
    setEditBooking(null);
    await loadData();
    if (!editBooking) setView('espaces');
  });

  const book = (booking = null) => {
    setEditBooking(booking);
    if (booking) setSelectedId(booking.space_id);
    setView('nouvelle-reservation');
  };

  return (
    <div className="app-shell">
      <Navbar view={view} onNavigate={setView} search={search} onSearch={setSearch} />
      <main>
        <Alert type="notice" message={notice} onClose={() => setNotice('')} />
        <Alert type="alert" message={error} onClose={() => setError('')} />
        {view === 'connexion' && <Login onAction={act} onNotice={setNotice} onLoggedIn={() => setView('espaces')} onRegister={() => setView('inscription')} />}
        {view === 'inscription' && <Register onAction={act} onNotice={setNotice} onLogin={() => setView('connexion')} />}
        {view === 'espaces' && <section>
          <Home onStart={() => setView('inscription')} />
          <Spaces count={spaces.length} spaces={visibleSpaces} filters={filters} onFiltersChange={setFilters}
            selectedId={selectedId} reservedSpaceId={reservedSpaceId}
            onReservationHandled={() => setReservedSpaceId(null)}
            onSelect={setSelectedId} onBook={() => book()} onLogin={() => setView('connexion')} />
        </section>}
        <ProtectedRoute>
          {view === 'nouvelle-reservation' && <BookingForm key={editBooking?.id ?? 'new'} spaces={spaces} selectedId={selectedId} booking={editBooking}
            onCancel={() => { setEditBooking(null); setView('espaces'); }} onSave={saveBooking} />}
          {view === 'planning' && <Calendar onError={setError} />}
          {view === 'mes-reservations' && <Bookings bookings={visibleBookings} onEdit={book} onAction={act} onRefresh={loadData} />}
          {view === 'profil' && <Profile onAction={act} onNotice={setNotice} />}
        </ProtectedRoute>
        <ProtectedRoute adminOnly>
          {view === 'admin' && <Admin onAction={act} />}
        </ProtectedRoute>
      </main>
      <Footer />
    </div>
  );
}
