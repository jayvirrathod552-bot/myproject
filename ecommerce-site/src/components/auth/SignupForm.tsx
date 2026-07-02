'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthAI } from '@/context/AuthAIContext';
import { useClerk } from '@clerk/nextjs';
import { useSignUp } from '@clerk/nextjs/legacy';
import OtpVerification from './OtpVerification';

const SignupForm = ({ onToggleView }: { onToggleView: () => void }) => {
  const { setStatus, setFocusedField } = useAuthAI();
  const { signUp } = useSignUp();
  const clerk = useClerk();
  const isLoaded = clerk.loaded;
  const setActive = clerk.setActive;
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showVerification, setShowVerification] = useState(false);
  
  // Form fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded || !signUp) return;
    setIsLoading(true);
    setStatus('scanning');
    setError(null);
    
    const startTime = Date.now();

    try {
      // Create user with email, password, and profile fields
      await signUp.create({
        emailAddress: email,
        password: password,
        firstName,
        lastName,
      });

      // Send verification code to user's email
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });

      const elapsedTime = Date.now() - startTime;
      const minScanDuration = 1500;
      const remainingTime = Math.max(0, minScanDuration - elapsedTime);

      setTimeout(() => {
        setIsLoading(false);
        setShowVerification(true);
        setStatus('idle');
      }, remainingTime);

    } catch (err: unknown) {
      console.error(err);
      const elapsedTime = Date.now() - startTime;
      const minScanDuration = 1500;
      const remainingTime = Math.max(0, minScanDuration - elapsedTime);

      setTimeout(() => {
        setError((err as { errors?: { message: string }[] }).errors?.[0]?.message || 'Registration failed. Try again.');
        setIsLoading(false);
        setStatus('idle');
      }, remainingTime);
    }
  };

  const handleVerifyOtp = async (code: string) => {
    if (!isLoaded || !signUp) return;
    setIsLoading(true);
    setStatus('scanning');
    setError(null);

    try {
      const result = await signUp.attemptEmailAddressVerification({ code });

      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId });
        setIsLoading(false);
        setIsSuccess(true);
        setStatus('success');
        setTimeout(() => {
          window.location.href = '/';
        }, 1500);
      } else {
        setError('Verification incomplete: ' + result.status);
        setIsLoading(false);
        setStatus('idle');
      }
    } catch (err: unknown) {
      console.error(err);
      setError((err as { errors?: { message: string }[] }).errors?.[0]?.message || 'Verification code invalid.');
      setIsLoading(false);
      setStatus('idle');
    }
  };

  const handleSocialLogin = async (provider: string) => {
    if (!isLoaded || !signUp) return;
    setIsLoading(true);
    try {
      const strategyMap: Record<string, Parameters<typeof signUp.authenticateWithRedirect>[0]['strategy']> = {
        Google: 'oauth_google',
        GitHub: 'oauth_github',
        Apple: 'oauth_apple',
        Facebook: 'oauth_facebook',
      };
      
      const strategy = strategyMap[provider];
      if (strategy) {
        await signUp.authenticateWithRedirect({
          strategy,
          redirectUrl: '/sso-callback',
          redirectUrlComplete: '/',
        });
      }
    } catch (err: unknown) {
      console.error(err);
      setError((err as { errors?: { message: string }[] }).errors?.[0]?.message || 'Social registration failed');
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              background: 'rgba(157, 80, 187, 0.9)',
              padding: '2rem',
              borderRadius: '1rem',
              zIndex: 100,
              textAlign: 'center',
              boxShadow: '0 0 30px var(--neon-purple)'
            }}
          >
            <h2 style={{ color: 'white', marginBottom: '0.5rem' }}>Welcome!</h2>
            <p style={{ color: 'white' }}>Account created successfully.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {showVerification ? (
        <OtpVerification onVerify={handleVerifyOtp} />
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', opacity: isSuccess ? 0.3 : 1 }}>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.8rem', opacity: 0.8 }}>First Name</label>
              <input 
                type="text" 
                placeholder="John" 
                className="premium-input" 
                value={firstName}
                onChange={(e) => { setFirstName(e.target.value); setStatus('typing'); }}
                onFocus={() => setFocusedField('name')}
                onBlur={() => { setFocusedField(null); setStatus('idle'); }}
                required 
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.8rem', opacity: 0.8 }}>Last Name</label>
              <input 
                type="text" 
                placeholder="Doe" 
                className="premium-input" 
                value={lastName}
                onChange={(e) => { setLastName(e.target.value); setStatus('typing'); }}
                onFocus={() => setFocusedField('name')}
                onBlur={() => { setFocusedField(null); setStatus('idle'); }}
                required 
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.8rem', opacity: 0.8 }}>Email Address</label>
            <input 
              type="email" 
              placeholder="john@example.com" 
              className="premium-input" 
              value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus('typing'); }}
              onFocus={() => setFocusedField('email')}
              onBlur={() => { setFocusedField(null); setStatus('idle'); }}
              required 
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.3rem', fontSize: '0.8rem', opacity: 0.8 }}>Password</label>
            <input 
              type="password" 
              placeholder="Min 8 characters" 
              className="premium-input" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); setStatus('typing'); }}
              onFocus={() => setFocusedField('password')}
              onBlur={() => { setFocusedField(null); setStatus('idle'); }}
              minLength={8}
              required 
            />
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ color: '#ff453a', fontSize: '0.8rem', textAlign: 'center' }}
            >
              {error}
            </motion.div>
          )}

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginTop: '0.2rem' }}>
            <input type="checkbox" id="terms" style={{ marginTop: '0.2rem' }} required />
            <label htmlFor="terms" style={{ fontSize: '0.75rem', opacity: 0.7 }}>
              I agree to the <button type="button" style={{ color: 'var(--neon-blue)', background: 'none', border: 'none', cursor: 'pointer' }}>Terms of Service</button> and <button type="button" style={{ color: 'var(--neon-blue)', background: 'none', border: 'none', cursor: 'pointer' }}>Privacy Policy</button>
            </label>
          </div>

          <button type="submit" className="neon-glow-btn" style={{ padding: '1rem', borderRadius: '0.75rem', fontWeight: '700', fontSize: '1rem', marginTop: '0.4rem' }}>
            {isLoading ? 'Sending Verification Code...' : 'Send Verification OTP'}
          </button>

          <div style={{ position: 'relative', textAlign: 'center', margin: '0.8rem 0' }}>
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'var(--card-border)', zIndex: 0 }}></div>
            <span style={{ position: 'relative', background: 'var(--card-bg)', padding: '0 1rem', fontSize: '0.8rem', color: 'var(--foreground)', opacity: 0.6, zIndex: 1 }}>Or continue with</span>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="button" className="social-btn" onClick={() => handleSocialLogin('Google')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
              🌐 Google
            </button>
            <button type="button" className="social-btn" onClick={() => handleSocialLogin('GitHub')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
              🐙 GitHub
            </button>
          </div>

          <p style={{ textAlign: 'center', fontSize: '0.9rem', opacity: 0.7, marginTop: '0.8rem' }}>
            Already have an account? <button type="button" onClick={onToggleView} style={{ color: 'var(--neon-blue)', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer' }}>Log in</button>
          </p>

          <style jsx>{`
            .social-btn {
              flex: 1;
              padding: 0.75rem;
              background: var(--glass-bg);
              border: 1px solid var(--card-border);
              border-radius: 0.75rem;
              color: var(--foreground);
              font-weight: 600;
              transition: all 0.3s ease;
              cursor: pointer;
            }
            .social-btn:hover {
              background: var(--card-bg);
              border-color: var(--primary);
              transform: translateY(-2px);
            }
          `}</style>
        </form>
      )}
    </>
  );
};

export default SignupForm;
