/**
 * Quests by Island Component
 * Shows quests grouped by island domain
 */

import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Card, IslandIcon } from '../../../components';
import { Colors, Spacing } from '../../../theme';
import { Quest, IslandDomain } from '../../../types';

interface QuestsByIslandProps {
  quests: Quest[];
  onQuestPress: (quest: Quest) => void;
  onIslandPress: (domain: IslandDomain) => void;
}

const ISLAND_INFO = {
  home: {
    name: 'Home Island',
    description: 'Household tasks and living space',
    color: Colors.oceanBlue,
  },
  people: {
    name: 'People Island', 
    description: 'Social connections and relationships',
    color: Colors.lushGreen,
  },
  events: {
    name: 'Events Island',
    description: 'Important dates and milestones',
    color: Colors.warmYellow,
  },
  self: {
    name: 'Self Island',
    description: 'Personal growth and well-being',
    color: Colors.primary,
  },
} as const;

export const QuestsByIsland: React.FC<QuestsByIslandProps> = ({
  quests,
  onQuestPress,
  onIslandPress,
}) => {
  // Group quests by island domain
  const questsByDomain = quests.reduce((acc, quest) => {
    if (!acc[quest.islandDomain]) {
      acc[quest.islandDomain] = [];
    }
    acc[quest.islandDomain].push(quest);
    return acc;
  }, {} as Record<IslandDomain, Quest[]>);

  // Sort quests within each domain by priority and due date
  Object.keys(questsByDomain).forEach(domain => {
    questsByDomain[domain as IslandDomain].sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
      
      if (priorityDiff !== 0) return priorityDiff;
      
      if (a.dueDate && b.dueDate) {
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      if (a.dueDate) return -1;
      if (b.dueDate) return 1;
      
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  });

  const renderQuestItem = (quest: Quest) => {
    const isOverdue = quest.dueDate && new Date(quest.dueDate) < new Date() && quest.status !== 'completed';
    const isCompleted = quest.status === 'completed';
    
    return (
      <TouchableOpacity
        key={quest.id}
        style={[
          styles.questItem,
          isCompleted && styles.questItemCompleted,
          isOverdue && styles.questItemOverdue,
        ]}
        onPress={() => onQuestPress(quest)}
        accessible={true}
        accessibilityLabel={`Quest: ${quest.title}`}
        accessibilityHint="Tap to view quest details"
      >
        <View style={styles.questContent}>
          <Text 
            variant="body" 
            color={isCompleted ? 'textSecondary' : 'textPrimary'}
            style={[
              styles.questTitle,
              isCompleted && styles.questTitleCompleted,
            ]}
            numberOfLines={2}
          >
            {quest.title}
          </Text>
          
          <View style={styles.questMeta}>
            {quest.dueDate && (
              <Text 
                variant="caption" 
                color={isOverdue ? 'error' : 'textSecondary'}
                style={[styles.questDue, isOverdue && styles.questDueOverdue]}
              >
                {formatDueDate(quest.dueDate)}
              </Text>
            )}
            
            <View style={[
              styles.priorityDot, 
              { backgroundColor: getPriorityColor(quest.priority) }
            ]} />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderIslandSection = (domain: IslandDomain) => {
    const domainQuests = questsByDomain[domain] || [];
    const activeQuests = domainQuests.filter(q => q.status === 'active');
    const info = ISLAND_INFO[domain];

    if (domainQuests.length === 0) return null;

    return (
      <Card key={domain} padding="md" style={styles.islandCard} variant={domain}>
        <TouchableOpacity 
          style={styles.islandHeader}
          onPress={() => onIslandPress(domain)}
          accessible={true}
          accessibilityLabel={`${info.name} - ${activeQuests.length} active quests`}
          accessibilityHint="Tap to view all quests for this island"
        >
          <IslandIcon type={domain} size={24} active={activeQuests.length > 0} />
          <View style={styles.islandInfo}>
            <Text variant="label" color="textPrimary" style={styles.islandName}>
              {info.name}
            </Text>
            <Text variant="caption" color="textSecondary">
              {activeQuests.length} active • {domainQuests.length} total
            </Text>
          </View>
          <Text variant="body" color="textSecondary" style={styles.chevron}>
            ›
          </Text>
        </TouchableOpacity>

        {/* Show up to 3 active quests */}
        <View style={styles.questPreview}>
          {activeQuests.slice(0, 3).map(renderQuestItem)}
          
          {activeQuests.length > 3 && (
            <TouchableOpacity
              style={styles.moreQuests}
              onPress={() => onIslandPress(domain)}
              accessible={true}
              accessibilityLabel={`View ${activeQuests.length - 3} more quests`}
            >
              <Text variant="caption" color="primary" style={styles.moreQuestsText}>
                +{activeQuests.length - 3} more quests
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </Card>
    );
  };

  const formatDueDate = (dueDate: Date) => {
    const now = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays === -1) return 'Yesterday';
    if (diffDays < -1) return `${Math.abs(diffDays)}d overdue`;
    if (diffDays <= 7) return `${diffDays}d`;
    
    return due.toLocaleDateString();
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return Colors.error;
      case 'medium': return Colors.warning;
      case 'low': return Colors.textSecondary;
      default: return Colors.textSecondary;
    }
  };

  const islandOrder: IslandDomain[] = ['home', 'people', 'events', 'self'];
  const islandsWithQuests = islandOrder.filter(domain => questsByDomain[domain]?.length > 0);

  if (islandsWithQuests.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      {islandsWithQuests.map(renderIslandSection)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  islandCard: {
    marginBottom: Spacing.sm,
  },
  islandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  islandInfo: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  islandName: {
    fontWeight: '600',
    marginBottom: 2,
  },
  chevron: {
    fontSize: 18,
    fontWeight: '300',
  },
  questPreview: {
    gap: Spacing.xs,
  },
  questItem: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.backgroundPrimary,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  questItemCompleted: {
    opacity: 0.6,
    backgroundColor: Colors.backgroundSecondary,
  },
  questItemOverdue: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.error,
  },
  questContent: {
    gap: Spacing.xs,
  },
  questTitle: {
    fontWeight: '500',
    lineHeight: 18,
  },
  questTitleCompleted: {
    textDecorationLine: 'line-through',
  },
  questMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  questDue: {
    fontSize: 11,
    fontWeight: '500',
  },
  questDueOverdue: {
    fontWeight: '600',
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  moreQuests: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  moreQuestsText: {
    fontWeight: '600',
    fontSize: 11,
  },
});

export default QuestsByIsland;