import { useEffect, useState, useCallback, type ReactNode } from 'react';
import { AuthContext } from './AuthContext';
import type { AuthUser } from '@/types/user';
import type { LoginRequest, RegisterRequest } from '@/types/auth';
import { authService } from '@/services/auth/auth-api';
import { PROFILE_API } from '@/services/api/user/profile-api';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadProfile = useCallback(async (): Promise<void> => {
    try {
      const { data } = await PROFILE_API.getProfile();
      setUser(data);
    } catch {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    loadProfile().finally(() => {
      if (isMounted) setIsLoading(false);
    });
    return () => { isMounted = false; };
  }, [loadProfile]);

  const login = async (credentials: LoginRequest): Promise<void> => {
    await authService.login(credentials);
    await loadProfile();
  };

  const register = async (credentials: RegisterRequest): Promise<void> => {
    await authService.register(credentials);
  };

  const logout = async (): Promise<void> => {
    try {
      await authService.logout({ refreshToken: '' });
    } catch {
    }
    setUser(null);
  };

  if (isLoading) return null;

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
