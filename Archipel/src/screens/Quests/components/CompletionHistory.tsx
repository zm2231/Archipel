/**
 * Completion History Component
 * Shows past completions of a quest
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Card } from '../../../components';
import { Colors, Spacing } from '../../../theme';
import { QuestCompletionEntry } from '../../../types';

interface CompletionHistoryProps {
  history: QuestCompletionEntry[];
}

export const CompletionHistory: React.FC<CompletionHistoryProps> = ({ history }) => {
  const formatDate = (date: Date) => {
    const now = new Date();
    const completedDate = new Date(date);
    const diffTime = now.getTime() - completedDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    
    return completedDate.toLocaleDateString();
  };

  const getMoodEmoji = (mood?: string) => {
    switch (mood) {
      case 'great': return '😊';
      case 'good': return '🙂';
      case 'okay': return '😐';
      case 'difficult': return '😔';
      default: return '✓';
    }
  };

  const renderHistoryItem = ({ item, index }: { item: QuestCompletionEntry; index: number }) => {
    return (
      <View 
        key={item.id}
        style={[
          styles.historyItem,
          index === 0 && styles.mostRecent,
        ]}
        accessible={true}
        accessibilityLabel={`Completion on ${formatDate(item.completedAt)}`}
      >
        <View style={styles.historyHeader}>
          <View style={styles.historyLeft}>
            <Text variant="body" color="textPrimary" style={styles.historyDate}>
              {formatDate(item.completedAt)}
            </Text>
            {item.timeSpentMinutes && (
              <Text variant="caption" color="textSecondary">
                {item.timeSpentMinutes} minutes
              </Text>
            )}
          </View>
          
          <View style={styles.historyRight}>
            <Text variant="h3" style={styles.moodEmoji}>
              {getMoodEmoji(item.mood)}
            </Text>
            {item.mood && (
              <Text variant="caption" color="textSecondary" style={styles.moodText}>
                {item.mood.charAt(0).toUpperCase() + item.mood.slice(1)}
              </Text>
            )}
          </View>
        </View>

        {item.notes && (
          <Text variant="body" color="textSecondary" style={styles.notes}>
            "{item.notes}"
          </Text>
        )}
      </View>
    );
  };

  if (history.length === 0) {
    return null;
  }

  return (
    <Card padding="lg" style={styles.container}>
      <Text variant="h3" color="textPrimary" style={styles.title}>
        Completion History
      </Text>
      <Text variant="caption" color="textSecondary" style={styles.subtitle}>
        {history.length} completion{history.length !== 1 ? 's' : ''}
      </Text>
      
      <View style={styles.list}>
        {history.map((item, index) => (
          <View key={item.id}>
            {renderHistoryItem({ item, index })}
            {index < history.length - 1 && <View style={styles.separator} />}
          </View>
        ))}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  title: {
    marginBottom: Spacing.xs,
    fontWeight: '600',
  },
  subtitle: {
    marginBottom: Spacing.md,
    fontWeight: '500',
  },
  list: {
    maxHeight: 400, // Limit height to prevent excessive scrolling
  },
  historyItem: {
    paddingVertical: Spacing.md,
  },
  mostRecent: {
    backgroundColor: Colors.primaryLight,
    marginHorizontal: -Spacing.lg,
    paddingHorizontal: Spacing.lg,
    borderRadius: 8,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  historyLeft: {
    flex: 1,
  },
  historyDate: {
    fontWeight: '600',
    marginBottom: 2,
  },
  historyRight: {
    alignItems: 'center',
    minWidth: 50,
  },
  moodEmoji: {
    fontSize: 24,
    marginBottom: 2,
  },
  moodText: {
    fontSize: 10,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  notes: {
    fontStyle: 'italic',
    lineHeight: 18,
    paddingLeft: Spacing.sm,
    borderLeftWidth: 2,
    borderLeftColor: Colors.border,
  },
  separator: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.sm,
  },
});

export default CompletionHistory;