/**
 * Archipel Logo Component
 * Stylized archipelago icon with floating islands and bridges
 */

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../theme';

interface ArchipelLogoProps {
  size?: number;
  style?: ViewStyle;
  animated?: boolean; // For future animation implementation
}

export const ArchipelLogo: React.FC<ArchipelLogoProps> = ({
  size = 60,
  style,
  // animated = false, // For future use
}) => {
  const logoStyle = [
    styles.container,
    { width: size, height: size },
    style,
  ];

  const islandSize = size * 0.15;
  const bridgeHeight = size * 0.02;
  const centerOrbSize = size * 0.2;

  return (
    <View style={logoStyle} accessible={true} accessibilityLabel="Archipel logo">
      {/* Background circle */}
      <View 
        style={[
          styles.background,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
          }
        ]} 
      />
      
      {/* Central memory orb */}
      <View 
        style={[
          styles.centerOrb,
          {
            width: centerOrbSize,
            height: centerOrbSize,
            borderRadius: centerOrbSize / 2,
            top: size * 0.4,
            left: size * 0.4,
          }
        ]} 
      />
      
      {/* Top island */}
      <View 
        style={[
          styles.island,
          styles.topIsland,
          {
            width: islandSize,
            height: islandSize,
            borderRadius: islandSize / 2,
            top: size * 0.1,
            left: size * 0.425,
          }
        ]} 
      />
      
      {/* Left island */}
      <View 
        style={[
          styles.island,
          styles.leftIsland,
          {
            width: islandSize,
            height: islandSize,
            borderRadius: islandSize / 2,
            top: size * 0.4,
            left: size * 0.15,
          }
        ]} 
      />
      
      {/* Right island */}
      <View 
        style={[
          styles.island,
          styles.rightIsland,
          {
            width: islandSize,
            height: islandSize,
            borderRadius: islandSize / 2,
            top: size * 0.4,
            right: size * 0.15,
          }
        ]} 
      />
      
      {/* Bottom island */}
      <View 
        style={[
          styles.island,
          styles.bottomIsland,
          {
            width: islandSize,
            height: islandSize,
            borderRadius: islandSize / 2,
            bottom: size * 0.1,
            left: size * 0.425,
          }
        ]} 
      />
      
      {/* Connecting bridges */}
      <View 
        style={[
          styles.bridge,
          styles.topBridge,
          {
            width: size * 0.15,
            height: bridgeHeight,
            top: size * 0.27,
            left: size * 0.425,
          }
        ]} 
      />
      
      <View 
        style={[
          styles.bridge,
          styles.leftBridge,
          {
            width: size * 0.15,
            height: bridgeHeight,
            top: size * 0.49,
            left: size * 0.275,
          }
        ]} 
      />
      
      <View 
        style={[
          styles.bridge,
          styles.rightBridge,
          {
            width: size * 0.15,
            height: bridgeHeight,
            top: size * 0.49,
            right: size * 0.275,
          }
        ]} 
      />
      
      <View 
        style={[
          styles.bridge,
          styles.bottomBridge,
          {
            width: size * 0.15,
            height: bridgeHeight,
            bottom: size * 0.27,
            left: size * 0.425,
          }
        ]} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  background: {
    position: 'absolute',
    backgroundColor: Colors.oceanBlue,
    opacity: 0.1,
  },
  
  centerOrb: {
    position: 'absolute',
    backgroundColor: Colors.warmYellow,
    shadowColor: Colors.warmYellow,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  
  island: {
    position: 'absolute',
    shadowColor: Colors.shadowMedium,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  
  topIsland: {
    backgroundColor: Colors.lushGreen,
  },
  
  leftIsland: {
    backgroundColor: Colors.peopleIsland,
    borderWidth: 1,
    borderColor: Colors.lushGreen,
  },
  
  rightIsland: {
    backgroundColor: Colors.eventsIsland,
    borderWidth: 1,
    borderColor: Colors.warmYellow,
  },
  
  bottomIsland: {
    backgroundColor: Colors.selfIsland,
    borderWidth: 1,
    borderColor: Colors.oceanBlue,
  },
  
  bridge: {
    position: 'absolute',
    backgroundColor: Colors.darkGray,
    opacity: 0.6,
  },
  
  topBridge: {
    transform: [{ rotate: '0deg' }],
  },
  
  leftBridge: {
    transform: [{ rotate: '0deg' }],
  },
  
  rightBridge: {
    transform: [{ rotate: '0deg' }],
  },
  
  bottomBridge: {
    transform: [{ rotate: '0deg' }],
  },
});

export default ArchipelLogo;