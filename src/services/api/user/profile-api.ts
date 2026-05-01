import type { AuthUser } from "@/types/user";
import apiClient from "@/services/auth/apiClient";

export const PROFILE_API = {
  getProfile: async (): Promise<{ data: AuthUser }> => {
    return apiClient.get<AuthUser>('/User/profile');
  },
};
