import apiClient from './apiClient';

export const authService = {
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/api/auth/login', { email, password });
    return response.data;
  },

  register: async (name: string, email: string, password: string) => {
    const response = await apiClient.post('/api/auth/register', { full_name: name, email, password });
    return response.data;
  },

  googleLogin: async (idToken: string) => {
    const response = await apiClient.post('/api/auth/google', { id_token: idToken });
    return response.data;
  },

  logout: async () => {
    const response = await apiClient.post('/api/auth/logout');
    return response.data;
  },

  verifyEmail: async (otp: string) => {
    const response = await apiClient.post('/api/auth/verify-email', { otp });
    return response.data;
  },

  resendOTP: async () => {
    const response = await apiClient.post('/api/auth/resend-otp');
    return response.data;
  },
};
