import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

// Components
import Header from '../../components/layout/Header';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

// API
import { authAPI } from '../../api/auth';

const forgotPasswordSchema = yup.object().shape({
  email: yup
    .string()
    .email('Email invalide')
    .required('Email requis'),
});

const ForgotPasswordScreen = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authAPI.forgotPassword(data.email);
      setSuccess(true);
    } catch (error) {
      console.error('Forgot password error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <View className="flex-1 bg-background">
        <Header showBackButton title="Email envoyé" />
        <View className="flex-1 items-center justify-center px-6">
          <View className="w-20 h-20 bg-success-500 rounded-full items-center justify-center mb-6">
            <Text className="text-white text-4xl">✓</Text>
          </View>
          <Text className="text-2xl font-bold text-text-primary text-center mb-4">
            Email envoyé !
          </Text>
          <Text className="text-text-secondary text-center mb-8">
            Nous avons envoyé un lien de réinitialisation à votre adresse email.
            Veuillez vérifier votre boîte de réception.
          </Text>
          <Button
            title="Retour à la connexion"
            onPress={() => navigation.navigate('Login')}
            fullWidth
          />
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-background"
    >
      <Header showBackButton title="Mot de passe oublié" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 px-6 pt-8 pb-8">
          <Card padding="lg">
            <Text className="text-2xl font-bold text-text-primary mb-2">
              Réinitialiser le mot de passe
            </Text>
            <Text className="text-text-secondary mb-6">
              Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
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

            <Button
              title="Envoyer le lien"
              onPress={handleSubmit(onSubmit)}
              loading={loading}
              size="lg"
              fullWidth
              style="mt-4"
            />
          </Card>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ForgotPasswordScreen;

