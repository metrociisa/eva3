import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as authService from '../services/auth';

export function useAuth() {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const t = await authService.getToken();
      setToken(t);
      setLoading(false);
    })();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const data = await authService.login(email, password);
    setToken(data.token);
    return data;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setToken(null);
  }, []);

  return { token, loading, login, logout };
}
