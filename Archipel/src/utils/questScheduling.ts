/**
 * Quest Scheduling Utilities
 * Logic for handling recurring quest instances and scheduling
 */

import { Quest, QuestRecurrence } from '../types';

/**
 * Generate the next due date for a recurring quest
 */
export const getNextDueDate = (
  recurrence: QuestRecurrence,
  fromDate: Date = new Date()
): Date | null => {
  if (recurrence.type === 'none') return null;

  const next = new Date(fromDate);
  
  switch (recurrence.type) {
    case 'daily':
      next.setDate(next.getDate() + recurrence.interval);
      break;
      
    case 'weekly':
      if (recurrence.daysOfWeek && recurrence.daysOfWeek.length > 0) {
        // Find next occurrence based on days of week
        const currentDay = next.getDay();
        const sortedDays = [...recurrence.daysOfWeek].sort();
        
        // Find next day in this week
        let nextDay = sortedDays.find(day => day > currentDay);
        
        if (nextDay !== undefined) {
          // Next occurrence is this week
          next.setDate(next.getDate() + (nextDay - currentDay));
        } else {
          // Next occurrence is next week
          const daysToAdd = (7 - currentDay) + sortedDays[0] + (7 * (recurrence.interval - 1));
          next.setDate(next.getDate() + daysToAdd);
        }
      } else {
        // Default to weekly from current day
        next.setDate(next.getDate() + (7 * recurrence.interval));
      }
      break;
      
    case 'monthly':
      if (recurrence.dayOfMonth) {
        next.setMonth(next.getMonth() + recurrence.interval);
        next.setDate(Math.min(recurrence.dayOfMonth, getLastDayOfMonth(next)));
      } else {
        next.setMonth(next.getMonth() + recurrence.interval);
      }
      break;
      
    case 'yearly':
      next.setFullYear(next.getFullYear() + recurrence.interval);
      break;
      
    default:
      return null;
  }
  
  // Check if we've exceeded the end date
  if (recurrence.endDate && next > recurrence.endDate) {
    return null;
  }
  
  return next;
};

/**
 * Check if a recurring quest should generate a new instance
 */
export const shouldGenerateNewInstance = (
  quest: Quest,
  lastCompletedDate?: Date
): boolean => {
  if (!quest.recurrence || quest.recurrence.type === 'none') {
    return false;
  }
  
  // Check if we've reached max occurrences
  if (quest.recurrence.maxOccurrences && quest.completionCount >= quest.recurrence.maxOccurrences) {
    return false;
  }
  
  // Check if we've exceeded end date
  if (quest.recurrence.endDate && new Date() > quest.recurrence.endDate) {
    return false;
  }
  
  const baseDate = lastCompletedDate || quest.createdAt;
  const nextDue = getNextDueDate(quest.recurrence, baseDate);
  
  if (!nextDue) return false;
  
  // Generate new instance if next due date has passed
  return new Date() >= nextDue;
};

/**
 * Create a new quest instance from a recurring quest
 */
export const createRecurringInstance = (
  parentQuest: Quest,
  _instanceNumber: number
): Omit<Quest, 'id' | 'createdAt' | 'updatedAt'> => {
  const nextDueDate = getNextDueDate(
    parentQuest.recurrence!,
    parentQuest.completedAt || parentQuest.createdAt
  );
  
  return {
    title: parentQuest.title,
    description: parentQuest.description,
    islandDomain: parentQuest.islandDomain,
    status: 'active',
    dueDate: nextDueDate || undefined,
    completedAt: undefined,
    recurrence: parentQuest.recurrence,
    parentQuestId: parentQuest.id,
    isRecurringInstance: true,
    completionCount: 0,
    totalOccurrences: parentQuest.totalOccurrences,
    tags: [...parentQuest.tags],
    priority: parentQuest.priority,
    estimatedMinutes: parentQuest.estimatedMinutes,
    userId: parentQuest.userId,
    notes: undefined,
  };
};

/**
 * Calculate all upcoming due dates for a recurring quest
 */
export const getUpcomingDueDates = (
  recurrence: QuestRecurrence,
  startDate: Date = new Date(),
  count: number = 10
): Date[] => {
  if (recurrence.type === 'none') return [];
  
  const dates: Date[] = [];
  let currentDate = new Date(startDate);
  
  for (let i = 0; i < count; i++) {
    const nextDate = getNextDueDate(recurrence, currentDate);
    if (!nextDate) break;
    
    dates.push(nextDate);
    currentDate = nextDate;
  }
  
  return dates;
};

/**
 * Check if a quest is overdue
 */
export const isQuestOverdue = (quest: Quest): boolean => {
  if (!quest.dueDate || quest.status === 'completed') return false;
  return new Date(quest.dueDate) < new Date();
};

/**
 * Get the time until a quest is due (in milliseconds)
 */
export const getTimeUntilDue = (quest: Quest): number | null => {
  if (!quest.dueDate) return null;
  return new Date(quest.dueDate).getTime() - new Date().getTime();
};

/**
 * Format time remaining until due date
 */
export const formatTimeUntilDue = (quest: Quest): string | null => {
  const timeMs = getTimeUntilDue(quest);
  if (timeMs === null) return null;
  
  const isOverdue = timeMs < 0;
  const absTimeMs = Math.abs(timeMs);
  
  const days = Math.floor(absTimeMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((absTimeMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((absTimeMs % (1000 * 60 * 60)) / (1000 * 60));
  
  let timeStr = '';
  if (days > 0) {
    timeStr = `${days}d ${hours}h`;
  } else if (hours > 0) {
    timeStr = `${hours}h ${minutes}m`;
  } else {
    timeStr = `${minutes}m`;
  }
  
  return isOverdue ? `${timeStr} overdue` : `${timeStr} remaining`;
};

/**
 * Get quest priority score for sorting (higher = more urgent)
 */
export const getQuestPriorityScore = (quest: Quest): number => {
  let score = 0;
  
  // Base priority
  switch (quest.priority) {
    case 'high': score += 100; break;
    case 'medium': score += 50; break;
    case 'low': score += 10; break;
  }
  
  // Due date urgency
  const timeMs = getTimeUntilDue(quest);
  if (timeMs !== null) {
    if (timeMs < 0) {
      // Overdue - very high priority
      score += 1000 + Math.abs(timeMs) / (1000 * 60 * 60); // More overdue = higher priority
    } else if (timeMs < 24 * 60 * 60 * 1000) {
      // Due within 24 hours
      score += 500;
    } else if (timeMs < 7 * 24 * 60 * 60 * 1000) {
      // Due within a week
      score += 100;
    }
  }
  
  return score;
};

/**
 * Validate recurrence settings
 */
export const validateRecurrence = (recurrence: QuestRecurrence): string[] => {
  const errors: string[] = [];
  
  if (recurrence.interval < 1) {
    errors.push('Interval must be at least 1');
  }
  
  if (recurrence.type === 'weekly') {
    if (!recurrence.daysOfWeek || recurrence.daysOfWeek.length === 0) {
      errors.push('At least one day must be selected for weekly recurrence');
    }
  }
  
  if (recurrence.type === 'monthly') {
    if (recurrence.dayOfMonth && (recurrence.dayOfMonth < 1 || recurrence.dayOfMonth > 31)) {
      errors.push('Day of month must be between 1 and 31');
    }
  }
  
  if (recurrence.endDate && recurrence.endDate <= new Date()) {
    errors.push('End date must be in the future');
  }
  
  if (recurrence.maxOccurrences && recurrence.maxOccurrences < 1) {
    errors.push('Max occurrences must be at least 1');
  }
  
  return errors;
};

/**
 * Helper function to get last day of month
 */
const getLastDayOfMonth = (date: Date): number => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
};

/**
 * Generate a smart recurrence suggestion based on quest title and domain
 */
export const suggestRecurrence = (title: string, domain: string): QuestRecurrence | undefined => {
  const titleLower = title.toLowerCase();
  
  // Daily patterns
  if (titleLower.includes('daily') || titleLower.includes('every day') || 
      titleLower.includes('brush') || titleLower.includes('medication') ||
      titleLower.includes('exercise') || titleLower.includes('water')) {
    return { type: 'daily', interval: 1 };
  }
  
  // Weekly patterns
  if (titleLower.includes('weekly') || titleLower.includes('every week') ||
      titleLower.includes('laundry') || titleLower.includes('grocery') ||
      titleLower.includes('clean')) {
    return { type: 'weekly', interval: 1, daysOfWeek: [0] }; // Sunday default
  }
  
  // Monthly patterns  
  if (titleLower.includes('monthly') || titleLower.includes('every month') ||
      titleLower.includes('bills') || titleLower.includes('rent') ||
      titleLower.includes('subscription')) {
    return { type: 'monthly', interval: 1, dayOfMonth: 1 };
  }
  
  // Domain-based suggestions
  if (domain === 'home') {
    return { type: 'weekly', interval: 1, daysOfWeek: [6] }; // Saturday for home tasks
  }
  
  if (domain === 'people') {
    return { type: 'weekly', interval: 2, daysOfWeek: [0] }; // Bi-weekly Sunday for people
  }
  
  if (domain === 'self') {
    return { type: 'daily', interval: 1 }; // Daily for self-care
  }
  
  return undefined;
};