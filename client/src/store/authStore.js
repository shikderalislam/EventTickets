import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,

      login: (user, accessToken, refreshToken) => {
        console.log('💾 Auth store: saving login data', { 
          user: user.email, 
          role: user.role,
          hasAccessToken: !!accessToken,
          hasRefreshToken: !!refreshToken,
        });
        set({
          user,
          accessToken,
          refreshToken,
          isAuthenticated: true,
        });
        console.log('✅ Auth store: login complete, state:', get());
      },

      logout: () => {
        console.log('🔓 Auth store: logging out');
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        });
      },

      setAccessToken: (token) => {
        console.log('🔄 Auth store: refreshing access token');
        set({ accessToken: token });
      },

      setUser: (user) => {
        console.log('👤 Auth store: updating user', { email: user.email, role: user.role });
        set({ user });
      },
    }),
    {
      name: 'auth-store',
      version: 1,
      onRehydrateStorage: () => (state) => {
        console.log('💾 Auth store: rehydrating from storage', {
          isAuthenticated: state?.isAuthenticated,
          user: state?.user?.email,
        });
      },
    }
  )
);
