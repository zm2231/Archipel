/**
 * Card Component
 * Container component with consistent styling and accessibility
 */

import React from 'react';
import { View, ViewProps, StyleSheet, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { Colors, Spacing, Theme } from '../../theme';

interface BaseCardProps {
  variant?: 'default' | 'home' | 'people' | 'events' | 'self';
  elevation?: 'none' | 'small' | 'medium' | 'large';
  padding?: keyof typeof Spacing;
}

interface StaticCardProps extends BaseCardProps, Omit<ViewProps, 'children'> {
  children: React.ReactNode;
  onPress?: never;
}

interface InteractiveCardProps extends BaseCardProps, Omit<TouchableOpacityProps, 'children'> {
  children: React.ReactNode;
  onPress: () => void;
}

export type CardProps = StaticCardProps | InteractiveCardProps;

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  elevation = 'small',
  padding = 'cardPadding',
  style,
  onPress,
  ...props
}) => {
  const cardStyle = [
    styles.base,
    styles[variant],
    Theme.elevation[elevation],
    { padding: Spacing[padding] },
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        style={cardStyle}
        onPress={onPress}
        accessible={true}
        accessibilityRole="button"
        accessibilityHint="Tap to interact with this card"
        {...(props as TouchableOpacityProps)}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View 
      style={cardStyle}
      accessible={true}
      accessibilityRole="text"
      {...(props as ViewProps)}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    backgroundColor: Colors.backgroundPrimary,
    borderRadius: Theme.borderRadius.lg,
    marginVertical: Spacing.xs,
  },
  
  // Variant styles with island-specific tinting
  default: {
    backgroundColor: Colors.backgroundPrimary,
  },
  home: {
    backgroundColor: Colors.backgroundPrimary,
    borderLeftWidth: 4,
    borderLeftColor: Colors.oceanBlue,
  },
  people: {
    backgroundColor: Colors.peopleIsland,
    borderLeftWidth: 4,
    borderLeftColor: Colors.lushGreen,
  },
  events: {
    backgroundColor: Colors.eventsIsland,
    borderLeftWidth: 4,
    borderLeftColor: Colors.warmYellow,
  },
  self: {
    backgroundColor: Colors.selfIsland,
    borderLeftWidth: 4,
    borderLeftColor: Colors.oceanBlue,
  },
});

export default Card;