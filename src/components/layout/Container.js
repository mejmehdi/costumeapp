import React from 'react';
import { View, SafeAreaView } from 'react-native';

const Container = ({
  children,
  safeArea = true,
  padding = true,
  className = '',
  style,
}) => {
  const Component = safeArea ? SafeAreaView : View;
  const paddingClass = padding ? 'px-6' : '';

  return (
    <Component
      className={`flex-1 bg-background ${paddingClass} ${className}`}
      style={style}
    >
      {children}
    </Component>
  );
};

export default Container;

