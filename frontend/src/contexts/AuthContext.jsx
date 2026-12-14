import { createContext, useContext, useEffect, useState } from 'react';
import { getMe, login as loginRequest } from '../services/authService.js';

const AuthContext = createContext(null);
const TOKEN_KEY = 'cowork-token';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [user, setUser] = useState(null);

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setUser(null);
  };

  const login = async (credentials) => {
    const data = await loginRequest(credentials);
    localStorage.setItem(TOKEN_KEY, data.token);
    setToken(data.token);
    setUser(data.user);
  };

  useEffect(() => {
    if (token) getMe(token).then(setUser).catch(logout);
  }, [token]);

  return <AuthContext.Provider value={{ token, user, setUser, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
