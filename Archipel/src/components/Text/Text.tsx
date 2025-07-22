/**
 * Custom Text Component
 * Implements Archipel typography system with accessibility features
 */

import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { Colors, Typography, type TextStyleKeys } from '../../theme';

interface TextProps extends RNTextProps {
  variant?: TextStyleKeys;
  color?: keyof typeof Colors;
  children: React.ReactNode;
}

export const Text: React.FC<TextProps> = ({ 
  variant = 'body', 
  color = 'textPrimary', 
  style, 
  children,
  ...props 
}) => {
  const textStyle = Typography.textStyles[variant];
  const textColor = Colors[color];
  
  return (
    <RNText
      style={[
        styles.base,
        textStyle,
        { color: textColor },
        style,
      ]}
      accessible={true}
      accessibilityRole="text"
      {...props}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({
  base: {
    // Use system font as fallback until Open Sans is configured
    fontFamily: 'System',
    includeFontPadding: false, // Android: Remove extra padding
  },
});

export default Text;