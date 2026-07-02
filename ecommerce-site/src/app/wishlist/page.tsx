'use client';

import React, { useState, useEffect } from 'react';
import { products as localCatalog, Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import Image from 'next/image';

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    function loadWishlist() {
      try {
        const stored = localStorage.getItem('dropship_wishlist');
        if (stored) {
          const ids: string[] = JSON.parse(stored);
          const matched = ids
            .map(id => localCatalog.find(p => p.id === id))
            .filter((p): p is Product => !!p);
          setWishlistItems(matched);
        }
      } catch (err) {
        console.error('Error loading wishlist:', err);
      } finally {
        setLoading(false);
      }
    }

    loadWishlist();
  }, []);

  const handleRemove = (id: string) => {
    try {
      const stored = localStorage.getItem('dropship_wishlist');
      if (stored) {
        const ids: string[] = JSON.parse(stored);
        const updatedIds = ids.filter(item => item !== id);
        localStorage.setItem('dropship_wishlist', JSON.stringify(updatedIds));
        setWishlistItems(prev => prev.filter(item => item.id !== id));
      }
    } catch (err) {
      console.error('Error removing from wishlist:', err);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ width: '50px', height: '50px', border: '3px solid var(--primary-glow)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <p style={{ opacity: 0.7 }}>Loading Wishlist...</p>
        <style jsx>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="animate-fade" style={{ padding: '60px 5%' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: '800' }}>
            My <span style={{ color: 'var(--primary)' }}>Wishlist</span>
          </h1>
          <p style={{ opacity: 0.7, fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Your saved gadgets and products, ready to be added to cart.
          </p>
        </header>

        {wishlistItems.length === 0 ? (
          <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center', borderRadius: '24px', border: '1px solid var(--card-border)' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>❤️</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Your Wishlist is Empty</h3>
            <p style={{ opacity: 0.6, marginBottom: '2rem' }}>You haven&apos;t saved any products yet. Browse our collections to find items you love.</p>
            <Link href="/search" className="btn-primary" style={{ textDecoration: 'none', padding: '12px 30px', borderRadius: '30px', fontWeight: 'bold' }}>
              Explore Products
            </Link>
          </div>
        ) : (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '30px' 
          }}>
            {wishlistItems.map((product) => (
              <div 
                key={product.id}
                className="glass-card"
                style={{ 
                  borderRadius: '16px', 
                  overflow: 'hidden', 
                  display: 'flex', 
                  flexDirection: 'column',
                  height: '100%',
                  border: '1px solid var(--card-border)',
                  position: 'relative'
                }}
              >
                {/* Image Block */}
                <div style={{ height: '220px', position: 'relative' }}>
                  <Image 
                    src={product.image} 
                    alt={product.name}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                  <button 
                    onClick={() => handleRemove(product.id)}
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      background: 'rgba(0,0,0,0.5)',
                      border: 'none',
                      color: 'white',
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#ff4444'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.5)'}
                    title="Remove from wishlist"
                  >
                    ✕
                  </button>
                </div>

                {/* Details */}
                <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>★ {product.rating}</span>
                    <span style={{ opacity: 0.6 }}>({product.reviews} reviews)</span>
                  </div>
                  
                  <Link href={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '8px', height: '2.4rem', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                      {product.name}
                    </h3>
                  </Link>

                  <p style={{ fontSize: '0.85rem', opacity: 0.7, marginBottom: '1.5rem', flexGrow: 1 }}>
                    {product.description.substring(0, 80)}...
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <span style={{ fontSize: '1.4rem', fontWeight: '800' }}>₹{product.price}</span>
                    <button 
                      onClick={() => addToCart(product)}
                      className="btn-primary"
                      style={{ padding: '8px 18px', fontSize: '0.85rem', fontWeight: 'bold', borderRadius: '8px' }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
