'use client';

import React, { useState, useEffect } from 'react';
import { products as localCatalog, Product } from '@/lib/products';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';

export default function RecentlyViewed() {
  const [items, setItems] = useState<Product[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    function loadRecentlyViewed() {
      try {
        const stored = localStorage.getItem('dropship_recently_viewed');
        if (stored) {
          const ids: string[] = JSON.parse(stored);
          const matched = ids
            .map(id => localCatalog.find(p => p.id === id))
            .filter((p): p is Product => !!p);
          setItems(matched);
        }
      } catch (err) {
        console.error('Error loading recently viewed:', err);
      }
    }

    loadRecentlyViewed();
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="glass-card" style={{ padding: '30px', borderRadius: '20px', border: '1px solid var(--card-border)', marginTop: '3rem' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span>⏱️</span> Recently Viewed Products
      </h2>
      <div style={{ 
        display: 'flex', 
        gap: '20px', 
        overflowX: 'auto', 
        paddingBottom: '15px',
        scrollbarWidth: 'thin'
      }}>
        {items.map((product) => (
          <div 
            key={product.id}
            style={{ 
              flex: '0 0 220px', 
              borderRadius: '12px', 
              overflow: 'hidden', 
              display: 'flex', 
              flexDirection: 'column',
              border: '1px solid rgba(255,255,255,0.05)',
              background: 'rgba(255,255,255,0.01)',
              position: 'relative'
            }}
          >
            {/* Image */}
            <div style={{ height: '140px', position: 'relative' }}>
              <Image 
                src={product.image} 
                alt={product.name}
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>

            {/* Details */}
            <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: '700', marginBottom: '6px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                <Link href={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                  {product.name}
                </Link>
              </h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--primary)' }}>₹{product.price}</span>
                <button 
                  onClick={() => addToCart(product)}
                  className="btn-primary"
                  style={{ padding: '4px 10px', fontSize: '0.75rem', fontWeight: 'bold', borderRadius: '6px' }}
                >
                  Add +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
