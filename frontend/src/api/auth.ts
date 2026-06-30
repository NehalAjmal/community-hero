import apiClient from './client';
import type { APIResponse } from '../types/api';
import type { Profile } from '../types/user';
import { useAuthStore } from '../store/authStore';

export const register = async (data: any): Promise<APIResponse<{ user: Profile; token: string }>> => {
  const response = await apiClient.post('/auth/register', data);
  return response.data;
};

export const login = async (data: any): Promise<APIResponse<{ user: Profile; token: string }>> => {
  const response = await apiClient.post('/auth/login', data);
  return response.data;
};

export const logout = () => {
  useAuthStore.getState().clearUser();
  window.location.href = '/login';
};
