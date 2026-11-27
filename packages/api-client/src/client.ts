import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { ApiResponse } from '@hrms/shared-types';

export class HrmsApiClient {
  private client: AxiosInstance;
  private token: string | null = null;
  private tenantId: string | null = null;

  constructor(baseURL: string = '/api/v1') {
    this.client = axios.create({
      baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.client.interceptors.request.use((config) => {
      if (this.token) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      if (this.tenantId) {
        config.headers['X-Tenant-Id'] = this.tenantId;
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response.data,
      (error) => {
        const errorData = error.response?.data || {
          success: false,
          message: error.message || 'An unknown network error occurred',
          statusCode: error.response?.status || 500,
        };
        return Promise.reject(errorData);
      }
    );
  }

  public setAuthToken(token: string | null) {
    this.token = token;
  }

  public setTenantId(tenantId: string | null) {
    this.tenantId = tenantId;
  }

  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return this.client.get(url, config) as unknown as Promise<ApiResponse<T>>;
  }

  public async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return this.client.post(url, data, config) as unknown as Promise<ApiResponse<T>>;
  }

  public async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return this.client.put(url, data, config) as unknown as Promise<ApiResponse<T>>;
  }

  public async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    return this.client.delete(url, config) as unknown as Promise<ApiResponse<T>>;
  }
}

export const api = new HrmsApiClient();
