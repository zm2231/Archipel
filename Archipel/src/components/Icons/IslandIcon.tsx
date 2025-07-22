/**
 * Island Icon Component
 * Simple island representation for navigation tabs and UI elements
 */

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../theme';

export type IslandType = 'people' | 'events' | 'self' | 'home';

interface IslandIconProps {
  type: IslandType;
  size?: number;
  style?: ViewStyle;
  active?: boolean;
}

export const IslandIcon: React.FC<IslandIconProps> = ({
  type,
  size = 24,
  style,
  active = false,
}) => {
  const iconStyle = [
    styles.container,
    { width: size, height: size },
    style,
  ];

  const getIslandColors = () => {
    const colors = {
      people: {
        background: Colors.peopleIsland,
        accent: Colors.lushGreen,
      },
      events: {
        background: Colors.eventsIsland,
        accent: Colors.warmYellow,
      },
      self: {
        background: Colors.selfIsland,
        accent: Colors.oceanBlue,
      },
      home: {
        background: Colors.oceanBlue,
        accent: Colors.white,
      },
    };
    
    return colors[type];
  };

  const colors = getIslandColors();
  const islandSize = size * 0.7;
  const accentSize = size * 0.3;

  return (
    <View 
      style={iconStyle} 
      accessible={true} 
      accessibilityLabel={`${type} island icon`}
      accessibilityRole="image"
    >
      {/* Main island shape */}
      <View 
        style={[
          styles.island,
          active ? styles.islandActive : styles.islandInactive,
          {
            width: islandSize,
            height: islandSize,
            borderRadius: islandSize / 2,
            backgroundColor: active ? colors.accent : colors.background,
          }
        ]} 
      />
      
      {/* Accent dot */}
      <View 
        style={[
          styles.accent,
          {
            width: accentSize,
            height: accentSize,
            borderRadius: accentSize / 2,
            backgroundColor: active ? colors.background : colors.accent,
            top: size * 0.2,
            right: size * 0.2,
          }
        ]} 
      />
      
      {/* Connection indicator for active state */}
      {active && (
        <View 
          style={[
            styles.connection,
            {
              width: size * 0.15,
              height: size * 0.02,
              backgroundColor: colors.accent,
              bottom: -size * 0.1,
              left: size * 0.425,
            }
          ]} 
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  island: {
    shadowColor: Colors.shadowLight,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  
  islandActive: {
    opacity: 1,
  },
  
  islandInactive: {
    opacity: 0.7,
  },
  
  accent: {
    position: 'absolute',
    shadowColor: Colors.shadowLight,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  
  connection: {
    position: 'absolute',
    opacity: 0.8,
  },
});

export default IslandIcon;