/**
 * Priority Picker Component
 * Allows selection of quest priority level
 */

import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { Text } from '../../../components';
import { Colors, Spacing } from '../../../theme';

interface PriorityPickerProps {
  value: 'low' | 'medium' | 'high';
  onChange: (priority: 'low' | 'medium' | 'high') => void;
}

const PRIORITY_OPTIONS: Array<{
  value: 'low' | 'medium' | 'high';
  label: string;
  color: string;
  backgroundColor: string;
}> = [
  {
    value: 'low',
    label: 'Low',
    color: Colors.textSecondary,
    backgroundColor: Colors.backgroundSecondary,
  },
  {
    value: 'medium',
    label: 'Medium',
    color: Colors.warning,
    backgroundColor: '#FFF8E1',
  },
  {
    value: 'high',
    label: 'High',
    color: Colors.error,
    backgroundColor: '#FFEBEE',
  },
];

export const PriorityPicker: React.FC<PriorityPickerProps> = ({ value, onChange }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const selectedOption = PRIORITY_OPTIONS.find(opt => opt.value === value) || PRIORITY_OPTIONS[1];

  const handleSelect = (priority: 'low' | 'medium' | 'high') => {
    onChange(priority);
    setIsModalVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text variant="label" color="textPrimary" style={styles.label}>
        Priority
      </Text>
      
      <TouchableOpacity
        style={[
          styles.trigger,
          { backgroundColor: selectedOption.backgroundColor }
        ]}
        onPress={() => setIsModalVisible(true)}
        accessible={true}
        accessibilityLabel={`Priority: ${selectedOption.label}`}
        accessibilityRole="button"
        accessibilityHint="Tap to change priority"
      >
        <View style={[styles.priorityDot, { backgroundColor: selectedOption.color }]} />
        <Text variant="body" color="textPrimary" style={styles.triggerText}>
          {selectedOption.label}
        </Text>
        <Text variant="body" color="textSecondary" style={styles.chevron}>
          ›
        </Text>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text variant="h3" color="textPrimary" style={styles.modalTitle}>
              Select Priority
            </Text>
            
            {PRIORITY_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.modalOption,
                  value === option.value && styles.modalOptionSelected,
                  { backgroundColor: option.backgroundColor }
                ]}
                onPress={() => handleSelect(option.value)}
                accessible={true}
                accessibilityLabel={option.label}
                accessibilityRole="radio"
                accessibilityState={{ selected: value === option.value }}
              >
                <View style={[styles.priorityDot, { backgroundColor: option.color }]} />
                <Text 
                  variant="body" 
                  color="textPrimary"
                  style={styles.modalOptionText}
                >
                  {option.label}
                </Text>
                {value === option.value && (
                  <Text variant="body" color="primary" style={styles.checkmark}>
                    ✓
                  </Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  label: {
    marginBottom: Spacing.xs,
    fontWeight: '500',
  },
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 44,
  },
  priorityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: Spacing.sm,
  },
  triggerText: {
    flex: 1,
    fontWeight: '500',
  },
  chevron: {
    fontSize: 18,
    fontWeight: '300',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: Colors.backgroundPrimary,
    borderRadius: 12,
    padding: Spacing.lg,
    marginHorizontal: Spacing.xl,
    minWidth: 250,
    maxWidth: 300,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalTitle: {
    textAlign: 'center',
    marginBottom: Spacing.lg,
    fontWeight: '600',
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: 8,
    marginBottom: Spacing.xs,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  modalOptionSelected: {
    borderColor: Colors.primary,
  },
  modalOptionText: {
    flex: 1,
    fontWeight: '500',
  },
  checkmark: {
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default PriorityPicker;