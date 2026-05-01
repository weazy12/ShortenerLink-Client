import { useState, type ReactNode } from 'react';
import { AuthContext, type AuthUser } from './AuthContext';
import authService from '@/services/auth/authService';
import Cookies from 'js-cookie';
import { getUserNameFromToken } from '@/utils/functions/decode-jwt';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const storedToken = Cookies.get('ACCESS_TOKEN');

  const buildUser = (token: string): AuthUser => ({
    accessToken: token,
    userName: getUserNameFromToken(token),
  });

  const [user, setUser] = useState<AuthUser | null>(
    storedToken ? buildUser(storedToken) : null
  );

  const login = async (email: string, password: string) => {
    const response = await authService.login({ email, password });
    const { accessToken } = response.data;
    Cookies.set('ACCESS_TOKEN', accessToken, { secure: true, sameSite: 'strict' });
    setUser(buildUser(accessToken));
  };

  const register = async (firstName: string, lastName: string, email: string, password: string) => {
    await authService.register({ firstName, lastName, email, password });
  };

  const logout = async () => {
    const refreshToken = Cookies.get('REFRESH_TOKEN') ?? '';
    try {
      await authService.logout({ refreshToken });
    } catch {
      // ignore errors — always clear local state
    }
    Cookies.remove('ACCESS_TOKEN');
    Cookies.remove('REFRESH_TOKEN');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
