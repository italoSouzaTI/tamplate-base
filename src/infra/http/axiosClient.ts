import axios, { type AxiosError, type AxiosInstance } from 'axios';

import type { ApiError } from './apiError';

export function createAxiosClient(options: { baseURL: string; timeoutMs?: number }): AxiosInstance {
  const client = axios.create({
    baseURL: options.baseURL,
    timeout: options.timeoutMs ?? 15_000,
    headers: { Accept: 'application/json' },
  });

  // Interceptors: aqui é o lugar para adicionar auth headers, refresh token, logs, etc.
  client.interceptors.response.use(
    (res) => res,
    (error: unknown) => {
      // Normaliza para ApiError e propaga.
      return Promise.reject(new Error(toApiError(error).message));
    },
  );

  return client;
}

export function toApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const e = error as AxiosError;
    const status = e.response?.status;
    const data = e.response?.data;

    if (e.code === 'ECONNABORTED') return { kind: 'timeout', message: 'Timeout' };
    if (!status) return { kind: 'network', message: e.message || 'Network error' };

    return { kind: 'http', status, message: `HTTP ${status}`, data };
  }

  if (error instanceof Error) return { kind: 'unknown', message: error.message };
  return { kind: 'unknown', message: String(error) };
}
