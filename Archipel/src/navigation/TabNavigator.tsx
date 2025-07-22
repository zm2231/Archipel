/**
 * Tab Navigator
 * Bottom tab navigation with island-themed icons
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Colors, Spacing } from '../theme';
import { TabIcon } from './TabIcon';

// Import screens
import { HomeScreen } from '../screens/Home';
import { PeopleScreen } from '../screens/People';
import { EventsScreen } from '../screens/Events';
import { SelfScreen } from '../screens/Self';

const Tab = createBottomTabNavigator();

export const TabNavigator: React.FC = () => {
  const getTabBarIcon = ({ focused, size }: { focused: boolean; size: number }, routeName: string) => (
    <TabIcon
      routeName={routeName}
      focused={focused}
      size={size}
    />
  );

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // Header configuration
        headerShown: false, // We handle headers in individual screens
        
        // Tab bar configuration
        tabBarStyle: {
          backgroundColor: Colors.backgroundPrimary,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          paddingTop: Spacing.xs,
          paddingBottom: Spacing.sm,
          height: Spacing.tabBarHeight,
        },
        
        // Tab bar label configuration  
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 4,
        },
        
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        
        // Tab bar icon configuration
        tabBarIcon: (props) => getTabBarIcon(props, route.name),
        
        // Accessibility
        tabBarAccessibilityLabel: `${route.name} island`,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarLabel: 'Hub',
          tabBarAccessibilityLabel: 'Home hub - overview of all islands',
        }}
      />
      <Tab.Screen 
        name="People" 
        component={PeopleScreen}
        options={{
          tabBarLabel: 'People',
          tabBarAccessibilityLabel: 'People island - manage relationships',
        }}
      />
      <Tab.Screen 
        name="Events" 
        component={EventsScreen}
        options={{
          tabBarLabel: 'Events',
          tabBarAccessibilityLabel: 'Events island - track important dates',
        }}
      />
      <Tab.Screen 
        name="Self" 
        component={SelfScreen}
        options={{
          tabBarLabel: 'Self',
          tabBarAccessibilityLabel: 'Self island - personal growth and reflection',
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;