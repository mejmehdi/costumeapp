import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { categories } from '../../utils/constants';
import Button from '../../components/common/Button';

const FilterModal = ({
  visible,
  onClose,
  onApply,
  initialFilters = {},
}) => {
  const [selectedCategory, setSelectedCategory] = useState(
    initialFilters.category || null
  );
  const [selectedSize, setSelectedSize] = useState(initialFilters.size || null);
  const [priceRange, setPriceRange] = useState(
    initialFilters.priceRange || { min: 0, max: 1000 }
  );
  const [sortBy, setSortBy] = useState(initialFilters.sortBy || 'relevance');

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const sortOptions = [
    { value: 'relevance', label: 'Pertinence' },
    { value: 'price-asc', label: 'Prix croissant' },
    { value: 'price-desc', label: 'Prix décroissant' },
    { value: 'newest', label: 'Plus récent' },
    { value: 'popular', label: 'Plus populaire' },
  ];

  const handleApply = () => {
    onApply({
      category: selectedCategory,
      size: selectedSize,
      priceRange,
      sortBy,
    });
    onClose();
  };

  const handleReset = () => {
    setSelectedCategory(null);
    setSelectedSize(null);
    setPriceRange({ min: 0, max: 1000 });
    setSortBy('relevance');
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/50 justify-end">
        <View className="bg-white rounded-t-3xl max-h-[90%]">
          <View className="flex-row justify-between items-center px-6 py-4 border-b border-gray-200">
            <Text className="text-2xl font-bold text-text-primary">Filtres</Text>
            <View className="flex-row items-center">
              <TouchableOpacity onPress={handleReset} className="mr-4">
                <Text className="text-primary-500 font-semibold">Réinitialiser</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={onClose}>
                <Icon name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView className="flex-1 px-6 py-4" showsVerticalScrollIndicator={false}>
            {/* Category filter */}
            <View className="mb-6">
              <Text className="text-lg font-bold text-text-primary mb-4">
                Catégorie
              </Text>
              <View className="flex-row flex-wrap">
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    onPress={() =>
                      setSelectedCategory(
                        selectedCategory === category.id ? null : category.id
                      )
                    }
                    className={`
                      px-4 py-2 rounded-full mr-2 mb-2
                      ${
                        selectedCategory === category.id
                          ? 'bg-primary-500'
                          : 'bg-gray-100'
                      }
                    `}
                  >
                    <Text
                      className={`
                        font-semibold text-sm
                        ${
                          selectedCategory === category.id
                            ? 'text-white'
                            : 'text-text-primary'
                        }
                      `}
                    >
                      {category.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Size filter */}
            <View className="mb-6">
              <Text className="text-lg font-bold text-text-primary mb-4">
                Taille
              </Text>
              <View className="flex-row flex-wrap">
                {sizes.map((size) => (
                  <TouchableOpacity
                    key={size}
                    onPress={() =>
                      setSelectedSize(selectedSize === size ? null : size)
                    }
                    className={`
                      w-12 h-12 rounded-full items-center justify-center mr-2 mb-2
                      ${
                        selectedSize === size
                          ? 'bg-primary-500'
                          : 'bg-gray-100'
                      }
                    `}
                  >
                    <Text
                      className={`
                        font-semibold
                        ${selectedSize === size ? 'text-white' : 'text-text-primary'}
                      `}
                    >
                      {size}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Sort by */}
            <View className="mb-6">
              <Text className="text-lg font-bold text-text-primary mb-4">
                Trier par
              </Text>
              {sortOptions.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  onPress={() => setSortBy(option.value)}
                  className={`
                    flex-row items-center justify-between py-3 border-b border-gray-100
                    ${sortBy === option.value ? 'bg-primary-50' : ''}
                  `}
                >
                  <Text className="text-text-primary font-medium">
                    {option.label}
                  </Text>
                  {sortBy === option.value && (
                    <Icon name="check" size={24} color="#0ea5e9" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Apply button */}
          <View className="px-6 py-4 border-t border-gray-200">
            <Button
              title="Appliquer les filtres"
              onPress={handleApply}
              fullWidth
              size="lg"
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default FilterModal;

