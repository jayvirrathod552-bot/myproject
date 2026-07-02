'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthAI } from '@/context/AuthAIContext';
import { useClerk } from '@clerk/nextjs';
import { useSignIn } from '@clerk/nextjs/legacy';

const ResetPasswordForm = ({ onToggleView, email }: { onToggleView: () => void, email: string }) => {
  const { setStatus, setFocusedField } = useAuthAI();
  const { signIn } = useSignIn();
  const clerk = useClerk();
  const isLoaded = clerk.loaded;
  const setActive = clerk.setActive;
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    if (password.length < 8) {
      setMessage({ type: 'error', text: 'Password must be at least 8 characters long' });
      return;
    }

    if (!isLoaded || !signIn) return;
    setIsLoading(true);
    setStatus('scanning');
    setMessage(null);

    const startTime = Date.now();

    try {
      const result = await signIn.attemptFirstFactor({
        strategy: 'reset_password_email_code',
        code,
        password,
      });

      const elapsedTime = Date.now() - startTime;
      const minScanDuration = 1500;
      const remainingTime = Math.max(0, minScanDuration - elapsedTime);

      setTimeout(async () => {
        if (result.status === 'complete') {
          await setActive({ session: result.createdSessionId });
          setIsLoading(false);
          setMessage({ type: 'success', text: 'Password reset successful! Redirecting...' });
          setStatus('success');
          setTimeout(() => {
            window.location.href = '/';
          }, 1500);
        } else {
          setMessage({ type: 'error', text: 'Reset incomplete. Please try again.' });
          setIsLoading(false);
          setStatus('idle');
        }
      }, remainingTime);

    } catch (err: unknown) {
      console.error(err);
      const elapsedTime = Date.now() - startTime;
      const minScanDuration = 1500;
      const remainingTime = Math.max(0, minScanDuration - elapsedTime);

      setTimeout(() => {
        setMessage({ type: 'error', text: (err as { errors?: { message: string }[] }).errors?.[0]?.message || 'Password reset failed. Please try again.' });
        setIsLoading(false);
        setStatus('idle');
      }, remainingTime);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
        <p style={{ fontSize: '0.9rem', opacity: 0.6 }}>Resetting password for</p>
        <p style={{ fontWeight: '600', color: 'var(--neon-blue)' }}>{email}</p>
      </div>

      <div className="input-group">
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', opacity: 0.8 }}>Reset Code (from email)</label>
        <input 
          type="text" 
          placeholder="Enter 6-digit code" 
          className="premium-input"
          value={code}
          onChange={(e) => { setCode(e.target.value); setStatus('typing'); }}
          onFocus={() => setFocusedField('code')}
          onBlur={() => { setFocusedField(null); setStatus('idle'); }}
          maxLength={6}
          required
        />
      </div>

      <div className="input-group">
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', opacity: 0.8 }}>New Password</label>
        <input 
          type="password" 
          placeholder="••••••••" 
          className="premium-input" 
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setStatus('typing');
          }}
          onFocus={() => setFocusedField('password')}
          onBlur={() => {
            setFocusedField(null);
            setStatus('idle');
          }}
          required 
        />
      </div>

      <div className="input-group">
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', opacity: 0.8 }}>Confirm New Password</label>
        <input 
          type="password" 
          placeholder="••••••••" 
          className="premium-input" 
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setStatus('typing');
          }}
          onFocus={() => setFocusedField('password')}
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
        ) : 'Reset Password'}
      </button>

      <p style={{ textAlign: 'center', fontSize: '0.9rem', opacity: 0.7 }}>
        Cancel? <button type="button" onClick={onToggleView} style={{ color: 'var(--neon-blue)', fontWeight: '600' }}>Back to Login</button>
      </p>
    </form>
  );
};

export default ResetPasswordForm;
