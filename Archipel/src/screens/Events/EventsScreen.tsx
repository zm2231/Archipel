/**
 * Events Island Screen
 * Track important dates, birthdays, anniversaries, and countdowns
 */

import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, Card, Button, IslandIcon } from '../../components';
import { Colors, Spacing } from '../../theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const EventsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();

  // Mock data - will be replaced with real data later
  const events = [
    {
      id: '1',
      title: "Mom's Birthday",
      date: '2025-07-27',
      type: 'birthday',
      daysUntil: 5,
      notes: 'Loves gardening books, prefers experiences over gifts',
      isRecurring: true,
    },
    {
      id: '2',
      title: 'Marathon Race Day',
      date: '2025-08-15',
      type: 'personal',
      daysUntil: 24,
      notes: 'Sarah is running her first marathon',
      isRecurring: false,
    },
    {
      id: '3',
      title: 'Wedding Anniversary',
      date: '2025-09-10',
      type: 'anniversary',
      daysUntil: 50,
      notes: '5 years together',
      isRecurring: true,
    },
  ];

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'birthday':
        return Colors.warmYellow;
      case 'anniversary':
        return Colors.lushGreen;
      default:
        return Colors.oceanBlue;
    }
  };

  const formatDaysUntil = (days: number) => {
    if (days === 0) return 'Today!';
    if (days === 1) return 'Tomorrow';
    if (days < 7) return `${days} days`;
    if (days < 30) return `${Math.floor(days / 7)} weeks`;
    return `${Math.floor(days / 30)} months`;
  };

  return (
    <ScrollView 
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      accessible={true}
      accessibilityLabel="Events Island screen"
    >
      {/* Header */}
      <View style={styles.header}>
        <IslandIcon type="events" size={48} active />
        <Text variant="h2" color="textPrimary" style={styles.title}>
          Events Island
        </Text>
        <Text variant="body" color="textSecondary" style={styles.subtitle}>
          Never miss important moments
        </Text>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsSection}>
        <Card variant="events" padding="md">
          <Text variant="label" color="textPrimary">Upcoming Events</Text>
          <Text variant="bodySmall" color="textSecondary" style={styles.statsText}>
            3 events this month • 2 birthdays • 1 anniversary
          </Text>
        </Card>
      </View>

      {/* Events List */}
      <View style={styles.eventsSection}>
        <Text variant="h3" color="textPrimary" style={styles.sectionTitle}>
          Upcoming Events
        </Text>
        
        {events
          .sort((a, b) => a.daysUntil - b.daysUntil)
          .map((event) => (
          <Card 
            key={event.id}
            variant="events" 
            padding="md" 
            style={[
              styles.eventCard,
              event.daysUntil <= 7 && styles.urgentEventCard
            ]}
            onPress={() => {
              // TODO: Navigate to event detail
              console.log('Navigate to event:', event.title);
            }}
            accessible={true}
            accessibilityLabel={`${event.title} in ${formatDaysUntil(event.daysUntil)}`}
            accessibilityHint="Tap to view event details"
          >
            <View style={styles.eventHeader}>
              <View style={styles.eventInfo}>
                <Text variant="body" color="textPrimary">{event.title}</Text>
                <Text variant="caption" color="textSecondary">
                  {new Date(event.date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </Text>
              </View>
              <View style={styles.countdownContainer}>
                <Text 
                  variant="body" 
                  color="textPrimary" 
                  style={[
                    styles.countdown,
                    { color: getEventTypeColor(event.type) }
                  ]}
                >
                  {formatDaysUntil(event.daysUntil)}
                </Text>
                {event.isRecurring && (
                  <Text variant="caption" color="textSecondary">recurring</Text>
                )}
              </View>
            </View>
            
            {event.notes && (
              <Text variant="caption" color="textSecondary" style={styles.notes}>
                {event.notes}
              </Text>
            )}
          </Card>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsSection}>
        <Button 
          title="Add New Event" 
          variant="secondary" 
          fullWidth
          accessible={true}
          accessibilityHint="Add a new event or milestone"
        />
        <Button 
          title="Import Birthdays" 
          variant="outline" 
          fullWidth
          style={styles.actionButton}
          accessible={true}
          accessibilityHint="Import birthdays from contacts"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.eventsIsland,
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
  eventsSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  eventCard: {
    marginBottom: Spacing.md,
  },
  urgentEventCard: {
    borderLeftColor: Colors.warning,
    borderLeftWidth: 4,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xs,
  },
  eventInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },
  countdownContainer: {
    alignItems: 'flex-end',
  },
  countdown: {
    fontWeight: '600',
  },
  notes: {
    marginTop: Spacing.xs,
    fontStyle: 'italic',
  },
  actionsSection: {
    gap: Spacing.md,
  },
  actionButton: {
    marginTop: Spacing.sm,
  },
});

export default EventsScreen;