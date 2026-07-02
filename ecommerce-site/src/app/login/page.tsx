'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AuthContainer from '@/components/auth/AuthContainer';
import LoginForm from '@/components/auth/LoginForm';
import SignupForm from '@/components/auth/SignupForm';
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';
import ResetPasswordForm from '@/components/auth/ResetPasswordForm';

export default function LoginPage() {
  const [view, setView] = useState<'login' | 'signup' | 'forgot' | 'reset'>('login');
  const [resetEmail, setResetEmail] = useState('');

  const getTitles = () => {
    switch (view) {
      case 'login': return { title: 'Welcome Back', subtitle: 'The future of premium shopping is here' };
      case 'signup': return { title: 'Join Dropship', subtitle: 'Start your journey into luxury eCommerce' };
      case 'forgot': return { title: 'Secure Recovery', subtitle: 'We\'ll help you get back to your account' };
      case 'reset': return { title: 'Set New Password', subtitle: 'Choose a strong password for your security' };
    }
  };

  const { title, subtitle } = getTitles();

  return (
    <AuthContainer title={title} subtitle={subtitle}>
      <AnimatePresence mode="wait">
        {view === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <LoginForm 
              onToggleView={() => setView('signup')} 
              onForgotPassword={() => setView('forgot')} 
            />
          </motion.div>
        )}
        
        {view === 'signup' && (
          <motion.div
            key="signup"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <SignupForm onToggleView={() => setView('login')} />
          </motion.div>
        )}

        {view === 'forgot' && (
          <motion.div
            key="forgot"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ForgotPasswordForm 
              onToggleView={() => setView('login')} 
              onResetRequested={(email) => {
                setResetEmail(email);
                setView('reset');
              }}
            />
          </motion.div>
        )}

        {view === 'reset' && (
          <motion.div
            key="reset"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ResetPasswordForm 
              email={resetEmail} 
              onToggleView={() => setView('login')} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </AuthContainer>
  );
}

