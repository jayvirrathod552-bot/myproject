'use client';

import React from 'react';
import { motion } from 'framer-motion';
import PremiumAIBot from './PremiumAIBot';
import { AuthAIProvider, useAuthAI } from '@/context/AuthAIContext';

interface AuthContainerProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

const AuthContent: React.FC<AuthContainerProps> = ({ children, title, subtitle }) => {
  const { status, focusedField } = useAuthAI();
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div 
      className="auth-page-wrapper" 
      onMouseMove={handleMouseMove}
      style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Interactive Cursor Glow */}
      <motion.div
        animate={{
          x: mousePos.x - 150,
          y: mousePos.y - 150,
        }}
        transition={{ type: "spring", damping: 30, stiffness: 200, mass: 0.5 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(0, 210, 255, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 0,
          filter: 'blur(20px)'
        }}
      />
      

      {/* Holographic Background Elements */}
      <div className="hologram-decorations" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        {/* Animated Cyberpunk Grid */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(rgba(0, 210, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 210, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'center top',
          opacity: 0.3
        }} />

        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          style={{
            position: 'absolute',
            width: '800px',
            height: '800px',
            border: '1px solid rgba(0, 210, 255, 0.05)',
            borderRadius: '50%',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            boxShadow: '0 0 40px rgba(0, 210, 255, 0.02)'
          }}
        />
      </div>

      {/* Animated Background Blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Floating Particles */}
      <div className="particles-container">
        {[...Array(30)].map((_, i) => {
          const size = 1 + ((i * 3) % 3);
          return (
            <motion.div
              key={i}
              className="particle"
              initial={{ 
                x: ((i * 17) % 100) + '%', 
                y: ((i * 23) % 100) + '%',
                opacity: 0.1 + ((i * 7) % 5) / 10
              }}
              animate={{ 
                y: [null, '-20%', '20%'],
                x: [null, '10%', '-10%'],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{ 
                duration: 10 + ((i * 13) % 11), 
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                position: 'absolute',
                width: size + 'px',
                height: size + 'px',
                background: i % 2 === 0 ? 'var(--neon-blue)' : 'white',
                borderRadius: '50%',
                zIndex: -1,
                filter: 'blur(1px)',
                boxShadow: i % 2 === 0 ? '0 0 8px var(--neon-blue)' : 'none'
              }}
            />
          );
        })}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="auth-card-wrapper"
        style={{ width: '100%', maxWidth: '480px', zIndex: 10, position: 'relative', marginTop: '140px' }}
      >
        <PremiumAIBot status={status} targetField={focusedField} />
        <div className="glass-card neon-border" style={{ padding: '3rem', position: 'relative' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h1 className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{title}</h1>
              <p style={{ opacity: 0.7, fontSize: '1.1rem' }}>{subtitle}</p>
            </motion.div>
          </div>

          {children}
        </div>
      </motion.div>

      <style jsx>{`
        .auth-page-wrapper {
          background: var(--auth-bg);
          color: var(--foreground);
          transition: background 0.3s ease, color 0.3s ease;
        }
        .particle {
          filter: blur(1px);
        }
      `}</style>
    </div>
  );
};

const AuthContainer: React.FC<AuthContainerProps> = (props) => (
  <AuthAIProvider>
    <AuthContent {...props} />
  </AuthAIProvider>
);

export default AuthContainer;
