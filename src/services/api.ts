import axios from 'axios';
import type { User, QuizQuestion, AnswerResult, ApiResponse } from '../types';

const API_BASE_URL = 'https://localhost:7168/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const userApi = {
  create: async (name: string, email: string) => {
    const response = await api.post<User>('/users', { name, email });
    return response.data;
  },

  getByEmail: async (email: string) => {
    const response = await api.get<ApiResponse<User>>(`/users/email/${encodeURIComponent(email)}`);
    return response.data.data;
  },

  getAll: async (pageNumber: number = 1, pageSize: number = 100) => {
    const response = await api.get<ApiResponse<{ items: User[]; totalCount: number }>>(
      `/users?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
    return response.data.data;
  },

  update: async (id: string, name: string, email: string) => {
    const response = await api.put<ApiResponse<User>>(`/users/${id}`, { name, email });
    return response.data.data;
  },

  disable: async (id: string) => {
    const response = await api.put(`/users/${id}/disable`);
    return response.data;
  },

  activate: async (id: string) => {
    const response = await api.put(`/users/${id}/activate`);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/users/${id}`);
  },
};

export const gameApi = {
  getQuestion: async (mode: 'Binary' | 'MultipleChoice' = 'Binary') => {
    const endpoint = mode === 'MultipleChoice' 
      ? '/game/question/multiple-choice' 
      : '/game/question';
    const response = await api.get<ApiResponse<QuizQuestion>>(endpoint);
    return response.data.data;
  },

  getQuestionForQuote: async (quoteId: string, mode: 'Binary' | 'MultipleChoice') => {
    const response = await api.get<ApiResponse<QuizQuestion>>(
      `/game/question/for-quote/${quoteId}?mode=${mode}`
    );
    return response.data.data;
  },

  submitAnswer: async (userId: string, quoteId: string, answer: string, isYesAnswer: boolean | null = null) => {
    const response = await api.post<ApiResponse<AnswerResult>>('/game/answer', {
      userId,
      quoteId,
      answer,
      isYesAnswer,
    });
    return response.data.data;
  },

  updateSettings: async (userId: string, gameMode: string) => {
    await api.put('/game/settings', { userId, gameMode });
  },

  getHistory: async (userId: string) => {
    const response = await api.get<ApiResponse<any[]>>(`/history/history/${userId}`);
    return response.data.data;
  },
};

export const quoteApi = {
  getAll: async (pageNumber: number = 1, pageSize: number = 100) => {
    const response = await api.get<ApiResponse<{ items: any[]; totalCount: number }>>(
      `/quotes?pageNumber=${pageNumber}&pageSize=${pageSize}`
    );
    return response.data.data;
  },

  create: async (text: string, author: string) => {
    const response = await api.post<ApiResponse<any>>('/quotes', { text, author });
    return response.data.data;
  },

  update: async (id: string, text: string, author: string ) => {
    const response = await api.put<ApiResponse<any>>(`/quotes/${id}`, { text, author });
    return response.data.data;
  },

  delete: async (id: string) => {
    await api.delete(`/quotes/${id}`);
  },
};

export default api;
