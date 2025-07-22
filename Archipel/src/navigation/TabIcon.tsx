/**
 * Tab Icon Component
 * Reusable component for tab navigation icons
 */

import React from 'react';
import { IslandIcon, type IslandType } from '../components';

interface TabIconProps {
  routeName: string;
  focused: boolean;
  size: number;
}

export const TabIcon: React.FC<TabIconProps> = ({ routeName, focused, size }) => {
  const getIconType = (name: string): IslandType => {
    switch (name) {
      case 'Home':
        return 'home';
      case 'People':
        return 'people';
      case 'Events':
        return 'events';
      case 'Self':
        return 'self';
      default:
        return 'home';
    }
  };

  return (
    <IslandIcon
      type={getIconType(routeName)}
      size={size}
      active={focused}
    />
  );
};

export default TabIcon;