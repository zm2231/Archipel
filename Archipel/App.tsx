/**
 * Archipel - Navigate Your Life's Islands
 * Main App Component
 *
 * @format
 */

import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import { TabNavigator } from './src/navigation';
import { AuthNavigator } from './src/navigation/AuthNavigator';
import { LoadingScreen } from './src/screens/LoadingScreen';

// Main app content that uses auth context
const AppContent: React.FC = () => {
  const { user, isInitializing } = useAuth();
  const isDarkMode = useColorScheme() === 'dark';

  // Show loading screen during initialization
  if (isInitializing) {
    return <LoadingScreen message="Initializing..." />;
  }

  return (
    <>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      {user ? <TabNavigator /> : <AuthNavigator />}
    </>
  );
};

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <NavigationContainer>
          <AppContent />
        </NavigationContainer>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

export default App;
