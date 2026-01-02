import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
  textStyle,
  children,
  ...props
}) => {
  const variants = {
    primary: 'bg-primary-500',
    secondary: 'bg-secondary-500',
    outline: 'bg-transparent border-2 border-primary-500',
    ghost: 'bg-transparent',
    danger: 'bg-error-500',
    success: 'bg-success-500',
  };

  const sizes = {
    xs: 'py-1 px-2',
    sm: 'py-2 px-3',
    md: 'py-3 px-4',
    lg: 'py-4 px-6',
    xl: 'py-5 px-8',
  };

  const textSizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  const textColors = {
    primary: 'text-white',
    secondary: 'text-white',
    outline: 'text-primary-500',
    ghost: 'text-primary-500',
    danger: 'text-white',
    success: 'text-white',
  };

  const getIconColor = () => {
    if (variant === 'outline' || variant === 'ghost') {
      return '#0ea5e9';
    }
    return '#ffffff';
  };

  return (
    <TouchableOpacity
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || loading ? 'opacity-50' : 'active:opacity-80'}
        rounded-lg
        flex-row items-center justify-center
        ${style}
      `}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'outline' || variant === 'ghost' ? '#0ea5e9' : 'white'}
          size="small"
        />
      ) : (
        <View className="flex-row items-center">
          {icon && iconPosition === 'left' && (
            <Icon
              name={icon}
              size={size === 'xs' ? 14 : size === 'sm' ? 16 : 20}
              color={getIconColor()}
              style={{ marginRight: 8 }}
            />
          )}
          
          {children || (
            <Text
              className={`
                ${textColors[variant]}
                ${textSizes[size]}
                font-semibold
                ${textStyle}
              `}
            >
              {title}
            </Text>
          )}
          
          {icon && iconPosition === 'right' && (
            <Icon
              name={icon}
              size={size === 'xs' ? 14 : size === 'sm' ? 16 : 20}
              color={getIconColor()}
              style={{ marginLeft: 8 }}
            />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default Button;