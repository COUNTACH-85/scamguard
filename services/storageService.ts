import { ScanResult } from '../types';

const STORAGE_KEY = 'scamguard_history';

export const saveScan = (scan: ScanResult): void => {
  const history = getHistory();
  // Add to beginning, keep max 50
  const newHistory = [scan, ...history].slice(0, 50);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
};

export const getHistory = (): ScanResult[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const getStats = () => {
  const history = getHistory();
  const total = history.length;
  const scams = history.filter(h => h.verdict === 'SCAM').length;
  const suspicious = history.filter(h => h.verdict === 'SUSPICIOUS').length;
  
  return {
    total,
    scams,
    suspicious,
    safe: total - scams - suspicious
  };
};

export const clearHistory = () => {
  localStorage.removeItem(STORAGE_KEY);
};