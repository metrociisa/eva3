import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';
import { authenticate as localAuthenticate } from '../constants/auth';

type LoginResponse = { token: string; user?: any };

export async function login(email: string, password: string): Promise<LoginResponse> {
  try {
    const resp = await api.post('/login', { email, password });
    if (resp.status === 200 && resp.data?.token) {
      await AsyncStorage.setItem('@auth_token', resp.data.token);
      return resp.data as LoginResponse;
    }
    throw new Error(resp.data?.message || 'Login failed');
  } catch (err: any) {
    // If backend unavailable or returns 404/other, allow local simulated login when password === 'password123'
    const status = err?.response?.status;
    if (password === 'password123') {
      try {
        const ok = await localAuthenticate(email, password);
        if (ok) {
          const dummyToken = 'local-token';
          await AsyncStorage.setItem('@auth_token', dummyToken);
          return { token: dummyToken, user: { email: email.trim().toLowerCase() } };
        }
      } catch (e) {
        // fall through to throw original error
      }
    }

    // normalize error
    const message = err?.response?.data?.message || err.message || 'Login failed';
    throw new Error(message);
  }
}

// New: register against backend and persist token if returned
export async function register(email: string, password: string): Promise<LoginResponse> {
  try {
    const resp = await api.post('/register', { email, password });
    if (resp.status === 200 || resp.status === 201) {
      if (resp.data?.token) {
        await AsyncStorage.setItem('@auth_token', resp.data.token);
      }
      return resp.data as LoginResponse;
    }
    throw new Error(resp.data?.message || 'Register failed');
  } catch (err: any) {
    const message = err?.response?.data?.message || err.message || 'Register failed';
    throw new Error(message);
  }
}

export async function logout() {
  try {
    // Optionally notify server: await api.post('/logout');
  } catch (e) {
    // ignore server logout errors
  }
  await AsyncStorage.removeItem('@auth_token');
}

export async function getToken(): Promise<string | null> {
  return AsyncStorage.getItem('@auth_token');
}
