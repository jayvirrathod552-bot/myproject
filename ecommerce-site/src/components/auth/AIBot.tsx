'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const messages = [
  "Welcome Back",
  "Scanning Secure Login...",
  "Access Granted",
  "Awaiting Authentication",
  "System Status: Premium"
];

const AIBot = () => {
  const [message, setMessage] = useState('');
  const [messageIndex, setMessageIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const currentFullMessage = messages[messageIndex];
    
    if (!isTyping) {
      timeout = setTimeout(() => setIsTyping(true), 2000);
    } else {
      if (message.length < currentFullMessage.length) {
        timeout = setTimeout(() => {
          setMessage(currentFullMessage.slice(0, message.length + 1));
        }, 50);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
          setMessage('');
          setMessageIndex((prev) => (prev + 1) % messages.length);
        }, 3000);
      }
    }

    return () => clearTimeout(timeout);
  }, [message, isTyping, messageIndex]);

  const isServer = typeof window === 'undefined';
  const rotateX = isServer ? 0 : (mousePos.y - window.innerHeight / 2) / 30;
  const rotateY = isServer ? 0 : (mousePos.x - window.innerWidth / 2) / 30;

  return (
    <div className="ai-bot-container" style={{
      position: 'absolute',
      top: '-80px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 20,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      pointerEvents: 'none',
      width: '100%'
    }}>
      {/* Holographic Base Ring */}
      <motion.div
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{
          position: 'absolute',
          width: '220px',
          height: '220px',
          border: '2px dashed var(--neon-blue)',
          borderRadius: '50%',
          filter: 'blur(2px)',
          zIndex: -1,
          top: '-30px'
        }}
      />

      {/* Floating Bot Head */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotateX,
          rotateY
        }}
        transition={{ 
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          rotateX: { type: "spring", damping: 15 },
          rotateY: { type: "spring", damping: 15 }
        }}
        style={{
          width: '120px',
          height: '120px',
          background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.85))',
          borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
          border: '2px solid rgba(0, 210, 255, 0.6)',
          boxShadow: '0 0 30px rgba(0, 210, 255, 0.4), inset 0 0 20px rgba(0, 210, 255, 0.2)',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(15px)',
          marginTop: '20px'
        }}
      >
        {/* Eyes */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '10px' }}>
          {[1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ 
                scaleY: [1, 0.1, 1],
                opacity: [1, 0.8, 1]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                repeatDelay: i === 1 ? 3.8 : 5.2 
              }}
              style={{
                width: '12px',
                height: '12px',
                background: 'var(--neon-blue)',
                borderRadius: '50%',
                boxShadow: '0 0 10px var(--neon-blue)'
              }}
            />
          ))}
        </div>

        {/* Animated Mouth / Voice Wave */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '3px', 
          height: '15px' 
        }}>
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                height: isTyping ? [4, 12, 4] : [2, 4, 2] 
              }}
              transition={{ 
                duration: 0.5, 
                repeat: Infinity, 
                delay: i * 0.1 
              }}
              style={{
                width: '3px',
                background: 'var(--neon-purple)',
                borderRadius: '2px',
                boxShadow: '0 0 5px var(--neon-purple)'
              }}
            />
          ))}
        </div>

        {/* Digital Particles around bot */}
        <div style={{ position: 'absolute', inset: -20 }}>
           {[...Array(6)].map((_, i) => (
             <motion.div
               key={i}
               animate={{ 
                 rotate: 360,
                 scale: [0.8, 1.2, 0.8],
                 opacity: [0, 1, 0]
               }}
               transition={{ 
                 duration: 5 + ((i * 1.5) % 5), 
                 repeat: Infinity,
                 delay: i * 1 
               }}
               style={{
                 position: 'absolute',
                 width: '4px',
                 height: '4px',
                 background: 'var(--neon-blue)',
                 borderRadius: '50%',
                 left: ((i * 17) % 100) + '%',
                 top: ((i * 23) % 100) + '%',
                 boxShadow: '0 0 8px var(--neon-blue)'
               }}
             />
           ))}
        </div>
      </motion.div>

      {/* Typing Text Display */}
      <div style={{ 
        marginTop: '1.5rem',
        padding: '0.6rem 2rem',
        background: 'rgba(0, 210, 255, 0.05)',
        borderRadius: '2rem',
        border: '1px solid rgba(0, 210, 255, 0.2)',
        backdropFilter: 'blur(10px)',
        minHeight: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 0 20px rgba(0, 210, 255, 0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Scanning effect line */}
        <motion.div 
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, transparent, rgba(0, 210, 255, 0.1), transparent)',
            zIndex: 0
          }}
        />
        <p style={{ 
          fontFamily: "'Orbitron', sans-serif", 
          color: 'var(--neon-blue)', 
          fontSize: '0.9rem',
          letterSpacing: '2px',
          textShadow: '0 0 8px rgba(0, 210, 255, 0.8)',
          margin: 0,
          zIndex: 1,
          textTransform: 'uppercase',
          fontWeight: '600'
        }}>
          {message}<span className="cursor">_</span>
        </p>
      </div>

      <style jsx>{`
        .cursor {
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          from, to { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default AIBot;
