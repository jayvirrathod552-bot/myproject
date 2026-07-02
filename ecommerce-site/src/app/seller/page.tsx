'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';


export default function SellerPage() {
  const { user } = useAuth();
  
  // Seller State
  const [isRegistered, setIsRegistered] = useState(false);
  
  // Onboarding Form
  const [storeName, setStoreName] = useState('');
  const [gstin, setGstin] = useState('');
  const [phone, setPhone] = useState('');
  const [bankAcc, setBankAcc] = useState('');
  const [category, setCategory] = useState('tech');
  const [loading, setLoading] = useState(false);

  // Vendor mock data
  const [mockProducts, setMockProducts] = useState([
    { id: "v1", name: "ZenMist Aroma Humidifier Pro", price: 1800, stock: 24, status: "Active" },
    { id: "v2", name: "Lumina LED Desk Lamp Pro", price: 1200, stock: 15, status: "Active" },
    { id: "v3", name: "Elevate Adjustable Laptop Stand Pro", price: 1500, stock: 5, status: "Low Stock" }
  ]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName || !gstin || !phone || !bankAcc) {
      alert("Please fill in all details");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setIsRegistered(true);
      setLoading(false);
    }, 1500);
  };

  const handleStockChange = (id: string, delta: number) => {
    setMockProducts(prev => prev.map(p => {
      if (p.id === id) {
        const newStock = Math.max(0, p.stock + delta);
        return {
          ...p,
          stock: newStock,
          status: newStock === 0 ? "Out of Stock" : (newStock < 10 ? "Low Stock" : "Active")
        };
      }
      return p;
    }));
  };

  if (!user) {
    return (
      <div className="container" style={{ padding: '100px 5%', textAlign: 'center', minHeight: '60vh' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Please Login to Access Seller Hub</h2>
        <p style={{ opacity: 0.8, marginBottom: '2rem' }}>You must log in with your account to access our vendor dashboard.</p>
        <a href="/login" className="btn-primary" style={{ textDecoration: 'none', padding: '12px 30px', borderRadius: '30px' }}>Go to Login</a>
      </div>
    );
  }

  return (
    <div className="animate-fade" style={{ padding: '60px 5%', background: 'var(--background)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {!isRegistered ? (
          /* Onboarding Screen */
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div className="glass-card" style={{ padding: '3rem', borderRadius: '24px', border: '1px solid var(--primary-glow)', textAlign: 'center', marginBottom: '2rem' }}>
              <span style={{ fontSize: '3.5rem', display: 'block', marginBottom: '1rem' }}>🤝</span>
              <h1 style={{ fontSize: '2.2rem', marginBottom: '1rem', fontWeight: 800 }}>Become a Verified Vendor</h1>
              <p style={{ opacity: 0.7, lineHeight: 1.6, marginBottom: '2rem' }}>
                Join India&apos;s leading AI-powered dropshipping ecosystem. Reach millions of customers, utilize smart pricing recommendations, and scale your brand with 12% flat marketplace commission.
              </p>

              <form onSubmit={handleRegister} style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Store Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Apex Tech India" 
                    required 
                    value={storeName} 
                    onChange={e => setStoreName(e.target.value)} 
                    className="premium-input" 
                    style={{ padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'var(--glass-bg)', color: '#fff', outline: 'none' }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>GSTIN / Tax ID</label>
                    <input 
                      type="text" 
                      placeholder="15-digit GSTIN number" 
                      required 
                      maxLength={15} 
                      value={gstin} 
                      onChange={e => setGstin(e.target.value.toUpperCase())} 
                      className="premium-input" 
                      style={{ padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'var(--glass-bg)', color: '#fff', outline: 'none' }}
                    />
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Contact Phone</label>
                    <input 
                      type="tel" 
                      placeholder="e.g. +91 9876543210" 
                      required 
                      value={phone} 
                      onChange={e => setPhone(e.target.value)} 
                      className="premium-input" 
                      style={{ padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'var(--glass-bg)', color: '#fff', outline: 'none' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Bank Account / UPI Details</label>
                    <input 
                      type="text" 
                      placeholder="IFSC Code & Account Number or UPI ID" 
                      required 
                      value={bankAcc} 
                      onChange={e => setBankAcc(e.target.value)} 
                      className="premium-input" 
                      style={{ padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'var(--glass-bg)', color: '#fff', outline: 'none' }}
                    />
                  </div>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Primary Category</label>
                    <select 
                      value={category} 
                      onChange={e => setCategory(e.target.value)} 
                      className="premium-input" 
                      style={{ padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'var(--glass-bg)', color: '#fff', outline: 'none' }}
                    >
                      <option value="tech">Tech & Gadgets</option>
                      <option value="fashion">Fashion & Style</option>
                      <option value="home">Home & Kitchen</option>
                      <option value="fitness">Fitness & Outdoors</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading} 
                  className="btn-primary" 
                  style={{ padding: '14px 20px', borderRadius: '10px', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', border: 'none', marginTop: '1rem' }}
                >
                  {loading ? 'VERIFYING DETAILS...' : 'APPLY FOR ONBOARDING'}
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Vendor Hub Dashboard */
          <div>
            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span style={{ background: 'rgba(48, 209, 88, 0.15)', color: '#30d158', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, border: '1px solid rgba(48, 209, 88, 0.3)' }}>
                  ✓ VERIFIED SELLER
                </span>
                <h1 style={{ fontSize: '2.5rem', margin: '0.5rem 0 0', fontWeight: 800 }}>{storeName} Seller Portal</h1>
              </div>
              <button onClick={() => setIsRegistered(false)} className="btn-secondary" style={{ padding: '8px 18px', borderRadius: '8px' }}>Onboarding Settings</button>
            </header>

            {/* Vendor Analytics Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
              <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--card-border)' }}>
                <span style={{ fontSize: '0.85rem', opacity: 0.6 }}>TOTAL EARNINGS</span>
                <h3 style={{ fontSize: '2rem', margin: '5px 0 0', fontWeight: 800, color: 'var(--primary)' }}>₹48,950</h3>
                <span style={{ fontSize: '0.75rem', color: '#30d158', fontWeight: 600 }}>+15% from last week</span>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--card-border)' }}>
                <span style={{ fontSize: '0.85rem', opacity: 0.6 }}>ITEMS SOLD</span>
                <h3 style={{ fontSize: '2rem', margin: '5px 0 0', fontWeight: 800 }}>38</h3>
                <span style={{ fontSize: '0.75rem', color: '#30d158', fontWeight: 600 }}>Flat 12% commission paid</span>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--card-border)' }}>
                <span style={{ fontSize: '0.85rem', opacity: 0.6 }}>COMMISSION ACCRUE</span>
                <h3 style={{ fontSize: '2rem', margin: '5px 0 0', fontWeight: 800, color: '#ff9f0a' }}>₹6,675</h3>
                <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>Deducted automatically</span>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--card-border)' }}>
                <span style={{ fontSize: '0.85rem', opacity: 0.6 }}>STORE CONVERSIONS</span>
                <h3 style={{ fontSize: '2rem', margin: '5px 0 0', fontWeight: 800 }}>4.8%</h3>
                <span style={{ fontSize: '0.75rem', color: '#30d158', fontWeight: 600 }}>Above national avg</span>
              </div>
            </div>

            {/* Main Section */}
            <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '2rem', flexWrap: 'wrap' }}>
              {/* Product Stock Listings */}
              <div className="glass-card" style={{ padding: '2rem', borderRadius: '1.5rem', border: '1px solid var(--card-border)' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', fontWeight: 700 }}>📦 Active Store Inventory</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {mockProducts.map(prod => (
                    <div 
                      key={prod.id} 
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between', 
                        padding: '12px 20px', 
                        borderRadius: '10px', 
                        background: 'rgba(255,255,255,0.01)', 
                        border: '1px solid rgba(255,255,255,0.04)' 
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <h4 style={{ margin: '0 0 4px 0', fontSize: '0.95rem' }}>{prod.name}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>Price: ₹{prod.price}</span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <button 
                            onClick={() => handleStockChange(prod.id, -1)}
                            style={{ width: '28px', height: '28px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', cursor: 'pointer', fontWeight: 'bold' }}
                          >
                            -
                          </button>
                          <span style={{ fontSize: '0.9rem', fontWeight: 700, minWidth: '24px', textAlign: 'center' }}>{prod.stock}</span>
                          <button 
                            onClick={() => handleStockChange(prod.id, 1)}
                            style={{ width: '28px', height: '28px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', border: 'none', color: '#fff', cursor: 'pointer', fontWeight: 'bold' }}
                          >
                            +
                          </button>
                        </div>
                        <span style={{
                          padding: '3px 8px',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          background: prod.status === 'Active' ? 'rgba(48, 209, 88, 0.15)' : (prod.status === 'Low Stock' ? 'rgba(255, 159, 10, 0.15)' : 'rgba(255, 69, 58, 0.15)'),
                          color: prod.status === 'Active' ? '#30d158' : (prod.status === 'Low Stock' ? '#ff9f0a' : '#ff453a')
                        }}>
                          {prod.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Commission splits & Bank payout history */}
              <div className="glass-card" style={{ padding: '2rem', borderRadius: '1.5rem', border: '1px solid var(--card-border)' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', fontWeight: 700 }}>🏦 Payout Logs</h3>
                <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px', marginBottom: '10px' }}>
                    <span style={{ opacity: 0.6 }}>GSTIN Number:</span>
                    <strong>{gstin}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px', marginBottom: '10px' }}>
                    <span style={{ opacity: 0.6 }}>Account/UPI details:</span>
                    <strong>{bankAcc}</strong>
                  </div>
                  
                  <h4 style={{ margin: '1.5rem 0 0.8rem 0', fontWeight: 700 }}>Recent Payout History</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.01)', borderRadius: '6px' }}>
                      <span>12-Jun-2026</span>
                      <span style={{ color: '#30d158', fontWeight: 600 }}>₹14,350 (Paid)</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.01)', borderRadius: '6px' }}>
                      <span>05-Jun-2026</span>
                      <span style={{ color: '#30d158', fontWeight: 600 }}>₹21,200 (Paid)</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.01)', borderRadius: '6px' }}>
                      <span>29-May-2026</span>
                      <span style={{ color: '#30d158', fontWeight: 600 }}>₹13,400 (Paid)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
