import { useAuth } from '../contexts/AuthContext.jsx';

export default function ProtectedRoute({ adminOnly = false, children }) {
  const { user } = useAuth();
  if (!user || (adminOnly && user.role !== 'admin')) return null;
  return children;
}
