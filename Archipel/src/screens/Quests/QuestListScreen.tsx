/**
 * Quest List Screen
 * Shows all quests with filtering and management options
 */

import React, { useState } from 'react';
import { StyleSheet, View, FlatList, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, Button, Card } from '../../components';
import { Colors, Spacing } from '../../theme';
import { Quest, IslandDomain, QuestStatus } from '../../types';
import { QuestListItem } from './components/QuestListItem';
import { QuestFilters } from './components/QuestFilters';

interface QuestListScreenProps {
  quests: Quest[];
  onQuestPress: (quest: Quest) => void;
  onQuestComplete: (questId: string) => void;
  onQuestEdit: (quest: Quest) => void;
  onCreateQuest: () => void;
  onRefresh?: () => Promise<void>;
  loading?: boolean;
}

export const QuestListScreen: React.FC<QuestListScreenProps> = ({
  quests,
  onQuestPress,
  onQuestComplete,
  onQuestEdit,
  onCreateQuest,
  onRefresh,
  loading = false,
}) => {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);
  const [filters, setFilters] = useState({
    status: undefined as QuestStatus | undefined,
    islandDomain: undefined as IslandDomain | undefined,
    showCompleted: false,
  });

  const handleRefresh = async () => {
    if (!onRefresh) return;
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  // Filter and sort quests
  const filteredQuests = quests.filter(quest => {
    // Status filter
    if (filters.status && quest.status !== filters.status) {
      return false;
    }
    
    // Island domain filter
    if (filters.islandDomain && quest.islandDomain !== filters.islandDomain) {
      return false;
    }
    
    // Show/hide completed
    if (!filters.showCompleted && quest.status === 'completed') {
      return false;
    }
    
    return true;
  }).sort((a, b) => {
    // Sort by priority (high > medium > low), then by due date, then by creation date
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
    
    if (priorityDiff !== 0) return priorityDiff;
    
    // Then by due date (upcoming first)
    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    }
    if (a.dueDate) return -1;
    if (b.dueDate) return 1;
    
    // Finally by creation date (newest first)
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const activeQuests = filteredQuests.filter(q => q.status === 'active');
  const completedQuests = filteredQuests.filter(q => q.status === 'completed');

  const renderQuestItem = ({ item }: { item: Quest }) => (
    <QuestListItem
      quest={item}
      onPress={() => onQuestPress(item)}
      onComplete={() => onQuestComplete(item.id)}
      onEdit={() => onQuestEdit(item)}
    />
  );

  if (quests.length === 0 && !loading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.emptyContainer}>
          <Text variant="h3" color="textPrimary" style={styles.emptyTitle}>
            No Quests Yet
          </Text>
          <Text variant="body" color="textSecondary" style={styles.emptyDescription}>
            Start your journey by creating your first quest. Break down your goals into manageable tasks and track your progress.
          </Text>
          <Button
            title="Create Your First Quest"
            variant="primary"
            onPress={onCreateQuest}
            style={styles.emptyButton}
            accessible={true}
            accessibilityHint="Create your first quest to get started"
          />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h2" color="textPrimary">Your Quests</Text>
        <Text variant="body" color="textSecondary" style={styles.subtitle}>
          {activeQuests.length} active • {completedQuests.length} completed
        </Text>
      </View>

      {/* Filters */}
      <QuestFilters
        filters={filters}
        onChange={(newFilters) => setFilters(newFilters)}
        questCount={filteredQuests.length}
      />

      {/* Quest List */}
      <FlatList
        data={filteredQuests}
        renderItem={renderQuestItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={Colors.primary}
              colors={[Colors.primary]}
            />
          ) : undefined
        }
        ListEmptyComponent={
          filteredQuests.length === 0 ? (
            <Card padding="lg" style={styles.emptyCard}>
              <Text variant="body" color="textPrimary" style={styles.emptyFilterTitle}>
                No quests match your filters
              </Text>
              <Text variant="caption" color="textSecondary">
                Try adjusting your filter settings to see more quests.
              </Text>
            </Card>
          ) : null
        }
      />

      {/* Create Quest Button */}
      <View style={[styles.createButtonContainer, { paddingBottom: insets.bottom }]}>
        <Button
          title="Create Quest"
          variant="primary"
          onPress={onCreateQuest}
          accessible={true}
          accessibilityHint="Create a new quest"
          style={styles.createButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: Spacing.screenPadding,
    paddingVertical: Spacing.lg,
  },
  subtitle: {
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: Spacing.screenPadding,
    paddingTop: 0,
  },
  createButtonContainer: {
    padding: Spacing.screenPadding,
    backgroundColor: Colors.backgroundPrimary,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  createButton: {
    marginTop: Spacing.sm,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.screenPadding,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  emptyDescription: {
    textAlign: 'center',
    marginBottom: Spacing.xl,
    lineHeight: 22,
    maxWidth: 280,
  },
  emptyButton: {
    minWidth: 200,
  },
  emptyCard: {
    marginTop: Spacing.xl,
    alignItems: 'center',
  },
  emptyFilterTitle: {
    textAlign: 'center',
    marginBottom: Spacing.xs,
    fontWeight: '500',
  },
});

export default QuestListScreen;