/**
 * Login Screen
 * Email/password authentication with form validation
 */

import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, TextInput, Button, Card, ArchipelLogo } from '../../components';
import { Colors, Spacing } from '../../theme';
import { supabase } from '../../lib/supabase';

interface LoginScreenProps {
  onNavigateToRegister: () => void;
  onForgotPassword: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onNavigateToRegister,
  onForgotPassword,
}) => {
  const insets = useSafeAreaInsets();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          Alert.alert(
            'Login Failed',
            'Invalid email or password. Please check your credentials and try again.'
          );
        } else if (error.message.includes('Email not confirmed')) {
          Alert.alert(
            'Email Not Verified',
            'Please check your email and click the verification link before signing in.'
          );
        } else {
          Alert.alert('Login Error', error.message);
        }
        return;
      }

      // Success! The auth state change will be handled by the auth context
    } catch (error) {
      console.error('Login error:', error);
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
            Welcome Back
          </Text>
          <Text variant="body" color="textSecondary" style={styles.subtitle}>
            Sign in to continue your journey
          </Text>
        </View>

        {/* Login Form */}
        <Card padding="lg" style={styles.formCard}>
          <View style={styles.form}>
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
              placeholder="Enter your password"
              secureTextEntry
              autoCapitalize="none"
              autoComplete="password"
              textContentType="password"
              error={errors.password}
              editable={!loading}
              accessible={true}
              accessibilityHint="Enter your password"
            />

            <Button
              title={loading ? 'Signing In...' : 'Sign In'}
              variant="primary"
              onPress={handleLogin}
              disabled={loading}
              fullWidth
              accessible={true}
              accessibilityHint="Sign in to your account"
              style={styles.loginButton}
            />
          </View>
        </Card>

        {/* Footer Links */}
        <View style={styles.footer}>
          <Button
            title="Forgot your password?"
            variant="ghost"
            onPress={onForgotPassword}
            disabled={loading}
            accessible={true}
            accessibilityHint="Reset your password"
          />
          
          <View style={styles.signupPrompt}>
            <Text variant="body" color="textSecondary">
              Don't have an account?{' '}
            </Text>
            <Button
              title="Sign Up"
              variant="ghost"
              onPress={onNavigateToRegister}
              disabled={loading}
              accessible={true}
              accessibilityHint="Create a new account"
              style={styles.signupButton}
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
    marginVertical: Spacing.xl,
  },
  form: {
    gap: Spacing.lg,
  },
  loginButton: {
    marginTop: Spacing.md,
  },
  footer: {
    alignItems: 'center',
    gap: Spacing.lg,
    marginTop: Spacing.xl,
  },
  signupPrompt: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signupButton: {
    paddingHorizontal: 0,
  },
});

export default LoginScreen;