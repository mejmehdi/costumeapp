import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Card } from '../common/Card';

const CategoryCard = ({ category, onPress, isSelected = false }) => {
  // Handle both object and string category formats
  const categoryData = typeof category === 'string' 
    ? { id: category, name: category, icon: '🎭', color: '#0ea5e9' }
    : category;

  return (
    <TouchableOpacity
      onPress={() => onPress && onPress(categoryData)}
      activeOpacity={0.7}
      className="mr-4"
    >
      <Card
        padding="lg"
        style={`
          ${isSelected ? 'bg-primary-500' : 'bg-white'}
          ${isSelected ? 'border-2 border-primary-600' : ''}
          min-w-[120px]
          items-center
        `}
      >
        <View
          className={`
            w-16 h-16 rounded-full items-center justify-center mb-3
            ${isSelected ? 'bg-white/20' : 'bg-primary-50'}
          `}
        >
          <Text style={{ fontSize: 32 }}>{categoryData.icon || '🎭'}</Text>
        </View>
        
        <Text
          className={`
            text-center font-semibold
            ${isSelected ? 'text-white' : 'text-text-primary'}
          `}
          numberOfLines={1}
        >
          {categoryData.name || categoryData.id}
        </Text>
      </Card>
    </TouchableOpacity>
  );
};

export default CategoryCard;

