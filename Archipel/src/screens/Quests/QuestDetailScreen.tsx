/**
 * Quest Detail Screen
 * Shows detailed quest information with completion tracking
 */

import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, Button, Card, TextInput, IslandIcon } from '../../components';
import { Colors, Spacing } from '../../theme';
import { Quest, QuestCompletionEntry } from '../../types';
import { CompletionHistory } from './components/CompletionHistory';
import { QuestProgress } from './components/QuestProgress';

interface QuestDetailScreenProps {
  quest: Quest;
  completionHistory: QuestCompletionEntry[];
  onComplete: (questId: string, data: { notes?: string; mood?: 'great' | 'good' | 'okay' | 'difficult'; timeSpentMinutes?: number }) => void;
  onEdit: () => void;
  onDelete: () => void;
  onBack: () => void;
}

export const QuestDetailScreen: React.FC<QuestDetailScreenProps> = ({
  quest,
  completionHistory,
  onComplete,
  onEdit,
  onDelete,
  onBack,
}) => {
  const insets = useSafeAreaInsets();
  const [completionNotes, setCompletionNotes] = useState('');
  const [completionMood, setCompletionMood] = useState<'great' | 'good' | 'okay' | 'difficult'>('good');
  const [timeSpent, setTimeSpent] = useState('');
  const [showCompletionForm, setShowCompletionForm] = useState(false);

  const isCompleted = quest.status === 'completed';
  const isOverdue = quest.dueDate && new Date(quest.dueDate) < new Date() && !isCompleted;

  const handleCompleteQuest = () => {
    if (isCompleted) return;

    const data = {
      notes: completionNotes.trim() || undefined,
      mood: completionMood,
      timeSpentMinutes: timeSpent ? parseInt(timeSpent, 10) || undefined : undefined,
    };

    onComplete(quest.id, data);
    setShowCompletionForm(false);
    setCompletionNotes('');
    setTimeSpent('');
  };

  const handleDeletePress = () => {
    Alert.alert(
      'Delete Quest',
      `Are you sure you want to delete "${quest.title}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: onDelete },
      ]
    );
  };

  const formatDueDate = (dueDate: Date) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    if (diffDays === -1) return '1 day overdue';
    if (diffDays < -1) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays <= 7) return `Due in ${diffDays} days`;
    
    return due.toLocaleDateString();
  };

  const getRecurrenceText = () => {
    if (!quest.recurrence || quest.recurrence.type === 'none') return 'One-time quest';
    
    const { type, interval } = quest.recurrence;
    const intervalText = interval === 1 ? '' : `${interval} `;
    const typeText = interval === 1 ? type.slice(0, -2) : type; // Remove 'ly' for singular
    
    return `Repeats every ${intervalText}${typeText}`;
  };

  const getPriorityColor = () => {
    switch (quest.priority) {
      case 'high': return Colors.error;
      case 'medium': return Colors.warning;
      case 'low': return Colors.textSecondary;
      default: return Colors.textSecondary;
    }
  };

  const moodOptions = [
    { value: 'great', label: 'Great', emoji: '😊' },
    { value: 'good', label: 'Good', emoji: '🙂' },
    { value: 'okay', label: 'Okay', emoji: '😐' },
    { value: 'difficult', label: 'Difficult', emoji: '😔' },
  ] as const;

  return (
    <ScrollView 
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      accessible={true}
      accessibilityLabel="Quest details"
    >
      {/* Header */}
      <View style={styles.header}>
        <Button
          title="← Back"
          variant="ghost"
          onPress={onBack}
          style={styles.backButton}
          accessible={true}
          accessibilityHint="Go back to quest list"
        />
      </View>

      {/* Quest Info */}
      <Card padding="lg" style={styles.questCard}>
        <View style={styles.questHeader}>
          <IslandIcon
            type={quest.islandDomain}
            size={32}
            active={!isCompleted}
          />
          <View style={styles.questInfo}>
            <Text 
              variant="h3" 
              color={isCompleted ? 'textSecondary' : 'textPrimary'}
              style={[
                styles.questTitle,
                isCompleted && styles.completedText,
              ]}
            >
              {quest.title}
            </Text>
            <View style={styles.questMeta}>
              <View style={[styles.priorityDot, { backgroundColor: getPriorityColor() }]} />
              <Text variant="caption" color="textSecondary">
                {quest.priority.charAt(0).toUpperCase() + quest.priority.slice(1)} priority
              </Text>
              <Text variant="caption" color="textSecondary">
                •
              </Text>
              <Text variant="caption" color={isOverdue ? 'error' : 'textSecondary'}>
                {quest.islandDomain.charAt(0).toUpperCase() + quest.islandDomain.slice(1)} Island
              </Text>
            </View>
          </View>
        </View>

        {quest.description && (
          <Text variant="body" color="textSecondary" style={styles.description}>
            {quest.description}
          </Text>
        )}

        {/* Due Date & Timing */}
        <View style={styles.timingSection}>
          {quest.dueDate && (
            <View style={styles.timingItem}>
              <Text variant="caption" color={isOverdue ? 'error' : 'textSecondary'}>
                {formatDueDate(quest.dueDate)}
              </Text>
            </View>
          )}
          
          <View style={styles.timingItem}>
            <Text variant="caption" color="textSecondary">
              {getRecurrenceText()}
            </Text>
          </View>

          {quest.estimatedMinutes && (
            <View style={styles.timingItem}>
              <Text variant="caption" color="textSecondary">
                Estimated time: {quest.estimatedMinutes} minutes
              </Text>
            </View>
          )}
        </View>

        {/* Quest Status */}
        <View style={styles.statusSection}>
          <Text 
            variant="label" 
            color={
              quest.status === 'completed' ? 'lushGreen' :
              quest.status === 'paused' ? 'warning' :
              'primary'
            }
            style={styles.statusText}
          >
            {quest.status.charAt(0).toUpperCase() + quest.status.slice(1)}
          </Text>
          
          {isCompleted && quest.completedAt && (
            <Text variant="caption" color="textSecondary">
              Completed on {new Date(quest.completedAt).toLocaleDateString()}
            </Text>
          )}
        </View>
      </Card>

      {/* Progress & Stats */}
      <QuestProgress 
        quest={quest}
        completionHistory={completionHistory}
      />

      {/* Completion Form */}
      {!isCompleted && (
        <Card padding="lg" style={styles.completionCard}>
          <Text variant="h3" color="textPrimary" style={styles.sectionTitle}>
            Mark as Complete
          </Text>
          
          {!showCompletionForm ? (
            <Button
              title="Complete Quest"
              variant="primary"
              onPress={() => setShowCompletionForm(true)}
              accessible={true}
              accessibilityHint="Mark this quest as completed"
            />
          ) : (
            <View style={styles.completionForm}>
              {/* Mood Selection */}
              <View style={styles.formSection}>
                <Text variant="label" color="textPrimary" style={styles.formLabel}>
                  How did it go?
                </Text>
                <View style={styles.moodRow}>
                  {moodOptions.map((mood) => (
                    <Button
                      key={mood.value}
                      title={`${mood.emoji} ${mood.label}`}
                      variant={completionMood === mood.value ? 'primary' : 'outline'}
                      onPress={() => setCompletionMood(mood.value)}
                      style={styles.moodButton}
                      accessible={true}
                      accessibilityLabel={`Mood: ${mood.label}`}
                    />
                  ))}
                </View>
              </View>

              {/* Time Spent */}
              <View style={styles.formSection}>
                <TextInput
                  label="Time spent (minutes)"
                  value={timeSpent}
                  onChangeText={setTimeSpent}
                  placeholder="Optional"
                  keyboardType="numeric"
                  accessible={true}
                  accessibilityHint="How long did this quest take?"
                />
              </View>

              {/* Completion Notes */}
              <View style={styles.formSection}>
                <TextInput
                  label="Notes (optional)"
                  value={completionNotes}
                  onChangeText={setCompletionNotes}
                  placeholder="Any thoughts or reflections..."
                  multiline
                  numberOfLines={3}
                  maxLength={500}
                  accessible={true}
                  accessibilityHint="Add optional notes about completing this quest"
                />
              </View>

              {/* Form Actions */}
              <View style={styles.formActions}>
                <Button
                  title="Cancel"
                  variant="outline"
                  onPress={() => setShowCompletionForm(false)}
                  style={styles.formButton}
                />
                <Button
                  title="Complete"
                  variant="primary"
                  onPress={handleCompleteQuest}
                  style={styles.formButton}
                />
              </View>
            </View>
          )}
        </Card>
      )}

      {/* Completion History */}
      {completionHistory.length > 0 && (
        <CompletionHistory history={completionHistory} />
      )}

      {/* Actions */}
      <View style={styles.actions}>
        <Button
          title="Edit Quest"
          variant="outline"
          onPress={onEdit}
          style={styles.actionButton}
          accessible={true}
          accessibilityHint="Edit quest details"
        />
        <Button
          title="Delete Quest"
          variant="outline"
          onPress={handleDeletePress}
          style={[styles.actionButton, styles.deleteButton]}
          accessible={true}
          accessibilityHint="Delete this quest"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
  },
  content: {
    padding: Spacing.screenPadding,
    paddingBottom: Spacing.xl,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  backButton: {
    alignSelf: 'flex-start',
  },
  questCard: {
    marginBottom: Spacing.lg,
  },
  questHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  questInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  questTitle: {
    marginBottom: Spacing.xs,
    fontWeight: '700',
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
  questMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  description: {
    marginBottom: Spacing.md,
    lineHeight: 20,
  },
  timingSection: {
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  timingItem: {
    flexDirection: 'row',
  },
  statusSection: {
    alignItems: 'flex-start',
  },
  statusText: {
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.xs,
  },
  completionCard: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
    fontWeight: '600',
  },
  completionForm: {
    gap: Spacing.lg,
  },
  formSection: {
    gap: Spacing.sm,
  },
  formLabel: {
    fontWeight: '600',
  },
  moodRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  moodButton: {
    minWidth: 80,
  },
  formActions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  formButton: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  actionButton: {
    flex: 1,
  },
  deleteButton: {
    borderColor: Colors.error,
  },
});

export default QuestDetailScreen;