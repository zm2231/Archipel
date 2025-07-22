/**
 * Self Island Screen
 * Track energy allocation, goals, and personal reflection
 */

import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, Card, Button, IslandIcon } from '../../components';
import { Colors, Spacing } from '../../theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const SelfScreen: React.FC = () => {
  const insets = useSafeAreaInsets();

  // Mock data - will be replaced with real data later
  const energyAllocation = {
    work: 40,
    health: 30,
    hobbies: 20,
    relationships: 10,
  };

  const goals = [
    {
      id: '1',
      title: 'Complete React Native course',
      type: 'short-term',
      progress: 75,
      target: 'End of month',
    },
    {
      id: '2',
      title: 'Run a 10K',
      type: 'long-term',
      progress: 40,
      target: 'Next year',
    },
    {
      id: '3',
      title: 'Read 12 books this year',
      type: 'long-term',
      progress: 60,
      target: 'December 2025',
    },
  ];

  const getEnergyColor = (category: string) => {
    const colors = {
      work: Colors.darkGray,
      health: Colors.lushGreen,
      hobbies: Colors.warmYellow,
      relationships: Colors.oceanBlue,
    };
    return colors[category as keyof typeof colors] || Colors.textSecondary;
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return Colors.success;
    if (progress >= 50) return Colors.warning;
    return Colors.textSecondary;
  };

  return (
    <ScrollView 
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      accessible={true}
      accessibilityLabel="Self Island screen"
    >
      {/* Header */}
      <View style={styles.header}>
        <IslandIcon type="self" size={48} active />
        <Text variant="h2" color="textPrimary" style={styles.title}>
          Self Island
        </Text>
        <Text variant="body" color="textSecondary" style={styles.subtitle}>
          Reflect, allocate energy, and grow
        </Text>
      </View>

      {/* Energy Allocation */}
      <View style={styles.energySection}>
        <Text variant="h3" color="textPrimary" style={styles.sectionTitle}>
          Energy Allocation
        </Text>
        
        <Card variant="self" padding="md" style={styles.energyCard}>
          <Text variant="label" color="textPrimary" style={styles.energyTitle}>
            How you're spending your energy this week
          </Text>
          
          <View style={styles.energyBars}>
            {Object.entries(energyAllocation).map(([category, percentage]) => (
              <View key={category} style={styles.energyItem}>
                <View style={styles.energyLabelRow}>
                  <Text variant="bodySmall" color="textPrimary" style={styles.energyLabel}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </Text>
                  <Text variant="bodySmall" color="textSecondary">
                    {percentage}%
                  </Text>
                </View>
                <View style={styles.energyBarBackground}>
                  <View 
                    style={[
                      styles.energyBarFill,
                      { 
                        width: `${percentage}%`,
                        backgroundColor: getEnergyColor(category)
                      }
                    ]} 
                  />
                </View>
              </View>
            ))}
          </View>
        </Card>
      </View>

      {/* Goals Section */}
      <View style={styles.goalsSection}>
        <Text variant="h3" color="textPrimary" style={styles.sectionTitle}>
          Personal Goals
        </Text>
        
        {goals.map((goal) => (
          <Card 
            key={goal.id}
            variant="self" 
            padding="md" 
            style={styles.goalCard}
            onPress={() => {
              // TODO: Navigate to goal detail
              console.log('Navigate to goal:', goal.title);
            }}
            accessible={true}
            accessibilityLabel={`Goal: ${goal.title}, ${goal.progress}% complete`}
            accessibilityHint="Tap to view goal details"
          >
            <View style={styles.goalHeader}>
              <View style={styles.goalInfo}>
                <Text variant="body" color="textPrimary">{goal.title}</Text>
                <Text variant="caption" color="textSecondary">
                  {goal.type} • Target: {goal.target}
                </Text>
              </View>
              <Text 
                variant="body" 
                style={[
                  styles.goalProgress,
                  { color: getProgressColor(goal.progress) }
                ]}
              >
                {goal.progress}%
              </Text>
            </View>
            
            <View style={styles.progressBarBackground}>
              <View 
                style={[
                  styles.progressBarFill,
                  { 
                    width: `${goal.progress}%`,
                    backgroundColor: getProgressColor(goal.progress)
                  }
                ]} 
              />
            </View>
          </Card>
        ))}
      </View>

      {/* Reflection Prompt */}
      <View style={styles.reflectionSection}>
        <Card variant="self" padding="md">
          <Text variant="label" color="textPrimary">Weekly Reflection</Text>
          <Text variant="bodySmall" color="textSecondary" style={styles.reflectionText}>
            What brought you joy this week? What would you do differently?
          </Text>
          <Button 
            title="Start Reflection" 
            variant="outline" 
            size="small"
            style={styles.reflectionButton}
            accessible={true}
            accessibilityHint="Start your weekly reflection session"
          />
        </Card>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsSection}>
        <Button 
          title="Update Energy Allocation" 
          variant="secondary" 
          fullWidth
          accessible={true}
          accessibilityHint="Adjust how you spend your energy"
        />
        <Button 
          title="Add New Goal" 
          variant="outline" 
          fullWidth
          style={styles.actionButton}
          accessible={true}
          accessibilityHint="Set a new personal goal"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.selfIsland,
  },
  content: {
    padding: Spacing.screenPadding,
    paddingBottom: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
  title: {
    marginTop: Spacing.md,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  energySection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  energyCard: {
    marginBottom: Spacing.md,
  },
  energyTitle: {
    marginBottom: Spacing.md,
  },
  energyBars: {
    gap: Spacing.md,
  },
  energyItem: {
    marginBottom: Spacing.sm,
  },
  energyLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  energyLabel: {
    flex: 1,
  },
  energyBarBackground: {
    height: 8,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 4,
    overflow: 'hidden',
  },
  energyBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  goalsSection: {
    marginBottom: Spacing.xl,
  },
  goalCard: {
    marginBottom: Spacing.md,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  goalInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },
  goalProgress: {
    fontWeight: '600',
  },
  progressBarBackground: {
    height: 6,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  reflectionSection: {
    marginBottom: Spacing.xl,
  },
  reflectionText: {
    marginTop: Spacing.xs,
    marginBottom: Spacing.md,
  },
  reflectionButton: {
    alignSelf: 'flex-start',
  },
  actionsSection: {
    gap: Spacing.md,
  },
  actionButton: {
    marginTop: Spacing.sm,
  },
});

export default SelfScreen;