import axios from 'axios';
import type { GenerateRequest, GenerateResponse } from '../types';

const apiClient = axios.create({
  baseURL: '/api',
  timeout: 120_000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function generateMusic(params: GenerateRequest): Promise<GenerateResponse> {
  try {
    const response = await apiClient.post<GenerateResponse>('/music/generate', params);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return {
        success: false,
        error: error.response.data?.error || '请求失败',
        code: error.response.data?.code || error.response.status,
      };
    }
    return {
      success: false,
      error: '网络错误，请检查连接',
      code: -1,
    };
  }
}
