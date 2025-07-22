/**
 * TextInput Component
 * Accessible input field with consistent styling and error handling
 */

import React, { useState } from 'react';
import { 
  TextInput as RNTextInput, 
  TextInputProps as RNTextInputProps,
  View,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Colors, Spacing, Typography, Theme } from '../../theme';
import { Text } from '../Text';

export interface TextInputProps extends Omit<RNTextInputProps, 'style'> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: ViewStyle;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  value,
  onFocus,
  onBlur,
  editable = true,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const inputContainerStyle = [
    styles.inputContainer,
    isFocused && styles.inputContainerFocused,
    error && styles.inputContainerError,
    !editable && styles.inputContainerDisabled,
  ];

  const textInputStyle = [
    styles.textInput,
    leftIcon && styles.textInputWithLeftIcon,
    rightIcon && styles.textInputWithRightIcon,
    inputStyle,
  ] as any;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text variant="label" color="textPrimary" style={styles.label}>
          {label}
        </Text>
      )}
      
      <View style={inputContainerStyle}>
        {leftIcon && (
          <View style={styles.iconContainer}>
            {leftIcon}
          </View>
        )}
        
        <RNTextInput
          style={textInputStyle}
          value={value}
          onFocus={handleFocus}
          onBlur={handleBlur}
          editable={editable}
          placeholderTextColor={Colors.textSecondary}
          selectionColor={Colors.primary}
          accessible={true}
          accessibilityLabel={label}
          accessibilityHint={helperText}
          accessibilityState={{ 
            disabled: !editable,
          }}
          {...props}
        />
        
        {rightIcon && (
          <View style={styles.iconContainer}>
            {rightIcon}
          </View>
        )}
      </View>
      
      {(error || helperText) && (
        <Text 
          variant="caption" 
          color={error ? 'error' : 'textSecondary'} 
          style={styles.helperText}
          accessible={true}
          accessibilityRole="text"
          accessibilityLiveRegion={error ? 'assertive' : 'polite'}
        >
          {error || helperText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.xs,
  },
  
  label: {
    marginBottom: Spacing.labelSpacing,
  },
  
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Theme.borderRadius.md,
    minHeight: Spacing.inputHeight,
    paddingHorizontal: Spacing.md,
  },
  
  inputContainerFocused: {
    borderColor: Colors.borderFocus,
    borderWidth: 2,
    ...Theme.elevation.small,
  },
  
  inputContainerError: {
    borderColor: Colors.borderError,
    borderWidth: 2,
  },
  
  inputContainerDisabled: {
    backgroundColor: Colors.backgroundSecondary,
    opacity: Theme.opacity.disabled,
  },
  
  textInput: {
    flex: 1,
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.normal,
    color: Colors.textPrimary,
    paddingVertical: 0, // Remove default padding for consistent height
    minHeight: 24, // Ensure text has enough space
  },
  
  textInputWithLeftIcon: {
    marginLeft: Spacing.sm,
  },
  
  textInputWithRightIcon: {
    marginRight: Spacing.sm,
  },
  
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 24,
    height: 24,
  },
  
  helperText: {
    marginTop: Spacing.xs,
    marginLeft: Spacing.xs,
  },
});

export default TextInput;