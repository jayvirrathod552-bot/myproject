'use client';

import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import './Cart.css';

export default function CartPage() {
  const { cart, removeFromCart, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-empty animate-fade">
        <h2>Your cart is empty</h2>
        <p>Looks like you haven&apos;t added any viral gadgets yet.</p>
        <Link href="/trending" className="buy-now-btn" style={{ maxWidth: '300px', textAlign: 'center', marginTop: '2rem' }}>
          Explore Trending Products
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page animate-fade">
      <div className="container">
        <h1>Shopping Cart</h1>
        
        <div className="cart-grid">
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item glass-card">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="item-price">₹{item.price} x {item.quantity}</p>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
              </div>
            ))}
            
            <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
          </div>

          <div className="cart-summary glass-card">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="summary-row">
              <span>Delivery</span>
              <span className="free">FREE</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{cartTotal}</span>
            </div>
            
            <Link href="/checkout" className="buy-now-btn" style={{ textAlign: 'center', display: 'block' }}>
              PROCEED TO CHECKOUT
            </Link>
            
            <div className="trust-badges" style={{ marginTop: '2rem' }}>
              <p>🛡️ Secure 256-bit SSL checkout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
