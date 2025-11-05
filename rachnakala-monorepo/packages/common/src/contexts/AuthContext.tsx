import React, { createContext, useState, useContext, ReactNode } from 'react';
import { User } from '../types';
import { apiClient } from '../api/client';
import { API_ENDPOINTS } from '../api/constants';

interface AuthContextValue {
  user?: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string) => {
    setLoading(true);
    const res = await apiClient.post(API_ENDPOINTS.auth.login, { email, password });
    const token = res?.data?.token;
    const userData = res?.data?.user;
    if (token) {
      try {
        localStorage.setItem('accessToken', token);
        if (userData) {
          localStorage.setItem('user', JSON.stringify(userData));
        }
      } catch (e) {}
      setUser(userData);
    }
    setLoading(false);
  };

  const logout = () => {
    try {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
    } catch (e) {}
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuthContext must be used within AuthProvider');
  return ctx;
};
