import apiClient from './client';
import type { APIResponse } from '../types/api';

export const getLeaderboard = async (): Promise<APIResponse<any[]>> => {
  const response = await apiClient.get('/users/leaderboard');
  return response.data;
};

export const getMyPoints = async (): Promise<APIResponse<any[]>> => {
  const response = await apiClient.get('/users/me/points');
  return response.data;
};
