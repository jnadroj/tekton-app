import axios from 'axios';

export const localApiClient = axios.create({
  baseURL: '',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

localApiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('tenpo_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

localApiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      const isLoginEndpoint = error.config?.url?.includes('/api/auth/login');

      if (!isLoginEndpoint) {
        localStorage.removeItem('tenpo_auth_token');
        localStorage.removeItem('tenpo_user');
        window.location.href = '/auth/login';
      }
    }
    return Promise.reject(error);
  }
);
