import apiClient from './apiClient';
import type {
  LoginRequest,
  LoginResponse,
  LogoutRequest,
  LogoutResponse,
  RefreshTokenResponse,
  RegisterRequest,
  RegisterResponse,
} from '@/types/auth';

const authService = {
  register: (data: RegisterRequest) =>
    apiClient.post<RegisterResponse>('/auth/register', data),

  login: (data: LoginRequest) =>
    apiClient.post<LoginResponse>('/auth/login', data),

  refreshToken: () =>
    apiClient.post<RefreshTokenResponse>('/auth/refresh-token'),

  logout: (data: LogoutRequest) =>
    apiClient.post<LogoutResponse>('/auth/logout', data),
};

export default authService;
