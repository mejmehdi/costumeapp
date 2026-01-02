import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const Header = ({
  title,
  showBackButton = false,
  rightIcon,
  onRightIconPress,
  rightComponent,
  leftComponent,
  backgroundColor = 'bg-white',
  titleColor = 'text-text-primary',
  showBorder = true,
  safeArea = true,
}) => {
  const navigation = useNavigation();

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View className={`${safeArea ? 'pt-10' : ''} ${backgroundColor}`}>
      <View
        className={`
          flex-row items-center justify-between px-4 py-3
          ${showBorder ? 'border-b border-gray-200' : ''}
        `}
      >
        {/* Left section */}
        <View className="flex-row items-center flex-1">
          {showBackButton ? (
            <TouchableOpacity
              onPress={handleBack}
              className="mr-3 p-1"
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Icon name="arrow-back" size={24} color="#1e293b" />
            </TouchableOpacity>
          ) : null}

          {leftComponent}

          <Text
            className={`
              text-xl font-bold ${titleColor}
              ${showBackButton ? 'ml-2' : ''}
            `}
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>

        {/* Right section */}
        <View className="flex-row items-center">
          {rightComponent}

          {rightIcon && (
            <TouchableOpacity
              onPress={onRightIconPress}
              className="ml-3 p-1"
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Icon name={rightIcon} size={24} color="#1e293b" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

export default Header;