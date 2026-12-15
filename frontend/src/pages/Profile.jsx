import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { updateProfile } from '../services/userService.js';
import Button from '../components/Button.jsx';

export default function Profile({ onAction, onNotice }) {
  const { token, user, setUser } = useAuth();
  const [form, setForm] = useState({ firstName: user.firstName, lastName: user.lastName, phone: user.phone, avatarUrl: user.avatarUrl });
  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    onAction(async () => {
      setUser(await updateProfile(token, form));
      onNotice('Profil modifié.');
    });
  };

  return <section className="page-section booking-page">
    <p className="eyebrow">VOTRE COMPTE</p><h2>Mon profil</h2>
    <p className="muted">{user.email}</p>
    <form className="booking-form" onSubmit={submit}>
      <div className="form-row"><label>Prénom<input value={form.firstName} onChange={update('firstName')} required /></label><label>Nom<input value={form.lastName} onChange={update('lastName')} required /></label></div>
      <label>Téléphone<input value={form.phone} onChange={update('phone')} /></label>
      <label>Photo (URL)<input type="url" value={form.avatarUrl} onChange={update('avatarUrl')} placeholder="https://..." /></label>
      <Button>Enregistrer mon profil</Button>
    </form>
  </section>;
}
