/**
 * Auth Navigator
 * Navigation stack for authentication screens
 */

import React, { useState } from 'react';
import { LoginScreen, RegisterScreen, ForgotPasswordScreen } from '../screens/Auth';

type AuthScreen = 'login' | 'register' | 'forgotPassword';

export const AuthNavigator: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AuthScreen>('login');

  const handleNavigateToRegister = () => setCurrentScreen('register');
  const handleNavigateToLogin = () => setCurrentScreen('login');
  const handleNavigateToForgotPassword = () => setCurrentScreen('forgotPassword');

  switch (currentScreen) {
    case 'register':
      return (
        <RegisterScreen 
          onNavigateToLogin={handleNavigateToLogin}
        />
      );
    
    case 'forgotPassword':
      return (
        <ForgotPasswordScreen 
          onNavigateToLogin={handleNavigateToLogin}
        />
      );
    
    case 'login':
    default:
      return (
        <LoginScreen 
          onNavigateToRegister={handleNavigateToRegister}
          onForgotPassword={handleNavigateToForgotPassword}
        />
      );
  }
};

export default AuthNavigator;