import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Input = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  onRightIconPress,
  secureTextEntry,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  helperStyle,
  required = false,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  const toggleSecureEntry = () => {
    setIsSecure(!isSecure);
  };

  const getBorderColor = () => {
    if (error) return 'border-error-500';
    if (isFocused) return 'border-primary-500';
    return 'border-gray-300';
  };

  return (
    <View className={`mb-4 ${containerStyle}`}>
      {label && (
        <Text
          className={`
            text-text-primary font-medium mb-1
            text-sm ${labelStyle}
          `}
        >
          {label}
          {required && <Text className="text-error-500"> *</Text>}
        </Text>
      )}

      <View
        className={`
          flex-row items-center
          border-2 ${getBorderColor()}
          rounded-lg bg-white
          px-3 py-2
        `}
      >
        {leftIcon && (
          <Icon
            name={leftIcon}
            size={20}
            color="#64748b"
            style={{ marginRight: 8 }}
          />
        )}

        <TextInput
          className={`
            flex-1
            text-text-primary text-base
            py-1
            ${inputStyle}
          `}
          placeholderTextColor="#94a3b8"
          secureTextEntry={isSecure}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {secureTextEntry ? (
          <TouchableOpacity onPress={toggleSecureEntry} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Icon
              name={isSecure ? 'visibility-off' : 'visibility'}
              size={20}
              color="#64748b"
            />
          </TouchableOpacity>
        ) : rightIcon ? (
          <TouchableOpacity onPress={onRightIconPress} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Icon
              name={rightIcon}
              size={20}
              color="#64748b"
            />
          </TouchableOpacity>
        ) : null}
      </View>

      {error && (
        <Text
          className={`
            text-error-500 text-xs mt-1
            ${errorStyle}
          `}
        >
          {error}
        </Text>
      )}

      {helperText && !error && (
        <Text
          className={`
            text-text-tertiary text-xs mt-1
            ${helperStyle}
          `}
        >
          {helperText}
        </Text>
      )}
    </View>
  );
};

export default Input;