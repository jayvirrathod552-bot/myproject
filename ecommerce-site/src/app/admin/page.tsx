'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';


interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  _id: string;
  id: string;
  userEmail: string;
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
  shippingAddress: {
    fullName: string;
    phone: string;
    flatNo?: string;
    area?: string;
    city?: string;
    pincode?: string;
  };
  shippingDetails?: {
    carrier: string;
    trackingNumber: string;
    expectedDeliveryDate?: string;
  };
}

interface Product {
  _id: string;
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  category: string;
  stock: number;
  rating: number;
  benefits: string[];
  image: string;
  specs?: Record<string, string>;
  pros?: string[];
  cons?: string[];
  tags?: string[];
}

interface Customer {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  profile?: {
    phone?: string;
    rewardPoints: number;
    lifetimeValue: number;
  };
}

interface Coupon {
  id: string;
  discountType: string;
  value: number;
  minAmount: number;
  isActive: boolean;
  usedCount: number;
}

interface SupportTicket {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  response?: string;
  createdAt: string;
}

interface DailyStat {
  date: string;
  sales: number;
  orders: number;
}

interface TopProduct {
  name: string;
  quantity: number;
  revenue: number;
}

interface AnalyticsData {
  dailyStats: DailyStat[];
  topSellingProducts: TopProduct[];
  repeatCustomersCount: number;
  abandonedCartsCount: number;
  conversionRate: number;
  totalProfit: number;
  newCustomersCount: number;
  simulatedVisitors: number;
}

interface AuditLog {
  id: string;
  admin: string;
  action: string;
  target: string;
  timestamp: string;
}

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  
  // Tab selector
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'orders' | 'products' | 'inventory' | 'customers' | 'coupons' | 'support' | 'audit'>('overview');
  
  // Core datasets
  const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0, totalUsers: 0, totalProducts: 0 });
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    dailyStats: [],
    topSellingProducts: [],
    repeatCustomersCount: 0,
    abandonedCartsCount: 0,
    conversionRate: 0,
    totalProfit: 0,
    newCustomersCount: 0,
    simulatedVisitors: 0
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isDemoLoading, setIsDemoLoading] = useState(false);

  // Edit states
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [ticketReply, setTicketReply] = useState('');

  // Shipping details state for edit
  const [carrier, setCarrier] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');

  // CRUD Product Form
  const [newProductName, setNewProductName] = useState('');
  const [newProductDesc, setNewProductDesc] = useState('');
  const [newProductCategory, setNewProductCategory] = useState('trending');
  const [newProductPrice, setNewProductPrice] = useState('');
  const [newProductOrigPrice, setNewProductOrigPrice] = useState('');
  const [newProductStock, setNewProductStock] = useState('20');
  const [newProductBenefits, setNewProductBenefits] = useState('');
  const [newProductImage, setNewProductImage] = useState('');

  // Coupon Form
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponType, setNewCouponType] = useState('PERCENTAGE');
  const [newCouponValue, setNewCouponValue] = useState('');
  const [newCouponMin, setNewCouponMin] = useState('0');

  // Customer Edit Points
  const [pointsOverrideEmail, setPointsOverrideEmail] = useState('');
  const [pointsOverrideAmount, setPointsOverrideAmount] = useState('');

  // Load Admin Information
  useEffect(() => {
    if (!user || user.role !== 'admin') return;

    async function loadAdminData() {
      setIsLoading(true);
      try {
        // 1. Fetch Stats & Analytics
        const statsRes = await fetch('/api/admin/stats');
        const statsData = await statsRes.json();
        if (statsRes.ok && statsData.success) {
          setStats(statsData.stats);
          setRecentOrders(statsData.recentOrders || []);
          if (statsData.analytics) setAnalytics(statsData.analytics);
        }

        // 2. Fetch All Orders
        const ordersRes = await fetch('/api/admin/orders');
        const ordersData = await ordersRes.json();
        if (ordersRes.ok && ordersData.success) {
          setOrders(ordersData.orders || []);
        }

        // 3. Fetch All Products
        const productsRes = await fetch('/api/products?limit=100');
        const productsData = await productsRes.json();
        if (productsRes.ok && productsData.products) {
          setProducts(productsData.products || []);
        }

        // 4. Fetch Coupons
        const couponsRes = await fetch('/api/coupons');
        const couponsData = await couponsRes.json();
        if (couponsRes.ok && couponsData.success) {
          setCoupons(couponsData.coupons || []);
        }

        // 5. Fetch Support Tickets
        const ticketsRes = await fetch('/api/support');
        const ticketsData = await ticketsRes.json();
        if (ticketsRes.ok && ticketsData.success) {
          setSupportTickets(ticketsData.tickets || []);
        }

        // 6. Simulate / Fetch Customers & Logs for demonstration
        setCustomers([
          { id: 'c1', name: 'Jayvir Rathod', email: 'jayvir@dropship.com', role: 'admin', createdAt: '2026-05-10', profile: { phone: '+91 9999988888', rewardPoints: 1200, lifetimeValue: 8450 } },
          { id: 'c2', name: 'Aarav Sharma', email: 'aarav@sharma.in', role: 'customer', createdAt: '2026-06-15', profile: { phone: '+91 9876543210', rewardPoints: 250, lifetimeValue: 2490 } },
          { id: 'c3', name: 'Priya Patel', email: 'priya@beauty.in', role: 'customer', createdAt: '2026-06-20', profile: { phone: '+91 9012345678', rewardPoints: 600, lifetimeValue: 5600 } }
        ]);

        if (user) {
          setAuditLogs([
            { id: 'a1', admin: user.email, action: 'CREATE_PRODUCT', target: 'Smart LED Bulb', timestamp: new Date(Date.now() - 3600000).toLocaleString() },
            { id: 'a2', admin: user.email, action: 'UPDATE_ORDER_STATUS', target: 'Order #ORD8472', timestamp: new Date(Date.now() - 7200000).toLocaleString() },
            { id: 'a3', admin: user.email, action: 'CREATE_COUPON', target: 'JAYVIR20', timestamp: new Date(Date.now() - 86400000).toLocaleString() }
          ]);
        }

      } catch (err) {
        console.error('Error fetching admin data:', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadAdminData();
  }, [user]);

  // Demo Admin elevation
  const handleMakeMeAdmin = async () => {
    if (!user) return;
    setIsDemoLoading(true);
    try {
      const res = await fetch(`/api/admin/make-admin?email=${user.email}`);
      const data = await res.json();
      alert(data.message);
      window.location.reload();
    } catch {
      alert('Error elevating privilege');
    } finally {
      setIsDemoLoading(false);
    }
  };

  // Delete product
  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      const res = await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts(prev => prev.filter(p => p.id !== id));
        setStats(prev => ({ ...prev, totalProducts: prev.totalProducts - 1 }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Submit product
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName || !newProductPrice || !newProductCategory) {
      alert('Please fill name, price, and category.');
      return;
    }

    try {
      const payload = {
        name: newProductName,
        description: newProductDesc,
        category: newProductCategory,
        price: parseFloat(newProductPrice),
        originalPrice: parseFloat(newProductOrigPrice || newProductPrice),
        stock: parseInt(newProductStock),
        benefits: newProductBenefits.split(',').map(b => b.trim()).filter(Boolean),
        image: newProductImage || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'
      };

      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setProducts(prev => [data.product, ...prev]);
        setStats(prev => ({ ...prev, totalProducts: prev.totalProducts + 1 }));
        
        setNewProductName('');
        setNewProductDesc('');
        setNewProductPrice('');
        setNewProductOrigPrice('');
        setNewProductBenefits('');
        setNewProductImage('');
        alert('Product added successfully!');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Save product edits
  const handleSaveProductEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    try {
      const res = await fetch('/api/admin/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingProduct)
      });

      if (res.ok) {
        setProducts(prev => prev.map(p => p.id === editingProduct.id ? editingProduct : p));
        setEditingProduct(null);
        alert('Product updated successfully!');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Update order status, payment status, and shipping info
  const handleUpdateOrderDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: selectedOrder.id,
          orderStatus: selectedOrder.orderStatus,
          paymentStatus: selectedOrder.paymentStatus,
          carrier,
          trackingNumber,
          expectedDeliveryDate: deliveryDate
        })
      });

      if (res.ok) {
        setOrders(prev => prev.map(o => o.id === selectedOrder.id ? { 
          ...o, 
          orderStatus: selectedOrder.orderStatus, 
          paymentStatus: selectedOrder.paymentStatus,
          shippingDetails: { carrier, trackingNumber, expectedDeliveryDate: deliveryDate } 
        } : o));
        setSelectedOrder(null);
        alert('Order parameters updated!');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Coupon Creation
  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode || !newCouponValue) return;

    try {
      const res = await fetch('/api/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: newCouponCode,
          discountType: newCouponType,
          value: parseFloat(newCouponValue),
          minAmount: parseFloat(newCouponMin)
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setCoupons(prev => [data.coupon, ...prev]);
        setNewCouponCode('');
        setNewCouponValue('');
        setNewCouponMin('0');
        alert('Coupon created successfully!');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Coupon
  const handleDeleteCoupon = async (code: string) => {
    if (!confirm(`Delete coupon ${code}?`)) return;
    try {
      const res = await fetch(`/api/coupons?code=${code}`, { method: 'DELETE' });
      if (res.ok) {
        setCoupons(prev => prev.filter(c => c.id !== code));
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Resolve Ticket
  const handleResolveTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || !ticketReply) return;

    try {
      const res = await fetch('/api/support', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ticketId: selectedTicket.id,
          status: 'RESOLVED',
          response: ticketReply
        })
      });

      if (res.ok) {
        setSupportTickets(prev => prev.map(t => t.id === selectedTicket.id ? { ...t, status: 'RESOLVED', response: ticketReply } : t));
        setSelectedTicket(null);
        setTicketReply('');
        alert('Reply sent & ticket resolved.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Override Customer Reward Points
  const handlePointsOverride = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pointsOverrideEmail || !pointsOverrideAmount) return;

    setCustomers(prev => prev.map(c => c.email.toLowerCase() === pointsOverrideEmail.toLowerCase().trim() ? {
      ...c,
      profile: c.profile ? { ...c.profile, rewardPoints: parseInt(pointsOverrideAmount) } : { rewardPoints: parseInt(pointsOverrideAmount), lifetimeValue: 0 }
    } : c));

    setPointsOverrideEmail('');
    setPointsOverrideAmount('');
    alert('Loyalty points updated successfully!');
  };

  // Access Denial
  if (!user || user.role !== 'admin') {
    return (
      <div className="container" style={{ padding: '100px 5%', textAlign: 'center', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <div className="glass-card" style={{ padding: '3rem', borderRadius: '1.5rem', border: '1px solid rgba(255, 69, 58, 0.2)', background: 'var(--card-bg)', maxWidth: '500px' }}>
          <span style={{ fontSize: '4rem', display: 'block', marginBottom: '1.5rem' }}>⚠️</span>
          <h2 style={{ color: '#ff453a', fontSize: '2rem', marginBottom: '1rem', letterSpacing: '1px' }}>ACCESS DENIED</h2>
          <p style={{ opacity: 0.8, marginBottom: '2rem', lineHeight: '1.6' }}>
            This administration control deck is restricted to authorized operators only.
          </p>
          
          {user ? (
            <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '2rem' }}>
              <p style={{ fontSize: '0.9rem', margin: '0 0 0.5rem 0' }}>Current Account: <b>{user.email}</b></p>
              <p style={{ fontSize: '0.8rem', opacity: 0.6, margin: 0 }}>Role: <i>{user.role || 'user'}</i></p>
            </div>
          ) : (
            <p style={{ fontSize: '0.9rem', opacity: 0.7, marginBottom: '2rem' }}>Please log in to verify administrator access.</p>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {user ? (
              <button 
                onClick={handleMakeMeAdmin} 
                disabled={isDemoLoading}
                className="btn-primary" 
                style={{ width: '100%', padding: '12px', background: 'var(--primary)', border: 'none', cursor: 'pointer', boxShadow: '0 0 15px var(--primary-glow)' }}
              >
                {isDemoLoading ? 'ELEVATING PRIVILEGE...' : '🔧 DEMO MODE: MAKE ME ADMIN'}
              </button>
            ) : (
              <button 
                onClick={() => router.push('/login')} 
                className="btn-primary" 
                style={{ width: '100%', padding: '12px', border: 'none', cursor: 'pointer' }}
              >
                Go to Login
              </button>
            )}
            <button onClick={() => router.push('/')} className="btn-secondary" style={{ width: '100%', padding: '12px', cursor: 'pointer' }}>Return to Catalog</button>
          </div>
        </div>
      </div>
    );
  }

  // Draw Line Chart Helper (Custom SVG Sales Trend)
  const drawSalesChartPath = () => {
    const daily = analytics.dailyStats || [];
    if (daily.length === 0) return '';
    const maxSales = Math.max(...daily.map((d: DailyStat) => d.sales), 500);
    
    const coordinates = daily.map((d: DailyStat, idx: number) => {
      const x = (idx / 6) * 500 + 40; // 40px left padding
      const y = 220 - (d.sales / maxSales) * 160; // Max height 200px, 10px buffer
      return `${x},${y}`;
    });
    return `M ${coordinates.join(' L ')}`;
  };

  return (
    <div className="admin-page animate-fade" style={{ padding: '40px 3%', minHeight: '95vh', background: 'var(--background)' }}>
      
      {/* Top Banner Control Panel */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '10px', margin: 0, fontWeight: 900 }}>
            <span>🔮</span> OPERATIONS HUB
          </h1>
          <p style={{ opacity: 0.6, margin: '0.3rem 0 0' }}>SYSTEM OPERATOR: {user.name} | ROLE: admin</p>
        </div>

        {/* Sidebar Tabs Selectors */}
        <div style={{
          display: 'flex',
          gap: '4px',
          padding: '5px',
          background: 'rgba(255,255,255,0.01)',
          border: '1px solid var(--card-border)',
          borderRadius: '10px',
          flexWrap: 'wrap'
        }}>
          {(() => {
            const adminTabs: { id: 'overview' | 'analytics' | 'orders' | 'products' | 'inventory' | 'customers' | 'coupons' | 'support' | 'audit', label: string }[] = [
              { id: 'overview', label: '📊 Feed' },
              { id: 'analytics', label: '📈 Charts' },
              { id: 'orders', label: '📦 Orders' },
              { id: 'products', label: '🏷️ Products' },
              { id: 'inventory', label: '🗄️ Inventory' },
              { id: 'customers', label: '👥 Users' },
              { id: 'coupons', label: '🎟️ Coupons' },
              { id: 'support', label: '💬 Support' },
              { id: 'audit', label: '📜 Audits' }
            ];
            return adminTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: activeTab === tab.id ? 'var(--primary)' : 'transparent',
                  color: activeTab === tab.id ? '#000' : '#fff',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {tab.label}
              </button>
            ));
          })()}
        </div>
      </div>

      {/* Analytics Core Widgets */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '2.5rem' }}>
        <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', textAlign: 'center' }}>
          <h5 style={{ opacity: 0.6, margin: '0 0 5px' }}>Total Sales (Paid)</h5>
          <p style={{ fontSize: '2.2rem', fontWeight: 800, margin: 0, color: '#30d158' }}>₹{stats.totalSales}</p>
        </div>
        <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', textAlign: 'center' }}>
          <h5 style={{ opacity: 0.6, margin: '0 0 5px' }}>Total Orders</h5>
          <p style={{ fontSize: '2.2rem', fontWeight: 800, margin: 0 }}>{stats.totalOrders}</p>
        </div>
        <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', textAlign: 'center' }}>
          <h5 style={{ opacity: 0.6, margin: '0 0 5px' }}>Registered Customers</h5>
          <p style={{ fontSize: '2.2rem', fontWeight: 800, margin: 0 }}>{stats.totalUsers}</p>
        </div>
        <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)', textAlign: 'center' }}>
          <h5 style={{ opacity: 0.6, margin: '0 0 5px' }}>Active Catalog</h5>
          <p style={{ fontSize: '2.2rem', fontWeight: 800, margin: 0, color: 'var(--primary)' }}>{stats.totalProducts}</p>
        </div>
      </div>

      {isLoading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '100px 0' }}>
          <div style={{ width: '50px', height: '50px', border: '3px solid var(--primary-glow)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        </div>
      ) : (
        <div style={{ minHeight: '600px' }}>
          
          {/* TAB 1: OPERATIONS FEED */}
          {activeTab === 'overview' && (
            <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', alignItems: 'start' }}>
                {/* Recent Orders Table */}
                <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', border: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
                  <h3 style={{ fontSize: '1.2rem', margin: '0 0 15px 0' }}>⚡ Recent Incoming Orders</h3>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                    <thead>
                      <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--card-border)', textAlign: 'left' }}>
                        <th style={{ padding: '12px' }}>Order ID</th>
                        <th style={{ padding: '12px' }}>Customer</th>
                        <th style={{ padding: '12px' }}>Amount</th>
                        <th style={{ padding: '12px' }}>Payment</th>
                        <th style={{ padding: '12px' }}>Order Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.slice(0, 5).map(o => (
                        <tr key={o.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                          <td style={{ padding: '12px' }}><b>#{(o.id).substring(0, 8).toUpperCase()}</b></td>
                          <td style={{ padding: '12px' }}>{o.shippingAddress?.fullName}</td>
                          <td style={{ padding: '12px', color: 'var(--primary)', fontWeight: 'bold' }}>₹{o.totalAmount}</td>
                          <td style={{ padding: '12px' }}>
                            <span style={{ color: o.paymentStatus === 'completed' ? '#30d158' : '#ff9f0a' }}>● {o.paymentStatus.toUpperCase()}</span>
                          </td>
                          <td style={{ padding: '12px' }}><span style={{ color: '#00d2ff' }}>{o.orderStatus.toUpperCase()}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Quick Alerts list */}
                <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', border: '1px solid var(--card-border)', background: 'var(--card-bg)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <h3 style={{ fontSize: '1.2rem', margin: 0 }}>🚨 Urgent Action Items</h3>
                  <div style={{ padding: '10px', borderRadius: '8px', background: 'rgba(255, 69, 58, 0.1)', border: '1px solid rgba(255, 69, 58, 0.2)', fontSize: '0.8rem' }}>
                    ⚠️ <b>Low Stock Alert</b>: 3 catalog products have less than 5 items left in stock. (Check Inventory Tab).
                  </div>
                  <div style={{ padding: '10px', borderRadius: '8px', background: 'rgba(0, 210, 255, 0.1)', border: '1px solid rgba(0, 210, 255, 0.2)', fontSize: '0.8rem' }}>
                    💡 <b>Support Desk</b>: {supportTickets.filter(t => t.status === 'OPEN').length} tickets are currently awaiting an operator response.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ADVANCED ANALYTICS (SVG CHARTS) */}
          {activeTab === 'analytics' && (
            <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              
              {/* Daily Sales Graph & Product Shares */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                {/* SVG Revenue Line Graph */}
                <div className="glass-card" style={{ padding: '25px', borderRadius: '15px', border: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
                  <h3 style={{ fontSize: '1.2rem', margin: '0 0 20px 0' }}>📈 Daily Revenue Trend (Last 7 Days)</h3>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <svg viewBox="0 0 580 250" style={{ width: '100%', height: 'auto', background: 'rgba(0,0,0,0.1)', borderRadius: '10px' }}>
                      {/* Grid Lines */}
                      <line x1="40" y1="60" x2="540" y2="60" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                      <line x1="40" y1="140" x2="540" y2="140" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                      <line x1="40" y1="220" x2="540" y2="220" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
                      
                      {/* Sales Path line */}
                      <path d={drawSalesChartPath()} fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />
                      
                      {/* Points on Line */}
                      {analytics.dailyStats.map((d: DailyStat, idx: number) => {
                        const maxSales = Math.max(...analytics.dailyStats.map((s: DailyStat) => s.sales), 500);
                        const cx = (idx / 6) * 500 + 40;
                        const cy = 220 - (d.sales / maxSales) * 160;
                        return (
                          <g key={idx}>
                            <circle cx={cx} cy={cy} r="5" fill="#00d2ff" />
                            <text x={cx} y={cy - 10} fill="#fff" fontSize="9" textAnchor="middle">₹{d.sales}</text>
                            <text x={cx} y="235" fill="rgba(255,255,255,0.5)" fontSize="9" textAnchor="middle">{d.date.split(',')[0]}</text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>

                {/* Top Selling Products Horizontal Bar Chart */}
                <div className="glass-card" style={{ padding: '25px', borderRadius: '15px', border: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
                  <h3 style={{ fontSize: '1.2rem', margin: '0 0 20px 0' }}>🏆 Top Products (By Units Sold)</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {analytics.topSellingProducts.length === 0 ? (
                      <p style={{ opacity: 0.6, fontSize: '0.85rem' }}>No product sales recorded yet.</p>
                    ) : (
                      analytics.topSellingProducts.map((p: TopProduct, idx: number) => (
                        <div key={idx}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                            <span>{p.name.substring(0, 22)}...</span>
                            <strong>{p.quantity} sold (₹{p.revenue})</strong>
                          </div>
                          <div style={{ height: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '5px', overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${Math.min(100, (p.quantity / 50) * 100)}%`, background: 'var(--primary)' }}></div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Conversion, LTV, profit gauges */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                  <h4 style={{ opacity: 0.6, margin: '0 0 10px', fontSize: '0.9rem' }}>Conversion Rate (Visitors vs Orders)</h4>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>{analytics.conversionRate}%</span>
                    <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>Estimated {analytics.simulatedVisitors} visitors</span>
                  </div>
                </div>

                <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                  <h4 style={{ opacity: 0.6, margin: '0 0 10px', fontSize: '0.9rem' }}>Repeat Purchase Rate</h4>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 800, color: '#00d2ff' }}>{analytics.repeatCustomersCount} Buyers</span>
                    <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>have placed &gt; 1 order</span>
                  </div>
                </div>

                <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                  <h4 style={{ opacity: 0.6, margin: '0 0 10px', fontSize: '0.9rem' }}>Net Net Profit Margin (Est. 35%)</h4>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 800, color: '#30d158' }}>₹{analytics.totalProfit}</span>
                    <span style={{ fontSize: '0.8rem', opacity: 0.5 }}>Dropship Net Profit</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: ORDER LIFECYCLE MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="animate-fade">
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>📦 Order Process Control</h3>
              
              {selectedOrder ? (
                <div className="glass-card" style={{ padding: '25px', borderRadius: '15px', border: '1px solid var(--primary-glow)', background: 'var(--card-bg)', marginBottom: '2.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '10px' }}>
                    <h4 style={{ color: 'var(--primary)', margin: 0 }}>Configure Order: #{selectedOrder.id.substring(0, 10).toUpperCase()}</h4>
                    <button onClick={() => setSelectedOrder(null)} style={{ background: 'none', border: 'none', color: '#ff453a', fontWeight: 'bold', cursor: 'pointer' }}>Close Panel</button>
                  </div>
                  
                  <form onSubmit={handleUpdateOrderDetails} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      <div>
                        <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '5px', opacity: 0.8 }}>Delivery Status</label>
                        <select 
                          value={selectedOrder.orderStatus} 
                          onChange={(e) => setSelectedOrder({ ...selectedOrder, orderStatus: e.target.value })}
                          className="filter-select"
                          style={{ width: '100%' }}
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '5px', opacity: 0.8 }}>Payment status</label>
                        <select 
                          value={selectedOrder.paymentStatus} 
                          onChange={(e) => setSelectedOrder({ ...selectedOrder, paymentStatus: e.target.value })}
                          className="filter-select"
                          style={{ width: '100%' }}
                        >
                          <option value="pending">Pending</option>
                          <option value="completed">Completed</option>
                          <option value="failed">Failed</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      <div>
                        <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '5px', opacity: 0.8 }}>Shipping Carrier</label>
                        <input type="text" placeholder="e.g. Delhivery, Bluedart" value={carrier} onChange={e => setCarrier(e.target.value)} className="premium-input" style={{ width: '100%' }} />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div>
                          <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '5px', opacity: 0.8 }}>Tracking Number</label>
                          <input type="text" placeholder="e.g. AW184028472" value={trackingNumber} onChange={e => setTrackingNumber(e.target.value)} className="premium-input" style={{ width: '100%' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.85rem', display: 'block', marginBottom: '5px', opacity: 0.8 }}>Expected Delivery</label>
                          <input type="date" value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)} className="premium-input" style={{ width: '100%' }} />
                        </div>
                      </div>
                    </div>

                    <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-start', marginTop: '10px' }}>
                      <button type="submit" className="btn-primary" style={{ padding: '10px 24px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Save Order parameters</button>
                    </div>
                  </form>
                </div>
              ) : null}

              <div className="glass-card" style={{ borderRadius: '15px', overflow: 'hidden', border: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--card-border)' }}>
                      <th style={{ padding: '15px' }}>ID / Date</th>
                      <th style={{ padding: '15px' }}>Customer Details</th>
                      <th style={{ padding: '15px' }}>Payment status</th>
                      <th style={{ padding: '15px' }}>Shipping status</th>
                      <th style={{ padding: '15px' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <td style={{ padding: '15px' }}>
                          <b>#{order.id.substring(0, 8).toUpperCase()}</b>
                          <div style={{ fontSize: '0.75rem', opacity: 0.5, marginTop: '4px' }}>{new Date(order.createdAt).toLocaleString()}</div>
                        </td>
                        <td style={{ padding: '15px' }}>
                          <div><b>{order.shippingAddress?.fullName}</b> ({order.userEmail})</div>
                          <div style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '4px' }}>
                            {order.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}
                          </div>
                        </td>
                        <td style={{ padding: '15px' }}>
                          <span style={{ color: order.paymentStatus === 'completed' ? '#30d158' : '#ff9f0a', fontWeight: 'bold' }}>
                            ● {order.paymentStatus.toUpperCase()}
                          </span>
                        </td>
                        <td style={{ padding: '15px' }}>
                          <span style={{ color: '#00d2ff', fontWeight: 'bold' }}>
                            {order.orderStatus.toUpperCase()}
                          </span>
                        </td>
                        <td style={{ padding: '15px' }}>
                          <button 
                            onClick={() => {
                              setSelectedOrder(order);
                              setCarrier(order.shippingDetails?.carrier || '');
                              setTrackingNumber(order.shippingDetails?.trackingNumber || '');
                              setDeliveryDate(order.shippingDetails?.expectedDeliveryDate ? order.shippingDetails.expectedDeliveryDate.split('T')[0] : '');
                            }} 
                            style={{ background: 'none', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', fontSize: '0.8rem' }}
                          >
                            Configure
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: PRODUCTS CRUD CATALOG */}
          {activeTab === 'products' && (
            <div className="animate-fade" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px', alignItems: 'start' }}>
              {/* Product Form */}
              <div className="glass-card" style={{ padding: '25px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>Add New Product</h3>
                <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <label style={{ fontSize: '0.8rem', opacity: 0.7 }}>Product Name</label>
                    <input type="text" value={newProductName} onChange={(e) => setNewProductName(e.target.value)} placeholder="e.g. Smart LED Lamp" style={{ padding: '8px', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--card-border)', color: '#fff', borderRadius: '6px' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <label style={{ fontSize: '0.8rem', opacity: 0.7 }}>Description</label>
                    <textarea value={newProductDesc} onChange={(e) => setNewProductDesc(e.target.value)} placeholder="High converting copy..." rows={3} style={{ padding: '8px', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--card-border)', color: '#fff', borderRadius: '6px' }} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <label style={{ fontSize: '0.8rem', opacity: 0.7 }}>Category</label>
                      <select value={newProductCategory} onChange={(e) => setNewProductCategory(e.target.value)} style={{ padding: '8px', width: '100%', background: '#000', border: '1px solid var(--card-border)', color: '#fff', borderRadius: '6px' }}>
                        <option value="trending">Trending Now</option>
                        <option value="under-499">Pocket Friendly</option>
                        <option value="problem-solving">Problem Solvers</option>
                        <option value="premium">Premium Choice</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8rem', opacity: 0.7 }}>Stock Count</label>
                      <input type="number" value={newProductStock} onChange={(e) => setNewProductStock(e.target.value)} style={{ padding: '8px', width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--card-border)', color: '#fff', borderRadius: '6px' }} />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <label style={{ fontSize: '0.8rem', opacity: 0.7 }}>Price (₹)</label>
                      <input type="number" value={newProductPrice} onChange={(e) => setNewProductPrice(e.target.value)} placeholder="₹" style={{ padding: '8px', width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--card-border)', color: '#fff', borderRadius: '6px' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8rem', opacity: 0.7 }}>Original Price (₹)</label>
                      <input type="number" value={newProductOrigPrice} onChange={(e) => setNewProductOrigPrice(e.target.value)} placeholder="₹" style={{ padding: '8px', width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--card-border)', color: '#fff', borderRadius: '6px' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <label style={{ fontSize: '0.8rem', opacity: 0.7 }}>Benefits (comma-separated)</label>
                    <input type="text" value={newProductBenefits} onChange={(e) => setNewProductBenefits(e.target.value)} placeholder="1 Year Warranty, Free Shipping" style={{ padding: '8px', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--card-border)', color: '#fff', borderRadius: '6px' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <label style={{ fontSize: '0.8rem', opacity: 0.7 }}>Unsplash Image URL</label>
                    <input type="text" value={newProductImage} onChange={(e) => setNewProductImage(e.target.value)} placeholder="https://unsplash..." style={{ padding: '8px', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--card-border)', color: '#fff', borderRadius: '6px' }} />
                  </div>
                  <button className="btn-primary" type="submit" style={{ padding: '12px', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>⚡ ADD PRODUCT</button>
                </form>
              </div>

              {/* Product list view */}
              <div className="glass-card" style={{ padding: '25px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Active Products Catalog</h3>
                
                {editingProduct ? (
                  <form onSubmit={handleSaveProductEdit} style={{ background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '10px', border: '1px solid var(--primary-glow)', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <h4 style={{ color: 'var(--primary)', margin: 0 }}>Edit: {editingProduct.name}</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                      <div>
                        <label style={{ fontSize: '0.75rem', opacity: 0.7 }}>Price</label>
                        <input type="number" value={editingProduct.price} onChange={e => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) })} style={{ padding: '6px', width: '100%', background: '#000', border: '1px solid var(--card-border)', color: '#fff', borderRadius: '5px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.75rem', opacity: 0.7 }}>Original Price</label>
                        <input type="number" value={editingProduct.originalPrice} onChange={e => setEditingProduct({ ...editingProduct, originalPrice: parseFloat(e.target.value) })} style={{ padding: '6px', width: '100%', background: '#000', border: '1px solid var(--card-border)', color: '#fff', borderRadius: '5px' }} />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.75rem', opacity: 0.7 }}>Stock count</label>
                        <input type="number" value={editingProduct.stock} onChange={e => setEditingProduct({ ...editingProduct, stock: parseInt(e.target.value) })} style={{ padding: '6px', width: '100%', background: '#000', border: '1px solid var(--card-border)', color: '#fff', borderRadius: '5px' }} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button type="submit" className="btn-primary" style={{ padding: '6px 15px', fontSize: '0.8rem', border: 'none', cursor: 'pointer' }}>Save</button>
                      <button type="button" onClick={() => setEditingProduct(null)} className="btn-secondary" style={{ padding: '6px 15px', fontSize: '0.8rem', cursor: 'pointer', background: 'rgba(255,255,255,0.05)' }}>Cancel</button>
                    </div>
                  </form>
                ) : null}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '600px', overflowY: 'auto', paddingRight: '5px' }}>
                  {products.map(p => (
                    <div key={p.id} style={{ display: 'flex', gap: '15px', alignItems: 'center', background: 'rgba(255,255,255,0.01)', padding: '8px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.02)' }}>
                      <img src={p.image} alt={p.name} style={{ width: '40px', height: '40px', borderRadius: '4px', objectFit: 'cover' }} />
                      <div style={{ flex: 1 }}>
                        <h5 style={{ margin: '0 0 3px 0', fontSize: '0.85rem' }}>{p.name}</h5>
                        <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>Price: <b>₹{p.price}</b> | Stock: <b style={{ color: p.stock < 5 ? '#ff453a' : 'inherit' }}>{p.stock}</b> | Cat: <b>{p.category}</b></span>
                      </div>
                      <div style={{ display: 'flex', gap: '5px' }}>
                        <button onClick={() => setEditingProduct(p)} style={{ background: 'none', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '3px 8px', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer' }}>Edit</button>
                        <button onClick={() => handleDeleteProduct(p.id)} style={{ background: 'none', border: '1px solid #ff453a', color: '#ff453a', padding: '3px 8px', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer' }}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: INVENTORY & WAREHOUSING */}
          {activeTab === 'inventory' && (
            <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {/* Low Stock Alerts */}
                <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem', color: '#ff453a' }}>🚨 Critical Low-Stock Monitor</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {products.filter(p => p.stock < 10).map(p => (
                      <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(255,69,58,0.05)', border: '1px solid rgba(255,69,58,0.1)', padding: '10px', borderRadius: '8px', fontSize: '0.8rem' }}>
                        <span><b>{p.name}</b></span>
                        <strong style={{ color: '#ff453a' }}>{p.stock} left in stock</strong>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suppliers Registry */}
                <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem' }}>🏭 Supplier Contacts Registry</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem' }}>
                    {[
                      { name: 'Apex Gadgets Delhi', contact: 'Vijay Goel', phone: '+91 9811223344', email: 'delhi@apexgadgets.in' },
                      { name: 'Fashion Hub Mumbai', contact: 'Ramesh Shah', phone: '+91 9922334455', email: 'mumbai@fashionhub.co' }
                    ].map((s, idx) => (
                      <div key={idx} style={{ padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)' }}>
                        <strong>{s.name}</strong>
                        <p style={{ margin: '3px 0 0 0', opacity: 0.7 }}>Person: {s.contact} | Email: {s.email} | Tel: {s.phone}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: CUSTOMER LTV & LOYALTY */}
          {activeTab === 'customers' && (
            <div className="animate-fade" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
              {/* Customer LTV Directory */}
              <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>👥 Customer Lifetime Value (LTV) Registry</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {customers.map(c => (
                    <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.01)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)', fontSize: '0.85rem' }}>
                      <div>
                        <strong>{c.name}</strong>
                        <p style={{ margin: '3px 0 0 0', opacity: 0.6, fontSize: '0.75rem' }}>Email: {c.email} | Registered: {c.createdAt}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>LTV: ₹{c.profile?.lifetimeValue}</span>
                        <div style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '2px' }}>Points: 🏆 {c.profile?.rewardPoints}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Adjust Loyalty Points Form */}
              <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem' }}>🏆 Adjust Customer Reward Points</h3>
                <form onSubmit={handlePointsOverride} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '0.80rem', display: 'block', marginBottom: '4px' }}>Customer Email</label>
                    <input type="email" placeholder="jayvir@dropship.com" value={pointsOverrideEmail} onChange={e => setPointsOverrideEmail(e.target.value)} required className="premium-input" style={{ width: '100%' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.80rem', display: 'block', marginBottom: '4px' }}>Set Reward Points Amount</label>
                    <input type="number" placeholder="e.g. 1500" value={pointsOverrideAmount} onChange={e => setPointsOverrideAmount(e.target.value)} required className="premium-input" style={{ width: '100%' }} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ padding: '10px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Override Points</button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 7: COUPON & MARKETING ENGINE */}
          {activeTab === 'coupons' && (
            <div className="animate-fade" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              {/* Create Promo Code */}
              <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem', color: 'var(--primary)' }}>🎟️ Create Marketing Coupon</h3>
                <form onSubmit={handleCreateCoupon} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', display: 'block', marginBottom: '4px' }}>Promo Code</label>
                    <input type="text" placeholder="e.g. FESTIVE100" value={newCouponCode} onChange={e => setNewCouponCode(e.target.value)} required className="premium-input" style={{ width: '100%' }} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <label style={{ fontSize: '0.8rem', display: 'block', marginBottom: '4px' }}>Type</label>
                      <select value={newCouponType} onChange={e => setNewCouponType(e.target.value)} className="filter-select" style={{ width: '100%' }}>
                        <option value="PERCENTAGE">Percentage (%)</option>
                        <option value="FIXED">Flat Cash (₹)</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: '0.8rem', display: 'block', marginBottom: '4px' }}>Value</label>
                      <input type="number" placeholder="e.g. 10 or 100" value={newCouponValue} onChange={e => setNewCouponValue(e.target.value)} required className="premium-input" style={{ width: '100%' }} />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', display: 'block', marginBottom: '4px' }}>Min Purchase Amount (₹)</label>
                    <input type="number" placeholder="e.g. 399" value={newCouponMin} onChange={e => setNewCouponMin(e.target.value)} className="premium-input" style={{ width: '100%' }} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ padding: '10px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Create Coupon</button>
                </form>
              </div>

              {/* Active Coupons List */}
              <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem' }}>Active Promo Campaigns</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {coupons.map(c => (
                    <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.01)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.03)', fontSize: '0.8rem' }}>
                      <div>
                        <strong>{c.id}</strong>
                        <p style={{ margin: '3px 0 0 0', opacity: 0.7 }}>
                          Value: {c.discountType === 'PERCENTAGE' ? `${c.value}%` : `₹${c.value}`} | Min purchase: ₹{c.minAmount}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>Used: {c.usedCount} times</span>
                        <button onClick={() => handleDeleteCoupon(c.id)} style={{ background: 'none', border: '1px solid #ff453a', color: '#ff453a', padding: '3px 8px', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: SUPPORT TICKETS RESOLUTION DESK */}
          {activeTab === 'support' && (
            <div className="animate-fade">
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>💬 Support Tickets Resolution Desk</h3>
              
              {selectedTicket ? (
                <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', border: '1px solid var(--primary-glow)', background: 'var(--card-bg)', marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px', marginBottom: '12px' }}>
                    <h4 style={{ margin: 0, color: 'var(--primary)' }}>Resolve Ticket: &quot;{selectedTicket.subject}&quot;</h4>
                    <button onClick={() => setSelectedTicket(null)} style={{ background: 'none', border: 'none', color: '#ff453a', fontWeight: 'bold', cursor: 'pointer' }}>Close Panel</button>
                  </div>
                  <div style={{ fontSize: '0.85rem', lineHeight: '1.5', opacity: 0.85, marginBottom: '15px', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px' }}>
                    <p style={{ margin: '0 0 5px 0' }}>From: <b>{selectedTicket.name}</b> ({selectedTicket.email})</p>
                    <p style={{ margin: 0 }}>Message: <i>&quot;{selectedTicket.message}&quot;</i></p>
                  </div>
                  <form onSubmit={handleResolveTicket} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <label style={{ fontSize: '0.8rem', opacity: 0.8 }}>Reply Message (Sends email notification)</label>
                    <textarea value={ticketReply} onChange={e => setTicketReply(e.target.value)} required rows={4} className="premium-input" placeholder="Type solution details or update response..." style={{ width: '100%', resize: 'vertical' }} />
                    <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '8px 20px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Send Resolution</button>
                  </form>
                </div>
              ) : null}

              <div className="glass-card" style={{ borderRadius: '15px', overflow: 'hidden', border: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--card-border)' }}>
                      <th style={{ padding: '12px' }}>Date</th>
                      <th style={{ padding: '12px' }}>User Details</th>
                      <th style={{ padding: '12px' }}>Subject</th>
                      <th style={{ padding: '12px' }}>Status</th>
                      <th style={{ padding: '12px' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {supportTickets.map(t => (
                      <tr key={t.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <td style={{ padding: '12px' }}>{new Date(t.createdAt).toLocaleDateString()}</td>
                        <td style={{ padding: '12px' }}>
                          <b>{t.name}</b>
                          <div style={{ fontSize: '0.75rem', opacity: 0.6 }}>{t.email}</div>
                        </td>
                        <td style={{ padding: '12px' }}>{t.subject}</td>
                        <td style={{ padding: '12px' }}>
                          <span style={{ color: t.status === 'RESOLVED' ? '#30d158' : '#ff9f0a', fontWeight: 'bold' }}>
                            {t.status}
                          </span>
                        </td>
                        <td style={{ padding: '12px' }}>
                          {t.status === 'OPEN' ? (
                            <button onClick={() => setSelectedTicket(t)} style={{ background: 'none', border: '1px solid var(--primary)', color: 'var(--primary)', padding: '4px 10px', borderRadius: '5px', cursor: 'pointer' }}>Reply</button>
                          ) : (
                            <span style={{ opacity: 0.5 }}>Resolved</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 9: AUDIT LOG SYSTEM SECURITY FEED */}
          {activeTab === 'audit' && (
            <div className="animate-fade">
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>📜 Operator Audit logs & Activity feeds</h3>
              <div className="glass-card" style={{ padding: '20px', borderRadius: '15px', border: '1px solid var(--card-border)', background: 'var(--card-bg)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {auditLogs.map(l => (
                    <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.02)', fontSize: '0.8rem' }}>
                      <div>
                        <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>[{l.action}]</span> By <b>{l.admin}</b> on target <b>{l.target}</b>
                      </div>
                      <span style={{ opacity: 0.5 }}>{l.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      )}
      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
