'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import './Orders.css';

interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface Order {
  _id: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
  shippingAddress: {
    fullName: string;
    phone: string;
    flatNo: string;
    area: string;
    city: string;
    pincode: string;
  };
}

export default function OrdersPage() {
  const { user } = useAuth();
  const { language } = useLanguage();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Translations
  const t = {
    en: {
      myOrders: '📦 Order Tracking Dashboard',
      orderPlaced: 'Order Placed',
      total: 'Total',
      paymentMethod: 'Payment Method',
      orderId: 'Order ID',
      paymentStatus: 'Payment Status',
      shippingStatus: 'Shipping Status',
      deliveryAddress: 'Delivery Address',
      phone: 'Phone',
      noOrders: 'No orders yet',
      noOrdersDesc: "You haven't placed any orders yet. Discover our premium AI-curated products!",
      startShopping: 'Start Shopping',
      shopMore: 'Shop More',
      backToHome: 'Back to Catalog',
      qty: 'Qty',
      statusOrdered: 'Ordered',
      statusProcessing: 'Processing',
      statusShipped: 'Shipped',
      statusDelivered: 'Delivered',
      statusCancelled: 'Cancelled',
      trackingDetails: 'Real-time Shipment Progress',
    },
    hi: {
      myOrders: '📦 ऑर्डर ट्रैकिंग डैशबोर्ड',
      orderPlaced: 'ऑर्डर की तारीख',
      total: 'कुल राशि',
      paymentMethod: 'भुगतान का प्रकार',
      orderId: 'ऑर्डर आईडी',
      paymentStatus: 'भुगतान की स्थिति',
      shippingStatus: 'शिपिंग की स्थिति',
      deliveryAddress: 'डिलिवरी का पता',
      phone: 'फ़ोन',
      noOrders: 'अभी तक कोई ऑर्डर नहीं',
      noOrdersDesc: 'आपने अभी तक कोई ऑर्डर नहीं दिया है। हमारे प्रीमियम AI-क्यूरेटेड प्रोडक्ट्स देखें!',
      startShopping: 'खरीदारी शुरू करें',
      shopMore: 'और खरीदारी करें',
      backToHome: 'कैटलॉग पर वापस जाएं',
      qty: 'मात्रा',
      statusOrdered: 'ऑर्डर किया गया',
      statusProcessing: 'प्रसंस्करण',
      statusShipped: 'भेजा गया (Shipped)',
      statusDelivered: 'पहुंच गया (Delivered)',
      statusCancelled: 'रद्द कर दिया गया',
      trackingDetails: 'रीयल-टाइम शिपमेंट प्रगति',
    }
  }[language === 'hi' ? 'hi' : 'en'];

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    async function fetchOrders() {
      try {
        const response = await fetch(`/api/orders?email=${user?.email}`);
        if (response.ok) {
          const data = await response.json();
          if (data.orders) {
            setOrders(data.orders);
          }
        }
      } catch (err) {
        console.error('Error fetching orders:', err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchOrders();
  }, [user, router]);

  if (!user) return null;

  // Helper to map orderStatus to progress percentage and active step
  const getProgressDetails = (status: string) => {
    const s = status.toLowerCase();
    if (s === 'pending') return { percent: '0%', step: 1 };
    if (s === 'processing') return { percent: '33%', step: 2 };
    if (s === 'shipped') return { percent: '66%', step: 3 };
    if (s === 'delivered') return { percent: '100%', step: 4 };
    return { percent: '0%', step: 0 }; // Cancelled or unknown
  };

  return (
    <div className="orders-page animate-fade">
      <div className="orders-container">
        
        {/* Title & Nav Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h1 className="orders-title" style={{ margin: 0 }}>
            {t.myOrders}
          </h1>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link href="/" className="btn-secondary" style={{ padding: '10px 20px', borderRadius: '8px', textDecoration: 'none' }}>
              {t.shopMore}
            </Link>
            <Link href="/profile" className="btn-primary" style={{ padding: '10px 20px', borderRadius: '8px', textDecoration: 'none' }}>
              👤 Profile
            </Link>
          </div>
        </div>

        {isLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '100px 0' }}>
            <div style={{ width: '50px', height: '50px', border: '3px solid var(--primary-glow)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-orders">
            <span className="empty-icon">🛍️</span>
            <h2 className="empty-title">{t.noOrders}</h2>
            <p className="empty-desc">{t.noOrdersDesc}</p>
            <Link href="/" className="btn-primary" style={{ display: 'inline-block', padding: '12px 30px', textDecoration: 'none' }}>
              {t.startShopping}
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {orders.map((order) => {
              const { percent, step } = getProgressDetails(order.orderStatus);
              const isCancelled = order.orderStatus.toLowerCase() === 'cancelled';

              return (
                <div key={order._id} className="order-card">
                  {/* Order Metadata Header */}
                  <div className="order-header">
                    <div className="order-meta-group">
                      <div className="meta-item">
                        <span>{t.orderPlaced}</span>
                        <strong>{new Date(order.createdAt).toLocaleDateString()}</strong>
                      </div>
                      <div className="meta-item">
                        <span>{t.total}</span>
                        <strong style={{ color: 'var(--primary)' }}>₹{order.totalAmount}</strong>
                      </div>
                      <div className="meta-item">
                        <span>{t.paymentMethod}</span>
                        <strong>{order.paymentMethod.toUpperCase()}</strong>
                      </div>
                    </div>
                    <div className="order-id">
                      <span>{t.orderId}</span>
                      <strong>#{order._id.substring(order._id.length - 12).toUpperCase()}</strong>
                    </div>
                  </div>

                  {/* Shipment Tracking Timeline */}
                  <div className="tracking-section">
                    <h4 style={{ margin: '0 0 1.5rem 0', fontSize: '1rem', fontWeight: 700, opacity: 0.8, letterSpacing: '0.5px' }}>
                      ⚡ {t.trackingDetails}
                    </h4>

                    {isCancelled ? (
                      <div style={{
                        padding: '1rem 2rem',
                        background: 'rgba(255, 69, 58, 0.1)',
                        border: '1px solid rgba(255, 69, 58, 0.3)',
                        color: '#ff453a',
                        borderRadius: '12px',
                        fontWeight: '700',
                        fontSize: '1rem',
                        textAlign: 'center'
                      }}>
                        🚨 {t.statusCancelled.toUpperCase()} - Your order has been cancelled.
                      </div>
                    ) : (
                      <div className="stepper-container">
                        <div className="stepper-line">
                          <div className="stepper-line-fill" style={{ width: percent }}></div>
                        </div>

                        {/* Step 1: Pending */}
                        <div className={`stepper-step ${step >= 1 ? (step === 1 ? 'active' : 'completed') : ''}`}>
                          <div className="step-bubble">
                            {step > 1 ? '✓' : '🛍️'}
                          </div>
                          <span className="step-label">{t.statusOrdered}</span>
                        </div>

                        {/* Step 2: Processing */}
                        <div className={`stepper-step ${step >= 2 ? (step === 2 ? 'active' : 'completed') : ''}`}>
                          <div className="step-bubble">
                            {step > 2 ? '✓' : '⚙️'}
                          </div>
                          <span className="step-label">{t.statusProcessing}</span>
                        </div>

                        {/* Step 3: Shipped */}
                        <div className={`stepper-step ${step >= 3 ? (step === 3 ? 'active' : 'completed') : ''}`}>
                          <div className="step-bubble">
                            {step > 3 ? '✓' : '🚚'}
                          </div>
                          <span className="step-label">{t.statusShipped}</span>
                        </div>

                        {/* Step 4: Delivered */}
                        <div className={`stepper-step ${step >= 4 ? 'completed' : ''}`}>
                          <div className="step-bubble">
                            {step >= 4 ? '✓' : '🏠'}
                          </div>
                          <span className="step-label">{t.statusDelivered}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Status Indicator Badges & Details */}
                  <div className="order-details-grid">
                    
                    {/* Items Purchased */}
                    <div className="items-list">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="item-row">
                          <div style={{ position: 'relative', width: '70px', height: '70px', borderRadius: '8px', overflow: 'hidden' }}>
                            <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
                          </div>
                          <div className="item-info">
                            <h5 className="item-name">{item.name}</h5>
                            <span className="item-meta">{t.qty}: {item.quantity}</span>
                          </div>
                          <div className="item-total">
                            ₹{item.price * item.quantity}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Delivery & Shipping Info */}
                    <div>
                      <div className="shipping-card">
                        <h5 className="shipping-title">{t.deliveryAddress}</h5>
                        <strong className="shipping-name">{order.shippingAddress.fullName}</strong>
                        <p className="shipping-address">
                          {order.shippingAddress.flatNo}, {order.shippingAddress.area}<br />
                          {order.shippingAddress.city} - {order.shippingAddress.pincode}
                        </p>
                        <p className="shipping-phone">{t.phone}: {order.shippingAddress.phone}</p>
                      </div>

                      {/* Small details / Payment details card */}
                      <div style={{
                        marginTop: '1rem',
                        padding: '1.2rem',
                        borderRadius: '16px',
                        background: 'rgba(255,255,255,0.01)',
                        border: '1px solid rgba(255,255,255,0.03)',
                        fontSize: '0.85rem'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <span style={{ opacity: 0.6 }}>{t.paymentStatus}:</span>
                          <strong style={{
                            color: order.paymentStatus === 'completed' ? '#30d158' : (order.paymentStatus === 'failed' ? '#ff453a' : '#ff9f0a')
                          }}>
                            {order.paymentStatus.toUpperCase()}
                          </strong>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span style={{ opacity: 0.6 }}>{t.shippingStatus}:</span>
                          <strong style={{ color: '#00d2ff' }}>
                            {order.orderStatus.toUpperCase()}
                          </strong>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
      
      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
