'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function NewsletterCapture() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1000);
  };

  return (
    <section style={{ padding: '40px 0 80px' }}>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="glass-card" style={{
          padding: '3rem',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, rgba(0, 210, 255, 0.03) 0%, rgba(255, 0, 128, 0.02) 100%)',
          border: '1px solid var(--card-border)',
          textAlign: 'center',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Subtle glowing elements */}
          <div style={{ position: 'absolute', top: '-20px', left: '-20px', width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary-glow)', filter: 'blur(40px)', opacity: 0.6 }}></div>
          <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', width: '80px', height: '80px', borderRadius: '50%', background: 'var(--neon-blue)', filter: 'blur(40px)', opacity: 0.4 }}></div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '1rem' }}>📧</span>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.8rem', fontWeight: 800 }}>Join the DROPSHIP Club</h2>
                <p style={{ opacity: 0.7, fontSize: '0.95rem', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: '1.5' }}>
                  Subscribe to receive alerts for viral product drops, exclusive member deals, and receive a **flat 10% off code** immediately.
                </p>

                <form onSubmit={handleSubmit} style={{
                  display: 'flex',
                  gap: '0.8rem',
                  maxWidth: '500px',
                  margin: '0 auto',
                  flexWrap: 'wrap',
                  justifyContent: 'center'
                }}>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="premium-input"
                    style={{
                      flexGrow: 1,
                      minWidth: '260px',
                      padding: '0.9rem 1.2rem',
                      borderRadius: '30px',
                      border: '1px solid var(--card-border)',
                      background: 'rgba(0,0,0,0.4)',
                      color: 'var(--foreground)',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary"
                    style={{
                      padding: '0.9rem 2rem',
                      borderRadius: '30px',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    {loading ? 'Subscribing...' : 'SUBSCRIBE'}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.8rem', fontWeight: 800, color: 'var(--primary)' }}>Welcome to the Club!</h2>
                <p style={{ opacity: 0.8, fontSize: '1rem', maxWidth: '500px', margin: '0 auto 1.5rem', lineHeight: '1.5' }}>
                  Thank you for subscribing! Your membership is verified. Use the coupon code below during checkout to save 10% on your next order.
                </p>
                <div style={{
                  display: 'inline-block',
                  padding: '1rem 2.5rem',
                  borderRadius: '16px',
                  background: 'rgba(0, 210, 255, 0.1)',
                  border: '1px dashed var(--primary)',
                  fontSize: '1.3rem',
                  fontWeight: 800,
                  letterSpacing: '2px',
                  color: 'var(--primary)',
                  boxShadow: '0 0 15px rgba(0, 210, 255, 0.2)',
                  marginBottom: '1rem'
                }}>
                  WELCOME10
                </div>
                <p style={{ fontSize: '0.75rem', opacity: 0.5, margin: 0 }}>Coupon is valid on all trending and problem-solving collections.</p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
