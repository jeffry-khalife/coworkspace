import { useState } from 'react';
import Button from './Button.jsx';

const EMPTY = { name: '', type: 'room', capacity: 4, equipment: '', mapX: 10, mapY: 3 };
const toForm = (space) => ({
  name: space.name, type: space.type, capacity: space.capacity,
  equipment: space.equipment.join(', '), mapX: space.map_x, mapY: space.map_y
});

export default function SpaceForm({ space, onSave, onCancel }) {
  const [form, setForm] = useState(() => (space ? toForm(space) : EMPTY));
  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    onSave({ ...form, capacity: Number(form.capacity), equipment: form.equipment.split(',').map((item) => item.trim()).filter(Boolean) });
  };

  return <>
    <h3 className="list-title">{space ? 'Modifier un espace' : 'Ajouter un espace'}</h3>
    <form className="admin-space-form" onSubmit={submit}>
      <input placeholder="Nom" value={form.name} onChange={update('name')} required />
      <select value={form.type} onChange={update('type')}><option value="room">Salle</option><option value="desk">Poste</option></select>
      <input type="number" min="1" value={form.capacity} onChange={update('capacity')} />
      <input placeholder="Équipements séparés par des virgules" value={form.equipment} onChange={update('equipment')} />
      <label className="coordinate-field">Position X<input type="number" min="0" max="14" value={form.mapX} onChange={update('mapX')} /></label>
      <label className="coordinate-field">Position Y<input type="number" min="0" max="4" value={form.mapY} onChange={update('mapY')} /></label>
      <Button>{space ? 'Enregistrer' : 'Ajouter'}</Button>
      {space && <Button variant="light" type="button" onClick={onCancel}>Annuler</Button>}
    </form>
  </>;
}
