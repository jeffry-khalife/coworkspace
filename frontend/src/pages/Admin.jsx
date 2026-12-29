import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import { deleteUser, getSummary, getUsers, setUserActive } from '../services/adminService.js';
import { createSpace, deactivateSpace, getSpaces, updateSpace } from '../services/spaceService.js';
import Dashboard from '../components/Dashboard.jsx';
import MemberList from '../components/MemberList.jsx';
import SpaceForm from '../components/SpaceForm.jsx';
import Modal from '../components/Modal.jsx';

export default function Admin({ onAction }) {
  const { token } = useAuth();
  const [summary, setSummary] = useState(null);
  const [members, setMembers] = useState([]);
  const [spaces, setSpaces] = useState([]);
  const [editing, setEditing] = useState(null);
  const [formVersion, setFormVersion] = useState(0);
  const [toDeactivate, setToDeactivate] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [loadError, setLoadError] = useState('');

  const refresh = useCallback(async () => {
    setLoadError('');
    const [stats, users, list] = await Promise.all([getSummary(token), getUsers(token), getSpaces()]);
    setSummary(stats);
    setMembers(users);
    setSpaces(list);
  }, [token]);
  useEffect(() => { refresh().catch((e) => setLoadError(e.message)); }, [refresh]);

  const run = (action) => onAction(async () => { await action(); await refresh(); });
  const closeForm = () => { setEditing(null); setFormVersion((version) => version + 1); };
  const saveSpace = (data) => run(async () => {
    await (editing ? updateSpace(token, editing.id, data) : createSpace(token, data));
    closeForm();
  });

  return <section className="page-section"><div className="section-heading"><div><p className="eyebrow">ESPACE ADMIN</p><h2>Tableau de bord</h2></div></div>
    {loadError && <p className="alert">{loadError}</p>}
    <Dashboard summary={summary} />
    <MemberList members={members}
      onToggle={(member) => run(() => setUserActive(token, member.id, !member.active))}
      onDelete={setToDelete} />
    <SpaceForm key={editing ? `edit-${editing.id}` : `new-${formVersion}`} space={editing} onSave={saveSpace} onCancel={closeForm} />
    <h3 className="list-title">Espaces disponibles</h3><div className="booking-list">{spaces.map((space) => <div className="member-row" key={space.id}><b>{space.name} <span className="muted">· {space.type === 'room' ? 'Salle' : 'Poste'} · {space.capacity} place(s)</span></b>
      <button className="row-link" onClick={() => setEditing(space)}>Modifier</button>
      <button className="row-link" onClick={() => setToDeactivate(space)}>Désactiver</button></div>)}</div>
    {toDeactivate && <Modal title="Désactiver cet espace ?" message={`${toDeactivate.name} ne sera plus réservable.`}
      confirmLabel="Désactiver" onConfirm={() => run(() => deactivateSpace(token, toDeactivate.id))} onClose={() => setToDeactivate(null)} />}
    {toDelete && <Modal title="Supprimer ce membre ?"
      message={`${toDelete.first_name} ${toDelete.last_name} (${toDelete.email}) sera supprimé définitivement.`}
      confirmLabel="Supprimer" onConfirm={() => run(() => deleteUser(token, toDelete.id))} onClose={() => setToDelete(null)} />}
  </section>;
}
