import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Card, CardContent } from '../common/Card';
import Button from '../common/Button';

const CostumeCard = ({ 
  costume, 
  onPress,
  onRentPress,
  showRentButton = true,
  variant = 'grid',
}) => {
  const getStatusColor = (available) => {
    return available ? 'bg-green-500' : 'bg-red-500';
  };

  const getStatusText = (available) => {
    return available ? 'Disponible' : 'Loué';
  };

  if (variant === 'list') {
    return (
      <Card onPress={onPress} style="mb-3">
        <View className="flex-row">
          <Image
            source={{ uri: costume.imageUrl }}
            className="w-24 h-24 rounded-lg"
            resizeMode="cover"
          />
          
          <View className="ml-4 flex-1">
            <View className="flex-row justify-between items-start">
              <Text className="text-lg font-bold text-text-primary flex-1 mr-2" numberOfLines={1}>
                {costume.name}
              </Text>
              <View className={`px-2 py-1 rounded-full ${getStatusColor(costume.available)}`}>
                <Text className="text-white text-xs font-semibold">
                  {getStatusText(costume.available)}
                </Text>
              </View>
            </View>

            <View className="flex-row items-center mt-1">
              <Icon name="category" size={16} color="#64748b" />
              <Text className="text-text-secondary ml-2 text-sm">
                {costume.category}
              </Text>
            </View>

            <View className="flex-row items-center mt-1">
              <Icon name="straighten" size={16} color="#64748b" />
              <Text className="text-text-secondary ml-2 text-sm">
                Taille: {costume.size}
              </Text>
            </View>

            <View className="flex-row justify-between items-center mt-3">
              <Text className="text-primary-500 font-bold text-lg">
                ${costume.price}/jour
              </Text>
              
              {showRentButton && costume.available && (
                <Button
                  title="Louer"
                  size="sm"
                  onPress={() => onRentPress && onRentPress(costume)}
                />
              )}
            </View>
          </View>
        </View>
      </Card>
    );
  }

  // Variant grid (par défaut)
  return (
    <Card onPress={onPress} style="mb-4 flex-1 max-w-[48%]">
      <View className="relative">
        <Image
          source={{ uri: costume.imageUrl }}
          className="w-full h-48 rounded-t-lg"
          resizeMode="cover"
        />
        <View className={`absolute top-2 right-2 px-2 py-1 rounded-full ${getStatusColor(costume.available)}`}>
          <Text className="text-white text-xs font-semibold">
            {getStatusText(costume.available)}
          </Text>
        </View>
      </View>

      <CardContent>
        <Text className="text-lg font-bold text-text-primary mb-1" numberOfLines={1}>
          {costume.name}
        </Text>

        <View className="flex-row items-center mb-1">
          <Icon name="category" size={14} color="#64748b" />
          <Text className="text-text-secondary ml-2 text-xs">
            {costume.category}
          </Text>
        </View>

        <View className="flex-row items-center mb-3">
          <Icon name="straighten" size={14} color="#64748b" />
          <Text className="text-text-secondary ml-2 text-xs">
            Taille: {costume.size}
          </Text>
        </View>

        <View className="flex-row justify-between items-center">
          <Text className="text-primary-500 font-bold text-lg">
            ${costume.price}/jour
          </Text>
          
          {showRentButton && costume.available && (
            <Button
              title="Louer"
              size="sm"
              onPress={() => onRentPress && onRentPress(costume)}
            />
          )}
        </View>
      </CardContent>
    </Card>
  );
};

export default CostumeCard;