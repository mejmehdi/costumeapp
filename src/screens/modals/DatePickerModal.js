import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { Calendar } from 'react-native-calendars';
import Icon from 'react-native-vector-icons/MaterialIcons';
import moment from 'moment';

const DatePickerModal = ({
  visible,
  onClose,
  onConfirm,
  minDate,
  mode = 'single', // 'single' or 'range'
  initialStartDate,
  initialEndDate,
}) => {
  const [selectedStartDate, setSelectedStartDate] = useState(initialStartDate);
  const [selectedEndDate, setSelectedEndDate] = useState(initialEndDate);
  const [currentMode, setCurrentMode] = useState('start');

  const handleDayPress = (day) => {
    if (mode === 'range') {
      if (!selectedStartDate || (selectedStartDate && selectedEndDate)) {
        setSelectedStartDate(day.dateString);
        setSelectedEndDate(null);
        setCurrentMode('end');
      } else {
        if (moment(day.dateString).isBefore(moment(selectedStartDate))) {
          setSelectedStartDate(day.dateString);
          setSelectedEndDate(null);
        } else {
          setSelectedEndDate(day.dateString);
          setCurrentMode('start');
        }
      }
    } else {
      setSelectedStartDate(day.dateString);
    }
  };

  const handleConfirm = () => {
    if (mode === 'range') {
      if (selectedStartDate && selectedEndDate) {
        onConfirm({ startDate: selectedStartDate, endDate: selectedEndDate });
        onClose();
      }
    } else {
      if (selectedStartDate) {
        onConfirm(selectedStartDate);
        onClose();
      }
    }
  };

  const markedDates = {};
  if (selectedStartDate) {
    markedDates[selectedStartDate] = {
      selected: true,
      startingDay: true,
      color: '#0ea5e9',
      textColor: 'white',
    };
  }
  if (selectedEndDate) {
    markedDates[selectedEndDate] = {
      selected: true,
      endingDay: true,
      color: '#0ea5e9',
      textColor: 'white',
    };
    
    // Mark days in between
    let currentDate = moment(selectedStartDate).add(1, 'days');
    while (currentDate.isBefore(moment(selectedEndDate))) {
      markedDates[currentDate.format('YYYY-MM-DD')] = {
        color: '#0ea5e9',
        textColor: 'white',
      };
      currentDate.add(1, 'days');
    }
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/50 justify-end">
        <View className="bg-white rounded-t-3xl p-6 max-h-[80%]">
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-xl font-bold text-text-primary">
              {mode === 'range'
                ? `Sélectionner ${currentMode === 'start' ? 'date de début' : 'date de fin'}`
                : 'Sélectionner une date'}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Icon name="close" size={24} color="#64748b" />
            </TouchableOpacity>
          </View>

          <Calendar
            minDate={minDate || new Date().toISOString().split('T')[0]}
            onDayPress={handleDayPress}
            markedDates={markedDates}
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

          {mode === 'range' && selectedStartDate && selectedEndDate && (
            <View className="mt-4 bg-primary-50 rounded-xl p-4">
              <Text className="text-primary-600 text-center">
                Du {moment(selectedStartDate).format('DD MMM YYYY')} au{' '}
                {moment(selectedEndDate).format('DD MMM YYYY')}
              </Text>
            </View>
          )}

          <View className="flex-row mt-6">
            <TouchableOpacity
              onPress={onClose}
              className="flex-1 bg-gray-100 rounded-xl py-4 items-center mr-2"
            >
              <Text className="text-text-primary font-semibold">Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleConfirm}
              className="flex-1 bg-primary-500 rounded-xl py-4 items-center ml-2"
              disabled={
                mode === 'range'
                  ? !selectedStartDate || !selectedEndDate
                  : !selectedStartDate
              }
            >
              <Text className="text-white font-semibold">Confirmer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DatePickerModal;

