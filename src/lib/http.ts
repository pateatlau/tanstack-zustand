import axios, { AxiosError, AxiosRequestConfig } from 'axios'
import { z } from 'zod'
import type { AppError } from '@/types/error'

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 15_000,
  withCredentials: false,
})

http.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token')
  if (token) (config.headers ??= {}).Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(
  (r) => r,
  (err: AxiosError): never => {
    const appErr: AppError = {
      status: err.response?.status ?? 0,
      code: (err.response?.data as any)?.code ?? undefined,
      message: err.message,
      details: err.response?.data,
    }
    throw appErr
  }
)

export async function getValidated<T>(
  url: string,
  schema: z.ZodType<T>, 
  config?: AxiosRequestConfig & { signal?: AbortSignal }
): Promise<T> {
  const { data } = await http.get(url, config)
  return schema.parse(data)
}
