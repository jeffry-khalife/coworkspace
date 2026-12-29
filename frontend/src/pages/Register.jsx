import { useState } from 'react';
import { register } from '../services/authService.js';
import Button from '../components/Button.jsx';

export default function Register({ onAction, onNotice, onLogin }) {
  const [form, setForm] = useState({ email: '', password: '', firstName: '', lastName: '', phone: '' });
  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });
  const submit = () => onAction(async () => {
    const result = await register(form);
    onNotice(`${result.message}${result.verificationLink ? ` Lien de vérification de démo : ${result.verificationLink}` : ''}`);
  });

  return <section className="auth-wrap"><div className="auth-card">
    <p className="eyebrow">BIENVENUE CHEZ VOUS</p><h2>Créer un compte</h2>
    <p className="muted">Inscrivez-vous pour réserver votre espace.</p>
    <div className="form-row"><label>Prénom*<input value={form.firstName} onChange={update('firstName')} required /></label><label>Nom*<input value={form.lastName} onChange={update('lastName')} required /></label></div>
    <label>Email*<input type="email" value={form.email} onChange={update('email')} required /></label>
    <label>Mot de passe*<input type="password" minLength="8" value={form.password} onChange={update('password')} required /></label>
    <label>Téléphone<input value={form.phone} onChange={update('phone')} /></label>
    <Button full onClick={submit}>Créer mon compte</Button>
    <div className="auth-links"><button onClick={onLogin}>Retour à la connexion</button></div>
  </div></section>;
}
