/**
 * Archipel Design System
 * Centralized theme exports for consistent design across the app
 */

export { Colors } from './colors';
export { Spacing } from './spacing';
export { Typography } from './typography';
export type { TextStyleKeys } from './typography';

import { Colors } from './colors';
import { Spacing } from './spacing';
import { Typography } from './typography';

// Theme object combining all design tokens
export const Theme = {
  colors: Colors,
  spacing: Spacing,
  typography: Typography,
  
  // Border radius values
  borderRadius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999, // For circular elements
  },
  
  // Elevation/Shadow presets
  elevation: {
    none: {
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    small: {
      shadowColor: Colors.shadowLight,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
      elevation: 2,
    },
    medium: {
      shadowColor: Colors.shadowMedium,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 6,
      elevation: 4,
    },
    large: {
      shadowColor: Colors.shadowDark,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 12,
      elevation: 8,
    },
  },
  
  // Animation durations
  animation: {
    fast: 150,
    normal: 250,
    slow: 350,
  },
  
  // Opacity values
  opacity: {
    disabled: 0.4,
    inactive: 0.6,
    active: 1,
  },
} as const;

export default Theme;