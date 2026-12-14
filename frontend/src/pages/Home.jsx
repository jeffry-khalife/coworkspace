import { useAuth } from '../contexts/AuthContext.jsx';
import Button from '../components/Button.jsx';

export default function Home({ onStart }) {
  const { user } = useAuth();
  return (
    <div className="hero">
      <div><p className="eyebrow">VOTRE ESPACE DE TRAVAIL</p><h1>Un bon endroit<br />pour faire avancer vos idées.</h1>
        <p>Choisissez votre espace, vérifiez les disponibilités et réservez en quelques clics.</p>
        {!user && <Button onClick={onStart}>Créer mon compte <span>→</span></Button>}</div>
      <div className="hero-art"><div className="sun"></div><div className="art-building"><span></span><span></span><span></span></div><div className="plant">✳</div></div>
    </div>
  );
}
