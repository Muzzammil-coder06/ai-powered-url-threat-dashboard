import axios from 'axios';
import { ThreatReport } from '../types';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 120000, // 2 minutes for scanning
  headers: {
    'Content-Type': 'application/json'
  }
});

export async function scanURL(url: string): Promise<ThreatReport> {
  const response = await api.post<ThreatReport>('/scan', { url });
  return response.data;
}

export async function checkHealth(): Promise<{
  status: string;
  services: Record<string, boolean>;
}> {
  const response = await api.get('/health');
  return response.data;
}

