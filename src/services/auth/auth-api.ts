import apiClient, { setAccessToken } from './apiClient';
import type {
  LoginRequest,
  LoginResponse,
  LogoutRequest,
  LogoutResponse,
  RefreshTokenResponse,
  RegisterRequest,
  RegisterResponse,
} from '@/types/auth';

export const authService = {
  
  register: async (data: RegisterRequest) : Promise<RegisterResponse> =>{
    const response = await apiClient.post<RegisterResponse>('/auth/register', data);
    return response.data;
  },

  login: async (data: LoginRequest) : Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/login', data);
    setAccessToken(response.data.accessToken);
    return response.data;
  },

  refreshToken: async () : Promise<RefreshTokenResponse> => {
    const response = await apiClient.post<RefreshTokenResponse>('/auth/refresh-token');
    return response.data;
  },

  logout: async (data: LogoutRequest) : Promise<LogoutResponse> => {
    const response = await apiClient.post<LogoutResponse>('/auth/logout', data);
    setAccessToken(null);
    return response.data;
  },
};

