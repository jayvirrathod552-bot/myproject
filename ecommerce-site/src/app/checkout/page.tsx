'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import './Checkout.css';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod' | 'upi'>('razorpay');
  const [upiTransactionId, setUpiTransactionId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Coupon States
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);
  const [validatingCoupon, setValidatingCoupon] = useState(false);

  // Address Fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [flatNo, setFlatNo] = useState('');
  const [area, setArea] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  const finalAmount = Math.max(0, cartTotal - discountAmount);

  const merchantUpiId = process.env.NEXT_PUBLIC_UPI_ID || 'jayvir@ybl';
  const merchantUpiName = process.env.NEXT_PUBLIC_UPI_NAME || 'Jayvir Rathod';
  const upiUri = `upi://pay?pa=${merchantUpiId}&pn=${encodeURIComponent(merchantUpiName)}&am=${finalAmount}&cu=INR&tn=DropshipOrder`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;

  if (!user) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Please Login to Checkout</h2>
        <p style={{ opacity: 0.8, marginBottom: '2rem' }}>You must be logged in to securely place orders.</p>
        <button className="buy-now-btn" style={{ maxWidth: '200px', margin: '0 auto' }} onClick={() => router.push('/login')}>Go to Login</button>
      </div>
    );
  }

  if (cart.length === 0) {
    return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Cart is empty</div>;
  }

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleValidation = () => {
    if (!fullName || !phone || !flatNo || !area || !city || !pincode) {
      setError('Please fill in all shipping details');
      return false;
    }
    if (phone.length < 10) {
      setError('Please enter a valid phone number');
      return false;
    }
    setError(null);
    return true;
  };

  const handleOrderSubmission = async () => {
    if (!handleValidation()) return;
    setIsLoading(true);

    try {
      const orderPayload = {
        amount: finalAmount,
        userEmail: user.email,
        appliedCoupon,
        discountAmount,
        items: cart.map(i => ({
          productId: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          image: i.image
        })),
        shippingAddress: {
          fullName,
          phone,
          flatNo,
          area,
          city,
          pincode
        },
        paymentMethod,
        upiTransactionId: paymentMethod === 'upi' ? upiTransactionId : undefined
      };

      // Validation for UPI Transaction ID (UTR)
      if (paymentMethod === 'upi' && !upiTransactionId) {
        throw new Error('Please enter the 12-digit UPI Ref / UTR number for payment verification');
      }
      if (paymentMethod === 'upi' && upiTransactionId.length < 12) {
        throw new Error('Please enter a valid 12-digit UPI UTR / Reference number');
      }

      const response = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Order creation failed');
      }

      // If COD, complete immediately
      if (paymentMethod === 'cod') {
        clearCart();
        alert('Order Placed Successfully via Cash on Delivery!');
        router.push('/orders');
        return;
      }

      // If UPI, complete immediately and show custom success message
      if (paymentMethod === 'upi') {
        clearCart();
        alert('UPI Order Submitted successfully! Your payment is pending verification.');
        router.push('/orders');
        return;
      }

      // If Razorpay, trigger Razorpay popup
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error('Razorpay SDK failed to load. Please check your network.');
      }

      interface RazorpayResponse {
        razorpay_payment_id: string;
        razorpay_order_id: string;
        razorpay_signature: string;
      }

      interface RazorpayFailedResponse {
        error: {
          description: string;
        };
      }

      const options = {
        key: data.keyId,
        amount: data.razorpayOrder.amount,
        currency: 'INR',
        name: 'DROPSHIP INC.',
        description: 'Cinematic AI Storefront Payment',
        order_id: data.razorpayOrder.id,
        handler: async (res: RazorpayResponse) => {
          try {
            // Verify payment
            const verifyRes = await fetch('/api/payment/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpayPaymentId: res.razorpay_payment_id,
                razorpayOrderId: res.razorpay_order_id,
                razorpaySignature: res.razorpay_signature,
                orderId: data.orderId
              })
            });

            const verifyData = await verifyRes.json();

            if (verifyRes.ok && verifyData.success) {
              clearCart();
              alert('Payment Successful! Your order has been placed.');
              router.push('/orders');
            } else {
              alert('Payment verification failed! Please contact support.');
            }
          } catch (err) {
            console.error('Verify error:', err);
            alert('Error verifying payment.');
          }
        },
        prefill: {
          name: fullName,
          email: user.email,
          contact: phone
        },
        theme: {
          color: '#00d2ff'
        }
      };

      const rzp = new (window as unknown as { Razorpay: new (options: unknown) => { on: (event: string, callback: (response: RazorpayFailedResponse) => void) => void; open: () => void } }).Razorpay(options);
      rzp.on('payment.failed', function (response: RazorpayFailedResponse){
        alert('Payment Failed! ' + response.error.description);
      });
      rzp.open();

    } catch (err: unknown) {
      console.error(err);
      const errMsg = err instanceof Error ? err.message : String(err);
      setError(errMsg || 'An error occurred during order submission.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setValidatingCoupon(true);
    setCouponError(null);
    setCouponSuccess(null);
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ couponCode: couponCode.trim(), cartTotal }),
      });
      const data = await res.json();
      if (data.valid) {
        setAppliedCoupon(data.couponCode);
        setDiscountAmount(data.discountAmount);
        setCouponSuccess(data.message);
      } else {
        setCouponError(data.message);
        setAppliedCoupon('');
        setDiscountAmount(0);
      }
    } catch (err) {
      console.error('Coupon validation error:', err);
      setCouponError('Network error validating coupon code.');
    } finally {
      setValidatingCoupon(false);
    }
  };

  return (
    <div className="checkout-page animate-fade">
      <div className="container">
        <h1>Secure Checkout</h1>
        
        <div className="checkout-grid">
          <div className="checkout-form glass-card">
            <div className="checkout-steps">
              <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Shipping</div>
              <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Payment</div>
            </div>

            {error && <div style={{ color: '#ff453a', padding: '10px', background: 'rgba(255, 69, 58, 0.1)', borderRadius: '6px', marginBottom: '1.5rem', fontSize: '0.9rem' }}>{error}</div>}

            {step === 1 ? (
              <div className="shipping-form">
                <h3>Shipping Address</h3>
                <div className="form-group">
                  <input type="text" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
                <div className="form-group">
                  <input type="text" placeholder="Mobile Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div className="form-group">
                  <input type="text" placeholder="Flat No. / House Name" value={flatNo} onChange={(e) => setFlatNo(e.target.value)} />
                </div>
                <div className="form-group">
                  <input type="text" placeholder="Area / Street" value={area} onChange={(e) => setArea(e.target.value)} />
                </div>
                <div className="form-row" style={{ display: 'flex', gap: '1rem' }}>
                  <input type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
                  <input type="text" placeholder="Pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} />
                </div>
                
                <button className="buy-now-btn" onClick={() => { if (handleValidation()) setStep(2); }}>CONTINUE TO PAYMENT</button>
              </div>
            ) : (
              <div className="payment-form">
                <h3>Select Payment Method</h3>
                <div className="payment-options">
                  <div className="option glass" style={{ padding: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}>
                    <input type="radio" name="pay" id="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} />
                    <label htmlFor="upi" style={{ cursor: 'pointer', fontWeight: 600 }}>⚡ Direct UPI QR Scanner (GPay / PhonePe / Paytm)</label>
                  </div>
                  <div className="option glass" style={{ padding: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}>
                    <input type="radio" name="pay" id="razorpay" checked={paymentMethod === 'razorpay'} onChange={() => setPaymentMethod('razorpay')} />
                    <label htmlFor="razorpay" style={{ cursor: 'pointer' }}>UPI / Card / Netbanking (via Razorpay)</label>
                  </div>
                  <div className="option glass" style={{ padding: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}>
                    <input type="radio" name="pay" id="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                    <label htmlFor="cod" style={{ cursor: 'pointer' }}>Cash on Delivery (COD)</label>
                  </div>
                </div>

                {paymentMethod === 'upi' && (
                  <div className="upi-payment-box glass-card" style={{ padding: '1.5rem', marginTop: '1.5rem', border: '1px solid var(--primary)', borderRadius: '12px', textAlign: 'center', background: 'rgba(0, 210, 255, 0.03)' }}>
                    <div style={{ background: '#0e1118', padding: '8px', borderRadius: '16px', display: 'inline-block', marginBottom: '1.2rem', border: '1px solid rgba(0, 210, 255, 0.3)', boxShadow: '0 8px 32px rgba(0,210,255,0.15)' }}>
                      <img src={qrCodeUrl} alt="UPI QR Code" style={{ display: 'block', width: '240px', borderRadius: '10px' }} />
                    </div>

                    <div className="form-group" style={{ textAlign: 'left', marginTop: '1rem' }}>
                      <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 600 }}>UPI Transaction ID / UTR Number (12 Digits) *</label>
                      <input 
                        type="text" 
                        placeholder="Enter 12-digit UTR/Ref No. after payment" 
                        maxLength={12} 
                        value={upiTransactionId} 
                        onChange={(e) => setUpiTransactionId(e.target.value.replace(/[^0-9]/g, ''))} 
                        style={{ border: '1px solid var(--primary)' }}
                      />
                      <span style={{ fontSize: '0.75rem', opacity: 0.6, marginTop: '4px', display: 'block' }}>Please enter the exact 12-digit UTR number from your payment app screenshot.</span>
                    </div>
                  </div>
                )}

                <div className="trust-badges" style={{ margin: '2rem 0', opacity: 0.8 }}>
                  <p>🔒 Your payment is 100% secure.</p>
                </div>

                <button className="buy-now-btn" disabled={isLoading} onClick={handleOrderSubmission}>
                  {isLoading ? 'PROCESSING...' : `COMPLETE ORDER - ₹${finalAmount}`}
                </button>
                <button className="back-link" style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', marginTop: '1rem', display: 'block' }} onClick={() => setStep(1)}>
                  ← Back to Shipping
                </button>
              </div>
            )}
          </div>

          <div className="order-summary-sidebar glass-card">
            <h3>Your Order</h3>
            <div className="mini-items" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {cart.map(item => (
                <div key={item.id} className="mini-item" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', opacity: 0.9 }}>
                  <span>{item.name} x {item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            {/* Promo Coupon Card */}
            <div className="coupon-widget" style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '1.5rem' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.5rem', opacity: 0.8, color: 'var(--primary)' }}>🏷️ Apply Promo Code</p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input 
                  type="text" 
                  placeholder="e.g. JAYVIR20" 
                  value={couponCode} 
                  onChange={(e) => setCouponCode(e.target.value)} 
                  style={{ flexGrow: 1, padding: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--foreground)', outline: 'none' }}
                />
                <button 
                  onClick={handleApplyCoupon}
                  disabled={validatingCoupon || !couponCode}
                  style={{ padding: '0.5rem 1rem', background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-glow) 100%)', border: 'none', borderRadius: '6px', color: 'white', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' }}
                >
                  {validatingCoupon ? '...' : 'APPLY'}
                </button>
              </div>
              {couponError && <p style={{ color: '#ff453a', fontSize: '0.75rem', marginTop: '0.5rem' }}>❌ {couponError}</p>}
              {couponSuccess && <p style={{ color: '#10b981', fontSize: '0.75rem', marginTop: '0.5rem', fontWeight: 600 }}>✅ {couponSuccess}</p>}
            </div>

            <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '1rem 0' }} />

            {discountAmount > 0 ? (
              <>
                <div className="summary-row" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', opacity: 0.8, marginBottom: '0.5rem' }}>
                  <span>Cart Subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>
                <div className="summary-row" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#10b981', marginBottom: '0.5rem', fontWeight: 600 }}>
                  <span>Discount ({appliedCoupon})</span>
                  <span>-₹{discountAmount}</span>
                </div>
                <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '1rem 0' }} />
              </>
            ) : null}

            <div className="summary-row total" style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.1rem' }}>
              <span>Payable Amount</span>
              <span style={{ color: 'var(--primary)' }}>₹{finalAmount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
