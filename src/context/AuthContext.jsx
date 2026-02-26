import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const TOKEN_KEY = 'accessToken';
const REFRESH_KEY = 'refreshToken';
const USER_KEY = 'cr_user';

// ✅ FIX: Normalize role so both "VENDOR" and "ROLE_VENDOR" from the DB
//   both map to the same "ROLE_VENDOR" string the frontend checks against.
const normalizeRole = (role) => {
  if (!role) return 'ROLE_CUSTOMER';
  const r = String(role).toUpperCase().trim();
  return r.startsWith('ROLE_') ? r : `ROLE_${r}`;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(USER_KEY);
      const token = localStorage.getItem(TOKEN_KEY);
      if (storedUser && token) {
        const parsed = JSON.parse(storedUser);
        // Re-normalize on restore in case old sessions have bad role format
        parsed.role = normalizeRole(parsed.role);
        setUser(parsed);
      }
    } catch {
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(TOKEN_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (userData, accessToken, refreshToken) => {
    // ✅ FIX: Always normalize role before storing so it's consistent everywhere
    const normalized = { ...userData, role: normalizeRole(userData.role) };
    localStorage.setItem(TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_KEY, refreshToken || '');
    localStorage.setItem(USER_KEY, JSON.stringify(normalized));
    setUser(normalized);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  };

  const isAdmin = () => user?.role === 'ROLE_ADMIN';
  const isVendor = () => user?.role === 'ROLE_VENDOR';
  const isCustomer = () => user?.role === 'ROLE_CUSTOMER';
  const isDriver = () => user?.role === 'ROLE_DRIVER';

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAdmin, isVendor, isCustomer, isDriver }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);