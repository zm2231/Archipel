/**
 * Recurrence Picker Component
 * Allows configuration of quest recurrence patterns
 */

import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, TextInput } from '../../../components';
import { Colors, Spacing } from '../../../theme';
import { QuestRecurrence, RecurrenceType } from '../../../types';

interface RecurrencePickerProps {
  value?: QuestRecurrence;
  onChange: (recurrence?: QuestRecurrence) => void;
}

const RECURRENCE_OPTIONS: Array<{
  type: RecurrenceType;
  label: string;
  description: string;
}> = [
  {
    type: 'none',
    label: 'One-time',
    description: 'Complete once only',
  },
  {
    type: 'daily',
    label: 'Daily',
    description: 'Repeat every day',
  },
  {
    type: 'weekly',
    label: 'Weekly',
    description: 'Repeat every week',
  },
  {
    type: 'monthly',
    label: 'Monthly',
    description: 'Repeat every month',
  },
  {
    type: 'yearly',
    label: 'Yearly',
    description: 'Repeat every year',
  },
];

const DAYS_OF_WEEK = [
  { label: 'Sun', value: 0 },
  { label: 'Mon', value: 1 },
  { label: 'Tue', value: 2 },
  { label: 'Wed', value: 3 },
  { label: 'Thu', value: 4 },
  { label: 'Fri', value: 5 },
  { label: 'Sat', value: 6 },
];

export const RecurrencePicker: React.FC<RecurrencePickerProps> = ({ value, onChange }) => {
  const [selectedType, setSelectedType] = useState<RecurrenceType>(value?.type || 'none');
  const [interval, setInterval] = useState<string>((value?.interval || 1).toString());
  const [selectedDays, setSelectedDays] = useState<number[]>(value?.daysOfWeek || []);
  const [dayOfMonth, setDayOfMonth] = useState<string>((value?.dayOfMonth || 1).toString());

  const updateRecurrence = (updates: Partial<QuestRecurrence>) => {
    if (selectedType === 'none') {
      onChange(undefined);
      return;
    }

    const newRecurrence: QuestRecurrence = {
      type: selectedType,
      interval: parseInt(interval, 10) || 1,
      ...updates,
    };

    // Add type-specific fields
    if (selectedType === 'weekly') {
      newRecurrence.daysOfWeek = selectedDays.length > 0 ? selectedDays : [new Date().getDay()];
    }

    if (selectedType === 'monthly') {
      newRecurrence.dayOfMonth = parseInt(dayOfMonth, 10) || 1;
    }

    onChange(newRecurrence);
  };

  const handleTypeChange = (type: RecurrenceType) => {
    setSelectedType(type);
    if (type === 'none') {
      onChange(undefined);
    } else {
      updateRecurrence({ type });
    }
  };

  const handleIntervalChange = (newInterval: string) => {
    setInterval(newInterval);
    updateRecurrence({ interval: parseInt(newInterval, 10) || 1 });
  };

  const toggleDay = (day: number) => {
    const newDays = selectedDays.includes(day)
      ? selectedDays.filter(d => d !== day)
      : [...selectedDays, day].sort();
    
    setSelectedDays(newDays);
    updateRecurrence({ daysOfWeek: newDays });
  };

  const handleDayOfMonthChange = (newDay: string) => {
    setDayOfMonth(newDay);
    updateRecurrence({ dayOfMonth: parseInt(newDay, 10) || 1 });
  };

  return (
    <View style={styles.container}>
      {/* Recurrence Type Selection */}
      <View style={styles.typeContainer}>
        {RECURRENCE_OPTIONS.map((option) => (
          <TouchableOpacity
            key={option.type}
            style={[
              styles.typeOption,
              selectedType === option.type && styles.typeOptionSelected,
            ]}
            onPress={() => handleTypeChange(option.type)}
            accessible={true}
            accessibilityLabel={`${option.label} - ${option.description}`}
            accessibilityRole="radio"
            accessibilityState={{ selected: selectedType === option.type }}
          >
            <View style={styles.typeRadio}>
              <View style={[
                styles.radio,
                selectedType === option.type && styles.radioSelected,
              ]}>
                {selectedType === option.type && <View style={styles.radioDot} />}
              </View>
            </View>
            <View style={styles.typeText}>
              <Text 
                variant="body" 
                color={selectedType === option.type ? 'primary' : 'textPrimary'}
                style={styles.typeLabel}
              >
                {option.label}
              </Text>
              <Text variant="caption" color="textSecondary">
                {option.description}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Advanced Settings for Recurring Types */}
      {selectedType !== 'none' && (
        <View style={styles.advancedContainer}>
          {/* Interval Setting */}
          <View style={styles.intervalContainer}>
            <Text variant="label" color="textPrimary" style={styles.settingLabel}>
              Every
            </Text>
            <TextInput
              value={interval}
              onChangeText={handleIntervalChange}
              keyboardType="numeric"
              placeholder="1"
              maxLength={2}
              accessible={true}
              accessibilityLabel="Recurrence interval"
            />
            <Text variant="body" color="textSecondary">
              {selectedType === 'daily' && (parseInt(interval, 10) === 1 ? 'day' : 'days')}
              {selectedType === 'weekly' && (parseInt(interval, 10) === 1 ? 'week' : 'weeks')}
              {selectedType === 'monthly' && (parseInt(interval, 10) === 1 ? 'month' : 'months')}
              {selectedType === 'yearly' && (parseInt(interval, 10) === 1 ? 'year' : 'years')}
            </Text>
          </View>

          {/* Weekly: Day Selection */}
          {selectedType === 'weekly' && (
            <View style={styles.daysContainer}>
              <Text variant="label" color="textPrimary" style={styles.settingLabel}>
                On these days:
              </Text>
              <View style={styles.daysRow}>
                {DAYS_OF_WEEK.map((day) => (
                  <TouchableOpacity
                    key={day.value}
                    style={[
                      styles.dayButton,
                      selectedDays.includes(day.value) && styles.dayButtonSelected,
                    ]}
                    onPress={() => toggleDay(day.value)}
                    accessible={true}
                    accessibilityLabel={day.label}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: selectedDays.includes(day.value) }}
                  >
                    <Text
                      variant="caption"
                      color={selectedDays.includes(day.value) ? 'backgroundPrimary' : 'textSecondary'}
                      style={styles.dayText}
                    >
                      {day.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Monthly: Day of Month */}
          {selectedType === 'monthly' && (
            <View style={styles.dayOfMonthContainer}>
              <Text variant="label" color="textPrimary" style={styles.settingLabel}>
                On day
              </Text>
              <TextInput
                value={dayOfMonth}
                onChangeText={handleDayOfMonthChange}
                keyboardType="numeric"
                  placeholder="1"
                maxLength={2}
                accessible={true}
                accessibilityLabel="Day of month"
              />
              <Text variant="body" color="textSecondary">
                of the month
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  typeContainer: {
    gap: Spacing.xs,
  },
  typeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.backgroundPrimary,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  typeOptionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  typeRadio: {
    marginRight: Spacing.md,
  },
  typeText: {
    flex: 1,
  },
  typeLabel: {
    fontWeight: '500',
    marginBottom: 2,
  },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.backgroundPrimary,
  },
  radioSelected: {
    borderColor: Colors.primary,
  },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  advancedContainer: {
    padding: Spacing.md,
    backgroundColor: Colors.backgroundPrimary,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
  },
  settingLabel: {
    marginBottom: Spacing.xs,
    fontWeight: '500',
  },
  intervalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  daysContainer: {
    gap: Spacing.sm,
  },
  daysRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },
  dayButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.backgroundSecondary,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayButtonSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dayText: {
    fontWeight: '600',
    fontSize: 12,
  },
  dayOfMonthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
});

export default RecurrencePicker;