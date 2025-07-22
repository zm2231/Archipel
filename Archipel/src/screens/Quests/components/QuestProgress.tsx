/**
 * Quest Progress Component
 * Shows progress statistics and streak information
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card } from '../../../components';
import { Colors, Spacing } from '../../../theme';
import { Quest, QuestCompletionEntry } from '../../../types';

interface QuestProgressProps {
  quest: Quest;
  completionHistory: QuestCompletionEntry[];
}

export const QuestProgress: React.FC<QuestProgressProps> = ({
  quest,
  completionHistory,
}) => {
  // Calculate streak (consecutive completions)
  const calculateStreak = (): number => {
    if (!quest.recurrence || quest.recurrence.type === 'none') {
      return quest.completionCount > 0 ? 1 : 0;
    }

    const sortedHistory = [...completionHistory].sort(
      (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    );

    if (sortedHistory.length === 0) return 0;

    const now = new Date();
    const intervalMs = getIntervalMs(quest.recurrence.type, quest.recurrence.interval);
    let streak = 0;
    let expectedDate = now;

    for (const completion of sortedHistory) {
      const completionDate = new Date(completion.completedAt);
      const timeDiff = Math.abs(expectedDate.getTime() - completionDate.getTime());
      
      // Allow some flexibility (within the interval period)
      if (timeDiff <= intervalMs * 1.5) {
        streak++;
        expectedDate = new Date(expectedDate.getTime() - intervalMs);
      } else {
        break;
      }
    }

    return streak;
  };

  const getIntervalMs = (type: string, interval: number): number => {
    switch (type) {
      case 'daily': return interval * 24 * 60 * 60 * 1000;
      case 'weekly': return interval * 7 * 24 * 60 * 60 * 1000;
      case 'monthly': return interval * 30 * 24 * 60 * 60 * 1000; // Approximate
      case 'yearly': return interval * 365 * 24 * 60 * 60 * 1000; // Approximate
      default: return 0;
    }
  };

  // Calculate average mood
  const calculateAverageMood = (): { average: number; label: string } => {
    const moodValues = { great: 4, good: 3, okay: 2, difficult: 1 };
    const moodLabels = { 4: 'Great', 3: 'Good', 2: 'Okay', 1: 'Difficult' };
    
    const moodEntries = completionHistory
      .filter(h => h.mood)
      .map(h => moodValues[h.mood as keyof typeof moodValues]);
    
    if (moodEntries.length === 0) return { average: 0, label: 'No data' };
    
    const average = moodEntries.reduce((sum, mood) => sum + mood, 0) / moodEntries.length;
    const roundedAverage = Math.round(average) as keyof typeof moodLabels;
    
    return { average, label: moodLabels[roundedAverage] || 'Good' };
  };

  // Calculate average time spent
  const calculateAverageTime = (): number => {
    const timeEntries = completionHistory
      .filter(h => h.timeSpentMinutes)
      .map(h => h.timeSpentMinutes!);
    
    if (timeEntries.length === 0) return 0;
    
    return Math.round(timeEntries.reduce((sum, time) => sum + time, 0) / timeEntries.length);
  };

  const streak = calculateStreak();
  const averageMood = calculateAverageMood();
  const averageTime = calculateAverageTime();
  const isRecurring = quest.recurrence && quest.recurrence.type !== 'none';

  const stats = [
    {
      label: 'Total Completions',
      value: quest.completionCount.toString(),
      subtext: isRecurring ? 'times completed' : quest.completionCount > 0 ? 'completed' : 'not completed',
    },
    ...(isRecurring ? [{
      label: 'Current Streak',
      value: streak.toString(),
      subtext: streak === 1 ? 'completion' : 'in a row',
    }] : []),
    ...(averageMood.average > 0 ? [{
      label: 'Average Mood',
      value: averageMood.label,
      subtext: 'how it usually goes',
    }] : []),
    ...(averageTime > 0 ? [{
      label: 'Average Time',
      value: `${averageTime}min`,
      subtext: 'typical duration',
    }] : []),
  ];

  if (stats.length <= 1) {
    return null; // Don't show progress card if there's not enough data
  }

  return (
    <Card padding="lg" style={styles.container}>
      <Text variant="h3" color="textPrimary" style={styles.title}>
        Progress & Stats
      </Text>
      
      <View style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <View 
            key={stat.label}
            style={[
              styles.statItem,
              index % 2 === 1 && styles.statItemRight,
            ]}
            accessible={true}
            accessibilityLabel={`${stat.label}: ${stat.value}`}
          >
            <Text variant="h3" color="primary" style={styles.statValue}>
              {stat.value}
            </Text>
            <Text variant="label" color="textPrimary" style={styles.statLabel}>
              {stat.label}
            </Text>
            <Text variant="caption" color="textSecondary" style={styles.statSubtext}>
              {stat.subtext}
            </Text>
          </View>
        ))}
      </View>

      {/* Progress insights */}
      {isRecurring && completionHistory.length >= 3 && (
        <View style={styles.insightsSection}>
          <Text variant="label" color="textPrimary" style={styles.insightsTitle}>
            Insights
          </Text>
          
          {streak >= 3 && (
            <Text variant="caption" color="lushGreen" style={styles.insight}>
              🔥 You're on a {streak}-completion streak! Keep it up!
            </Text>
          )}
          
          {averageMood.average >= 3.5 && (
            <Text variant="caption" color="lushGreen" style={styles.insight}>
              😊 This quest usually goes well for you
            </Text>
          )}
          
          {averageMood.average <= 2 && (
            <Text variant="caption" color="warning" style={styles.insight}>
              💪 This quest can be challenging - be kind to yourself
            </Text>
          )}
          
          {quest.estimatedMinutes && averageTime > 0 && Math.abs(averageTime - quest.estimatedMinutes) > quest.estimatedMinutes * 0.5 && (
            <Text variant="caption" color="textSecondary" style={styles.insight}>
              ⏱️ Consider updating your time estimate to {averageTime} minutes
            </Text>
          )}
        </View>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  title: {
    marginBottom: Spacing.md,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  statItem: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statItemRight: {
    marginLeft: Spacing.sm,
  },
  statValue: {
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 2,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statSubtext: {
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 12,
  },
  insightsSection: {
    marginTop: Spacing.lg,
    padding: Spacing.md,
    backgroundColor: Colors.primaryLight,
    borderRadius: 8,
    gap: Spacing.xs,
  },
  insightsTitle: {
    fontWeight: '600',
    marginBottom: Spacing.xs,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  insight: {
    fontWeight: '500',
    lineHeight: 16,
  },
});

export default QuestProgress;