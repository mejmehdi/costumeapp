import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Image,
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
const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email('Email invalide')
    .required('Email requis'),
  password: yup
    .string()
    .min(6, 'Minimum 6 caractères')
    .required('Mot de passe requis'),
});

const LoginScreen = () => {
  const navigation = useNavigation();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');

    try {
      const result = await login(data);
      if (!result.success) {
        setError(result.error || 'Échec de la connexion');
      }
    } catch (err) {
      setError('Une erreur est survenue');
      console.error('Login error:', err);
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
          <View className="items-center mb-10">
            <View className="w-24 h-24 bg-primary-500 rounded-2xl items-center justify-center shadow-lg mb-4">
              <Text className="text-white text-4xl">🎭</Text>
            </View>
            <Text className="text-3xl font-bold text-text-primary">
              CostumeRent
            </Text>
            <Text className="text-text-secondary text-lg mt-2">
              Habillez vos rêves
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

          {/* Login form */}
          <Card padding="lg" style="mb-6">
            <Text className="text-2xl font-bold text-text-primary mb-2">
              Connexion
            </Text>
            <Text className="text-text-secondary mb-6">
              Connectez-vous à votre compte
            </Text>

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

            <TouchableOpacity
              className="self-end mb-6"
              onPress={() => navigation.navigate('ForgotPassword')}
            >
              <Text className="text-primary-500 font-medium">
                Mot de passe oublié ?
              </Text>
            </TouchableOpacity>

            <Button
              title="Se connecter"
              onPress={handleSubmit(onSubmit)}
              loading={loading}
              size="lg"
              fullWidth
            />
          </Card>

          {/* Divider */}
          <View className="flex-row items-center my-6">
            <View className="flex-1 h-px bg-gray-300" />
            <Text className="mx-4 text-text-tertiary">ou</Text>
            <View className="flex-1 h-px bg-gray-300" />
          </View>

          {/* Register link */}
          <Card padding="md">
            <View className="items-center">
              <Text className="text-text-secondary mb-3">
                Vous n'avez pas de compte ?
              </Text>
              <Button
                title="Créer un compte"
                variant="outline"
                onPress={() => navigation.navigate('Register')}
                fullWidth
              />
            </View>
          </Card>

          {/* Terms */}
          <View className="mt-8">
            <Text className="text-text-tertiary text-sm text-center">
              En continuant, vous acceptez nos{' '}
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

export default LoginScreen;