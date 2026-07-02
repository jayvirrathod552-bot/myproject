'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PremiumAIBotProps {
  status?: 'idle' | 'scanning' | 'success' | 'error' | 'typing';
  targetField?: string | null;
}

const PremiumAIBot: React.FC<PremiumAIBotProps> = ({ status = 'idle', targetField }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Tracking mouse for "look-at" effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Derived message state to satisfy React 19 effect rules and avoid cascading renders
  const getMessage = () => {
    switch (status) {
      case 'scanning':
        return 'SCANNING SECURE PROTOCOLS...';
      case 'success':
        return 'ACCESS GRANTED. WELCOME.';
      case 'error':
        return 'ACCESS DENIED. VERIFY CREDENTIALS.';
      case 'typing':
        return `ANALYZING ${targetField?.toUpperCase() || 'INPUT'}...`;
      default:
        return 'AWAITING AUTHENTICATION';
    }
  };
  const message = getMessage();

  // Calculate rotation based on target
  const getRotation = () => {
    if (targetField) {
      // Look towards the form (usually right side or bottom)
      return { x: 10, y: 20 };
    }
    if (typeof window === 'undefined') {
      return { x: 0, y: 0 };
    }
    // Default look at mouse
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    return {
      x: (mousePos.y - centerY) / 40,
      y: (mousePos.x - centerX) / 40,
    };
  };

  const rotation = getRotation();

  return (
    <div className="premium-ai-container" style={{
      position: 'absolute',
      top: '-240px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 50,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      width: '100%',
      pointerEvents: 'none'
    }}>
      {/* Background Holographic Elements */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: -1 }}>
        {/* Rotating Data Rings */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ rotate: 360, scale: [1, 1.1, 1] }}
            transition={{ duration: 10 + i * 5, repeat: Infinity, ease: "linear" }}
            style={{
              position: 'absolute',
              width: `${250 + i * 60}px`,
              height: `${250 + i * 60}px`,
              border: `1px ${i % 2 === 0 ? 'dashed' : 'solid'} rgba(0, 210, 255, ${0.1 + i * 0.1})`,
              borderRadius: '50%',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              filter: 'blur(1px)'
            }}
          />
        ))}
      </div>

      {/* Main AI Entity */}
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          rotateX: rotation.x,
          rotateY: rotation.y,
        }}
        transition={{ 
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          rotateX: { type: "spring", damping: 15 },
          rotateY: { type: "spring", damping: 15 }
        }}
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          perspective: '1000px'
        }}
      >
        {/* Floating Hands/Spheres */}
        <div style={{ position: 'absolute', width: '200px', height: '100px', top: '50px' }}>
          {[ -1, 1 ].map(side => (
            <motion.div
              key={side}
              animate={{ 
                y: [0, 10, 0],
                x: side * 90,
                rotate: side * 45
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{
                position: 'absolute',
                width: '15px',
                height: '40px',
                background: 'linear-gradient(to bottom, var(--neon-blue), transparent)',
                borderRadius: '10px',
                boxShadow: '0 0 15px var(--neon-blue)',
                opacity: 0.6,
                left: '50%',
                marginLeft: '-7.5px'
              }}
            />
          ))}
        </div>

        {/* AI Head */}
        <motion.div
          style={{
            width: '100px',
            height: '110px',
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.98), rgba(30, 41, 59, 0.9))',
            borderRadius: '40% 60% 60% 40% / 30% 30% 70% 70%',
            border: '2px solid rgba(0, 210, 255, 0.8)',
            boxShadow: `
              0 0 30px rgba(0, 210, 255, 0.4),
              inset 0 0 20px rgba(0, 210, 255, 0.2)
            `,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(20px)',
            zIndex: 2
          }}
        >
          {/* Facial Elements */}
          <div style={{ display: 'flex', gap: '20px', marginBottom: '15px' }}>
            {[0, 1].map(i => (
              <motion.div
                key={i}
                animate={status === 'success' ? {
                  scaleY: [1, 0.5, 1],
                  borderRadius: ['50%', '10% 90% 90% 10% / 10% 10% 90% 90%', '50%']
                } : { 
                  scaleY: [1, 0.1, 1] 
                }}
                transition={{ 
                  duration: status === 'success' ? 0.5 : 4,
                  repeat: Infinity,
                  repeatDelay: i === 0 ? 3.5 : 4.8
                }}
                style={{
                  width: '14px',
                  height: '14px',
                  background: status === 'error' ? '#ff3e3e' : 'var(--neon-blue)',
                  borderRadius: '50%',
                  boxShadow: `0 0 15px ${status === 'error' ? '#ff3e3e' : 'var(--neon-blue)'}`
                }}
              />
            ))}
          </div>

          {/* Voice Wave Mouth */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', height: '20px' }}>
            {[...Array(7)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  height: (status === 'scanning' || status === 'typing') ? [4, 16, 4] : [2, 6, 2],
                  opacity: [0.4, 1, 0.4]
                }}
                transition={{ 
                  duration: 0.6, 
                  repeat: Infinity, 
                  delay: i * 0.08 
                }}
                style={{
                  width: '3px',
                  background: status === 'success' ? 'var(--neon-green)' : 'var(--neon-purple)',
                  borderRadius: '2px',
                  boxShadow: `0 0 8px ${status === 'success' ? 'var(--neon-green)' : 'var(--neon-purple)'}`
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* AI Body/Shoulders */}
        <motion.div
          style={{
            width: '140px',
            height: '60px',
            background: 'linear-gradient(to bottom, rgba(30, 41, 59, 0.8), transparent)',
            borderRadius: '50% 50% 20% 20%',
            marginTop: '-10px',
            border: '1px solid rgba(0, 210, 255, 0.3)',
            display: 'flex',
            justifyContent: 'center',
            position: 'relative'
          }}
        >
          {/* Energy Core */}
          <motion.div
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: '30px',
              height: '30px',
              background: 'radial-gradient(circle, var(--neon-blue), transparent)',
              borderRadius: '50%',
              filter: 'blur(5px)',
              marginTop: '10px'
            }}
          />
        </motion.div>

        {/* Status Scanning Line */}
        <AnimatePresence>
          {status === 'scanning' && (
            <motion.div
              initial={{ top: '0%', opacity: 0 }}
              animate={{ top: ['0%', '100%', '0%'], opacity: [0, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                position: 'absolute',
                width: '200px',
                height: '2px',
                background: 'linear-gradient(90deg, transparent, var(--neon-blue), transparent)',
                boxShadow: '0 0 10px var(--neon-blue)',
                zIndex: 10
              }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      {/* Typing Text Display */}
      <div style={{ 
        marginTop: '2rem',
        padding: '0.8rem 2.5rem',
        background: 'rgba(0, 0, 0, 0.4)',
        borderRadius: '2rem',
        border: '1px solid rgba(0, 210, 255, 0.3)',
        backdropFilter: 'blur(20px)',
        minHeight: '45px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 30px rgba(0, 0, 0, 0.5), inset 0 0 10px rgba(0, 210, 255, 0.1)',
        position: 'relative',
        overflow: 'hidden',
        maxWidth: '300px'
      }}>
        {/* Scanning effect */}
        <motion.div 
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, transparent, rgba(0, 210, 255, 0.15), transparent)',
            zIndex: 0
          }}
        />
        
        <motion.p 
          key={message}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ 
            fontFamily: "'Orbitron', sans-serif", 
            color: status === 'error' ? '#ff3e3e' : status === 'success' ? '#00ffaa' : 'var(--neon-blue)', 
            fontSize: '0.8rem',
            letterSpacing: '2px',
            textShadow: '0 0 8px currentColor',
            margin: 0,
            zIndex: 1,
            textAlign: 'center',
            fontWeight: '700'
          }}
        >
          {message}
        </motion.p>
      </div>

      <style jsx>{`
        .premium-ai-container {
          filter: drop-shadow(0 0 10px rgba(0, 210, 255, 0.2));
        }
      `}</style>
    </div>
  );
};

export default PremiumAIBot;
