/**
 * Island Picker Component
 * Allows selection of which island domain a quest belongs to
 */

import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, IslandIcon } from '../../../components';
import { Colors, Spacing } from '../../../theme';
import { IslandDomain } from '../../../types';

interface IslandPickerProps {
  value: IslandDomain;
  onChange: (domain: IslandDomain) => void;
}

const ISLAND_OPTIONS: Array<{
  domain: IslandDomain;
  label: string;
  description: string;
}> = [
  {
    domain: 'home',
    label: 'Home Island',
    description: 'Household tasks and living space',
  },
  {
    domain: 'people',
    label: 'People Island',
    description: 'Social connections and relationships',
  },
  {
    domain: 'events',
    label: 'Events Island',
    description: 'Important dates and milestones',
  },
  {
    domain: 'self',
    label: 'Self Island',
    description: 'Personal growth and well-being',
  },
];

export const IslandPicker: React.FC<IslandPickerProps> = ({ value, onChange }) => {
  return (
    <View style={styles.container}>
      {ISLAND_OPTIONS.map((option) => (
        <TouchableOpacity
          key={option.domain}
          style={[
            styles.option,
            value === option.domain && styles.optionSelected,
          ]}
          onPress={() => onChange(option.domain)}
          accessible={true}
          accessibilityLabel={`${option.label} - ${option.description}`}
          accessibilityRole="radio"
          accessibilityState={{ selected: value === option.domain }}
        >
          <View style={styles.iconContainer}>
            <IslandIcon
              type={option.domain}
              size={32}
              active={value === option.domain}
            />
          </View>
          <View style={styles.textContainer}>
            <Text 
              variant="body" 
              color={value === option.domain ? 'primary' : 'textPrimary'}
              style={styles.label}
            >
              {option.label}
            </Text>
            <Text 
              variant="caption" 
              color="textSecondary"
              style={styles.description}
            >
              {option.description}
            </Text>
          </View>
          <View style={styles.radioContainer}>
            <View style={[
              styles.radio,
              value === option.domain && styles.radioSelected,
            ]}>
              {value === option.domain && <View style={styles.radioDot} />}
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.backgroundPrimary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 60,
  },
  optionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  iconContainer: {
    marginRight: Spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontWeight: '600',
    marginBottom: 2,
  },
  description: {
    lineHeight: 16,
  },
  radioContainer: {
    marginLeft: Spacing.md,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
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
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
});

export default IslandPicker;