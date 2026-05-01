import type { LoginRequest, RegisterRequest } from '@/types/auth';
import type { AuthUser } from '@/types/user';
import { createContext } from 'react';



export interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (credentials: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);
