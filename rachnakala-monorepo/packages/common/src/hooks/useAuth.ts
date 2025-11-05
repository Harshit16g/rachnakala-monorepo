import { useState } from 'react';
import { apiClient } from '../api/client';
import { API_ENDPOINTS } from '../api/constants';
import { User } from '../types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      if (typeof window !== 'undefined') {
        const raw = localStorage.getItem('user');
        return raw ? (JSON.parse(raw) as User) : null;
      }
    } catch (e) {
      return null;
    }
    return null;
  });

  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const res = await apiClient.post(API_ENDPOINTS.auth.login, { email, password });
      const token = res?.data?.token;
      const userData = res?.data?.user;
      if (token) {
        try {
          localStorage.setItem('accessToken', token);
          if (userData) localStorage.setItem('user', JSON.stringify(userData));
        } catch (e) {
          // ignore storage errors
        }
        setUser(userData ?? null);
      }
      return userData ?? null;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
    } catch (e) {}
    setUser(null);
  };

  return {
    user,
    loading,
    login,
    logout,
  } as const;
};

export default useAuth;
