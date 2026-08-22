import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('bv_user');
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('bv_token') || '');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Validate stored token against the backend once on load.
    if (!token) {
      setReady(true);
      return;
    }
    api
      .me()
      .then((res) => {
        if (res?.user) {
          setUser(res.user);
          localStorage.setItem('bv_user', JSON.stringify(res.user));
        }
      })
      .catch(() => {
        // token invalid / expired
        logout();
      })
      .finally(() => setReady(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function login(nextToken, nextUser) {
    localStorage.setItem('bv_token', nextToken);
    localStorage.setItem('bv_user', JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
  }

  function updateUser(nextUser) {
    localStorage.setItem('bv_user', JSON.stringify(nextUser));
    setUser(nextUser);
  }

  function logout() {
    localStorage.removeItem('bv_token');
    localStorage.removeItem('bv_user');
    setToken('');
    setUser(null);
  }

  const value = { user, token, isAuthenticated: !!token, ready, login, logout, updateUser };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
