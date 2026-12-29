import Button from './Button.jsx';

export default function MemberList({ members, onToggle, onDelete }) {
  return <>
    <h3 className="list-title">Membres</h3>
    <div className="booking-list">{members.map((member) => (
      <div className="member-row" key={member.id}>
        <div><b>{member.first_name} {member.last_name}</b><span>{member.email} · {member.email_verified ? 'Email vérifié' : 'Email non vérifié'}</span></div>
        <Button variant={member.active ? 'light' : 'primary'} disabled={!member.email_verified} onClick={() => onToggle(member)}>{member.active ? 'Désactiver' : 'Valider'}</Button>
        <Button variant="danger" onClick={() => onDelete(member)}>Supprimer</Button>
      </div>
    ))}</div>
  </>;
}
