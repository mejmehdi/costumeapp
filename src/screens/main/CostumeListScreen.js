import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  FlatList,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useQuery } from '@tanstack/react-query';

// Components
import Header from '../../components/layout/Header';
import CostumeCard from '../../components/ui/CostumeCard';
import CategoryCard from '../../components/ui/CategoryCard';
import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';

// API
import { costumesAPI } from '../../api/costumes';

// Utils
import { categories } from '../../utils/constants';

const CostumeListScreen = ({ route }) => {
  const navigation = useNavigation();
  const initialCategory = route?.params?.category;
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [refreshing, setRefreshing] = useState(false);

  // Fetch costumes with filters
  const {
    data: costumesData = { costumes: [], total: 0 },
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['costumes', selectedCategory, searchQuery, selectedSize],
    queryFn: () => {
      const params = {};
      if (selectedCategory) params.category = selectedCategory;
      if (searchQuery) params.search = searchQuery;
      if (selectedSize) params.size = selectedSize;
      return costumesAPI.getAllCostumes(params);
    },
    staleTime: 5 * 60 * 1000,
  });

  const costumes = costumesData.costumes || costumesData || [];

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const handleCostumePress = (costume) => {
    navigation.navigate('CostumeDetail', { id: costume.id });
  };

  const handleCategoryFilter = (categoryId) => {
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId);
  };

  const handleSizeFilter = (size) => {
    setSelectedSize(selectedSize === size ? null : size);
  };

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedSize(null);
    setSearchQuery('');
  };

  const renderCostumeItem = ({ item }) => (
    <View className={viewMode === 'grid' ? 'w-1/2 px-2 mb-4' : 'mb-3'}>
      <CostumeCard
        costume={item}
        onPress={() => handleCostumePress(item)}
        onRentPress={() => handleCostumePress(item)}
        variant={viewMode}
      />
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Header
        title="Parcourir"
        rightComponent={
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
              className="mr-3 p-2"
            >
              <Icon
                name={viewMode === 'grid' ? 'view-list' : 'grid-view'}
                size={24}
                color="#1e293b"
              />
            </TouchableOpacity>
          </View>
        }
      />

      <View className="flex-1">
        {/* Search bar */}
        <View className="px-6 pt-4 pb-2">
          <View className="flex-row items-center bg-white rounded-2xl px-4 py-3 shadow-sm">
            <Icon name="search" size={24} color="#64748b" />
            <TextInput
              className="flex-1 ml-3 text-text-primary text-base"
              placeholder="Rechercher des costumes..."
              placeholderTextColor="#94a3b8"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Icon name="close" size={20} color="#64748b" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Categories filter */}
        <View className="mb-4">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="pl-6"
            contentContainerStyle={{ paddingRight: 24 }}
          >
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={() => handleCategoryFilter(category.id)}
                isSelected={selectedCategory === category.id}
              />
            ))}
          </ScrollView>
        </View>

        {/* Size filter */}
        <View className="px-6 mb-4">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="flex-row"
          >
            {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
              <TouchableOpacity
                key={size}
                onPress={() => handleSizeFilter(size)}
                className={`
                  px-4 py-2 rounded-full mr-2
                  ${selectedSize === size
                    ? 'bg-primary-500'
                    : 'bg-white border border-gray-200'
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
          </ScrollView>
        </View>

        {/* Active filters */}
        {(selectedCategory || selectedSize || searchQuery) && (
          <View className="px-6 mb-4 flex-row items-center">
            <Text className="text-text-secondary text-sm mr-2">Filtres actifs:</Text>
            <TouchableOpacity onPress={clearFilters}>
              <Text className="text-primary-500 font-semibold text-sm">
                Tout effacer
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Results count */}
        <View className="px-6 mb-4">
          <Text className="text-text-secondary">
            {isLoading ? 'Chargement...' : `${costumes.length} costume${costumes.length > 1 ? 's' : ''} trouvé${costumes.length > 1 ? 's' : ''}`}
          </Text>
        </View>

        {/* Costumes list */}
        {isLoading ? (
          <View className="flex-1 px-6">
            {viewMode === 'grid' ? (
              <View className="flex-row flex-wrap">
                {[1, 2, 3, 4].map((item) => (
                  <Loader key={item} type="card" style="w-1/2 mb-4" />
                ))}
              </View>
            ) : (
              <View>
                {[1, 2, 3].map((item) => (
                  <Loader key={item} type="list" style="mb-3" />
                ))}
              </View>
            )}
          </View>
        ) : costumes.length === 0 ? (
          <View className="flex-1 items-center justify-center px-6">
            <Icon name="inventory-2" size={64} color="#94a3b8" />
            <Text className="text-xl font-bold text-text-primary mt-4">
              Aucun costume trouvé
            </Text>
            <Text className="text-text-secondary text-center mt-2">
              Essayez de modifier vos filtres de recherche
            </Text>
            <Button
              title="Effacer les filtres"
              variant="outline"
              onPress={clearFilters}
              style="mt-6"
            />
          </View>
        ) : (
          <FlatList
            data={costumes}
            renderItem={renderCostumeItem}
            keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
            numColumns={viewMode === 'grid' ? 2 : 1}
            contentContainerStyle={{
              paddingHorizontal: viewMode === 'grid' ? 12 : 24,
              paddingBottom: 24,
            }}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default CostumeListScreen;

