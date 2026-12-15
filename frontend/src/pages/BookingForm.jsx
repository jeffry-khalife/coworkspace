import { useState } from 'react';
import Button from '../components/Button.jsx';

const inputTime = (date, hour) => {
  const value = new Date(date);
  value.setHours(hour, 0, 0, 0);
  const pad = (number) => String(number).padStart(2, '0');
  return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}T${pad(value.getHours())}:00`;
};

export default function BookingForm({ spaces, selectedId, booking, onSave, onCancel }) {
  const tomorrow = new Date(Date.now() + 86400000);
  const [form, setForm] = useState(() => ({
    spaceId: booking?.space_id || selectedId || spaces[0]?.id || '',
    title: booking?.title || '',
    startsAt: booking ? inputTime(booking.starts_at, new Date(booking.starts_at).getHours()) : inputTime(tomorrow, 9),
    endsAt: booking ? inputTime(booking.ends_at, new Date(booking.ends_at).getHours()) : inputTime(tomorrow, 17),
    isPrivate: booking?.is_private || false,
    repeatWeeks: '1'
  }));
  const update = (key) => (event) => setForm({ ...form, [key]: event.target.type === 'checkbox' ? event.target.checked : event.target.value });
  const submit = (event) => {
    event.preventDefault();
    onSave({
      spaceId: Number(form.spaceId),
      title: form.title,
      startsAt: new Date(form.startsAt).toISOString(),
      endsAt: new Date(form.endsAt).toISOString(),
      isPrivate: form.isPrivate,
      repeatWeeks: Number(form.repeatWeeks)
    });
  };

  return <section className="page-section booking-page"><div><p className="eyebrow">RÉSERVATION</p><h2>{booking ? 'Modifier ma réservation' : 'Réserver un espace'}</h2>
    <p className="muted">Les créneaux sont contrôlés pour éviter les doubles réservations.</p></div>
    <form className="booking-form" onSubmit={submit}>
      <label>Espace<select value={form.spaceId} onChange={update('spaceId')} required>{spaces.map((space) => <option key={space.id} value={space.id}>{space.name} · {space.capacity} place(s)</option>)}</select></label>
      <label>Objet<input value={form.title} onChange={update('title')} placeholder="Ex. Travail sur le projet" required maxLength="120" /></label>
      <div className="form-row"><label>Début<input type="datetime-local" value={form.startsAt} onChange={update('startsAt')} required /></label><label>Fin<input type="datetime-local" value={form.endsAt} onChange={update('endsAt')} required /></label></div>
      {!booking && <label>Répéter chaque semaine<select value={form.repeatWeeks} onChange={update('repeatWeeks')}><option value="1">Une fois</option><option value="2">2 semaines</option><option value="4">4 semaines</option></select></label>}
      <label className="check-label"><input type="checkbox" checked={form.isPrivate} onChange={update('isPrivate')} /> Événement privé</label>
      <div className="form-actions"><Button variant="light" type="button" onClick={onCancel}>Annuler</Button><Button type="submit">{booking ? 'Enregistrer' : 'Confirmer la réservation'}</Button></div>
    </form>
  </section>;
}
