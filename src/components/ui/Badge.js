import React from 'react';
import { View, Text } from 'react-native';

const Badge = ({ label, color = '#0ea5e9', variant = 'filled' }) => {
  const backgroundColor = variant === 'filled' ? color : `${color}20`;
  const textColor = variant === 'filled' ? '#ffffff' : color;

  return (
    <View
      style={{
        backgroundColor,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
      }}
    >
      <Text
        style={{
          color: textColor,
          fontSize: 12,
          fontWeight: '600',
        }}
      >
        {label}
      </Text>
    </View>
  );
};

export default Badge;

