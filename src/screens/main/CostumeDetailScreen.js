import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Dimensions,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Calendar } from 'react-native-calendars';
import Modal from 'react-native-modal';
import { useQuery, useMutation } from '@tanstack/react-query';
import moment from 'moment';

// Components
import Header from '../../components/layout/Header';
import Button from '../../components/common/Button';
import SkeletonLoader from '../../components/common/Loader';

// API
import { costumesAPI } from '../../api/costumes';
import { reservationsAPI } from '../../api/reservations';

const { width } = Dimensions.get('window');

const CostumeDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { id } = route.params;

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [calendarMode, setCalendarMode] = useState('start');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Fetch costume details
  const {
    data: costume,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['costume', id],
    queryFn: () => costumesAPI.getCostumeById(id),
    enabled: !!id,
  });

  // Check availability mutation
  const checkAvailabilityMutation = useMutation({
    mutationFn: reservationsAPI.checkAvailability,
  });

  // Create reservation mutation
  const createReservationMutation = useMutation({
    mutationFn: reservationsAPI.createReservation,
    onSuccess: () => {
      Alert.alert('Succès', 'Réservation créée avec succès !', [
        {
          text: 'Voir mes réservations',
          onPress: () => navigation.navigate('Reservations'),
        },
        {
          text: 'Continuer',
          style: 'cancel',
        },
      ]);
    },
    onError: (error) => {
      Alert.alert('Erreur', error.message || 'Échec de la création de réservation');
    },
  });

  const handleDayPress = (day) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day.dateString);
      setEndDate(null);
      setCalendarMode('end');
    } else {
      setEndDate(day.dateString);
      setCalendarMode('start');
      setShowCalendar(false);
    }
  };

  const handleCheckAvailability = async () => {
    if (!startDate || !endDate) {
      Alert.alert('Erreur', 'Veuillez sélectionner une date de début et de fin');
      return;
    }

    try {
      const result = await checkAvailabilityMutation.mutateAsync({
        costumeId: id,
        startDate,
        endDate,
      });

      Alert.alert(
        result.available ? 'Disponible !' : 'Non disponible',
        result.message
      );
    } catch (error) {
      Alert.alert('Erreur', error.message || 'Échec de la vérification de disponibilité');
    }
  };

  const handleReserve = () => {
    if (!startDate || !endDate) {
      Alert.alert('Erreur', 'Veuillez sélectionner les dates avant de réserver');
      return;
    }

    const daysCount = getDaysCount();
    const totalPrice = daysCount * (costume?.price || 0);

    Alert.alert(
      'Confirmer la réservation',
      `Réserver "${costume?.name}" du ${formatDate(startDate)} au ${formatDate(endDate)}?\n\n` +
      `Durée: ${daysCount} jours\n` +
      `Prix total: $${totalPrice.toFixed(2)}`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Confirmer',
          onPress: () => {
            createReservationMutation.mutate({
              costumeId: id,
              startDate,
              endDate,
            });
          },
          style: 'default',
        },
      ]
    );
  };

  const getDaysCount = () => {
    if (!startDate || !endDate) return 0;
    const start = moment(startDate);
    const end = moment(endDate);
    return end.diff(start, 'days') + 1;
  };

  const formatDate = (dateString) => {
    return moment(dateString).format('DD/MM/YYYY');
  };

  const calculateTotalPrice = () => {
    const days = getDaysCount();
    return days * (costume?.price || 0);
  };

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <Header showBackButton title="Chargement..." />
        <View className="p-4">
          <SkeletonLoader type="detail" />
        </View>
      </SafeAreaView>
    );
  }

  if (error || !costume) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <Header showBackButton title="Erreur" />
        <View className="flex-1 items-center justify-center p-6">
          <Icon name="error" size={64} color="#ef4444" />
          <Text className="text-xl font-bold text-text-primary mt-4">
            Costume non trouvé
          </Text>
          <Text className="text-text-secondary text-center mt-2">
            Le costume que vous recherchez n'existe pas ou a été supprimé.
          </Text>
          <Button
            title="Retour à l'accueil"
            onPress={() => navigation.goBack()}
            style="mt-6"
          />
        </View>
      </SafeAreaView>
    );
  }

  const images = [costume.imageUrl];
  const totalPrice = calculateTotalPrice();

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Header showBackButton title={costume.name} />
      
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Image carousel */}
        <View className="relative">
          <Image
            source={{ uri: images[selectedImageIndex] }}
            className="w-full h-80"
            resizeMode="cover"
          />
          
          {/* Image indicators */}
          {images.length > 1 && (
            <View className="absolute bottom-4 w-full flex-row justify-center">
              {images.map((_, index) => (
                <View
                  key={index}
                  className={`h-2 w-2 mx-1 rounded-full ${
                    selectedImageIndex === index ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </View>
          )}
        </View>

        {/* Details section */}
        <View className="px-6 pt-6">
          {/* Title and status */}
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1 pr-4">
              <Text className="text-3xl font-bold text-text-primary">
                {costume.name}
              </Text>
              <View className="flex-row items-center mt-2">
                <Icon name="category" size={20} color="#64748b" />
                <Text className="text-text-secondary ml-2">{costume.category}</Text>
              </View>
            </View>
            <View
              className={`px-4 py-2 rounded-full ${
                costume.available
                  ? 'bg-green-100'
                  : 'bg-red-100'
              }`}
            >
              <Text
                className={
                  costume.available
                    ? 'text-green-800 font-semibold'
                    : 'text-red-800 font-semibold'
                }
              >
                {costume.available ? 'Disponible' : 'Indisponible'}
              </Text>
            </View>
          </View>

          {/* Price */}
          <View className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
            <Text className="text-text-secondary text-lg">Prix par jour</Text>
            <Text className="text-primary-500 text-4xl font-bold mt-1">
              ${costume.price}
              <Text className="text-text-secondary text-lg"> /jour</Text>
            </Text>
          </View>

          {/* Description */}
          <View className="mb-8">
            <Text className="text-xl font-bold text-text-primary mb-3">
              Description
            </Text>
            <Text className="text-text-secondary text-lg leading-6">
              {costume.description}
            </Text>
          </View>

          {/* Details grid */}
          <View className="bg-white rounded-2xl p-4 mb-8 shadow-sm">
            <Text className="text-xl font-bold text-text-primary mb-4">
              Détails
            </Text>
            <View className="flex-row flex-wrap">
              <DetailItem label="Taille" value={costume.size} />
              <DetailItem label="Catégorie" value={costume.category} />
              <DetailItem label="Condition" value="Excellente" />
              <DetailItem label="Livraison" value="Gratuite" />
              <DetailItem label="Nettoyage" value="Inclus" />
              <DetailItem label="Retour" value="7 jours" />
            </View>
          </View>

          {/* Date selection */}
          <View className="mb-8">
            <Text className="text-xl font-bold text-text-primary mb-4">
              Sélectionner les dates
            </Text>
            <TouchableOpacity
              className="bg-white rounded-2xl p-4 flex-row justify-between items-center shadow-sm"
              onPress={() => setShowCalendar(true)}
            >
              <View>
                <Text className="text-text-secondary">Date de début</Text>
                <Text className="text-text-primary text-lg font-semibold">
                  {startDate ? formatDate(startDate) : 'Sélectionner'}
                </Text>
              </View>
              <Icon name="arrow-forward" size={24} color="#64748b" />
              <View>
                <Text className="text-text-secondary">Date de fin</Text>
                <Text className="text-text-primary text-lg font-semibold">
                  {endDate ? formatDate(endDate) : 'Sélectionner'}
                </Text>
              </View>
            </TouchableOpacity>
            
            {startDate && endDate && (
              <View className="mt-4 bg-primary-50 rounded-xl p-4">
                <Text className="text-primary-600 text-lg">
                  {getDaysCount()} jours • Total: ${totalPrice.toFixed(2)}
                </Text>
              </View>
            )}
          </View>

          {/* Action buttons */}
          <View className="mb-10">
            <Button
              title="Vérifier disponibilité"
              variant="outline"
              onPress={handleCheckAvailability}
              loading={checkAvailabilityMutation.isPending}
              disabled={!startDate || !endDate}
              style="mb-4"
              fullWidth
            />
            
            <Button
              title={costume.available ? "Réserver maintenant" : "Indisponible"}
              onPress={handleReserve}
              loading={createReservationMutation.isPending}
              disabled={!costume.available || !startDate || !endDate}
              fullWidth
            />
          </View>
        </View>
      </ScrollView>

      {/* Calendar modal */}
      <Modal
        isVisible={showCalendar}
        onBackdropPress={() => setShowCalendar(false)}
        backdropOpacity={0.5}
        style={{ margin: 0, justifyContent: 'flex-end' }}
      >
        <View className="bg-white rounded-t-3xl p-6 max-h-3/4">
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-xl font-bold text-text-primary">
              Sélectionner {calendarMode === 'start' ? 'date de début' : 'date de fin'}
            </Text>
            <TouchableOpacity onPress={() => setShowCalendar(false)}>
              <Icon name="close" size={24} color="#64748b" />
            </TouchableOpacity>
          </View>
          
          <Calendar
            minDate={new Date().toISOString().split('T')[0]}
            onDayPress={handleDayPress}
            markedDates={{
              [startDate]: {
                selected: true,
                startingDay: true,
                color: '#0ea5e9',
                textColor: 'white',
              },
              [endDate]: {
                selected: true,
                endingDay: true,
                color: '#0ea5e9',
                textColor: 'white',
              },
            }}
            theme={{
              selectedDayBackgroundColor: '#0ea5e9',
              todayTextColor: '#0ea5e9',
              arrowColor: '#0ea5e9',
              monthTextColor: '#1e293b',
              textMonthFontWeight: 'bold',
              textDayFontSize: 16,
              textMonthFontSize: 18,
            }}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const DetailItem = ({ label, value }) => (
  <View className="w-1/2 mb-4">
    <Text className="text-text-secondary">{label}</Text>
    <Text className="text-text-primary text-lg font-semibold">{value}</Text>
  </View>
);

export default CostumeDetailScreen;