/**
 * Home Screen - Main Hub
 * Overview of all islands with quick access to key information
 */

import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, Card, Button, ArchipelLogo } from '../../components';
import { Colors, Spacing } from '../../theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const HomeScreen: React.FC = () => {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView 
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      accessible={true}
      accessibilityLabel="Home screen"
    >
      {/* Header */}
      <View style={styles.header}>
        <ArchipelLogo size={60} />
        <Text variant="h2" color="textPrimary" style={styles.title}>
          Your Archipel
        </Text>
        <Text variant="body" color="textSecondary" style={styles.subtitle}>
          Navigate your life's islands
        </Text>
      </View>

      {/* Quick Overview Cards */}
      <View style={styles.overviewSection}>
        <Text variant="h3" color="textPrimary" style={styles.sectionTitle}>
          Today's Overview
        </Text>
        
        <Card 
          variant="people" 
          padding="md" 
          style={styles.overviewCard}
          accessible={true}
          accessibilityLabel="People Island overview"
        >
          <Text variant="label" color="textPrimary">People Island</Text>
          <Text variant="bodySmall" color="textSecondary" style={styles.cardDescription}>
            3 friends to catch up with
          </Text>
          <Text variant="caption" color="lushGreen">
            Last contact: Sarah (2 days ago)
          </Text>
        </Card>

        <Card 
          variant="events" 
          padding="md" 
          style={styles.overviewCard}
          accessible={true}
          accessibilityLabel="Events Island overview"
        >
          <Text variant="label" color="textPrimary">Events Island</Text>
          <Text variant="bodySmall" color="textSecondary" style={styles.cardDescription}>
            2 upcoming events
          </Text>
          <Text variant="caption" color="warmYellow">
            Next: Mom's birthday in 5 days
          </Text>
        </Card>

        <Card 
          variant="self" 
          padding="md" 
          style={styles.overviewCard}
          accessible={true}
          accessibilityLabel="Self Island overview"
        >
          <Text variant="label" color="textPrimary">Self Island</Text>
          <Text variant="bodySmall" color="textSecondary" style={styles.cardDescription}>
            Energy allocation: Work 40%, Health 30%, Hobbies 30%
          </Text>
          <Text variant="caption" color="oceanBlue">
            Weekly reflection due
          </Text>
        </Card>
      </View>

      {/* Active Quests Section */}
      <View style={styles.questsSection}>
        <Text variant="h3" color="textPrimary" style={styles.sectionTitle}>
          Active Quests
        </Text>
        
        <Card padding="md" style={styles.questCard}>
          <View style={styles.questItem}>
            <View style={styles.questIndicator} />
            <View style={styles.questContent}>
              <Text variant="body" color="textPrimary">Change bed sheets</Text>
              <Text variant="caption" color="textSecondary">Every 2 weeks • Due today</Text>
            </View>
          </View>
        </Card>

        <Card padding="md" style={styles.questCard}>
          <View style={styles.questItem}>
            <View style={[styles.questIndicator, styles.questIndicatorComplete]} />
            <View style={styles.questContent}>
              <Text variant="body" color="textSecondary" style={styles.questCompleted}>
                Weekly laundry
              </Text>
              <Text variant="caption" color="lushGreen">Completed yesterday</Text>
            </View>
          </View>
        </Card>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsSection}>
        <Button 
          title="Add New Quest" 
          variant="primary" 
          fullWidth
          accessible={true}
          accessibilityHint="Create a new recurring task"
        />
        <Button 
          title="Quick Reflection" 
          variant="outline" 
          fullWidth
          style={styles.actionButton}
          accessible={true}
          accessibilityHint="Start a quick self-reflection session"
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
  overviewSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  overviewCard: {
    marginBottom: Spacing.md,
  },
  cardDescription: {
    marginTop: Spacing.xs,
  },
  questsSection: {
    marginBottom: Spacing.xl,
  },
  questCard: {
    marginBottom: Spacing.sm,
  },
  questItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  questIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.warning,
    marginRight: Spacing.md,
  },
  questIndicatorComplete: {
    backgroundColor: Colors.success,
  },
  questContent: {
    flex: 1,
  },
  questCompleted: {
    textDecorationLine: 'line-through',
  },
  actionsSection: {
    gap: Spacing.md,
  },
  actionButton: {
    marginTop: Spacing.sm,
  },
});

export default HomeScreen;