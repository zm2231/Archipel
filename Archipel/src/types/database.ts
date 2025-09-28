/**
 * Supabase Database Types
 * Auto-generated types for the Archipel database schema
 */

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string; // UUID, matches auth.users.id
          email: string;
          display_name: string | null;
          avatar_url: string | null;
          onboarding_completed: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          display_name?: string | null;
          avatar_url?: string | null;
          onboarding_completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          display_name?: string | null;
          avatar_url?: string | null;
          onboarding_completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      quests: {
        Row: {
          id: string;
          user_id: string; // Foreign key to profiles.id
          title: string;
          description: string | null;
          island_domain: 'home' | 'people' | 'events' | 'self';
          status: 'active' | 'completed' | 'paused' | 'archived';
          priority: 'low' | 'medium' | 'high';
          due_date: string | null; // ISO timestamp
          completed_at: string | null; // ISO timestamp
          estimated_minutes: number | null;
          completion_count: number;
          total_occurrences: number | null;
          tags: string[];
          notes: string | null;
          // Recurrence fields
          recurrence_type: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
          recurrence_interval: number;
          recurrence_days_of_week: number[] | null; // [0-6] where 0 is Sunday
          recurrence_day_of_month: number | null; // 1-31
          recurrence_end_date: string | null; // ISO timestamp
          recurrence_max_occurrences: number | null;
          parent_quest_id: string | null; // Self-referencing for recurring instances
          is_recurring_instance: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          description?: string | null;
          island_domain: 'home' | 'people' | 'events' | 'self';
          status?: 'active' | 'completed' | 'paused' | 'archived';
          priority?: 'low' | 'medium' | 'high';
          due_date?: string | null;
          completed_at?: string | null;
          estimated_minutes?: number | null;
          completion_count?: number;
          total_occurrences?: number | null;
          tags?: string[];
          notes?: string | null;
          recurrence_type?: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
          recurrence_interval?: number;
          recurrence_days_of_week?: number[] | null;
          recurrence_day_of_month?: number | null;
          recurrence_end_date?: string | null;
          recurrence_max_occurrences?: number | null;
          parent_quest_id?: string | null;
          is_recurring_instance?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          description?: string | null;
          island_domain?: 'home' | 'people' | 'events' | 'self';
          status?: 'active' | 'completed' | 'paused' | 'archived';
          priority?: 'low' | 'medium' | 'high';
          due_date?: string | null;
          completed_at?: string | null;
          estimated_minutes?: number | null;
          completion_count?: number;
          total_occurrences?: number | null;
          tags?: string[];
          notes?: string | null;
          recurrence_type?: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
          recurrence_interval?: number;
          recurrence_days_of_week?: number[] | null;
          recurrence_day_of_month?: number | null;
          recurrence_end_date?: string | null;
          recurrence_max_occurrences?: number | null;
          parent_quest_id?: string | null;
          is_recurring_instance?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      quest_completions: {
        Row: {
          id: string;
          quest_id: string; // Foreign key to quests.id
          user_id: string; // Foreign key to profiles.id
          completed_at: string; // ISO timestamp
          notes: string | null;
          mood: 'great' | 'good' | 'okay' | 'difficult' | null;
          time_spent_minutes: number | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          quest_id: string;
          user_id: string;
          completed_at?: string;
          notes?: string | null;
          mood?: 'great' | 'good' | 'okay' | 'difficult' | null;
          time_spent_minutes?: number | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          quest_id?: string;
          user_id?: string;
          completed_at?: string;
          notes?: string | null;
          mood?: 'great' | 'good' | 'okay' | 'difficult' | null;
          time_spent_minutes?: number | null;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      island_domain: 'home' | 'people' | 'events' | 'self';
      quest_status: 'active' | 'completed' | 'paused' | 'archived';
      quest_priority: 'low' | 'medium' | 'high';
      recurrence_type: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
      completion_mood: 'great' | 'good' | 'okay' | 'difficult';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}