import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { forgotPassword, resetPassword } from '../services/authService.js';
import Button from '../components/Button.jsx';

const RESET_KEY = 'cowork-reset-token';
const TITLES = { login: 'Content de vous revoir', forgot: 'Mot de passe oublié', reset: 'Nouveau mot de passe' };
const ACTIONS = { login: 'Se connecter', forgot: 'Envoyer le lien', reset: 'Modifier le mot de passe' };

export default function Login({ onAction, onNotice, onLoggedIn, onRegister }) {
  const { login } = useAuth();
  const [mode, setMode] = useState(() => (sessionStorage.getItem(RESET_KEY) ? 'reset' : 'login'));
  const [form, setForm] = useState({ email: '', password: '' });
  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  const submit = () => onAction(async () => {
    if (mode === 'forgot') {
      const result = await forgotPassword(form.email);
      onNotice(result.resetLink ? `Lien de démo : ${result.resetLink}` : result.message);
    } else if (mode === 'reset') {
      const result = await resetPassword(sessionStorage.getItem(RESET_KEY), form.password);
      sessionStorage.removeItem(RESET_KEY);
      setMode('login');
      onNotice(result.message);
    } else {
      await login(form);
      onLoggedIn();
    }
  });

  return <section className="auth-wrap"><div className="auth-card">
    <p className="eyebrow">BIENVENUE CHEZ VOUS</p><h2>{TITLES[mode]}</h2>
    <p className="muted">Connectez-vous à votre espace de travail.</p>
    {mode !== 'reset' && <label>Email<input type="email" value={form.email} onChange={update('email')} required /></label>}
    {mode !== 'forgot' && <label>{mode === 'reset' ? 'Nouveau mot de passe' : 'Mot de passe'}<input type="password" minLength="8" value={form.password} onChange={update('password')} required /></label>}
    <Button full onClick={submit}>{ACTIONS[mode]}</Button>
    <div className="auth-links">
      {mode === 'login' && <button onClick={() => setMode('forgot')}>Mot de passe oublié ?</button>}
      {mode === 'login' && <button onClick={onRegister}>Créer un compte</button>}
      {mode !== 'login' && <button onClick={() => setMode('login')}>Retour à la connexion</button>}
      {mode === 'forgot' && <button onClick={() => setMode('reset')}>J’ai déjà un lien de réinitialisation</button>}
    </div>
    <p className="demo-hint">Compte de démonstration : admin@coworkspace.fr / Password123!</p>
  </div></section>;
}
