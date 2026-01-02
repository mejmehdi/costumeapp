import React from 'react';
import { View, Text, TouchableOpacity, Modal as RNModal } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Modal = ({
  visible,
  onClose,
  title,
  children,
  showCloseButton = true,
  animationType = 'slide',
  transparent = true,
  className = '',
}) => {
  return (
    <RNModal
      visible={visible}
      transparent={transparent}
      animationType={animationType}
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/50 justify-center items-center px-4">
        <View className={`bg-white rounded-3xl w-full max-w-md ${className}`}>
          {title && (
            <View className="flex-row justify-between items-center px-6 py-4 border-b border-gray-200">
              <Text className="text-xl font-bold text-text-primary">
                {title}
              </Text>
              {showCloseButton && (
                <TouchableOpacity onPress={onClose}>
                  <Icon name="close" size={24} color="#64748b" />
                </TouchableOpacity>
              )}
            </View>
          )}
          <View className="p-6">{children}</View>
        </View>
      </View>
    </RNModal>
  );
};

export default Modal;

