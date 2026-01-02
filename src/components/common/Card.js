import React from 'react';
import { View, TouchableOpacity } from 'react-native';

const Card = ({
  children,
  onPress,
  variant = 'default',
  padding = 'md',
  rounded = 'lg',
  shadow = 'md',
  border = false,
  style,
  ...props
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
    xl: 'p-8',
  };

  const roundedClasses = {
    none: '',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full',
  };

  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
  };

  const variants = {
    default: 'bg-card',
    elevated: 'bg-white',
    outline: 'bg-transparent border border-gray-200',
  };

  const Component = onPress ? TouchableOpacity : View;

  return (
    <Component
      className={`
        ${variants[variant]}
        ${paddingClasses[padding]}
        ${roundedClasses[rounded]}
        ${shadowClasses[shadow]}
        ${border ? 'border border-gray-100' : ''}
        ${style}
      `}
      onPress={onPress}
      activeOpacity={0.7}
      {...props}
    >
      {children}
    </Component>
  );
};

export const CardHeader = ({ children, style }) => (
  <View className={`mb-4 ${style}`}>{children}</View>
);

export const CardContent = ({ children, style }) => (
  <View className={style}>{children}</View>
);

export const CardFooter = ({ children, style }) => (
  <View className={`mt-4 ${style}`}>{children}</View>
);

export default Card;