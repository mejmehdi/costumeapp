import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

// Components
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

// Context & API
import { useAuth } from '../../store/AuthContext';

// Validation schema
const registerSchema = yup.object().shape({
  firstName: yup
    .string()
    .min(2, 'Minimum 2 caractères')
    .required('Prénom requis'),
  lastName: yup
    .string()
    .min(2, 'Minimum 2 caractères')
    .required('Nom requis'),
  email: yup
    .string()
    .email('Email invalide')
    .required('Email requis'),
  password: yup
    .string()
    .min(6, 'Minimum 6 caractères')
    .required('Mot de passe requis'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Les mots de passe ne correspondent pas')
    .required('Confirmation du mot de passe requise'),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, 'Numéro de téléphone invalide')
    .required('Téléphone requis'),
});

const RegisterScreen = () => {
  const navigation = useNavigation();
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');

    try {
      const { confirmPassword, ...registerData } = data;
      const result = await register(registerData);
      
      if (!result.success) {
        setError(result.error || 'Échec de l\'inscription');
      }
    } catch (err) {
      setError('Une erreur est survenue');
      console.error('Register error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-background"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 px-6 pt-12 pb-8">
          {/* Logo */}
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-primary-500 rounded-2xl items-center justify-center shadow-lg mb-4">
              <Text className="text-white text-3xl">🎭</Text>
            </View>
            <Text className="text-3xl font-bold text-text-primary">
              Créer un compte
            </Text>
            <Text className="text-text-secondary text-base mt-2">
              Rejoignez CostumeRent aujourd'hui
            </Text>
          </View>

          {/* Error message */}
          {error ? (
            <Card variant="outline" style="mb-6 border-error-500">
              <View className="flex-row items-center">
                <Text className="text-error-500 flex-1">{error}</Text>
              </View>
            </Card>
          ) : null}

          {/* Register form */}
          <Card padding="lg" style="mb-6">
            <Text className="text-2xl font-bold text-text-primary mb-2">
              Inscription
            </Text>
            <Text className="text-text-secondary mb-6">
              Remplissez le formulaire ci-dessous
            </Text>

            <View className="flex-row">
              <View className="flex-1 mr-2">
                <Controller
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Input
                      label="Prénom"
                      placeholder="Jean"
                      value={value}
                      onChangeText={onChange}
                      error={errors.firstName?.message}
                      leftIcon="person"
                      autoCapitalize="words"
                    />
                  )}
                  name="firstName"
                />
              </View>
              <View className="flex-1 ml-2">
                <Controller
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <Input
                      label="Nom"
                      placeholder="Dupont"
                      value={value}
                      onChangeText={onChange}
                      error={errors.lastName?.message}
                      autoCapitalize="words"
                    />
                  )}
                  name="lastName"
                />
              </View>
            </View>

            <Controller
              control={control}
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Email"
                  placeholder="votre@email.com"
                  value={value}
                  onChangeText={onChange}
                  error={errors.email?.message}
                  leftIcon="email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              )}
              name="email"
            />

            <Controller
              control={control}
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Téléphone"
                  placeholder="0612345678"
                  value={value}
                  onChangeText={onChange}
                  error={errors.phone?.message}
                  leftIcon="phone"
                  keyboardType="phone-pad"
                />
              )}
              name="phone"
            />

            <Controller
              control={control}
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Mot de passe"
                  placeholder="••••••••"
                  value={value}
                  onChangeText={onChange}
                  error={errors.password?.message}
                  secureTextEntry
                  leftIcon="lock"
                />
              )}
              name="password"
            />

            <Controller
              control={control}
              render={({ field: { onChange, value } }) => (
                <Input
                  label="Confirmer le mot de passe"
                  placeholder="••••••••"
                  value={value}
                  onChangeText={onChange}
                  error={errors.confirmPassword?.message}
                  secureTextEntry
                  leftIcon="lock"
                />
              )}
              name="confirmPassword"
            />

            <Button
              title="Créer un compte"
              onPress={handleSubmit(onSubmit)}
              loading={loading}
              size="lg"
              fullWidth
              style="mt-2"
            />
          </Card>

          {/* Divider */}
          <View className="flex-row items-center my-6">
            <View className="flex-1 h-px bg-gray-300" />
            <Text className="mx-4 text-text-tertiary">ou</Text>
            <View className="flex-1 h-px bg-gray-300" />
          </View>

          {/* Login link */}
          <Card padding="md">
            <View className="items-center">
              <Text className="text-text-secondary mb-3">
                Vous avez déjà un compte ?
              </Text>
              <Button
                title="Se connecter"
                variant="outline"
                onPress={() => navigation.navigate('Login')}
                fullWidth
              />
            </View>
          </Card>

          {/* Terms */}
          <View className="mt-8">
            <Text className="text-text-tertiary text-sm text-center">
              En créant un compte, vous acceptez nos{' '}
              <Text className="text-primary-500">Conditions d'utilisation</Text>{' '}
              et notre{' '}
              <Text className="text-primary-500">Politique de confidentialité</Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;

