'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import './ProductCard.css';
import { motion } from 'framer-motion';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      className="product-card glass-card"
      whileHover={{ y: -8, scale: 1.01 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="product-image-cont">
        <Image 
          src={product.image} 
          alt={product.name} 
          fill 
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="product-image" 
        />
        {product.originalPrice && (
          <span className="badge">SAVE {Math.round((1 - product.price/product.originalPrice) * 100)}%</span>
        )}
      </div>
      
      <div className="product-info">
        <div className="product-meta">
          <span className="rating">⭐ {product.rating}</span>
          <span className="reviews">({product.reviews} reviews)</span>
        </div>
        
        <h3 className="product-title">{product.name}</h3>
        <p className="product-desc">{product.description.substring(0, 60)}...</p>
        
        <div className="product-price-row">
          <div className="price-cont">
            <span className="price">₹{product.price}</span>
            {product.originalPrice && (
              <span className="old-price">₹{product.originalPrice}</span>
            )}
          </div>
          <button className="buy-btn" onClick={() => addToCart(product)}>Add +</button>
        </div>

        <Link href={`/product/${product.id}`} className="view-link">
          View Details →
        </Link>
      </div>
    </motion.div>
  );
}
