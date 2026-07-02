'use client';

import Link from 'next/link';

const categories = [
  {
    name: 'Trending Now',
    slug: 'trending',
    description: 'The most viral and innovative products of 2026.',
    image: '/images/categories/trending.png',
    color: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)'
  },
  {
    name: 'Premium Selection',
    slug: 'categories/premium',
    description: 'Luxury meets innovation. High-end products for the discerning buyer.',
    image: '/images/categories/premium.png',
    color: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)'
  },
  {
    name: 'Problem Solvers',
    slug: 'problem-solving',
    description: 'Unique gadgets designed to solve your everyday problems.',
    image: '/images/categories/problem-solving.png',
    color: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)'
  },
  {
    name: 'Under ₹499',
    slug: 'under-499',
    description: 'Affordable innovation. Quality products that won\'t break the bank.',
    image: '/images/categories/under-499.png',
    color: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)'
  }
];

export default function CategoriesPage() {
  return (
    <div className="animate-fade" style={{ padding: '60px 5%' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: '800' }}>
            Browse <span style={{ color: 'var(--primary)' }}>Categories</span>
          </h1>
          <p style={{ opacity: 0.7, fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
            Discover our curated collections of AI-powered gadgets and lifestyle essentials.
          </p>
        </header>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '30px' 
        }}>
          {categories.map((cat) => (
            <Link 
              key={cat.slug} 
              href={`/${cat.slug}`}
              className="glass"
              style={{ 
                textDecoration: 'none', 
                color: 'inherit',
                borderRadius: '24px',
                overflow: 'hidden',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                border: '1px solid rgba(255,255,255,0.1)',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.borderColor = 'var(--primary)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ 
                height: '200px', 
                background: cat.color,
                position: 'relative',
                overflow: 'hidden'
              }}>
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    mixBlendMode: 'overlay',
                    opacity: 0.6
                  }} 
                />
                <div style={{ 
                  position: 'absolute', 
                  bottom: '20px', 
                  left: '20px',
                  color: 'white',
                  textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                }}>
                  <h2 style={{ fontSize: '1.5rem', margin: 0 }}>{cat.name}</h2>
                </div>
              </div>
              <div style={{ padding: '25px' }}>
                <p style={{ opacity: 0.7, fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '20px' }}>
                  {cat.description}
                </p>
                <span style={{ 
                  color: 'var(--primary)', 
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  Explore Collection <span>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
