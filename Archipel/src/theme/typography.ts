/**
 * Archipel Typography System
 * Font sizes, weights, and styles optimized for ADHD-friendly reading
 */

export const Typography = {
  // Font Families
  fontFamily: {
    regular: 'OpenSans-Regular',
    medium: 'OpenSans-Medium', 
    semiBold: 'OpenSans-SemiBold',
    bold: 'OpenSans-Bold',
  },
  
  // Font Sizes (following accessibility guidelines)
  fontSize: {
    xs: 12,     // Small labels, captions
    sm: 14,     // Body text, descriptions  
    md: 16,     // Standard body text (minimum for accessibility)
    lg: 18,     // Large body text, subtitles
    xl: 20,     // Section headers
    xxl: 24,    // Page headers
    xxxl: 32,   // Main titles
    display: 40, // Hero/display text
  },
  
  // Font Weights
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
  },
  
  // Line Heights (optimized for readability)
  lineHeight: {
    tight: 1.2,    // For headers and titles
    normal: 1.5,   // For body text (ADHD-friendly)
    relaxed: 1.6,  // For longer text blocks
  },
  
  // Letter Spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
  },
  
  // Predefined Text Styles
  textStyles: {
    // Headers
    h1: {
      fontSize: 32,
      fontWeight: '700' as const,
      lineHeight: 1.2,
      letterSpacing: -0.5,
    },
    h2: {
      fontSize: 24,
      fontWeight: '600' as const,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600' as const,
      lineHeight: 1.4,
    },
    
    // Body Text
    bodyLarge: {
      fontSize: 18,
      fontWeight: '400' as const,
      lineHeight: 1.5,
    },
    body: {
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 1.5,
    },
    bodySmall: {
      fontSize: 14,
      fontWeight: '400' as const,
      lineHeight: 1.5,
    },
    
    // UI Elements
    button: {
      fontSize: 16,
      fontWeight: '600' as const,
      lineHeight: 1.2,
    },
    buttonSmall: {
      fontSize: 14,
      fontWeight: '600' as const,
      lineHeight: 1.2,
    },
    label: {
      fontSize: 14,
      fontWeight: '500' as const,
      lineHeight: 1.3,
    },
    caption: {
      fontSize: 12,
      fontWeight: '400' as const,
      lineHeight: 1.4,
    },
    
    // Navigation
    tabLabel: {
      fontSize: 12,
      fontWeight: '500' as const,
      lineHeight: 1.2,
    },
    navTitle: {
      fontSize: 18,
      fontWeight: '600' as const,
      lineHeight: 1.2,
    },
  },
} as const;

export type TypographyKeys = keyof typeof Typography;
export type TextStyleKeys = keyof typeof Typography.textStyles;