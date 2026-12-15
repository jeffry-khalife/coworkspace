export default function Dashboard({ summary }) {
  const stats = [
    ['Réservations aujourd’hui', summary?.today ?? '—'],
    ['Réservations cette semaine', summary?.week ?? '—'],
    ['Espaces actifs', summary?.spaces ?? '—'],
    ['Occupation hebdomadaire', `${summary?.occupancy ?? '—'}%`]
  ];
  return <div className="stats-grid">{stats.map(([label, value]) => <div className="stat-card" key={label}><span>{label}</span><b>{value}</b></div>)}</div>;
}
