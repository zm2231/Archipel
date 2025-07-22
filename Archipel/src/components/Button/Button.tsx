/**
 * Button Component
 * ADHD-friendly button with proper touch targets and accessibility
 */

import React from 'react';
import { 
  TouchableOpacity, 
  TouchableOpacityProps, 
  StyleSheet, 
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { Colors, Spacing, Theme } from '../../theme';
import { Text } from '../Text';

export interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  fullWidth = false,
  disabled,
  leftIcon,
  rightIcon,
  style,
  ...props
}) => {
  const buttonStyle = [
    styles.base,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    disabled && styles.disabled,
    style,
  ] as ViewStyle[];

  const textColor = getTextColor(variant, disabled);

  return (
    <TouchableOpacity
      style={buttonStyle}
      disabled={disabled || loading}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={loading ? 'Loading' : undefined}
      accessibilityState={{ disabled: disabled || loading }}
      {...props}
    >
      {leftIcon && !loading && leftIcon}
      
      {loading ? (
        <ActivityIndicator 
          size="small" 
          color={textColor}
          accessibilityLabel="Loading"
        />
      ) : (
        <Text 
          variant={size === 'small' ? 'buttonSmall' : 'button'}
          color={textColor}
          style={styles.buttonText}
        >
          {title}
        </Text>
      )}
      
      {rightIcon && !loading && rightIcon}
    </TouchableOpacity>
  );
};

const getTextColor = (variant: string, disabled?: boolean): keyof typeof Colors => {
  if (disabled) return 'textSecondary';
  
  switch (variant) {
    case 'primary':
      return 'textOnPrimary';
    case 'secondary':
      return 'textOnPrimary';
    case 'outline':
      return 'primary';
    case 'ghost':
      return 'primary';
    default:
      return 'textOnPrimary';
  }
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Theme.borderRadius.md,
    minHeight: Spacing.touchTarget, // ADHD-friendly touch target
    paddingHorizontal: Spacing.buttonPaddingHorizontal,
    paddingVertical: Spacing.buttonPaddingVertical,
    ...Theme.elevation.small,
  },
  
  // Variants
  primary: {
    backgroundColor: Colors.primary,
    borderWidth: 0,
  },
  secondary: {
    backgroundColor: Colors.lushGreen,
    borderWidth: 0,
  },
  outline: {
    backgroundColor: Colors.backgroundPrimary,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
  },
  
  // Sizes
  small: {
    minHeight: 36,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  medium: {
    minHeight: Spacing.touchTarget,
    paddingHorizontal: Spacing.buttonPaddingHorizontal,
    paddingVertical: Spacing.buttonPaddingVertical,
  },
  large: {
    minHeight: 56,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  
  // States
  disabled: {
    opacity: Theme.opacity.disabled,
    elevation: 0,
    shadowOpacity: 0,
  },
  
  fullWidth: {
    alignSelf: 'stretch',
  },
  
  buttonText: {
    textAlign: 'center',
    marginHorizontal: Spacing.sm,
  },
});

export default Button;