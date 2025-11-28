import axios from 'axios';
import type { Lead, CreateLeadDTO, UpdateLeadDTO, DashboardStats } from '@/types/lead';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const leadService = {
  async getAll(): Promise<Lead[]> {
    const response = await api.get('/leads');
    return response.data;
  },

  async getById(id: number): Promise<Lead> {
    const response = await api.get(`/leads/${id}`);
    return response.data;
  },

  async create(data: CreateLeadDTO): Promise<Lead> {
    const response = await api.post('/leads', data);
    return response.data;
  },

  async update(id: number, data: UpdateLeadDTO): Promise<Lead> {
    const response = await api.put(`/leads/${id}`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/leads/${id}`);
  },

  async getByStatus(status: string): Promise<Lead[]> {
    const response = await api.get(`/leads/status/${status}`);
    return response.data;
  },

  async getStats(): Promise<DashboardStats> {
    const response = await api.get('/leads/stats');
    return response.data;
  },
};

export default api;
