/**
 * Quest Filters Component
 * Filtering and sorting options for quest list
 */

import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, IslandIcon } from '../../../components';
import { Colors, Spacing } from '../../../theme';
import { QuestStatus, IslandDomain } from '../../../types';

interface QuestFiltersProps {
  filters: {
    status: QuestStatus | undefined;
    islandDomain: IslandDomain | undefined;
    showCompleted: boolean;
  };
  onChange: (filters: {
    status: QuestStatus | undefined;
    islandDomain: IslandDomain | undefined;
    showCompleted: boolean;
  }) => void;
  questCount: number;
}

const STATUS_OPTIONS: Array<{
  value: QuestStatus | undefined;
  label: string;
}> = [
  { value: undefined, label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'paused', label: 'Paused' },
  { value: 'completed', label: 'Completed' },
];

const ISLAND_OPTIONS: Array<{
  value: IslandDomain | undefined;
  label: string;
  domain?: IslandDomain;
}> = [
  { value: undefined, label: 'All Islands' },
  { value: 'home', label: 'Home', domain: 'home' },
  { value: 'people', label: 'People', domain: 'people' },
  { value: 'events', label: 'Events', domain: 'events' },
  { value: 'self', label: 'Self', domain: 'self' },
];

export const QuestFilters: React.FC<QuestFiltersProps> = ({
  filters,
  onChange,
  questCount,
}) => {
  const updateFilter = <K extends keyof typeof filters>(
    key: K,
    value: typeof filters[K]
  ) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <View style={styles.container}>
      {/* Results Count */}
      <View style={styles.countContainer}>
        <Text variant="caption" color="textSecondary" style={styles.countText}>
          {questCount} quest{questCount !== 1 ? 's' : ''}
        </Text>
      </View>

      {/* Status Filter */}
      <View style={styles.filterSection}>
        <Text variant="label" color="textPrimary" style={styles.filterLabel}>
          Status
        </Text>
        <View style={styles.filterRow}>
          {STATUS_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.value || 'all'}
              style={[
                styles.filterChip,
                filters.status === option.value && styles.filterChipActive,
              ]}
              onPress={() => updateFilter('status', option.value)}
              accessible={true}
              accessibilityLabel={`Filter by ${option.label}`}
              accessibilityRole="radio"
              accessibilityState={{ selected: filters.status === option.value }}
            >
              <Text
                variant="caption"
                color={filters.status === option.value ? 'backgroundPrimary' : 'textSecondary'}
                style={styles.filterChipText}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Island Filter */}
      <View style={styles.filterSection}>
        <Text variant="label" color="textPrimary" style={styles.filterLabel}>
          Island
        </Text>
        <View style={styles.filterRow}>
          {ISLAND_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.value || 'all'}
              style={[
                styles.filterChip,
                styles.islandChip,
                filters.islandDomain === option.value && styles.filterChipActive,
              ]}
              onPress={() => updateFilter('islandDomain', option.value)}
              accessible={true}
              accessibilityLabel={`Filter by ${option.label}`}
              accessibilityRole="radio"
              accessibilityState={{ selected: filters.islandDomain === option.value }}
            >
              {option.domain && (
                <IslandIcon
                  type={option.domain}
                  size={16}
                  active={filters.islandDomain === option.value}
                />
              )}
              <Text
                variant="caption"
                color={filters.islandDomain === option.value ? 'backgroundPrimary' : 'textSecondary'}
                style={[
                  styles.filterChipText,
                  option.domain && styles.islandChipText,
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Show Completed Toggle */}
      <View style={styles.toggleSection}>
        <TouchableOpacity
          style={styles.toggleContainer}
          onPress={() => updateFilter('showCompleted', !filters.showCompleted)}
          accessible={true}
          accessibilityLabel="Toggle completed quests visibility"
          accessibilityRole="switch"
          accessibilityState={{ checked: filters.showCompleted }}
        >
          <View style={[
            styles.toggle,
            filters.showCompleted && styles.toggleActive,
          ]}>
            <View style={[
              styles.toggleThumb,
              filters.showCompleted && styles.toggleThumbActive,
            ]} />
          </View>
          <Text variant="body" color="textPrimary" style={styles.toggleLabel}>
            Show completed quests
          </Text>
        </TouchableOpacity>
      </View>

      {/* Clear Filters */}
      {(filters.status || filters.islandDomain) && (
        <TouchableOpacity
          style={styles.clearButton}
          onPress={() => onChange({ status: undefined, islandDomain: undefined, showCompleted: filters.showCompleted })}
          accessible={true}
          accessibilityLabel="Clear all filters"
          accessibilityRole="button"
        >
          <Text variant="caption" color="primary" style={styles.clearButtonText}>
            Clear filters
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.backgroundPrimary,
    paddingHorizontal: Spacing.screenPadding,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.md,
  },
  countContainer: {
    alignItems: 'center',
  },
  countText: {
    fontWeight: '500',
  },
  filterSection: {
    gap: Spacing.xs,
  },
  filterLabel: {
    fontWeight: '600',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  filterChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  islandChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterChipText: {
    fontWeight: '600',
    fontSize: 11,
  },
  islandChipText: {
    fontSize: 10,
  },
  toggleSection: {
    alignItems: 'center',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  toggle: {
    width: 44,
    height: 24,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  toggleThumb: {
    width: 18,
    height: 18,
    backgroundColor: Colors.backgroundPrimary,
    borderRadius: 9,
    alignSelf: 'flex-start',
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
  toggleLabel: {
    fontWeight: '500',
  },
  clearButton: {
    alignSelf: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  clearButtonText: {
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default QuestFilters;