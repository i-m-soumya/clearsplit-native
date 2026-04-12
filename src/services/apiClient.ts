import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { ENV } from '../config/env';
import { storage } from '../utils/storage';
import { STORAGE_KEY_TOKEN, STORAGE_KEY_REFRESH_TOKEN, STORAGE_KEY_USER } from '../config/constants';
import { toast } from './toastService';

// Define the structure of an error response based on the contract
interface ApiErrorResponse {
  success: boolean;
  status: number;
  message: string;
  error?: {
    details: string[];
  };
  retry_after?: number;
}

let isRefreshing = false;
let failedQueue: Array<{ resolve: (token: string) => void; reject: (error: any) => void }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else if (token) {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const apiClient: AxiosInstance = axios.create({
  baseURL: ENV.API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request Interceptor: Add JWT Token
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await storage.getItem(STORAGE_KEY_TOKEN);
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle Global Errors
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError<ApiErrorResponse>) => {
    const { response } = error;
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (response) {
      const { status, data } = response;

      if (status === 401 && originalRequest && !originalRequest._retry) {
        if (isRefreshing) {
          return new Promise<string>((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then((token) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = 'Bearer ' + token;
              }
              return apiClient(originalRequest);
            })
            .catch((err) => Promise.reject(err));
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const refreshToken = await storage.getItem(STORAGE_KEY_REFRESH_TOKEN);
          if (!refreshToken) {
            throw new Error('No refresh token available');
          }

          const refreshRes = await axios.post(`${ENV.API_URL}/api/auth/refresh`, {
            refresh_token: refreshToken,
          });

          if (refreshRes.data && refreshRes.data.success) {
            const newAccessToken = refreshRes.data.data.access_token;
            const newRefreshToken = refreshRes.data.data.refresh_token;

            await storage.setItem(STORAGE_KEY_TOKEN, newAccessToken);
            if (newRefreshToken) {
              await storage.setItem(STORAGE_KEY_REFRESH_TOKEN, newRefreshToken);
            }

            if (originalRequest.headers) {
              originalRequest.headers.Authorization = 'Bearer ' + newAccessToken;
            }

            processQueue(null, newAccessToken);
            return apiClient(originalRequest);
          } else {
            throw new Error('Token refresh failed');
          }
        } catch (err) {
          processQueue(err, null);
          toast.error('Session Expired', 'Please login again to continue.');
          
          storage.removeItem(STORAGE_KEY_TOKEN);
          storage.removeItem(STORAGE_KEY_REFRESH_TOKEN);
          storage.removeItem(STORAGE_KEY_USER);
          
          return Promise.reject(err);
        } finally {
          isRefreshing = false;
        }
      }

      // Handle specific status codes based on API Contract
      switch (status) {
        case 401:
          // Unauthorized: We already checked for retry, so if it hits here, it failed refreshing
          toast.error('Session Expired', 'Please login again to continue.');
          console.error('Unauthorized access - token expiry and refresh failed');
          break;
        case 429:
          // Too Many Requests: Rate limit exceeded
          const retryAfter = data?.retry_after || response.headers['retry-after'];
          toast.warn('Too Many Requests', `Please wait ${retryAfter} seconds before trying again.`);
          console.error(`Rate limit exceeded. Retry after ${retryAfter} seconds.`);
          break;
        case 403:
          toast.error('Access Denied', 'You do not have permission to perform this action.');
          console.error('Forbidden access');
          break;
        case 404:
          toast.error('Not Found', 'The requested resource could not be found.');
          console.error('Resource not found');
          break;
        case 500:
          toast.error('Server Error', 'Something went wrong on our end. Please try again later.');
          console.error('Internal server error');
          break;
        default:
          toast.error('API Error', data?.message || error.message);
          console.error(`API Error: ${data?.message || error.message}`);
      }
    } else if (error.request) {
      // The request was made but no response was received
      toast.error('Network Error', 'Please check your internet connection.');
      console.error('Network error - no response received');
    } else {
      // Something happened in setting up the request
      toast.error('Error', error.message);
      console.error('API Client Error:', error.message);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
