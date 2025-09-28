/**
 * Forgot Password Screen
 * Password reset functionality
 */

import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, TextInput, Button, Card, ArchipelLogo } from '../../components';
import { Colors, Spacing } from '../../theme';
import { supabase } from '../../lib/supabase';

interface ForgotPasswordScreenProps {
  onNavigateToLogin: () => void;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  onNavigateToLogin,
}) => {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const validateEmail = (emailInput: string): boolean => {
    if (!emailInput.trim()) {
      setError('Email is required');
      return false;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput)) {
      setError('Please enter a valid email address');
      return false;
    }
    
    return true;
  };

  const handleResetPassword = async () => {
    if (!validateEmail(email)) {
      return;
    }

    setLoading(true);
    
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: 'https://qghtltrivdgetdrugkbg.supabase.co/auth/v1/verify',
      });

      if (resetError) {
        setError(resetError.message);
        return;
      }

      setEmailSent(true);
      
    } catch (err) {
      console.error('Password reset error:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (error) {
      setError('');
    }
  };

  if (emailSent) {
    return (
      <ScrollView 
        style={[styles.container, { paddingTop: insets.top }]}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <ArchipelLogo size={80} />
          <Text variant="h2" color="textPrimary" style={styles.title}>
            Check Your Email
          </Text>
          <Text variant="body" color="textSecondary" style={styles.subtitle}>
            We've sent a password reset link to:
          </Text>
          <Text variant="body" color="primary" style={styles.emailText}>
            {email}
          </Text>
          <Text variant="body" color="textSecondary" style={styles.instructions}>
            Click the link in the email to reset your password. If you don't see the email, check your spam folder.
          </Text>
        </View>

        <View style={styles.footer}>
          <Button
            title="Back to Sign In"
            variant="primary"
            onPress={onNavigateToLogin}
            accessible={true}
            accessibilityHint="Return to sign in screen"
          />
        </View>
      </ScrollView>
    );
  }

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
            Reset Password
          </Text>
          <Text variant="body" color="textSecondary" style={styles.subtitle}>
            Enter your email address and we'll send you a link to reset your password.
          </Text>
        </View>

        {/* Reset Form */}
        <Card padding="lg" style={styles.formCard}>
          <View style={styles.form}>
            <TextInput
              label="Email"
              value={email}
              onChangeText={handleEmailChange}
              placeholder="your@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
              error={error}
              editable={!loading}
              accessible={true}
              accessibilityHint="Enter your email address to reset password"
            />

            <Button
              title={loading ? 'Sending...' : 'Send Reset Link'}
              variant="primary"
              onPress={handleResetPassword}
              disabled={loading}
              fullWidth
              accessible={true}
              accessibilityHint="Send password reset email"
              style={styles.resetButton}
            />
          </View>
        </Card>

        {/* Footer Links */}
        <View style={styles.footer}>
          <Text variant="body" color="textSecondary" style={styles.backPrompt}>
            Remember your password?{' '}
          </Text>
          <Button
            title="Back to Sign In"
            variant="ghost"
            onPress={onNavigateToLogin}
            disabled={loading}
            accessible={true}
            accessibilityHint="Return to sign in screen"
          />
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
    justifyContent: 'center',
    padding: Spacing.screenPadding,
    paddingBottom: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  title: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
    textAlign: 'center',
    fontWeight: '700',
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.lg,
  },
  emailText: {
    fontWeight: '600',
    marginVertical: Spacing.sm,
  },
  instructions: {
    textAlign: 'center',
    lineHeight: 20,
    marginTop: Spacing.md,
  },
  formCard: {
    marginVertical: Spacing.xl,
  },
  form: {
    gap: Spacing.lg,
  },
  resetButton: {
    marginTop: Spacing.md,
  },
  footer: {
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  backPrompt: {
    marginBottom: Spacing.sm,
  },
});

export default ForgotPasswordScreen;