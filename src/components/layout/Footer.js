import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Footer = ({ links = [], className = '' }) => {
  const defaultLinks = [
    { label: 'Accueil', icon: 'home', route: 'Home' },
    { label: 'À propos', icon: 'info', route: 'About' },
    { label: 'Contact', icon: 'mail', route: 'Contact' },
  ];

  const footerLinks = links.length > 0 ? links : defaultLinks;

  return (
    <View className={`bg-white border-t border-gray-200 py-4 ${className}`}>
      <View className="flex-row justify-around items-center">
        {footerLinks.map((link, index) => (
          <TouchableOpacity
            key={index}
            className="items-center"
            onPress={link.onPress}
          >
            {link.icon && (
              <Icon name={link.icon} size={24} color="#64748b" />
            )}
            <Text className="text-text-secondary text-xs mt-1">
              {link.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text className="text-text-tertiary text-xs text-center mt-4">
        © 2024 CostumeRent. Tous droits réservés.
      </Text>
    </View>
  );
};

export default Footer;

