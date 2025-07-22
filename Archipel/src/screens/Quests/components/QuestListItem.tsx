/**
 * Quest List Item Component
 * Individual quest item in the list with actions
 */

import React from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Text, Card, IslandIcon } from '../../../components';
import { Colors, Spacing } from '../../../theme';
import { Quest } from '../../../types';

interface QuestListItemProps {
  quest: Quest;
  onPress: () => void;
  onComplete: () => void;
  onEdit: () => void;
}

export const QuestListItem: React.FC<QuestListItemProps> = ({
  quest,
  onPress,
  onComplete,
  onEdit,
}) => {
  const isCompleted = quest.status === 'completed';
  const isOverdue = quest.dueDate && new Date(quest.dueDate) < new Date() && !isCompleted;
  
  const handleCompletePress = () => {
    if (isCompleted) return;
    
    Alert.alert(
      'Complete Quest',
      `Mark "${quest.title}" as completed?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Complete', style: 'default', onPress: onComplete },
      ]
    );
  };

  const getPriorityColor = () => {
    switch (quest.priority) {
      case 'high': return Colors.error;
      case 'medium': return Colors.warning;
      case 'low': return Colors.textSecondary;
      default: return Colors.textSecondary;
    }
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
    if (!quest.recurrence) return null;
    
    const { type, interval } = quest.recurrence;
    if (type === 'none') return null;
    
    const intervalText = interval === 1 ? '' : `${interval} `;
    const typeText = interval === 1 ? type.slice(0, -2) : type; // Remove 'ly' for singular
    
    return `Every ${intervalText}${typeText}`;
  };

  return (
    <Card 
      padding="md" 
      style={[
        styles.container,
        isCompleted && styles.completedContainer,
        isOverdue && styles.overdueContainer,
      ]}
    >
      <TouchableOpacity 
        style={styles.content}
        onPress={onPress}
        accessible={true}
        accessibilityLabel={`Quest: ${quest.title}`}
        accessibilityHint="Tap to view quest details"
      >
        <View style={styles.header}>
          <View style={styles.leftContent}>
            <IslandIcon
              type={quest.islandDomain}
              size={24}
              active={!isCompleted}
            />
            <View style={styles.textContent}>
              <Text 
                variant="body" 
                color={isCompleted ? 'textSecondary' : 'textPrimary'}
                style={[
                  styles.title,
                  isCompleted && styles.completedText,
                ]}
              >
                {quest.title}
              </Text>
              {quest.description && (
                <Text 
                  variant="caption" 
                  color="textSecondary" 
                  style={styles.description}
                  numberOfLines={2}
                >
                  {quest.description}
                </Text>
              )}
            </View>
          </View>
          
          <View style={styles.rightContent}>
            {/* Priority Indicator */}
            <View style={[
              styles.priorityDot, 
              { backgroundColor: getPriorityColor() }
            ]} />
          </View>
        </View>

        {/* Quest Metadata */}
        <View style={styles.metadata}>
          <View style={styles.metadataRow}>
            {quest.dueDate && (
              <Text 
                variant="caption" 
                color={isOverdue ? 'error' : 'textSecondary'}
                style={[styles.metadataText, isOverdue && styles.overdueText]}
              >
                {formatDueDate(quest.dueDate)}
              </Text>
            )}
            
            {getRecurrenceText() && (
              <Text variant="caption" color="textSecondary" style={styles.metadataText}>
                {getRecurrenceText()}
              </Text>
            )}
            
            {quest.estimatedMinutes && (
              <Text variant="caption" color="textSecondary" style={styles.metadataText}>
                ~{quest.estimatedMinutes}min
              </Text>
            )}
          </View>

          {quest.completionCount > 0 && (
            <Text variant="caption" color="lushGreen" style={styles.completionText}>
              Completed {quest.completionCount} time{quest.completionCount !== 1 ? 's' : ''}
            </Text>
          )}
        </View>
      </TouchableOpacity>

      {/* Action Buttons */}
      <View style={styles.actions}>
        {!isCompleted && (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleCompletePress}
            accessible={true}
            accessibilityLabel="Mark as complete"
            accessibilityRole="button"
          >
            <Text variant="caption" color="lushGreen" style={styles.actionText}>
              Complete
            </Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity
          style={styles.actionButton}
          onPress={onEdit}
          accessible={true}
          accessibilityLabel="Edit quest"
          accessibilityRole="button"
        >
          <Text variant="caption" color="primary" style={styles.actionText}>
            Edit
          </Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  completedContainer: {
    opacity: 0.7,
    backgroundColor: Colors.backgroundSecondary,
  },
  overdueContainer: {
    borderLeftWidth: 4,
    borderLeftColor: Colors.error,
  },
  content: {
    marginBottom: Spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  leftContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  textContent: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  title: {
    fontWeight: '600',
    marginBottom: 2,
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
  description: {
    lineHeight: 18,
  },
  rightContent: {
    alignItems: 'center',
    marginLeft: Spacing.md,
  },
  priorityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  metadata: {
    gap: Spacing.xs,
  },
  metadataRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  metadataText: {
    fontSize: 11,
    fontWeight: '500',
  },
  overdueText: {
    fontWeight: '600',
  },
  completionText: {
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  actionButton: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  actionText: {
    fontWeight: '600',
    fontSize: 12,
  },
});

export default QuestListItem;