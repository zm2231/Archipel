/**
 * Quest Service
 * Database operations for quests and quest completions
 */

import { supabase, Tables, TablesInsert, TablesUpdate } from '../lib/supabase';
import { Quest, QuestCompletionEntry, CreateQuestData, EditQuestData } from '../types';

// Transform database row to Quest type
const transformDbQuestToQuest = (dbQuest: Tables<'quests'>): Quest => {
  return {
    id: dbQuest.id,
    title: dbQuest.title,
    description: dbQuest.description || undefined,
    islandDomain: dbQuest.island_domain,
    status: dbQuest.status,
    createdAt: new Date(dbQuest.created_at),
    updatedAt: new Date(dbQuest.updated_at),
    dueDate: dbQuest.due_date ? new Date(dbQuest.due_date) : undefined,
    completedAt: dbQuest.completed_at ? new Date(dbQuest.completed_at) : undefined,
    recurrence: dbQuest.recurrence_type !== 'none' ? {
      type: dbQuest.recurrence_type,
      interval: dbQuest.recurrence_interval,
      daysOfWeek: dbQuest.recurrence_days_of_week || undefined,
      dayOfMonth: dbQuest.recurrence_day_of_month || undefined,
      endDate: dbQuest.recurrence_end_date ? new Date(dbQuest.recurrence_end_date) : undefined,
      maxOccurrences: dbQuest.recurrence_max_occurrences || undefined,
    } : undefined,
    parentQuestId: dbQuest.parent_quest_id || undefined,
    isRecurringInstance: dbQuest.is_recurring_instance,
    completionCount: dbQuest.completion_count,
    totalOccurrences: dbQuest.total_occurrences || undefined,
    tags: dbQuest.tags,
    priority: dbQuest.priority,
    estimatedMinutes: dbQuest.estimated_minutes || undefined,
    userId: dbQuest.user_id,
    notes: dbQuest.notes || undefined,
  };
};

// Transform Quest type to database insert
const transformQuestToDbInsert = (
  quest: CreateQuestData, 
  userId: string
): TablesInsert<'quests'> => {
  return {
    user_id: userId,
    title: quest.title,
    description: quest.description,
    island_domain: quest.islandDomain,
    due_date: quest.dueDate?.toISOString(),
    priority: quest.priority,
    estimated_minutes: quest.estimatedMinutes,
    tags: quest.tags,
    recurrence_type: quest.recurrence?.type || 'none',
    recurrence_interval: quest.recurrence?.interval || 1,
    recurrence_days_of_week: quest.recurrence?.daysOfWeek,
    recurrence_day_of_month: quest.recurrence?.dayOfMonth,
    recurrence_end_date: quest.recurrence?.endDate?.toISOString(),
    recurrence_max_occurrences: quest.recurrence?.maxOccurrences,
  };
};

// Transform database row to QuestCompletionEntry type
const transformDbCompletionToCompletion = (
  dbCompletion: Tables<'quest_completions'>
): QuestCompletionEntry => {
  return {
    id: dbCompletion.id,
    questId: dbCompletion.quest_id,
    userId: dbCompletion.user_id,
    completedAt: new Date(dbCompletion.completed_at),
    notes: dbCompletion.notes || undefined,
    mood: dbCompletion.mood || undefined,
    timeSpentMinutes: dbCompletion.time_spent_minutes || undefined,
  };
};

export class QuestService {
  // Get all quests for a user
  static async getUserQuests(userId: string): Promise<Quest[]> {
    const { data, error } = await supabase
      .from('quests')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching quests:', error);
      throw new Error('Failed to fetch quests');
    }

    return data.map(transformDbQuestToQuest);
  }

  // Get quest by ID
  static async getQuestById(questId: string): Promise<Quest | null> {
    const { data, error } = await supabase
      .from('quests')
      .select('*')
      .eq('id', questId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null; // Not found
      }
      console.error('Error fetching quest:', error);
      throw new Error('Failed to fetch quest');
    }

    return transformDbQuestToQuest(data);
  }

  // Create a new quest
  static async createQuest(questData: CreateQuestData, userId: string): Promise<Quest> {
    const dbInsert = transformQuestToDbInsert(questData, userId);
    
    const { data, error } = await supabase
      .from('quests')
      .insert(dbInsert)
      .select()
      .single();

    if (error) {
      console.error('Error creating quest:', error);
      throw new Error('Failed to create quest');
    }

    return transformDbQuestToQuest(data);
  }

  // Update a quest
  static async updateQuest(questId: string, updates: EditQuestData): Promise<Quest> {
    const dbUpdate: TablesUpdate<'quests'> = {
      title: updates.title,
      description: updates.description,
      island_domain: updates.islandDomain,
      status: updates.status,
      due_date: updates.dueDate?.toISOString(),
      priority: updates.priority,
      estimated_minutes: updates.estimatedMinutes,
      tags: updates.tags,
      notes: updates.notes,
      recurrence_type: updates.recurrence?.type,
      recurrence_interval: updates.recurrence?.interval,
      recurrence_days_of_week: updates.recurrence?.daysOfWeek,
      recurrence_day_of_month: updates.recurrence?.dayOfMonth,
      recurrence_end_date: updates.recurrence?.endDate?.toISOString(),
      recurrence_max_occurrences: updates.recurrence?.maxOccurrences,
    };

    // Remove undefined values
    Object.keys(dbUpdate).forEach(key => {
      if (dbUpdate[key as keyof typeof dbUpdate] === undefined) {
        delete dbUpdate[key as keyof typeof dbUpdate];
      }
    });

    const { data, error } = await supabase
      .from('quests')
      .update(dbUpdate)
      .eq('id', questId)
      .select()
      .single();

    if (error) {
      console.error('Error updating quest:', error);
      throw new Error('Failed to update quest');
    }

    return transformDbQuestToQuest(data);
  }

  // Delete a quest
  static async deleteQuest(questId: string): Promise<void> {
    const { error } = await supabase
      .from('quests')
      .delete()
      .eq('id', questId);

    if (error) {
      console.error('Error deleting quest:', error);
      throw new Error('Failed to delete quest');
    }
  }

  // Complete a quest (creates completion record)
  static async completeQuest(
    questId: string, 
    userId: string, 
    completionData: {
      notes?: string;
      mood?: 'great' | 'good' | 'okay' | 'difficult';
      timeSpentMinutes?: number;
    }
  ): Promise<QuestCompletionEntry> {
    const { data, error } = await supabase
      .from('quest_completions')
      .insert({
        quest_id: questId,
        user_id: userId,
        notes: completionData.notes,
        mood: completionData.mood,
        time_spent_minutes: completionData.timeSpentMinutes,
      })
      .select()
      .single();

    if (error) {
      console.error('Error completing quest:', error);
      throw new Error('Failed to complete quest');
    }

    return transformDbCompletionToCompletion(data);
  }

  // Get quest completion history
  static async getQuestCompletions(questId: string): Promise<QuestCompletionEntry[]> {
    const { data, error } = await supabase
      .from('quest_completions')
      .select('*')
      .eq('quest_id', questId)
      .order('completed_at', { ascending: false });

    if (error) {
      console.error('Error fetching quest completions:', error);
      throw new Error('Failed to fetch quest completions');
    }

    return data.map(transformDbCompletionToCompletion);
  }

  // Get all completions for a user (for analytics)
  static async getUserCompletions(userId: string): Promise<QuestCompletionEntry[]> {
    const { data, error } = await supabase
      .from('quest_completions')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false });

    if (error) {
      console.error('Error fetching user completions:', error);
      throw new Error('Failed to fetch completions');
    }

    return data.map(transformDbCompletionToCompletion);
  }

  // Delete a quest completion
  static async deleteCompletion(completionId: string): Promise<void> {
    const { error } = await supabase
      .from('quest_completions')
      .delete()
      .eq('id', completionId);

    if (error) {
      console.error('Error deleting completion:', error);
      throw new Error('Failed to delete completion');
    }
  }

  // Get quests by island domain
  static async getQuestsByDomain(userId: string, domain: string): Promise<Quest[]> {
    const { data, error } = await supabase
      .from('quests')
      .select('*')
      .eq('user_id', userId)
      .eq('island_domain', domain)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching quests by domain:', error);
      throw new Error('Failed to fetch quests');
    }

    return data.map(transformDbQuestToQuest);
  }

  // Get active quests (non-completed)
  static async getActiveQuests(userId: string): Promise<Quest[]> {
    const { data, error } = await supabase
      .from('quests')
      .select('*')
      .eq('user_id', userId)
      .neq('status', 'completed')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching active quests:', error);
      throw new Error('Failed to fetch active quests');
    }

    return data.map(transformDbQuestToQuest);
  }
}