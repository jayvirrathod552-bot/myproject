'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import './layout.css';

export default function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [searchInput, setSearchInput] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchInput.length > 1) {
        const { getSearchSuggestions } = await import('@/lib/search');
        const matches = await getSearchSuggestions(searchInput);
        setSuggestions(matches);
      } else {
        setSuggestions([]);
      }
    };
    const timer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <Link href="/" className="logo">
        <span style={{ color: 'var(--primary)' }}>⚡</span> DROPSHIP
      </Link>

      <div className="nav-links">
        <Link href="/trending" className="nav-link">{t.trending}</Link>
        <Link href="/categories" className="nav-link">{t.categories}</Link>
        <Link href="/problem-solving" className="nav-link">{t.problemSolving}</Link>
        <Link href="/under-499" className="nav-link">{t.under499}</Link>
      </div>

      <form 
        className="search-bar" 
        style={{ position: 'relative' }}
        onSubmit={(e) => {
          e.preventDefault();
          if (searchInput.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchInput)}`);
          }
        }}
      >
        <span style={{ opacity: 0.5 }}>🔍</span>
        <input 
          type="text" 
          value={searchInput}
          onChange={(e) => { setSearchInput(e.target.value); setShowSuggestions(true); }}
          onFocus={() => setShowSuggestions(true)}
          placeholder={t.searchPlaceholder} 
          className="search-input"
          style={{ background: 'none', border: 'none', color: 'inherit', width: '100%', outline: 'none' }}
        />
        {showSuggestions && suggestions.length > 0 && (
          <div className="suggestions-dropdown glass" style={{
            position: 'absolute',
            top: '110%',
            left: 0,
            right: 0,
            borderRadius: '12px',
            padding: '10px 0',
            zIndex: 1000,
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
          }}>
            {suggestions.map((s, i) => (
              <div 
                key={i} 
                onClick={() => {
                  setSearchInput(s);
                  setShowSuggestions(false);
                  router.push(`/search?q=${encodeURIComponent(s)}`);
                }}
                className="suggestion-item"
                style={{
                  display: 'block',
                  padding: '10px 20px',
                  color: 'inherit',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  transition: 'background 0.2s',
                  cursor: 'pointer'
                }}
              >
                {s}
              </div>
            ))}
          </div>
        )}
      </form>

      <div className="nav-actions">
        <button 
          className="icon-btn hide-on-mobile" 
          title="Language"
          onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
          style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--foreground)' }}
        >
          {language === 'en' ? 'HI' : 'EN'}
        </button>
        <button 
          className="icon-btn" 
          title="Toggle Theme"
          onClick={toggleTheme}
          style={{ color: 'var(--foreground)' }}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <Link href="/cart" className="icon-btn" title="Cart" style={{ color: 'var(--foreground)' }}>
          🛒 {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
        
        {isAuthenticated ? (
          <div style={{ position: 'relative' }}>
            <button 
              className="icon-btn" 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              title="Profile"
              style={{ color: 'var(--foreground)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              👤 <span className="profile-name" style={{ fontSize: '0.9rem', fontWeight: '600' }}>{user?.name.split(' ')[0]}</span>
            </button>
            {showProfileMenu && (
              <div className="glass" style={{
                position: 'absolute',
                top: '110%',
                right: 0,
                width: '200px',
                borderRadius: '12px',
                padding: '10px 0',
                zIndex: 1000,
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
              }}>
                <div style={{ padding: '10px 20px', borderBottom: '1px solid var(--card-border)', fontSize: '0.9rem' }}>
                  <p style={{ fontWeight: '600' }}>{user?.name}</p>
                  <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>{user?.email}</p>
                </div>
                <Link href="/orders" className="suggestion-item" style={{ display: 'block', padding: '10px 20px', fontSize: '0.9rem' }}>My Orders</Link>
                <Link href="/seller" className="suggestion-item" style={{ display: 'block', padding: '10px 20px', fontSize: '0.9rem' }}>Seller Hub</Link>
                <button 
                  onClick={logout}
                  className="suggestion-item" 
                  style={{ width: '100%', textAlign: 'left', padding: '10px 20px', fontSize: '0.9rem', color: '#ff4444' }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link href="/login" className="icon-btn" title="Login" style={{ color: 'var(--foreground)' }}>👤</Link>
        )}

        <Link href="/admin" className="icon-btn hide-on-mobile" title="Admin" style={{ color: 'var(--foreground)' }}>⚙️</Link>

        <button 
          className="hamburger-btn" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
          style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'none' }}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu glass" style={{
          position: 'fixed',
          top: scrolled ? '60px' : '70px',
          left: 0,
          width: '100%',
          height: scrolled ? 'calc(100vh - 60px)' : 'calc(100vh - 70px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
          padding: '2rem 5%',
          zIndex: 999,
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          borderBottom: '1px solid var(--card-border)',
          overflowY: 'auto'
        }}>
          <form 
            className="mobile-search-bar" 
            onSubmit={(e) => {
              e.preventDefault();
              if (searchInput.trim()) {
                setMobileMenuOpen(false);
                router.push(`/search?q=${encodeURIComponent(searchInput)}`);
              }
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--card-border)',
              padding: '12px 20px',
              borderRadius: '2rem',
              gap: '10px',
              width: '100%'
            }}
          >
            <span style={{ opacity: 0.5 }}>🔍</span>
            <input 
              type="text" 
              value={searchInput}
              onChange={(e) => { setSearchInput(e.target.value); }}
              placeholder={t.searchPlaceholder} 
              className="search-input"
              style={{ background: 'none', border: 'none', color: 'inherit', width: '100%', outline: 'none', fontSize: '1rem' }}
            />
          </form>
          
          <div className="mobile-nav-links" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1rem' }}>
            <Link href="/trending" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.2rem', fontWeight: '600', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{t.trending}</Link>
            <Link href="/categories" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.2rem', fontWeight: '600', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{t.categories}</Link>
            <Link href="/problem-solving" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.2rem', fontWeight: '600', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{t.problemSolving}</Link>
            <Link href="/under-499" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '1.2rem', fontWeight: '600', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{t.under499}</Link>
          </div>

          <div className="mobile-menu-footer" style={{
            marginTop: 'auto',
            paddingTop: '20px',
            borderTop: '1px solid var(--card-border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            alignItems: 'flex-start'
          }}>
            <button 
              className="mobile-action-btn"
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--foreground)', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', padding: '5px 0' }}
            >
              🌐 {language === 'en' ? 'Language: Hindi (HI)' : 'Language: English (EN)'}
            </button>
            
            <Link 
              href="/admin" 
              className="mobile-action-btn"
              onClick={() => setMobileMenuOpen(false)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', fontSize: '0.95rem', padding: '5px 0' }}
            >
              ⚙️ Admin Dashboard
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
