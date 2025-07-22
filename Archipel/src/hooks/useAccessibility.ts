/**
 * Accessibility Hooks
 * React hooks for managing accessibility states and preferences
 */

import { useState, useEffect } from 'react';
import { AccessibilityInfo } from 'react-native';

/**
 * Hook to track screen reader status
 */
export const useScreenReader = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkScreenReader = async () => {
      try {
        const enabled = await AccessibilityInfo.isScreenReaderEnabled();
        setIsEnabled(enabled);
      } catch (error) {
        console.warn('Failed to check screen reader status:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkScreenReader();

    const subscription = AccessibilityInfo.addEventListener(
      'screenReaderChanged',
      setIsEnabled
    );

    return () => subscription?.remove();
  }, []);

  return { isEnabled, isLoading };
};

/**
 * Hook to track reduce motion preference
 */
export const useReduceMotion = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkReduceMotion = async () => {
      try {
        const enabled = await AccessibilityInfo.isReduceMotionEnabled();
        setIsEnabled(enabled);
      } catch (error) {
        console.warn('Failed to check reduce motion status:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkReduceMotion();

    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setIsEnabled
    );

    return () => subscription?.remove();
  }, []);

  return { isEnabled, isLoading };
};

/**
 * Hook to track high contrast preference (iOS)
 */
export const useHighContrast = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkHighContrast = async () => {
      try {
        // Use correct API name
        if ('isHighTextContrastEnabled' in AccessibilityInfo) {
          const enabled = await (AccessibilityInfo as any).isHighTextContrastEnabled();
          setIsEnabled(enabled);
        }
      } catch (error) {
        console.warn('Failed to check high contrast status:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkHighContrast();

    // Note: Event listener might not be available in current RN version
    // This is a placeholder for future iOS high contrast support
  }, []);

  return { isEnabled, isLoading };
};

/**
 * Combined accessibility preferences hook
 */
export const useAccessibilityPreferences = () => {
  const screenReader = useScreenReader();
  const reduceMotion = useReduceMotion();
  const highContrast = useHighContrast();

  const isLoading = screenReader.isLoading || reduceMotion.isLoading || highContrast.isLoading;

  return {
    screenReader: screenReader.isEnabled,
    reduceMotion: reduceMotion.isEnabled,
    highContrast: highContrast.isEnabled,
    isLoading,
  };
};