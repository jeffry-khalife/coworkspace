import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { cancelBooking } from '../services/bookingService.js';
import BookingList from '../components/BookingList.jsx';
import Button from '../components/Button.jsx';
import Modal from '../components/Modal.jsx';

export default function Bookings({ bookings, onEdit, onAction, onRefresh }) {
  const { token } = useAuth();
  const [toCancel, setToCancel] = useState(null);
  const now = new Date();
  const upcoming = bookings.filter((booking) => booking.status === 'confirmed' && new Date(booking.ends_at) >= now);
  const past = bookings.filter((booking) => booking.status === 'cancelled' || new Date(booking.ends_at) < now);
  const cancel = () => onAction(async () => { await cancelBooking(token, toCancel.id); await onRefresh(); });

  return <section className="page-section">
    <div className="section-heading"><div><p className="eyebrow">VOTRE ACTIVITÉ</p><h2>Mes réservations</h2></div><Button variant="light" onClick={() => window.print()}>Exporter en PDF</Button></div>
    <BookingList title="À venir" bookings={upcoming} emptyText="Aucune réservation à venir." onEdit={onEdit} onCancel={setToCancel} />
    <BookingList title="Historique" bookings={past} isPast emptyText="Votre historique apparaîtra ici." />
    {toCancel && <Modal title="Annuler la réservation ?" message={`${toCancel.title} · ${toCancel.space_name}`}
      confirmLabel="Annuler la réservation" onConfirm={cancel} onClose={() => setToCancel(null)} />}
  </section>;
}
