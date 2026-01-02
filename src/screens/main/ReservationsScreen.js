import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import moment from 'moment';

// Components
import Header from '../../components/layout/Header';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import Badge from '../../components/ui/Badge';

// API
import { reservationsAPI } from '../../api/reservations';

// Utils
import { reservationStatuses } from '../../utils/constants';

const ReservationsScreen = () => {
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all', 'upcoming', 'past', 'cancelled'

  // Fetch reservations
  const {
    data: reservations = [],
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['reservations', filter],
    queryFn: async () => {
      if (filter === 'upcoming') {
        return reservationsAPI.getUpcomingReservations();
      } else if (filter === 'past') {
        return reservationsAPI.getPastReservations();
      }
      return reservationsAPI.getUserReservations();
    },
    staleTime: 2 * 60 * 1000,
  });

  // Cancel reservation mutation
  const cancelMutation = useMutation({
    mutationFn: reservationsAPI.cancelReservation,
    onSuccess: () => {
      queryClient.invalidateQueries(['reservations']);
      Alert.alert('Succès', 'Réservation annulée avec succès');
    },
    onError: (error) => {
      Alert.alert('Erreur', error.message || 'Échec de l\'annulation');
    },
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const handleCancel = (reservationId) => {
    Alert.alert(
      'Annuler la réservation',
      'Êtes-vous sûr de vouloir annuler cette réservation ?',
      [
        { text: 'Non', style: 'cancel' },
        {
          text: 'Oui, annuler',
          style: 'destructive',
          onPress: () => cancelMutation.mutate(reservationId),
        },
      ]
    );
  };

  const handleViewDetails = (costumeId) => {
    navigation.navigate('CostumeDetail', { id: costumeId });
  };

  const filteredReservations = reservations.filter((reservation) => {
    if (filter === 'all') return true;
    if (filter === 'cancelled') return reservation.status === 'cancelled';
    return true; // 'upcoming' and 'past' are handled by API
  });

  const formatDate = (dateString) => {
    return moment(dateString).format('DD MMM YYYY');
  };

  const getDaysCount = (startDate, endDate) => {
    return moment(endDate).diff(moment(startDate), 'days') + 1;
  };

  const renderReservationCard = (reservation) => {
    const status = reservationStatuses[reservation.status] || reservationStatuses.pending;
    const daysCount = getDaysCount(reservation.startDate, reservation.endDate);
    const totalPrice = daysCount * (reservation.costume?.price || 0);

    return (
      <Card key={reservation.id} padding="lg" style="mb-4">
        <View className="flex-row justify-between items-start mb-4">
          <View className="flex-1">
            <Text className="text-xl font-bold text-text-primary mb-1">
              {reservation.costume?.name || 'Costume'}
            </Text>
            <View className="flex-row items-center">
              <Icon name="category" size={16} color="#64748b" />
              <Text className="text-text-secondary ml-2 text-sm">
                {reservation.costume?.category || 'N/A'}
              </Text>
            </View>
          </View>
          <Badge
            label={status.label}
            color={status.color}
          />
        </View>

        <View className="bg-gray-50 rounded-xl p-4 mb-4">
          <View className="flex-row justify-between mb-2">
            <View className="flex-1">
              <Text className="text-text-secondary text-xs mb-1">Date de début</Text>
              <Text className="text-text-primary font-semibold">
                {formatDate(reservation.startDate)}
              </Text>
            </View>
            <View className="flex-1 ml-4">
              <Text className="text-text-secondary text-xs mb-1">Date de fin</Text>
              <Text className="text-text-primary font-semibold">
                {formatDate(reservation.endDate)}
              </Text>
            </View>
          </View>
          
          <View className="mt-3 pt-3 border-t border-gray-200">
            <View className="flex-row justify-between items-center">
              <Text className="text-text-secondary text-sm">
                {daysCount} jour{daysCount > 1 ? 's' : ''} • Total
              </Text>
              <Text className="text-primary-500 font-bold text-lg">
                ${totalPrice.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-row">
          <Button
            title="Voir détails"
            variant="outline"
            size="sm"
            onPress={() => handleViewDetails(reservation.costumeId)}
            style="flex-1 mr-2"
          />
          {reservation.status !== 'cancelled' && reservation.status !== 'completed' && (
            <Button
              title="Annuler"
              variant="ghost"
              size="sm"
              onPress={() => handleCancel(reservation.id)}
              style="flex-1"
              textStyle="text-error-500"
            />
          )}
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Header title="Mes réservations" />

      {/* Filter tabs */}
      <View className="px-6 pt-4 pb-2">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="flex-row"
        >
          {[
            { key: 'all', label: 'Toutes' },
            { key: 'upcoming', label: 'À venir' },
            { key: 'past', label: 'Passées' },
            { key: 'cancelled', label: 'Annulées' },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setFilter(tab.key)}
              className={`
                px-4 py-2 rounded-full mr-2
                ${filter === tab.key
                  ? 'bg-primary-500'
                  : 'bg-white border border-gray-200'
                }
              `}
            >
              <Text
                className={`
                  font-semibold text-sm
                  ${filter === tab.key ? 'text-white' : 'text-text-primary'}
                `}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {isLoading ? (
        <View className="flex-1 px-6 pt-4">
          {[1, 2, 3].map((item) => (
            <Loader key={item} type="list" style="mb-3" />
          ))}
        </View>
      ) : filteredReservations.length === 0 ? (
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <View className="flex-1 items-center justify-center px-6 py-20">
            <Icon name="event-busy" size={64} color="#94a3b8" />
            <Text className="text-xl font-bold text-text-primary mt-4">
              Aucune réservation
            </Text>
            <Text className="text-text-secondary text-center mt-2">
              {filter === 'all'
                ? 'Vous n\'avez pas encore de réservations'
                : `Aucune réservation ${filter === 'upcoming' ? 'à venir' : filter === 'past' ? 'passée' : 'annulée'}`
              }
            </Text>
            <Button
              title="Parcourir les costumes"
              onPress={() => navigation.navigate('Browse')}
              style="mt-6"
            />
          </View>
        </ScrollView>
      ) : (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ padding: 24, paddingTop: 12 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
        >
          {filteredReservations.map((reservation) =>
            renderReservationCard(reservation)
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default ReservationsScreen;

