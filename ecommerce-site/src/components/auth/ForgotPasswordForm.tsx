'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthAI } from '@/context/AuthAIContext';
import { useClerk } from '@clerk/nextjs';
import { useSignIn } from '@clerk/nextjs/legacy';

const ForgotPasswordForm = ({ onToggleView, onResetRequested }: { onToggleView: () => void, onResetRequested: (email: string) => void }) => {
  const { setStatus, setFocusedField } = useAuthAI();
  const { signIn } = useSignIn();
  const clerk = useClerk();
  const isLoaded = clerk.loaded;
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded || !signIn) return;
    setIsLoading(true);
    setStatus('scanning');
    setMessage(null);

    const startTime = Date.now();

    try {
      await signIn.create({
        strategy: 'reset_password_email_code',
        identifier: email,
      });

      const elapsedTime = Date.now() - startTime;
      const minScanDuration = 1500;
      const remainingTime = Math.max(0, minScanDuration - elapsedTime);

      setTimeout(() => {
        setIsLoading(false);
        setMessage({ type: 'success', text: 'Reset code sent! Check your email inbox.' });
        setStatus('success');
        setTimeout(() => {
          onResetRequested(email);
        }, 2000);
      }, remainingTime);

    } catch (err: unknown) {
      console.error(err);
      const elapsedTime = Date.now() - startTime;
      const minScanDuration = 1500;
      const remainingTime = Math.max(0, minScanDuration - elapsedTime);

      setTimeout(() => {
        setIsLoading(false);
        setMessage({ type: 'error', text: (err as { errors?: { message: string }[] }).errors?.[0]?.message || 'Could not send reset email. Please try again.' });
        setStatus('idle');
      }, remainingTime);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="input-group">
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', opacity: 0.8 }}>Email Address</label>
        <input 
          type="email" 
          placeholder="Enter your registered email" 
          className="premium-input" 
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setStatus('typing');
          }}
          onFocus={() => setFocusedField('email')}
          onBlur={() => {
            setFocusedField(null);
            setStatus('idle');
          }}
          required 
        />
      </div>

      {message && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ 
            padding: '1rem', 
            borderRadius: '0.5rem', 
            fontSize: '0.9rem',
            background: message.type === 'success' ? 'rgba(0, 255, 127, 0.1)' : 'rgba(255, 69, 58, 0.1)',
            color: message.type === 'success' ? '#00ff7f' : '#ff453a',
            border: `1px solid ${message.type === 'success' ? 'rgba(0, 255, 127, 0.2)' : 'rgba(255, 69, 58, 0.2)'}`
          }}
        >
          {message.text}
        </motion.div>
      )}

      <button type="submit" className="neon-glow-btn" style={{ padding: '1rem', borderRadius: '0.75rem', fontWeight: '700', fontSize: '1rem' }}>
        {isLoading ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            style={{ display: 'inline-block', width: '20px', height: '20px', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%' }}
          />
        ) : 'Send Reset Code'}
      </button>

      <p style={{ textAlign: 'center', fontSize: '0.9rem', opacity: 0.7 }}>
        Remember your password? <button type="button" onClick={onToggleView} style={{ color: 'var(--neon-blue)', fontWeight: '600' }}>Back to Login</button>
      </p>
    </form>
  );
};

export default ForgotPasswordForm;
