/**
 * Profile Service
 * Database operations for user profiles
 */

import { supabase, Tables, TablesUpdate } from '../lib/supabase';

export interface ProfileUpdateData {
  displayName?: string;
  avatarUrl?: string;
  onboardingCompleted?: boolean;
}

export class ProfileService {
  // Get user profile
  static async getProfile(userId: string): Promise<Tables<'profiles'> | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      console.error('Error fetching profile:', error);
      throw new Error('Failed to fetch profile');
    }

    return data;
  }

  // Update user profile
  static async updateProfile(
    userId: string, 
    updates: ProfileUpdateData
  ): Promise<Tables<'profiles'>> {
    const dbUpdate: TablesUpdate<'profiles'> = {
      display_name: updates.displayName,
      avatar_url: updates.avatarUrl,
      onboarding_completed: updates.onboardingCompleted,
    };

    // Remove undefined values
    Object.keys(dbUpdate).forEach(key => {
      if (dbUpdate[key as keyof typeof dbUpdate] === undefined) {
        delete dbUpdate[key as keyof typeof dbUpdate];
      }
    });

    const { data, error } = await supabase
      .from('profiles')
      .update(dbUpdate)
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('Error updating profile:', error);
      throw new Error('Failed to update profile');
    }

    return data;
  }

  // Mark onboarding as completed
  static async completeOnboarding(userId: string): Promise<void> {
    const { error } = await supabase
      .from('profiles')
      .update({ onboarding_completed: true })
      .eq('id', userId);

    if (error) {
      console.error('Error completing onboarding:', error);
      throw new Error('Failed to complete onboarding');
    }
  }
}