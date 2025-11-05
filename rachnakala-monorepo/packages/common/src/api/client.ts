import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError, InternalAxiosRequestConfig } from 'axios';

const createApiClient = (baseURL?: string): AxiosInstance => {
  const resolvedBaseURL = baseURL ?? (typeof window !== 'undefined' ? (process.env.NEXT_PUBLIC_API_URL as string | undefined) : undefined);

  const api: AxiosInstance = axios.create({
    baseURL: resolvedBaseURL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json'
    }
  });

  // Request interceptor: attach Authorization and X-Tenant-ID from localStorage
  api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    try {
      if (typeof window !== 'undefined') {
        const token = localStorage.getItem('accessToken');
        const tenantId = localStorage.getItem('tenantId');
        if (token) {
          config.headers = config.headers || {};
          (config.headers as any).Authorization = `Bearer ${token}`;
        }
        if (tenantId) {
          config.headers = config.headers || {};
          (config.headers as any)['X-Tenant-ID'] = tenantId;
        }
      }
    } catch (err) {
      // ignore localStorage errors
    }
    return config;
  });

  // Response interceptor: global error handling
  api.interceptors.response.use(
    (res: AxiosResponse) => res,
    (error: AxiosError | any) => {
      const status = error?.response?.status;
      if (status === 401) {
        try {
          if (typeof window !== 'undefined') {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('user');
            // Redirect to login
            window.location.href = '/auth/login';
          }
        } catch (e) {
          // ignore
        }
      }
      return Promise.reject(error);
    }
  );

  return api;
};

export const apiClient = createApiClient();
export default apiClient;
