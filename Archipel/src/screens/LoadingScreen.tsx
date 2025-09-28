/**
 * Loading Screen
 * Shown during app initialization and authentication state loading
 */

import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, ArchipelLogo } from '../components';
import { Colors, Spacing } from '../theme';

interface LoadingScreenProps {
  message?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  message = 'Loading...',
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        <ArchipelLogo size={100} />
        <Text variant="h2" color="textPrimary" style={styles.appName}>
          Archipel
        </Text>
        <Text variant="body" color="textSecondary" style={styles.tagline}>
          Navigate your life's islands
        </Text>
        
        <View style={styles.loadingContainer}>
          <ActivityIndicator 
            size="large" 
            color={Colors.primary}
            accessible={true}
            accessibilityLabel="Loading"
          />
          <Text variant="body" color="textSecondary" style={styles.message}>
            {message}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.screenPadding,
  },
  appName: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xs,
    textAlign: 'center',
    fontWeight: '700',
  },
  tagline: {
    textAlign: 'center',
    marginBottom: Spacing.xl * 2,
  },
  loadingContainer: {
    alignItems: 'center',
    gap: Spacing.md,
  },
  message: {
    textAlign: 'center',
  },
});

export default LoadingScreen;