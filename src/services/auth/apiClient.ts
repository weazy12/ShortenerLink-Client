import { API_ROUTES } from '@/const/ApiRoutes';
import axios from 'axios';
import type { RefreshTokenResponse } from '@/types/auth';

const ACCESS_TOKEN_KEY = 'access_token';

let accessToken: string | null = sessionStorage.getItem(ACCESS_TOKEN_KEY);

export const setAccessToken = (token: string | null): void => {
  accessToken = token;
  if (token) {
    sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
  } else {
    sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  }
};

const apiClient = axios.create({
  baseURL: API_ROUTES.BASE,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const isRefreshRequest = original?.url?.includes('/auth/refresh-token');
    if (error.response?.status === 401 && !original._retry && !isRefreshRequest) {
      original._retry = true;
      try {
        const { data } = await apiClient.post<RefreshTokenResponse>('/auth/refresh-token');
        setAccessToken(data.accessToken);
        return apiClient(original);
      } catch {
        setAccessToken(null);
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
