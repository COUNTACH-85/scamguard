import { User, AuthResponse, ScanResult } from '../types';

// API base URL - uses relative path for Vercel deployment
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const SESSION_KEY = 'scamguard_session';

// Helper function for API requests
async function apiRequest<T>(
  endpoint: string, 
  options: RequestInit = {}
): Promise<T> {
  const session = localStorage.getItem(SESSION_KEY);
  const token = session ? JSON.parse(session).token : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Request failed');
  }

  return response.json();
}

export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await apiRequest<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    localStorage.setItem(SESSION_KEY, JSON.stringify(response));
    return response;
  },

  register: async (name: string, email: string, password: string): Promise<AuthResponse> => {
    const response = await apiRequest<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    
    localStorage.setItem(SESSION_KEY, JSON.stringify(response));
    return response;
  },

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
  },

  getCurrentSession: (): AuthResponse | null => {
    const session = localStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
  },

  verifyToken: async (): Promise<AuthResponse | null> => {
    const session = localStorage.getItem(SESSION_KEY);
    if (!session) return null;

    try {
      const response = await apiRequest<AuthResponse>('/auth/verify');
      return response;
    } catch {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
  }
};

export const scanService = {
  saveScan: async (scan: Omit<ScanResult, 'id'>): Promise<ScanResult> => {
    const response = await apiRequest<ScanResult>('/scans', {
      method: 'POST',
      body: JSON.stringify(scan),
    });
    return response;
  },

  getHistory: async (userId?: string): Promise<ScanResult[]> => {
    const params = userId ? `?userId=${userId}` : '';
    const response = await apiRequest<ScanResult[]>(`/scans${params}`);
    return response;
  },

  getGlobalStats: async () => {
    const response = await apiRequest<{
      total: number;
      scams: number;
      suspicious: number;
      safe: number;
    }>('/scans/stats');
    return response;
  },

  clearAllData: async () => {
    await apiRequest('/scans', { method: 'DELETE' });
  }
};

// Initialize database with seed data (call once on first deploy)
export const seedDatabase = async () => {
  try {
    await apiRequest('/seed', { method: 'POST' });
    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Seed error:', error);
  }
};
