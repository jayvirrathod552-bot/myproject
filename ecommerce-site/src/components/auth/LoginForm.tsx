'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthAI } from '@/context/AuthAIContext';
import { useClerk } from '@clerk/nextjs';
import { useSignIn } from '@clerk/nextjs/legacy';
import OtpVerification from './OtpVerification';

const LoginForm = ({ onToggleView, onForgotPassword }: { onToggleView: () => void, onForgotPassword: () => void }) => {
  const { setStatus, setFocusedField } = useAuthAI();
  const { signIn } = useSignIn();
  const clerk = useClerk();
  const isLoaded = clerk.loaded;
  const setActive = clerk.setActive;
  
  const [loginMode, setLoginMode] = useState<'otp' | 'password'>('password');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showVerification, setShowVerification] = useState(false);
  const [otpStrategy, setOtpStrategy] = useState<'email_code' | 'phone_code'>('email_code');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded || !signIn) return;
    setIsLoading(true);
    setStatus('scanning');
    setError(null);
    
    const startTime = Date.now();

    try {
      const cleanInput = identifier.trim();
      const isPhone = /^[+\d\s\-()]+$/.test(cleanInput) && cleanInput.replace(/[^\d]/g, '').length >= 10;
      
      let formattedIdentifier = cleanInput;
      if (isPhone) {
        const digitsOnly = cleanInput.replace(/[^\d]/g, '');
        if (digitsOnly.length === 10) {
          formattedIdentifier = `+91${digitsOnly}`;
        } else if (!cleanInput.startsWith('+')) {
          formattedIdentifier = `+${digitsOnly}`;
        }
      }

      if (loginMode === 'password') {
        // Password Sign In flow
        const result = await signIn.create({
          identifier: formattedIdentifier,
          password: password,
        });

        if (result.status === 'complete') {
          await setActive({ session: result.createdSessionId });
          
          // Fetch user to sync database
          setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);
            setStatus('success');
            setTimeout(() => {
              window.location.href = '/';
            }, 1200);
          }, Math.max(0, 1500 - (Date.now() - startTime)));
        } else {
          throw new Error('Sign in incomplete. Additional steps needed.');
        }
      } else {
        // OTP Sign In flow
        const signinAttempt = await signIn.create({
          identifier: formattedIdentifier,
        });

        const phoneFactor = signinAttempt.supportedFirstFactors?.find(
          (f) => f.strategy === 'phone_code'
        ) as { phoneNumberId?: string } | undefined;
        const emailFactor = signinAttempt.supportedFirstFactors?.find(
          (f) => f.strategy === 'email_code'
        ) as { emailAddressId?: string } | undefined;

        if (isPhone && phoneFactor?.phoneNumberId) {
          setOtpStrategy('phone_code');
          await signinAttempt.prepareFirstFactor({
            strategy: 'phone_code',
            phoneNumberId: phoneFactor.phoneNumberId,
          });
        } else if (emailFactor?.emailAddressId) {
          setOtpStrategy('email_code');
          await signinAttempt.prepareFirstFactor({
            strategy: 'email_code',
            emailAddressId: emailFactor.emailAddressId,
          });
        } else {
          throw new Error('No supported OTP method found for this email/phone.');
        }

        setTimeout(() => {
          setIsLoading(false);
          setShowVerification(true);
          setStatus('idle');
        }, Math.max(0, 1500 - (Date.now() - startTime)));
      }

    } catch (err: unknown) {
      console.error(err);
      setTimeout(() => {
        setError((err as { errors?: { message: string }[] }).errors?.[0]?.message || 'Sign in failed. Verify your credentials.');
        setIsLoading(false);
        setStatus('idle');
      }, Math.max(0, 1500 - (Date.now() - startTime)));
    }
  };

  const handleVerifyOtp = async (code: string) => {
    if (!isLoaded || !signIn) return;
    setIsLoading(true);
    setStatus('scanning');
    setError(null);

    try {
      const result = await signIn.attemptFirstFactor({
        strategy: otpStrategy,
        code,
      });

      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId });
        setIsLoading(false);
        setIsSuccess(true);
        setStatus('success');
        setTimeout(() => {
          window.location.href = '/';
        }, 1500);
      } else {
        setError('Login incomplete. Additional factors required.');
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
    if (!isLoaded || !signIn) return;
    setIsLoading(true);
    try {
      const strategyMap: Record<string, Parameters<typeof signIn.authenticateWithRedirect>[0]['strategy']> = {
        Google: 'oauth_google',
        GitHub: 'oauth_github',
        Apple: 'oauth_apple',
        Facebook: 'oauth_facebook',
      };
      
      const strategy = strategyMap[provider];
      if (strategy) {
        await signIn.authenticateWithRedirect({
          strategy,
          redirectUrl: '/sso-callback',
          redirectUrlComplete: '/',
        });
      }
    } catch (err: unknown) {
      console.error(err);
      setError((err as { errors?: { message: string }[] }).errors?.[0]?.message || 'Social authentication error.');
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
              background: 'rgba(0, 210, 255, 0.9)',
              padding: '2rem',
              borderRadius: '1rem',
              zIndex: 100,
              textAlign: 'center',
              boxShadow: '0 0 30px var(--neon-blue)'
            }}
          >
            <h2 style={{ color: 'white', marginBottom: '0.5rem' }}>Success!</h2>
            <p style={{ color: 'white' }}>Redirecting to catalog...</p>
          </motion.div>
        )}
      </AnimatePresence>

      {showVerification ? (
        <OtpVerification onVerify={handleVerifyOtp} />
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', opacity: isSuccess ? 0.3 : 1 }}>
          
          {/* Toggle login mode */}
          <div style={{
            display: 'flex',
            background: 'rgba(255,255,255,0.02)',
            border: '1px solid var(--card-border)',
            borderRadius: '0.5rem',
            padding: '4px',
            marginBottom: '0.5rem'
          }}>
            <button
              type="button"
              onClick={() => { setLoginMode('password'); setError(null); }}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '6px',
                border: 'none',
                background: loginMode === 'password' ? 'var(--primary)' : 'transparent',
                color: loginMode === 'password' ? '#000' : '#fff',
                fontSize: '0.85rem',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              Password Login
            </button>
            <button
              type="button"
              onClick={() => { setLoginMode('otp'); setError(null); }}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '6px',
                border: 'none',
                background: loginMode === 'otp' ? 'var(--primary)' : 'transparent',
                color: loginMode === 'otp' ? '#000' : '#fff',
                fontSize: '0.85rem',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              Email / SMS OTP
            </button>
          </div>

          <div className="input-group">
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', opacity: 0.8 }}>Email or Mobile Number</label>
            <input 
              type="text" 
              placeholder="email@company.com or +91 9999999999" 
              className="premium-input" 
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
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

          {loginMode === 'password' && (
            <div className="input-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', opacity: 0.8 }}>Password</label>
                <button 
                  type="button" 
                  onClick={onForgotPassword} 
                  style={{ color: 'var(--neon-blue)', fontSize: '0.8rem', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  Forgot Password?
                </button>
              </div>
              <input 
                type="password" 
                placeholder="Enter password" 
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
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ color: '#ff453a', fontSize: '0.8rem', textAlign: 'center' }}
            >
              {error}
            </motion.div>
          )}

          <button type="submit" className="neon-glow-btn" style={{ padding: '1rem', borderRadius: '0.75rem', fontWeight: '700', fontSize: '1rem', marginTop: '0.5rem' }}>
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                style={{ display: 'inline-block', width: '20px', height: '20px', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%' }}
              />
            ) : loginMode === 'password' ? 'Sign In with Password' : 'Send OTP & Sign In'}
          </button>

          <div style={{ position: 'relative', textAlign: 'center', margin: '0.8rem 0' }}>
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'var(--card-border)', zIndex: 0 }}></div>
            <span style={{ position: 'relative', background: 'var(--card-bg)', padding: '0 1rem', fontSize: '0.8rem', color: 'var(--foreground)', opacity: 0.6, zIndex: 1 }}>Or continue with</span>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="button" className="social-btn" onClick={() => handleSocialLogin('Google')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
              <span style={{ fontSize: '1rem' }}>🌐</span> Google
            </button>
            <button type="button" className="social-btn" onClick={() => handleSocialLogin('GitHub')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
              <span style={{ fontSize: '1rem' }}>🐙</span> GitHub
            </button>
          </div>

          <p style={{ textAlign: 'center', fontSize: '0.9rem', opacity: 0.7, marginTop: '0.8rem' }}>
            Don&apos;t have an account? <button type="button" onClick={onToggleView} style={{ color: 'var(--neon-blue)', fontWeight: '600', background: 'none', border: 'none', cursor: 'pointer' }}>Sign up</button>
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

export default LoginForm;
