import apiConfig from './apiConfig';
import apiRequest from './apiRequest';

const setHeaders = async (data?: any) => {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {
    Authorization: `Bearer ${token ?? ''}`,
    'ngrok-skip-browser-warning': 'true',
  };
  if (!(data instanceof FormData)) headers['Content-Type'] = 'application/json';
  return headers;
};

const apiClient = {
  get: async (url: string, config?: any) =>
    apiRequest(apiConfig.get(url, { ...config, headers: config?.headers || (await setHeaders()) })),

  post: async (url: string, data?: any, config?: any) =>
    apiRequest(
      apiConfig.post(url, data, { ...config, headers: config?.headers || (await setHeaders(data)) })
    ),

  put: async (url: string, data?: any, config?: any) =>
    apiRequest(
      apiConfig.put(url, data, { ...config, headers: config?.headers || (await setHeaders(data)) })
    ),

  patch: async (url: string, data?: any, config?: any) =>
    apiRequest(
      apiConfig.patch(url, data, {
        ...config,
        headers: config?.headers || (await setHeaders(data)),
      })
    ),

  delete: async (url: string, config?: any) =>
    apiRequest(
      apiConfig.delete(url, { ...config, headers: config?.headers || (await setHeaders()) })
    ),
};

export default apiClient;
