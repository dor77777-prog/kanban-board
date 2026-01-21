import apiClient from './client';
import type { Card, Comment } from '@/types';

export const cardsApi = {
  createCard: async (card: Partial<Card>): Promise<Card> => {
    const { data } = await apiClient.post('/cards', card);
    return data;
  },

  getCard: async (id: string): Promise<Card> => {
    const { data } = await apiClient.get(`/cards/${id}`);
    return data;
  },

  updateCard: async (id: string, card: Partial<Card>): Promise<Card> => {
    const { data } = await apiClient.put(`/cards/${id}`, card);
    return data;
  },

  moveCard: async (id: string, columnId: string, order: number): Promise<Card> => {
    const { data } = await apiClient.patch(`/cards/${id}/move`, { columnId, order });
    return data;
  },

  deleteCard: async (id: string): Promise<void> => {
    await apiClient.delete(`/cards/${id}`);
  },

  addComment: async (cardId: string, content: string): Promise<Comment> => {
    const { data } = await apiClient.post(`/cards/${cardId}/comments`, { content });
    return data;
  },
};
