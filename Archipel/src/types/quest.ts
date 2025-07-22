/**
 * Quest Types and Data Models
 * Core data structures for the quest management system
 */

export type IslandDomain = 'home' | 'people' | 'events' | 'self';

export type QuestStatus = 'active' | 'completed' | 'paused' | 'archived';

export type RecurrenceType = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface QuestRecurrence {
  type: RecurrenceType;
  interval: number; // e.g., every 2 weeks = type: 'weekly', interval: 2
  daysOfWeek?: number[]; // 0-6, Sunday = 0
  dayOfMonth?: number; // 1-31
  endDate?: Date;
  maxOccurrences?: number;
}

export interface Quest {
  id: string;
  title: string;
  description?: string;
  islandDomain: IslandDomain;
  status: QuestStatus;
  
  // Timing
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  completedAt?: Date;
  
  // Recurrence
  recurrence?: QuestRecurrence;
  parentQuestId?: string; // For recurring quest instances
  isRecurringInstance: boolean;
  
  // Progress tracking
  completionCount: number;
  totalOccurrences?: number; // For finite recurring quests
  
  // Metadata
  tags: string[];
  priority: 'low' | 'medium' | 'high';
  estimatedMinutes?: number;
  
  // User context
  userId: string;
  notes?: string;
}

export interface QuestCompletionEntry {
  id: string;
  questId: string;
  userId: string;
  completedAt: Date;
  notes?: string;
  mood?: 'great' | 'good' | 'okay' | 'difficult';
  timeSpentMinutes?: number;
}

export interface QuestTemplate {
  id: string;
  title: string;
  description?: string;
  islandDomain: IslandDomain;
  suggestedRecurrence?: QuestRecurrence;
  tags: string[];
  estimatedMinutes?: number;
  category: string; // e.g., "Health", "Social", "Work"
}

// Form data types for quest creation/editing
export interface CreateQuestData {
  title: string;
  description?: string;
  islandDomain: IslandDomain;
  dueDate?: Date;
  recurrence?: QuestRecurrence;
  priority: 'low' | 'medium' | 'high';
  estimatedMinutes?: number;
  tags: string[];
}

export interface EditQuestData extends Partial<CreateQuestData> {
  status?: QuestStatus;
  notes?: string;
}