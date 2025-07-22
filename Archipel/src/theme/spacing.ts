/**
 * Archipel Spacing System
 * Consistent spacing values for layouts and components
 */

export const Spacing = {
  // Base spacing unit (4px)
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
  
  // Component-specific spacing
  screenPadding: 20,        // Standard screen edge padding
  cardPadding: 16,          // Internal card padding
  buttonPaddingVertical: 12, // Button vertical padding
  buttonPaddingHorizontal: 24, // Button horizontal padding
  
  // Interactive spacing (ADHD-friendly - larger touch targets)
  touchTarget: 44,          // Minimum touch target size (44x44)
  listItemHeight: 56,       // Standard list item height
  headerHeight: 64,         // Standard header height
  tabBarHeight: 60,         // Tab bar height
  
  // Form spacing
  inputHeight: 48,          // Input field height
  inputSpacing: 16,         // Space between form inputs
  labelSpacing: 8,          // Space between label and input
  
  // Modal and overlay spacing
  modalPadding: 24,         // Modal content padding
  overlaySpacing: 40,       // Spacing from screen edges for modals
} as const;

export type SpacingKeys = keyof typeof Spacing;