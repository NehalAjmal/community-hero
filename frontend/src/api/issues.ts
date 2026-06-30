import apiClient from './client';
import type { APIResponse } from '../types/api';

export const createIssue = async (data: any): Promise<APIResponse<any>> => {
  const response = await apiClient.post('/issues', data);
  return response.data;
};

export const getIssues = async (): Promise<APIResponse<any[]>> => {
  const response = await apiClient.get('/issues');
  return response.data;
};

export const getIssueById = async (id: string): Promise<APIResponse<any>> => {
  const response = await apiClient.get(`/issues/${id}`);
  return response.data;
};

export const verifyIssue = async (id: string): Promise<APIResponse<any>> => {
  const response = await apiClient.post(`/issues/${id}/verify`);
  return response.data;
};
