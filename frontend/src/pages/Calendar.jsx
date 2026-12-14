import { useEffect, useState } from 'react';
import { getAvailability } from '../services/bookingService.js';

const startOfWeek = (date) => {
  const monday = new Date(date);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  monday.setHours(0, 0, 0, 0);
  return monday;
};
const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export default function Calendar({ onError }) {
  const [week, setWeek] = useState(() => new Date());
  const [availability, setAvailability] = useState([]);

  useEffect(() => {
    const from = startOfWeek(week);
    getAvailability(from, addDays(from, 7)).then(setAvailability).catch((e) => onError(e.message));
  }, [week, onError]);

  const days = Array.from({ length: 7 }, (_, index) => addDays(startOfWeek(week), index));
  return <section className="page-section">
    <div className="section-heading"><div><p className="eyebrow">DISPONIBILITÉS</p><h2>Planning de la semaine</h2></div>
      <div className="week-controls"><button onClick={() => setWeek(addDays(week, -7))}>←</button><span>{week.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</span><button onClick={() => setWeek(addDays(week, 7))}>→</button></div></div>
    <div className="week-grid">{days.map((day) => {
      const items = availability.filter((booking) => new Date(booking.starts_at).toDateString() === day.toDateString());
      return <div className="day-column" key={day.toISOString()}><div className="day-heading">{day.toLocaleDateString('fr-FR', { weekday: 'short' })}<b>{day.getDate()}</b></div>
        {items.length ? items.map((booking) => <div className="calendar-booking" key={booking.id}><b>{booking.space_name}</b><small>{new Date(booking.starts_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} · {booking.title}</small></div>) : <p className="empty-day">Libre</p>}</div>;
    })}</div>
    <p className="muted calendar-note">Seules vos réservations sont affichées. Les créneaux occupés sont vérifiés au moment de la réservation.</p>
  </section>;
}
