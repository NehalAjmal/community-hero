import apiClient from './client';
import type { APIResponse } from '../types/api';

export const getStats = async (): Promise<APIResponse<any>> => {
  const response = await apiClient.get('/stats');
  return response.data;
};
