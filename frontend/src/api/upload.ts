import apiClient from './client';
import type { APIResponse } from '../types/api';

export const uploadImage = async (file: File): Promise<APIResponse<{ url: string; analysis?: any }>> => {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('analyze', 'true');

  const response = await apiClient.post('/upload/image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};
