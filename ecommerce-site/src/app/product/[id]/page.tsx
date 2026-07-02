'use client';

import { use, useState, useEffect } from 'react';
import { products, Product } from '@/lib/products';
import { notFound, useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/ProductCard';
import ProductReviews from '@/components/reviews/ProductReviews';
import AIReviewSummary from '@/components/reviews/AIReviewSummary';
import RecentlyViewed from '@/components/RecentlyViewed';
import './ProductDetail.css';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [showAddedFeedback, setShowAddedFeedback] = useState(false);
  
  const localProduct = products.find(p => p.id === id);
  const [product, setProduct] = useState<Product | null>(localProduct || null);
  const [isLoading, setIsLoading] = useState(!localProduct);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product);
    router.push('/checkout');
  };

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    setShowAddedFeedback(true);
    setTimeout(() => {
      setShowAddedFeedback(false);
    }, 3000);
  };

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await fetch(`/api/products?id=${id}`);
        if (response.ok) {
          const data = await response.json();
          if (data.product) {
            setProduct(data.product);
          }
        }
      } catch (err) {
        console.error('Error fetching product:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  useEffect(() => {
    if (!product) return;
    const category = product.category;
    const currentId = product.id;
    async function loadRelated() {
      try {
        const response = await fetch(`/api/products?category=${category}`);
        if (response.ok) {
          const data = await response.json();
          if (data.products) {
            setRelatedProducts(data.products.filter((p: Product) => p.id !== currentId).slice(0, 4));
          }
        }
      } catch (err) {
        console.error('Error fetching related products:', err);
      }
    }
    loadRelated();
  }, [product]);

  useEffect(() => {
    if (!product) return;
    try {
      const stored = localStorage.getItem('dropship_recently_viewed');
      const ids: string[] = stored ? JSON.parse(stored) : [];
      const updated = [product.id, ...ids.filter(id => id !== product.id)].slice(0, 10);
      localStorage.setItem('dropship_recently_viewed', JSON.stringify(updated));
    } catch (err) {
      console.error('Recently viewed update error:', err);
    }
  }, [product]);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ width: '50px', height: '50px', border: '3px solid var(--primary-glow)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <p style={{ opacity: 0.7 }}>Scanning Inventory...</p>
        <style jsx>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!product) notFound();

  return (
    <div className="product-page animate-fade">
      {showAddedFeedback && (
        <div style={{
          position: 'fixed',
          top: '90px',
          right: '20px',
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          color: 'white',
          padding: '1rem 2rem',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)',
          zIndex: 10000,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontWeight: '600',
          border: '1px solid rgba(255,255,255,0.1)',
          animation: 'slideIn 0.3s ease-out'
        }}>
          <span>🛒</span> Item added to cart successfully!
          <style jsx>{`
            @keyframes slideIn {
              from { transform: translateX(100%); opacity: 0; }
              to { transform: translateX(0); opacity: 1; }
            }
          `}</style>
        </div>
      )}
      <div className="container">
        <div className="product-grid-detail">
          {/* Image Gallery */}
          <div className="image-section">
            <div className="main-image-cont glass-card">
              <img src={product.image} alt={product.name} className="main-image" />
              {product.stock < 10 && (
                <div className="urgency-badge">🔥 ONLY {product.stock} LEFT IN STOCK!</div>
              )}
            </div>
            
            <div className="guarantee-grid">
              <div className="guarantee-item">
                <span className="icon">🛡️</span>
                <p>1 Year Warranty</p>
              </div>
              <div className="guarantee-item">
                <span className="icon">🚚</span>
                <p>Free Shipping</p>
              </div>
              <div className="guarantee-item">
                <span className="icon">🔄</span>
                <p>7 Day Return</p>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="info-section">
            <nav className="breadcrumb">
              Home {'>'} {product.category.toUpperCase().replace('-', ' ')} {'>'} {product.name}
            </nav>
            
            <h1 className="detail-title">{product.name}</h1>
            
            <div className="detail-meta">
              <span className="stars">⭐⭐⭐⭐⭐</span>
              <span className="rating-val">{product.rating}</span>
              <span className="review-count">({product.reviews} Verified Reviews)</span>
            </div>

            <div className="detail-price-row">
              <span className="detail-price">₹{product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="detail-old-price">₹{product.originalPrice}</span>
                  <span className="discount-tag">
                    Save ₹{product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            <div className="stock-status">
              <span className="dot pulse"></span>
              In Stock - Ready to ship from Delhi
            </div>

            <p className="detail-desc">{product.description}</p>

            <div className="benefits-list">
              <h4>Why you&apos;ll love it:</h4>
              <ul>
                {product.benefits.map((benefit, i) => (
                  <li key={i}>✨ {benefit}</li>
                ))}
              </ul>
            </div>

            <div className="urgency-timer glass">
              <span className="timer-icon">⚡</span> 
              <span>Limited Time Offer: Get an extra 10% off with code <b>FIRST10</b></span>
            </div>

            <div className="purchase-actions">
              <button className="buy-now-btn" onClick={handleBuyNow}>BUY NOW - 1 CLICK CHECKOUT</button>
              <button className="add-cart-btn" onClick={handleAddToCart}>ADD TO CART</button>
            </div>
          </div>
        </div>

        <AIReviewSummary
          productId={product.id}
          productName={product.name}
        />

        <ProductReviews
          productId={product.id}
          initialRating={product.rating}
          initialReviewsCount={product.reviews}
          productName={product.name}
        />

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="related-section">
            <h2 className="section-title">Customers Also Viewed</h2>
            <div className="related-grid">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        <RecentlyViewed />
      </div>
    </div>
  );
}
