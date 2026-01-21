import apiClient from './client';
import type { Board } from '@/types';

export const boardsApi = {
  getBoards: async (departmentId?: string): Promise<Board[]> => {
    const params = departmentId ? { departmentId } : {};
    const { data } = await apiClient.get('/boards', { params });
    return data;
  },

  getBoard: async (id: string): Promise<Board> => {
    const { data } = await apiClient.get(`/boards/${id}`);
    return data;
  },

  createBoard: async (board: Partial<Board>): Promise<Board> => {
    const { data } = await apiClient.post('/boards', board);
    return data;
  },

  updateBoard: async (id: string, board: Partial<Board>): Promise<Board> => {
    const { data } = await apiClient.put(`/boards/${id}`, board);
    return data;
  },

  deleteBoard: async (id: string): Promise<void> => {
    await apiClient.delete(`/boards/${id}`);
  },
};
