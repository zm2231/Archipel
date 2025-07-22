/**
 * Create Quest Screen
 * Form for creating new quests with recurrence settings
 */

import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, TextInput, Button, Card } from '../../components';
import { Colors, Spacing } from '../../theme';
import { CreateQuestData } from '../../types';
import { IslandPicker } from './components/IslandPicker';
import { RecurrencePicker } from './components/RecurrencePicker';
import { PriorityPicker } from './components/PriorityPicker';

interface CreateQuestScreenProps {
  onQuestCreated: (quest: CreateQuestData) => void;
  onCancel: () => void;
}

export const CreateQuestScreen: React.FC<CreateQuestScreenProps> = ({
  onQuestCreated,
  onCancel,
}) => {
  const insets = useSafeAreaInsets();
  const [formData, setFormData] = useState<CreateQuestData>({
    title: '',
    description: '',
    islandDomain: 'home',
    priority: 'medium',
    tags: [],
    estimatedMinutes: undefined,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CreateQuestData, string>>>({});

  const updateFormData = <K extends keyof CreateQuestData>(
    field: K,
    value: CreateQuestData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof CreateQuestData, string>> = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Quest title is required';
    }
    
    if (formData.title.length > 100) {
      newErrors.title = 'Quest title must be 100 characters or less';
    }

    if (formData.estimatedMinutes && formData.estimatedMinutes < 1) {
      newErrors.estimatedMinutes = 'Time estimate must be at least 1 minute';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      Alert.alert('Please Fix Errors', 'Please correct the highlighted fields before continuing.');
      return;
    }

    onQuestCreated({
      ...formData,
      title: formData.title.trim(),
      description: formData.description?.trim() || undefined,
    });
  };

  return (
    <ScrollView 
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.content}
      accessible={true}
      accessibilityLabel="Create new quest"
    >
      {/* Header */}
      <View style={styles.header}>
        <Text variant="h2" color="textPrimary">Create Quest</Text>
        <Text variant="body" color="textSecondary" style={styles.subtitle}>
          Add a new recurring or one-time task
        </Text>
      </View>

      {/* Basic Information */}
      <Card padding="lg" style={styles.section}>
        <Text variant="h3" color="textPrimary" style={styles.sectionTitle}>
          Basic Information
        </Text>
        
        <TextInput
          label="Quest Title"
          value={formData.title}
          onChangeText={(text) => updateFormData('title', text)}
          placeholder="e.g., Change bed sheets, Call mom"
          error={errors.title}
          maxLength={100}
          accessible={true}
          accessibilityHint="Enter the name of your quest"
        />

        <TextInput
          label="Description (Optional)"
          value={formData.description || ''}
          onChangeText={(text) => updateFormData('description', text)}
          placeholder="Add any additional details..."
          multiline
          numberOfLines={3}
          maxLength={500}
          accessible={true}
          accessibilityHint="Add optional details about your quest"
        />

        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <TextInput
              label="Estimated Time (minutes)"
              value={formData.estimatedMinutes?.toString() || ''}
              onChangeText={(text) => {
                const minutes = parseInt(text, 10) || undefined;
                updateFormData('estimatedMinutes', minutes);
              }}
              placeholder="e.g., 30"
              keyboardType="numeric"
              error={errors.estimatedMinutes}
              accessible={true}
              accessibilityHint="How long do you expect this quest to take?"
                />
          </View>
          <View style={styles.halfWidth}>
            <PriorityPicker
              value={formData.priority}
              onChange={(priority) => updateFormData('priority', priority)}
            />
          </View>
        </View>
      </Card>

      {/* Island Assignment */}
      <Card padding="lg" style={styles.section}>
        <Text variant="h3" color="textPrimary" style={styles.sectionTitle}>
          Island Domain
        </Text>
        <Text variant="caption" color="textSecondary" style={styles.sectionDescription}>
          Which life area does this quest belong to?
        </Text>
        
        <IslandPicker
          value={formData.islandDomain}
          onChange={(domain) => updateFormData('islandDomain', domain)}
        />
      </Card>

      {/* Recurrence Settings */}
      <Card padding="lg" style={styles.section}>
        <Text variant="h3" color="textPrimary" style={styles.sectionTitle}>
          Recurrence
        </Text>
        <Text variant="caption" color="textSecondary" style={styles.sectionDescription}>
          Set up how often this quest should repeat
        </Text>
        
        <RecurrencePicker
          value={formData.recurrence}
          onChange={(recurrence) => updateFormData('recurrence', recurrence)}
        />
      </Card>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <Button
          title="Cancel"
          variant="outline"
          onPress={onCancel}
          style={styles.button}
          accessible={true}
          accessibilityHint="Cancel creating this quest"
        />
        <Button
          title="Create Quest"
          variant="primary"
          onPress={handleSubmit}
          style={styles.button}
          accessible={true}
          accessibilityHint="Save and create this quest"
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
  subtitle: {
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    marginBottom: Spacing.xs,
  },
  sectionDescription: {
    marginBottom: Spacing.md,
    lineHeight: 18,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  halfWidth: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  button: {
    flex: 1,
  },
});

export default CreateQuestScreen;