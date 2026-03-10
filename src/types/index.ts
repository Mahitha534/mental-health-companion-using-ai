export interface User {
  id: string;
  email: string;
  full_name: string;
  university?: string;
  year_of_study?: string;
  major?: string;
  created_at: string;
}

export interface MoodEntry {
  id: string;
  user_id: string;
  mood_score: number;
  mood_label: string;
  notes?: string;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  message: string;
  response: string;
  sentiment_score?: number;
  mood_detected?: string;
  created_at: string;
}

export interface CrisisReport {
  id: string;
  user_id: string;
  risk_score: number;
  recommendations: string[];
  generated_at: string;
}