export default function Alert({ type = 'notice', message, onClose }) {
  if (!message) return null;
  return <div className={type}>{message}<button onClick={onClose}>×</button></div>;
}
