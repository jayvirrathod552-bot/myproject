'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '@/lib/products';
import Image from 'next/image';
import Link from 'next/link';

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Namaste! I am your DROPSHIP AI assistant. How can I help you find the perfect smart gadget today? 🤖🛍️' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user' as const, text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const chatMessages = [...messages, userMessage].map(m => ({
        role: m.role === 'bot' ? 'assistant' : 'user',
        content: m.text
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatMessages })
      });

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'bot', text: data.text }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "I'm having a bit of trouble. Please try again! 🤖" }]);
    } finally {
      setLoading(false);
    }
  };

  // Helper to extract products from message text
  const extractProducts = (text: string) => {
    const productRegex = /\/product\/([a-zA-Z0-9-]+)/g;
    const matches = [...text.matchAll(productRegex)];
    const productIds = Array.from(new Set(matches.map(m => m[1])));
    
    return productIds
      .map(id => products.find(p => p.id === id))
      .filter((p): p is typeof products[0] => !!p);
  };

  // Helper to clean markdown product links from text for cleaner display in bubbles
  const cleanMessageText = (text: string) => {
    // Replaces markdown links like [Product Name](/product/12) with just "Product Name"
    return text.replace(/\[([^\]]+)\]\(\/product\/[a-zA-Z0-9-]+\)/g, '$1');
  };

  return (
    <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 10000 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 100, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 100 }}
            className="glass-card" 
            style={{ 
              width: '380px', 
              height: '520px', 
              display: 'flex', 
              flexDirection: 'column', 
              overflow: 'hidden', 
              boxShadow: '0 20px 50px rgba(0, 210, 255, 0.25)',
              border: '1px solid var(--primary-glow)',
              background: 'var(--card-bg)',
              backdropFilter: 'blur(20px)',
              borderRadius: '1.5rem'
            }}
          >
            {/* Header */}
            <div style={{ 
              padding: '18px 20px', 
              background: 'linear-gradient(90deg, var(--primary), var(--primary-glow))', 
              color: '#000', 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              fontWeight: '700',
              letterSpacing: '0.5px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.2rem' }}>🤖</span>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '1rem', lineHeight: '1.2' }}>DROPSHIP AI</span>
                  <span style={{ fontSize: '0.7rem', opacity: 0.8, fontWeight: '500' }}>Online Support Agent</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                style={{ color: '#000', fontSize: '1.6rem', cursor: 'pointer', background: 'none', border: 'none', padding: 0, display: 'flex', alignItems: 'center' }}
              >
                ×
              </button>
            </div>
            
            {/* Messages Body */}
            <div style={{ 
              flexGrow: 1, 
              padding: '20px', 
              overflowY: 'auto', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '15px',
              background: 'rgba(0,0,0,0.2)'
            }}>
              {messages.map((m, i) => {
                const matchedProducts = m.role === 'bot' ? extractProducts(m.text) : [];
                const displayParagraph = cleanMessageText(m.text);

                return (
                  <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                    
                    {/* Text Bubble */}
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      style={{
                        background: m.role === 'user' ? 'var(--primary)' : 'var(--card-bg)',
                        color: m.role === 'user' ? '#000' : 'var(--foreground)',
                        padding: '12px 16px',
                        borderRadius: m.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                        fontSize: '0.9rem',
                        lineHeight: '1.4',
                        border: m.role === 'user' ? 'none' : '1px solid var(--card-border)',
                        fontWeight: m.role === 'user' ? '600' : '500',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.15)'
                      }}
                    >
                      {displayParagraph}
                    </motion.div>

                    {/* Rich Embedded Product recommendation cards */}
                    {matchedProducts.length > 0 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%', marginTop: '4px' }}>
                        {matchedProducts.map((p, idx) => (
                          <motion.div 
                            key={p.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            className="glass"
                            style={{
                              padding: '10px',
                              borderRadius: '12px',
                              border: '1px solid rgba(255,255,255,0.08)',
                              background: 'rgba(255,255,255,0.02)',
                              display: 'flex',
                              gap: '10px',
                              alignItems: 'center',
                              textDecoration: 'none',
                              color: 'inherit'
                            }}
                          >
                            {/* Product Thumbnail */}
                            <div style={{ position: 'relative', width: '50px', height: '50px', borderRadius: '6px', overflow: 'hidden', flexShrink: 0 }}>
                              <Image src={p.image} alt={p.name} fill style={{ objectFit: 'cover' }} />
                            </div>

                            {/* Info */}
                            <div style={{ flex: 1, overflow: 'hidden' }}>
                              <h6 style={{ fontSize: '0.85rem', margin: '0 0 2px 0', fontWeight: '700', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>{p.name}</h6>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.85rem' }}>₹{p.price}</span>
                                <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>★ {p.rating}</span>
                              </div>
                            </div>

                            {/* View Action Link Button */}
                            <Link 
                              href={`/product/${p.id}`} 
                              onClick={() => setIsOpen(false)}
                              className="btn-primary" 
                              style={{ 
                                padding: '6px 12px', 
                                fontSize: '0.75rem', 
                                fontWeight: '700', 
                                borderRadius: '6px', 
                                textDecoration: 'none',
                                whiteSpace: 'nowrap' 
                              }}
                            >
                              View
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              
              {loading && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.7, fontSize: '0.8rem', color: 'var(--foreground)' }}
                >
                  <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)', animation: 'bounce 1.4s infinite ease-in-out' }}></span>
                  <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)', animation: 'bounce 1.4s infinite ease-in-out 0.2s' }}></span>
                  <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)', animation: 'bounce 1.4s infinite ease-in-out 0.4s' }}></span>
                  <span>AI is searching inventory...</span>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Form Footer */}
            <form onSubmit={handleSend} style={{ 
              padding: '12px 15px', 
              borderTop: '1px solid var(--card-border)', 
              display: 'flex', 
              gap: '8px',
              background: 'rgba(0,0,0,0.3)',
              alignItems: 'center'
            }}>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask: 'Recommend smartwatches'..." 
                style={{ 
                  flexGrow: 1, 
                  padding: '10px 14px', 
                  borderRadius: '20px', 
                  border: '1px solid var(--card-border)', 
                  background: 'rgba(0,0,0,0.5)', 
                  color: 'var(--foreground)', 
                  outline: 'none',
                  fontSize: '0.9rem',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--card-border)'}
              />
              <button 
                type="submit" 
                disabled={loading} 
                className="btn-primary"
                style={{ 
                  padding: '8px 16px', 
                  borderRadius: '20px', 
                  border: 'none', 
                  cursor: 'pointer',
                  fontWeight: '700',
                  fontSize: '0.85rem'
                }}
              >
                {loading ? '...' : 'Send'}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button 
          whileHover={{ scale: 1.1, boxShadow: '0 0 25px var(--primary-glow)' }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => setIsOpen(true)}
          style={{ 
            width: '65px', 
            height: '65px', 
            borderRadius: '50%', 
            background: 'var(--primary)', 
            color: '#000', 
            fontSize: '1.8rem',
            boxShadow: '0 10px 30px var(--primary-glow)',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold'
          }}
        >
          💬
        </motion.button>
      )}
      
      <style jsx>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1.0); }
        }
      `}</style>
    </div>
  );
}
