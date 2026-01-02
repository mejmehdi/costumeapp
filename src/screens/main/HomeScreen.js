import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
  SafeAreaView,
  TouchableOpacity,
  Image,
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
import { categories, featuredCategories } from '../../utils/constants';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Fetch featured costumes
  const {
    data: featuredCostumes = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['featuredCostumes'],
    queryFn: () => costumesAPI.getFeaturedCostumes(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Fetch categories
  const { data: categoriesData = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => costumesAPI.getCategories(),
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const handleSearchPress = () => {
    navigation.navigate('Browse');
  };

  const handleCategoryPress = (category) => {
    setSelectedCategory(category);
    navigation.navigate('Browse', { category });
  };

  const handleCostumePress = (costume) => {
    navigation.navigate('CostumeDetail', { id: costume.id });
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Header
        title="CostumeRent"
        rightIcon="notifications"
        onRightIconPress={() => navigation.navigate('Notifications')}
      />

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        className="flex-1"
      >
        {/* Welcome section */}
        <View className="px-6 pt-6 pb-4">
          <Text className="text-2xl font-bold text-text-primary">
            Bonjour, 👋
          </Text>
          <Text className="text-text-secondary mt-1">
            Trouvez votre costume parfait
          </Text>
        </View>

        {/* Search bar */}
        <TouchableOpacity
          onPress={handleSearchPress}
          className="mx-6 mb-8 bg-white rounded-2xl px-4 py-4 flex-row items-center shadow-md"
          activeOpacity={0.7}
        >
          <Icon name="search" size={24} color="#64748b" />
          <Text className="ml-3 text-text-secondary text-lg flex-1">
            Rechercher des costumes...
          </Text>
          <View className="bg-primary-100 px-3 py-1 rounded-full">
            <Text className="text-primary-600 text-sm font-medium">
              Filtres
            </Text>
          </View>
        </TouchableOpacity>

        {/* Categories */}
        <View className="mb-8">
          <View className="px-6 mb-4 flex-row justify-between items-center">
            <Text className="text-xl font-bold text-text-primary">
              Catégories
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Browse')}>
              <Text className="text-primary-500 font-medium">Tout voir</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="pl-6"
          >
            {featuredCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onPress={() => handleCategoryPress(category.id)}
                isSelected={selectedCategory === category.id}
              />
            ))}
          </ScrollView>
        </View>

        {/* Featured costumes */}
        <View className="mb-8">
          <View className="px-6 mb-4 flex-row justify-between items-center">
            <Text className="text-xl font-bold text-text-primary">
              Costumes populaires
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Browse')}>
              <Text className="text-primary-500 font-medium">Tout voir</Text>
            </TouchableOpacity>
          </View>

          {isLoading ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pl-6">
              {[1, 2, 3].map((item) => (
                <Loader key={item} type="card" style="mr-4" />
              ))}
            </ScrollView>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              className="pl-6"
            >
              {featuredCostumes.slice(0, 5).map((costume) => (
                <View key={costume.id} className="mr-4 w-64">
                  <CostumeCard
                    costume={costume}
                    onPress={() => handleCostumePress(costume)}
                    onRentPress={() => handleCostumePress(costume)}
                  />
                </View>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Special offer */}
        <View className="mx-6 mb-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-6 shadow-lg">
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-white text-2xl font-bold">
                Offre spéciale !
              </Text>
              <Text className="text-white/90 mt-2">
                30% de réduction sur tous les costumes d'horreur. Offre limitée.
              </Text>
              <Button
                title="Voir l'offre"
                variant="outline"
                style="mt-4 bg-white"
                textStyle="text-primary-500"
                onPress={() => navigation.navigate('Browse', { category: 'horror' })}
              />
            </View>
            <View className="ml-4">
              <Text className="text-4xl">🎃</Text>
            </View>
          </View>
        </View>

        {/* How it works */}
        <View className="px-6 mb-10">
          <Text className="text-xl font-bold text-text-primary mb-6">
            Comment ça marche
          </Text>
          <View className="flex-row justify-between">
            {[
              { icon: 'search', title: 'Rechercher', desc: 'Trouvez votre costume' },
              { icon: 'calendar-today', title: 'Réserver', desc: 'Choisissez vos dates' },
              { icon: 'local-shipping', title: 'Livraison', desc: 'Recevez chez vous' },
              { icon: 'star', title: 'Profiter', desc: 'Portez et amusez-vous' },
            ].map((step, index) => (
              <View key={index} className="items-center w-1/4">
                <View className="w-12 h-12 bg-primary-100 rounded-full items-center justify-center mb-2">
                  <Icon name={step.icon} size={24} color="#0ea5e9" />
                </View>
                <Text className="text-sm font-medium text-text-primary text-center">
                  {step.title}
                </Text>
                <Text className="text-xs text-text-tertiary text-center mt-1">
                  {step.desc}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;