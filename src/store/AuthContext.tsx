import React, { createContext, useState, useCallback, useEffect } from 'react';
import { storage } from '../utils/storage';
import { STORAGE_KEY_TOKEN, STORAGE_KEY_USER } from '../config/constants';
import { GoogleSignin, User as GoogleUser } from '@react-native-google-signin/google-signin';
import { ENV } from '../config/env';

export interface User {
  id: string;
  name: string;
  email: string;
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
      // setIsLoading(true); // removed to prevent navigation flicker
      // Simulate API call
      await new Promise<void>(resolve => setTimeout(() => resolve(), 1500));

      const mockUser: User = {
        id: '1',
        name: 'User',
        email,
      };

      await storage.setItem(STORAGE_KEY_TOKEN, 'mock_token_' + Date.now());
      await storage.setItem(STORAGE_KEY_USER, JSON.stringify(mockUser));
      setUser(mockUser);
    } catch (error) {
      throw error;
    }
  }, []);

  const googleLogin = useCallback(async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      
      if (response.type === 'success') {
        const { user: googleUser, idToken } = response.data;
        const user: User = {
          id: googleUser.id,
          name: googleUser.name || 'Google User',
          email: googleUser.email,
        };

        await storage.setItem(STORAGE_KEY_TOKEN, idToken || 'google_token');
        await storage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
        setUser(user);
      }
    } catch (error: any) {
      console.error('Google Sign-In Error:', error);
      throw error;
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    try {
      // Simulate API call
      await new Promise<void>(resolve => setTimeout(() => resolve(), 1500));

      const mockUser: User = {
        id: '1',
        name,
        email,
      };

      await storage.setItem(STORAGE_KEY_TOKEN, 'mock_token_' + Date.now());
      await storage.setItem(STORAGE_KEY_USER, JSON.stringify(mockUser));
      setUser(mockUser);
    } catch (error) {
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      if (GoogleSignin) {
        await GoogleSignin.signOut();
      }
    } catch (error) {
      console.warn('Google Sign-Out failed:', error);
    }

    try {
      await storage.removeItem(STORAGE_KEY_TOKEN);
      await storage.removeItem(STORAGE_KEY_USER);
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, []);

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
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
