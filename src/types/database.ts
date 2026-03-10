export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          university: string | null
          year_of_study: string | null
          major: string | null
          created_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          university?: string | null
          year_of_study?: string | null
          major?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          university?: string | null
          year_of_study?: string | null
          major?: string | null
          created_at?: string
        }
      }
      mood_entries: {
        Row: {
          id: string
          user_id: string
          mood_score: number
          mood_label: string
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          mood_score: number
          mood_label: string
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          mood_score?: number
          mood_label?: string
          notes?: string | null
          created_at?: string
        }
      }
      chat_messages: {
        Row: {
          id: string
          user_id: string
          message: string
          response: string
          sentiment_score: number | null
          mood_detected: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          message: string
          response: string
          sentiment_score?: number | null
          mood_detected?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          message?: string
          response?: string
          sentiment_score?: number | null
          mood_detected?: string | null
          created_at?: string
        }
      }
      crisis_reports: {
        Row: {
          id: string
          user_id: string
          risk_score: number
          recommendations: Json
          generated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          risk_score: number
          recommendations: Json
          generated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          risk_score?: number
          recommendations?: Json
          generated_at?: string
        }
      }
    }
  }
}