import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use(cfg => {
  const token = Cookies.get('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

api.interceptors.response.use(
  r => r,
  err => {
    if (err.response?.status === 401) {
      Cookies.remove('token');
      if (typeof window !== 'undefined') window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export default api;

// Auth
export const login = (email, password) => api.post('/api/auth/login', { email, password });
export const getMe = () => api.get('/api/auth/me');

// Window
export const getWindow = () => api.get('/api/window');

// Agents
export const getAgents = () => api.get('/api/agents');

// Nominations
export const submitNomination = (data) => api.post('/api/nominations', data);
export const getMyNominations = () => api.get('/api/nominations/mine');
export const getDeptNominations = (period) => api.get('/api/nominations/department', { params: { period } });
export const getAllNominations = () => api.get('/api/nominations/all');

// Elections
export const submitElection = (agentId) => api.post('/api/elections', { agentId });
export const submitExAequo = (agentId) => api.post('/api/elections/exaequo', { agentId });
export const getMyElections = () => api.get('/api/elections/mine');
// FIX: Added missing function for HR Admin all elections history
export const getAllElections = () => api.get('/api/elections/all');

// Results
export const getResults = (period) => api.get(`/api/results/${period || ''}`);
export const getAllPeriods = () => api.get('/api/results/history/all');

export const exportNominations = () => {
  const token = Cookies.get('token');
  window.open(`${API_URL}/api/nominations/export?token=${token}`, '_blank');
};
