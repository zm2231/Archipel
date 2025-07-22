/**
 * Accessibility Utilities
 * Helper functions for improved accessibility and ADHD-friendly features
 */

import { AccessibilityInfo } from 'react-native';
import { Colors } from '../theme';

/**
 * Check if screen reader is enabled
 */
export const isScreenReaderEnabled = (): Promise<boolean> => {
  return AccessibilityInfo.isScreenReaderEnabled();
};

/**
 * Check if high contrast is enabled (iOS)
 */
export const isHighContrastEnabled = (): Promise<boolean> => {
  // Use correct API name if available
  if ('isHighTextContrastEnabled' in AccessibilityInfo) {
    return (AccessibilityInfo as any).isHighTextContrastEnabled();
  }
  return Promise.resolve(false);
};

/**
 * Check if reduce motion is enabled
 */
export const isReduceMotionEnabled = (): Promise<boolean> => {
  return AccessibilityInfo.isReduceMotionEnabled();
};

/**
 * Validate color contrast ratio
 * Ensures WCAG 2.1 AA compliance (4.5:1 for normal text, 3:1 for large text)
 */
export const validateContrast = (foreground: string, background: string): {
  ratio: number;
  isValidNormal: boolean;
  isValidLarge: boolean;
} => {
  const ratio = calculateContrastRatio(foreground, background);
  return {
    ratio,
    isValidNormal: ratio >= 4.5,
    isValidLarge: ratio >= 3.0,
  };
};

/**
 * Calculate contrast ratio between two colors
 */
const calculateContrastRatio = (color1: string, color2: string): number => {
  const luminance1 = getLuminance(color1);
  const luminance2 = getLuminance(color2);
  
  const brightest = Math.max(luminance1, luminance2);
  const darkest = Math.min(luminance1, luminance2);
  
  return (brightest + 0.05) / (darkest + 0.05);
};

/**
 * Get relative luminance of a color
 */
const getLuminance = (hex: string): number => {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  
  const { r, g, b } = rgb;
  
  const sR = r / 255;
  const sG = g / 255;
  const sB = b / 255;
  
  const rL = sR <= 0.03928 ? sR / 12.92 : Math.pow((sR + 0.055) / 1.055, 2.4);
  const gL = sG <= 0.03928 ? sG / 12.92 : Math.pow((sG + 0.055) / 1.055, 2.4);
  const bL = sB <= 0.03928 ? sB / 12.92 : Math.pow((sB + 0.055) / 1.055, 2.4);
  
  return 0.2126 * rL + 0.7152 * gL + 0.0722 * bL;
};

/**
 * Convert hex color to RGB
 */
const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

/**
 * Get high contrast color variants
 */
export const getHighContrastColors = () => ({
  background: '#FFFFFF',
  foreground: '#000000',
  primary: '#0000FF',
  secondary: '#FF0000',
  border: '#000000',
});

/**
 * Accessibility announcements
 */
export const announceForAccessibility = (message: string) => {
  AccessibilityInfo.announceForAccessibility(message);
};

/**
 * Generate accessibility label for quest items
 */
export const generateQuestAccessibilityLabel = (
  title: string,
  isCompleted: boolean,
  dueDate?: string,
  island?: string
): string => {
  let label = `Quest: ${title}`;
  
  if (isCompleted) {
    label += ', completed';
  } else {
    label += ', pending';
  }
  
  if (dueDate) {
    label += `, due ${dueDate}`;
  }
  
  if (island) {
    label += `, in ${island} island`;
  }
  
  return label;
};

/**
 * Generate accessibility hint for interactive elements
 */
export const generateAccessibilityHint = (action: string, context?: string): string => {
  let hint = `Double tap to ${action}`;
  
  if (context) {
    hint += ` ${context}`;
  }
  
  return hint;
};

/**
 * Validate if text size meets accessibility requirements
 */
export const isAccessibleTextSize = (fontSize: number): {
  isAccessible: boolean;
  recommendation?: string;
} => {
  if (fontSize >= 16) {
    return { isAccessible: true };
  }
  
  return {
    isAccessible: false,
    recommendation: 'Increase font size to at least 16px for better accessibility',
  };
};

/**
 * Check our design system colors for accessibility compliance
 */
export const validateDesignSystemColors = () => {
  const validations = [
    {
      name: 'Primary text on light background',
      ...validateContrast(Colors.textPrimary, Colors.backgroundPrimary),
    },
    {
      name: 'Secondary text on light background',
      ...validateContrast(Colors.textSecondary, Colors.backgroundPrimary),
    },
    {
      name: 'Text on primary button',
      ...validateContrast(Colors.textOnPrimary, Colors.primary),
    },
    {
      name: 'Text on secondary button',
      ...validateContrast(Colors.textOnPrimary, Colors.lushGreen),
    },
  ];
  
  return validations;
};