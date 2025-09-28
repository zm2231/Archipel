/**
 * Supabase Configuration
 * Initialize and configure Supabase client for Archipel
 */

import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database';

const supabaseUrl = 'https://qghtltrivdgetdrugkbg.supabase.co';
const supabaseAnonKey = process.env.REACT_NATIVE_SUPABASE_ANON_KEY || '';

if (!supabaseAnonKey) {
  throw new Error('Missing REACT_NATIVE_SUPABASE_ANON_KEY environment variable');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Enable auto refresh of tokens
    autoRefreshToken: true,
    // Enable persistence of auth state
    persistSession: true,
    // Storage implementation for React Native
    storage: {
      getItem: async (key: string) => {
        try {
          const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
          return AsyncStorage.getItem(key);
        } catch (error) {
          console.error('Error accessing AsyncStorage:', error);
          return null;
        }
      },
      setItem: async (key: string, value: string) => {
        try {
          const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
          return AsyncStorage.setItem(key, value);
        } catch (error) {
          console.error('Error setting AsyncStorage item:', error);
        }
      },
      removeItem: async (key: string) => {
        try {
          const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
          return AsyncStorage.removeItem(key);
        } catch (error) {
          console.error('Error removing AsyncStorage item:', error);
        }
      },
    },
  },
});

// Export types for easier use throughout the app
export type { Database } from '../types/database';
export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row'];
export type TablesInsert<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert'];
export type TablesUpdate<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update'];