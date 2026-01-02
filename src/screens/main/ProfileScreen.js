import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useQuery } from '@tanstack/react-query';

// Components
import Header from '../../components/layout/Header';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

// Context & API
import { useAuth } from '../../store/AuthContext';
import { reservationsAPI } from '../../api/reservations';

const ProfileScreen = () => {
  const navigation = useNavigation();
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);

  // Fetch user stats
  const { data: stats } = useQuery({
    queryKey: ['reservationStats'],
    queryFn: () => reservationsAPI.getReservationStats(),
    staleTime: 5 * 60 * 1000,
  });

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            await logout();
            setLoading(false);
          },
        },
      ]
    );
  };

  const menuItems = [
    {
      icon: 'person',
      label: 'Modifier le profil',
      onPress: () => navigation.navigate('EditProfile'),
    },
    {
      icon: 'calendar-today',
      label: 'Mes réservations',
      onPress: () => navigation.navigate('Reservations'),
    },
    {
      icon: 'favorite',
      label: 'Favoris',
      onPress: () => navigation.navigate('Favorites'),
    },
    {
      icon: 'settings',
      label: 'Paramètres',
      onPress: () => navigation.navigate('Settings'),
    },
    {
      icon: 'help',
      label: 'Aide & Support',
      onPress: () => navigation.navigate('Help'),
    },
    {
      icon: 'info',
      label: 'À propos',
      onPress: () => navigation.navigate('About'),
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Header title="Profil" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1"
      >
        {/* Profile header */}
        <View className="px-6 pt-6 pb-4">
          <Card padding="lg" style="items-center">
            <View className="w-24 h-24 bg-primary-500 rounded-full items-center justify-center mb-4">
              {user?.avatar ? (
                <Image
                  source={{ uri: user.avatar }}
                  className="w-24 h-24 rounded-full"
                />
              ) : (
                <Text className="text-white text-4xl">
                  {user?.firstName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
                </Text>
              )}
            </View>
            
            <Text className="text-2xl font-bold text-text-primary mb-1">
              {user?.firstName && user?.lastName
                ? `${user.firstName} ${user.lastName}`
                : user?.email || 'Utilisateur'}
            </Text>
            
            {user?.email && (
              <Text className="text-text-secondary text-base">
                {user.email}
              </Text>
            )}

            {user?.phone && (
              <View className="flex-row items-center mt-2">
                <Icon name="phone" size={16} color="#64748b" />
                <Text className="text-text-secondary ml-2 text-sm">
                  {user.phone}
                </Text>
              </View>
            )}
          </Card>
        </View>

        {/* Stats */}
        {stats && (
          <View className="px-6 mb-6">
            <View className="flex-row">
              <Card padding="md" style="flex-1 mr-2 items-center">
                <Text className="text-3xl font-bold text-primary-500">
                  {stats.totalReservations || 0}
                </Text>
                <Text className="text-text-secondary text-sm mt-1">
                  Réservations
                </Text>
              </Card>
              <Card padding="md" style="flex-1 ml-2 items-center">
                <Text className="text-3xl font-bold text-secondary-500">
                  {stats.activeReservations || 0}
                </Text>
                <Text className="text-text-secondary text-sm mt-1">
                  Actives
                </Text>
              </Card>
            </View>
          </View>
        )}

        {/* Menu items */}
        <View className="px-6 mb-6">
          <Card padding="none">
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={item.onPress}
                className={`
                  flex-row items-center px-4 py-4
                  ${index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''}
                `}
                activeOpacity={0.7}
              >
                <View className="w-10 h-10 bg-primary-50 rounded-full items-center justify-center mr-3">
                  <Icon name={item.icon} size={20} color="#0ea5e9" />
                </View>
                <Text className="flex-1 text-text-primary text-base font-medium">
                  {item.label}
                </Text>
                <Icon name="chevron-right" size={24} color="#94a3b8" />
              </TouchableOpacity>
            ))}
          </Card>
        </View>

        {/* Logout button */}
        <View className="px-6 mb-8">
          <Button
            title="Déconnexion"
            variant="outline"
            onPress={handleLogout}
            loading={loading}
            icon="logout"
            textStyle="text-error-500"
            style="border-error-500"
            fullWidth
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

