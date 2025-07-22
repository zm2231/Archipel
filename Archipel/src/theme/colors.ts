/**
 * Archipel Color Palette
 * Based on PRD design specifications with ADHD-friendly and accessibility considerations
 */

export const Colors = {
  // Primary Colors - Ocean Theme
  oceanBlue: '#5DADE2',      // Primary background color - serene ocean blue
  lushGreen: '#27AE60',      // Growth accents - island vegetation
  warmYellow: '#F4D03F',     // Subtle highlights - warm sunlight
  
  // Neutral Colors
  lightGray: '#F0F3F4',      // Light backgrounds and dividers
  darkGray: '#34495E',       // Primary text color (4.5:1 contrast)
  white: '#FFFFFF',          // Pure white for cards and highlights
  black: '#000000',          // Pure black for maximum contrast when needed
  
  // Semantic Colors
  success: '#27AE60',        // Reuse lush green for success states
  warning: '#F39C12',        // Orange for warnings
  error: '#E74C3C',          // Red for errors and alerts
  info: '#3498DB',           // Blue for information
  
  // Island-Specific Theme Colors
  peopleIsland: '#E8F6F3',   // Soft green tint for People Island
  eventsIsland: '#FEF9E7',   // Soft yellow tint for Events Island  
  selfIsland: '#EBF5FB',     // Soft blue tint for Self Island
  
  // Interactive States
  primary: '#5DADE2',
  primaryLight: '#E8F6F3',   // Light tint for selected states
  primaryPressed: '#4A90C2', // Darker ocean blue for pressed state
  primaryDisabled: '#A5C9E1', // Muted ocean blue for disabled state
  
  // Text Colors with Accessibility
  textPrimary: '#34495E',    // Main text - 4.5:1 contrast on light backgrounds
  textSecondary: '#5D6D7E',  // Secondary text - 3:1 contrast minimum
  textInverse: '#FFFFFF',    // White text for dark backgrounds
  textOnPrimary: '#FFFFFF',  // White text on primary color backgrounds
  
  // Background Variations
  backgroundPrimary: '#FFFFFF',
  backgroundSecondary: '#F0F3F4',
  backgroundTertiary: '#5DADE2',
  
  // Border Colors
  border: '#D5DBDB',         // Subtle borders
  borderFocus: '#5DADE2',    // Focus indicator borders
  borderError: '#E74C3C',    // Error state borders
  
  // Shadow Colors
  shadowLight: 'rgba(52, 73, 94, 0.1)',  // Light shadow for elevation
  shadowMedium: 'rgba(52, 73, 94, 0.2)', // Medium shadow for cards
  shadowDark: 'rgba(52, 73, 94, 0.3)',   // Dark shadow for modals
} as const;

export type ColorKeys = keyof typeof Colors;