
export type Verdict = 'SAFE' | 'SUSPICIOUS' | 'SCAM';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ScanResult {
  id: string;
  userId: string;
  timestamp: number;
  inputText: string;
  verdict: Verdict;
  riskScore: number; // 0 to 100
  flags: string[];
  reasoning: string;
  companyVerification: {
    status: 'VERIFIED' | 'UNKNOWN' | 'IMPERSONATED';
    details: string;
  };
  sources?: Array<{ title: string; uri: string }>;
}

export interface StatCardProps {
  label: string;
  value: string | number;
  trend?: string;
  color: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  description: string;
  redFlags: string[];
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}
