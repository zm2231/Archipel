/**
 * People Island Screen
 * Track interactions with friends, family, and important people
 */

import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, Card, Button, IslandIcon } from '../../components';
import { Colors, Spacing } from '../../theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const PeopleScreen: React.FC = () => {
  const insets = useSafeAreaInsets();

  // Mock data - will be replaced with real data later
  const people = [
    {
      id: '1',
      name: 'Sarah Chen',
      lastContact: '2 days ago',
      notes: 'Training for marathon, loves coffee',
      relationship: 'Close friend',
      needsAttention: true,
    },
    {
      id: '2',
      name: 'Mom',
      lastContact: '1 week ago',
      notes: 'Birthday coming up, loves gardening',
      relationship: 'Family',
      needsAttention: false,
    },
    {
      id: '3',
      name: 'Jake Martinez',
      lastContact: '3 weeks ago',
      notes: 'Work colleague, into photography',
      relationship: 'Friend',
      needsAttention: true,
    },
  ];

  return (
    <ScrollView 
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      accessible={true}
      accessibilityLabel="People Island screen"
    >
      {/* Header */}
      <View style={styles.header}>
        <IslandIcon type="people" size={48} active />
        <Text variant="h2" color="textPrimary" style={styles.title}>
          People Island
        </Text>
        <Text variant="body" color="textSecondary" style={styles.subtitle}>
          Stay connected with the people who matter
        </Text>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsSection}>
        <Card variant="people" padding="md">
          <Text variant="label" color="textPrimary">Connection Status</Text>
          <Text variant="bodySmall" color="textSecondary" style={styles.statsText}>
            3 people need attention • Last added: 2 weeks ago
          </Text>
        </Card>
      </View>

      {/* People List */}
      <View style={styles.peopleSection}>
        <Text variant="h3" color="textPrimary" style={styles.sectionTitle}>
          Your People
        </Text>
        
        {people.map((person) => (
          <Card 
            key={person.id}
            variant="people" 
            padding="md" 
            style={[
              styles.personCard,
              person.needsAttention && styles.needsAttentionCard
            ]}
            onPress={() => {
              // TODO: Navigate to person detail
              console.log('Navigate to person:', person.name);
            }}
            accessible={true}
            accessibilityLabel={`${person.name}, ${person.relationship}`}
            accessibilityHint="Tap to view details and interactions"
          >
            <View style={styles.personHeader}>
              <View style={styles.personInfo}>
                <Text variant="body" color="textPrimary">{person.name}</Text>
                <Text variant="caption" color="textSecondary">{person.relationship}</Text>
              </View>
              {person.needsAttention && (
                <View style={styles.attentionIndicator}>
                  <Text variant="caption" color="warning">!</Text>
                </View>
              )}
            </View>
            
            <Text variant="bodySmall" color="textSecondary" style={styles.lastContact}>
              Last contact: {person.lastContact}
            </Text>
            
            <Text variant="caption" color="textSecondary" style={styles.notes}>
              {person.notes}
            </Text>
          </Card>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsSection}>
        <Button 
          title="Add New Person" 
          variant="secondary" 
          fullWidth
          accessible={true}
          accessibilityHint="Add a new person to track"
        />
        <Button 
          title="Log Interaction" 
          variant="outline" 
          fullWidth
          style={styles.actionButton}
          accessible={true}
          accessibilityHint="Record a recent interaction"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.peopleIsland,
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
  statsSection: {
    marginBottom: Spacing.xl,
  },
  statsText: {
    marginTop: Spacing.xs,
  },
  peopleSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  personCard: {
    marginBottom: Spacing.md,
  },
  needsAttentionCard: {
    borderLeftColor: Colors.warning,
    borderLeftWidth: 4,
  },
  personHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xs,
  },
  personInfo: {
    flex: 1,
  },
  attentionIndicator: {
    backgroundColor: Colors.warning,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lastContact: {
    marginTop: Spacing.xs,
    fontStyle: 'italic',
  },
  notes: {
    marginTop: Spacing.xs,
  },
  actionsSection: {
    gap: Spacing.md,
  },
  actionButton: {
    marginTop: Spacing.sm,
  },
});

export default PeopleScreen;