import React, { createContext, useState, useCallback, useEffect } from 'react';
import { storage } from '../utils/storage';
import { STORAGE_KEY_TOKEN, STORAGE_KEY_USER, STORAGE_KEY_REFRESH_TOKEN } from '../config/constants';
import { GoogleSignin, User as GoogleUser } from '@react-native-google-signin/google-signin';
import { ENV } from '../config/env';

import { authService } from '../services/authService';
import { toast } from '../services/toastService';

export interface User {
  id: string;
  name: string;
  email: string;
  full_name?: string;
  is_verified?: boolean;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  googleLogin: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  updateUserVerified: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    try {
      setIsLoading(true);
      const token = await storage.getItem(STORAGE_KEY_TOKEN);
      const userData = await storage.getItem(STORAGE_KEY_USER);

      if (token && userData) {
        setUser(JSON.parse(userData));
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const response = await authService.login(email, password);
      
      if (response.success) {
        const { access_token: token, refresh_token, user: userData } = response.data;
        await storage.setItem(STORAGE_KEY_TOKEN, token);
        if (refresh_token) {
          await storage.setItem(STORAGE_KEY_REFRESH_TOKEN, refresh_token);
        }
        await storage.setItem(STORAGE_KEY_USER, JSON.stringify(userData));
        setUser(userData);
      }
    } catch (error) {
      throw error;
    }
  }, []);

  const googleLogin = useCallback(async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const googleResponse = await GoogleSignin.signIn();
      
      if (googleResponse.type === 'success') {
        const { idToken } = googleResponse.data;
        if (!idToken) throw new Error('Google Sign-In failed: No ID Token');

        const apiResponse = await authService.googleLogin(idToken);
        
        if (apiResponse.success) {
          const { access_token: token, refresh_token, user: userData } = apiResponse.data;
          await storage.setItem(STORAGE_KEY_TOKEN, token);
          if (refresh_token) {
            await storage.setItem(STORAGE_KEY_REFRESH_TOKEN, refresh_token);
          }
          await storage.setItem(STORAGE_KEY_USER, JSON.stringify(userData));
          setUser(userData);
        }
      }
    } catch (error: any) {
      console.error('Google Sign-In Error:', error);
      throw error;
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    try {
      const response = await authService.register(name, email, password);
      
      if (response.success) {
        const { access_token: token, refresh_token, user: userData } = response.data;
        await storage.setItem(STORAGE_KEY_TOKEN, token);
        if (refresh_token) {
          await storage.setItem(STORAGE_KEY_REFRESH_TOKEN, refresh_token);
        }
        await storage.setItem(STORAGE_KEY_USER, JSON.stringify(userData));
        setUser(userData);
      }
    } catch (error) {
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      // 1. Call backend logout to invalidate session
      await authService.logout().catch(err => console.warn('Backend logout failed:', err));

      // 2. Google Sign-out if applicable
      try {
        await GoogleSignin.signOut();
      } catch (error) {
        // Sign-out might fail if the user wasn't signed in via Google, which is fine
        console.log('Google Sign-Out skip/fail:', error);
      }

      // 3. Clear local storage and state
      await storage.removeItem(STORAGE_KEY_TOKEN);
      await storage.removeItem(STORAGE_KEY_REFRESH_TOKEN);
      await storage.removeItem(STORAGE_KEY_USER);
      setUser(null);
      toast.success('Logged Out', 'You have been successfully logged out.');
    } catch (error) {
      console.error('Logout process error:', error);
      // Fallback: clear local state anyway to prevent being stuck
      await storage.removeItem(STORAGE_KEY_TOKEN);
      await storage.removeItem(STORAGE_KEY_REFRESH_TOKEN);
      await storage.removeItem(STORAGE_KEY_USER);
      setUser(null);
      toast.error('Logout Error', 'There was a problem logging out, but your session has been cleared locally.');
    }
  }, []);

  const updateUserVerified = useCallback(async () => {
    if (user) {
      const updatedUser = { ...user, is_verified: true };
      await storage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  }, [user]);

  useEffect(() => {
    try {
      if (GoogleSignin) {
        GoogleSignin.configure({
          webClientId: ENV.GOOGLE_CLIENT_ID,
          offlineAccess: true,
        });
      } else {
        console.warn('GoogleSignin native module not found. Google login will be disabled.');
      }
    } catch (error) {
      console.warn('Google Sign-In initialization failed:', error);
    }
    checkAuth();
  }, [checkAuth]);

  const value: AuthContextType = {
    user,
    isAuthenticated: user !== null,
    isLoading,
    login,
    googleLogin,
    register,
    logout,
    checkAuth,
    updateUserVerified,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
