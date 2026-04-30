import { useState, type ReactNode } from 'react';
import { AuthContext, type AuthUser } from './AuthContext';
import authService from '@/services/auth/authService';
import Cookies from 'js-cookie';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const storedToken = Cookies.get('ACCESS_TOKEN');
  const [user, setUser] = useState<AuthUser | null>(
    storedToken ? { accessToken: storedToken } : null
  );

  const login = async (email: string, password: string) => {
    const response = await authService.login({ email, password });
    const { accessToken } = response.data;
    Cookies.set('ACCESS_TOKEN', accessToken, { secure: true, sameSite: 'strict' });
    setUser({ accessToken });
  };

  const register = async (firstName: string, lastName: string, email: string, password: string) => {
    await authService.register({ firstName, lastName, email, password });
  };

  const logout = async () => {
    const refreshToken = Cookies.get('REFRESH_TOKEN') ?? '';
    await authService.logout({ refreshToken });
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
