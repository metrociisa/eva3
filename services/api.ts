import axios, { AxiosRequestConfig, AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

export const API_URL =
  (Constants.expoConfig && (Constants.expoConfig.extra as any)?.apiUrl) ||
  process.env.EXPO_PUBLIC_API_URL ||
  'https://basic-hono-api.borisbelmarm.workers.dev';

const api = axios.create({ baseURL: API_URL, timeout: 15000 });

let onUnauthorizedCallback: (() => void) | null = null;
export function setOnUnauthorized(callback: () => void) {
  onUnauthorizedCallback = callback;
}

api.interceptors.request.use(
  async (config: AxiosRequestConfig) => {
    try {
      const token = await AsyncStorage.getItem('@auth_token');
      if (token) {
        config.headers = { ...(config.headers || {}), Authorization: `Bearer ${token}` };
      }
      // Ensure we accept JSON by default. Don't set Content-Type here to allow multipart boundaries when uploading files.
      config.headers = { ...(config.headers || {}), Accept: 'application/json' };
    } catch (e) {
      // ignore
    }
    return config;
  },
  (err: any) => Promise.reject(err)
);

api.interceptors.response.use(
  (res: any) => res,
  async (err: AxiosError) => {
    try {
      if (err.response?.status === 401) {
        await AsyncStorage.removeItem('@auth_token');
        if (onUnauthorizedCallback) onUnauthorizedCallback();
      }
    } catch (e) {
      // ignore
    }
    return Promise.reject(err);
  }
);

/**
 * Helper to perform a request and return data, with error normalization.
 * Usage: await apiRequest({ method: 'get', url: '/todos' })
 */
export async function apiRequest<T = any>(config: AxiosRequestConfig): Promise<T> {
  try {
    const res = await api.request<T>(config);
    return res.data;
  } catch (err: any) {
    const error = err as AxiosError;
    const status = error.response?.status;
    const serverMessage = (error.response as any)?.data?.message;
    const message = serverMessage || error.message || 'Request failed';
    const e = new Error(message) as any;
    e.status = status;
    e.original = error;
    throw e;
  }
}

export default api;
