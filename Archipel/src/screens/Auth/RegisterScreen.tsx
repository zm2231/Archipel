/**
 * Register Screen
 * User registration with email/password and form validation
 */

import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, TextInput, Button, Card, ArchipelLogo } from '../../components';
import { Colors, Spacing } from '../../theme';
import { supabase } from '../../lib/supabase';

interface RegisterScreenProps {
  onNavigateToLogin: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onNavigateToLogin,
}) => {
  const insets = useSafeAreaInsets();
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<{
    displayName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [loading, setLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};
    
    // Display name validation
    if (!formData.displayName.trim()) {
      newErrors.displayName = 'Display name is required';
    } else if (formData.displayName.trim().length < 2) {
      newErrors.displayName = 'Display name must be at least 2 characters';
    } else if (formData.displayName.trim().length > 50) {
      newErrors.displayName = 'Display name must be less than 50 characters';
    }
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number';
    }
    
    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      const { error } = await supabase.auth.signUp({
        email: formData.email.trim(),
        password: formData.password,
        options: {
          data: {
            display_name: formData.displayName.trim(),
          },
        },
      });

      if (error) {
        if (error.message.includes('User already registered')) {
          Alert.alert(
            'Account Exists',
            'An account with this email already exists. Please try signing in instead.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Sign In', onPress: onNavigateToLogin },
            ]
          );
        } else if (error.message.includes('Password should be at least')) {
          setErrors({ password: 'Password must be at least 6 characters' });
        } else {
          Alert.alert('Registration Error', error.message);
        }
        return;
      }

      // Success
      Alert.alert(
        'Check Your Email',
        'We\'ve sent you a confirmation email. Please click the link in the email to verify your account before signing in.',
        [
          { text: 'OK', onPress: onNavigateToLogin }
        ]
      );
      
    } catch (error) {
      console.error('Registration error:', error);
      Alert.alert('Error', 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        style={[styles.scrollView, { paddingTop: insets.top }]}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <ArchipelLogo size={80} />
          <Text variant="h1" color="textPrimary" style={styles.title}>
            Join Archipel
          </Text>
          <Text variant="body" color="textSecondary" style={styles.subtitle}>
            Create your account to start your journey
          </Text>
        </View>

        {/* Registration Form */}
        <Card padding="lg" style={styles.formCard}>
          <View style={styles.form}>
            <TextInput
              label="Display Name"
              value={formData.displayName}
              onChangeText={(text) => updateFormData('displayName', text)}
              placeholder="Your name"
              autoCapitalize="words"
              autoComplete="name"
              textContentType="name"
              error={errors.displayName}
              editable={!loading}
              accessible={true}
              accessibilityHint="Enter your display name"
            />

            <TextInput
              label="Email"
              value={formData.email}
              onChangeText={(text) => updateFormData('email', text)}
              placeholder="your@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              error={errors.email}
              editable={!loading}
              accessible={true}
              accessibilityHint="Enter your email address"
            />

            <TextInput
              label="Password"
              value={formData.password}
              onChangeText={(text) => updateFormData('password', text)}
              placeholder="Create a strong password"
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password-new"
              textContentType="newPassword"
              error={errors.password}
              editable={!loading}
              accessible={true}
              accessibilityHint="Create a password with at least 8 characters"
            />

            <TextInput
              label="Confirm Password"
              value={formData.confirmPassword}
              onChangeText={(text) => updateFormData('confirmPassword', text)}
              placeholder="Confirm your password"
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password-new"
              textContentType="newPassword"
              error={errors.confirmPassword}
              editable={!loading}
              accessible={true}
              accessibilityHint="Re-enter your password to confirm"
            />

            <Text variant="caption" color="textSecondary" style={styles.passwordHint}>
              Password must be at least 8 characters with uppercase, lowercase, and number.
            </Text>

            <Button
              title={loading ? 'Creating Account...' : 'Create Account'}
              variant="primary"
              onPress={handleRegister}
              disabled={loading}
              fullWidth
              accessible={true}
              accessibilityHint="Create your new account"
              style={styles.registerButton}
            />
          </View>
        </Card>

        {/* Footer Links */}
        <View style={styles.footer}>
          <View style={styles.loginPrompt}>
            <Text variant="body" color="textSecondary">
              Already have an account?{' '}
            </Text>
            <Button
              title="Sign In"
              variant="ghost"
              onPress={onNavigateToLogin}
              disabled={loading}
              accessible={true}
              accessibilityHint="Sign in to existing account"
              style={styles.loginButton}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: Spacing.screenPadding,
    paddingBottom: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  title: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.xs,
    textAlign: 'center',
    fontWeight: '700',
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 22,
  },
  formCard: {
    marginVertical: Spacing.lg,
  },
  form: {
    gap: Spacing.lg,
  },
  passwordHint: {
    marginTop: -Spacing.sm,
    lineHeight: 16,
  },
  registerButton: {
    marginTop: Spacing.md,
  },
  footer: {
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  loginPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginButton: {
    paddingHorizontal: 0,
  },
});

export default RegisterScreen;