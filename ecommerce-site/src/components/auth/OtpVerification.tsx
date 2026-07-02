'use client';

import React, { useState } from 'react';
// Removed unused imports

const OtpVerification = ({ onVerify }: { onVerify: (code: string) => void }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <p style={{ marginBottom: '2rem', opacity: 0.8 }}>Enter the 6-digit code sent to your email</p>
      
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '2rem' }}>
        {otp.map((digit, i) => (
          <input
            key={i}
            id={`otp-${i}`}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            className="premium-input"
            style={{ width: '45px', textAlign: 'center', fontSize: '1.2rem', padding: '0.75rem 0' }}
          />
        ))}
      </div>

      <button onClick={() => onVerify(otp.join(''))} className="neon-glow-btn" style={{ width: '100%', padding: '1rem', borderRadius: '0.75rem', fontWeight: '700' }}>
        Verify Code
      </button>

      <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', opacity: 0.6 }}>
        Didn&apos;t receive code? <button style={{ color: 'var(--neon-blue)' }}>Resend</button>
      </p>
    </div>
  );
};

export default OtpVerification;
