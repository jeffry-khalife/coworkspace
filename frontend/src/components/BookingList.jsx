const dateLabel = (value) => new Date(value).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });

export default function BookingList({ title, bookings, isPast = false, emptyText, onEdit, onCancel }) {
  return <>
    <h3 className="list-title">{title}</h3>
    <div className="booking-list">{bookings.length ? bookings.map((booking) => (
      <article className="booking-row" key={booking.id}>
        <div className="booking-date"><b>{new Date(booking.starts_at).getDate()}</b><span>{new Date(booking.starts_at).toLocaleDateString('fr-FR', { month: 'short' })}</span></div>
        <div className="booking-info"><b>{booking.title}</b><span>{booking.space_name} · {dateLabel(booking.starts_at)}</span></div>
        <span className={`pill ${booking.status === 'cancelled' ? 'pill-cancelled' : 'pill-free'}`}>{booking.status === 'cancelled' ? 'Annulée' : isPast ? 'Terminée' : 'Confirmée'}</span>
        {!isPast && <div className="row-actions"><button onClick={() => onEdit(booking)}>Modifier</button><button onClick={() => onCancel(booking)}>Annuler</button></div>}
      </article>
    )) : <p className="empty-state">{emptyText}</p>}</div>
  </>;
}
