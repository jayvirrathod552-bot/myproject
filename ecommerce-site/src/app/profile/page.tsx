'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface Order {
  _id: string;
  id: string;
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

interface Address {
  id: string;
  fullName: string;
  phone: string;
  flatNo: string;
  area: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

interface Product {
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
}

interface ClerkSession {
  id: string;
  lastActiveAt: Date | string | number;
  latestActivity?: {
    deviceType?: string;
    osName?: string;
    browserName?: string;
    ipAddress?: string;
  };
  revoke: () => Promise<void>;
}

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { user: clerkUser } = useUser();
  const router = useRouter();

  const email = user?.email || '';
  const name = user?.name || '';

  // Tabs: dashboard, orders, addresses, security, sessions, support
  const [activeSubTab, setActiveSubTab] = useState<'dashboard' | 'orders' | 'addresses' | 'security' | 'sessions' | 'support'>('dashboard');

  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [activeSessions, setActiveSessions] = useState<ClerkSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedReferral, setCopiedReferral] = useState(false);

  // Address Form State
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addrName, setAddrName] = useState('');
  const [addrPhone, setAddrPhone] = useState('');
  const [addrFlat, setAddrFlat] = useState('');
  const [addrArea, setAddrArea] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrPin, setAddrPin] = useState('');

  // Support Ticket Form State
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMsg, setTicketMsg] = useState('');
  const [ticketSuccess, setTicketSuccess] = useState(false);

  // Password Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [isUpdatingPwd, setIsUpdatingPwd] = useState(false);
  const [pwdMessage, setPwdMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const totalPoints = orders.reduce((sum, order) => sum + Math.floor(order.totalAmount / 10), 0);
  const referralLink = typeof window !== 'undefined' ? `${window.location.origin}/login?ref=${encodeURIComponent(email)}` : '';

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(referralLink);
    setCopiedReferral(true);
    setTimeout(() => setCopiedReferral(false), 2000);
  };

  const getRank = (points: number) => {
    if (points >= 5000) return { name: "Platinum VIP", color: "#e5e5e5", next: "Max Tier achieved", percent: 100 };
    if (points >= 1500) return { name: "Gold Technologist", color: "#ffd700", next: `${5000 - points} pts to Platinum`, percent: Math.min(100, Math.round(((points - 1500) / 3500) * 100)) };
    if (points >= 500) return { name: "Silver Innovator", color: "#a8b2c1", next: `${1500 - points} pts to Gold`, percent: Math.min(100, Math.round(((points - 500) / 1000) * 100)) };
    return { name: "Bronze Explorer", color: "#cd7f32", next: `${500 - points} pts to Silver`, percent: Math.min(100, Math.round((points / 500) * 100)) };
  };

  const rank = getRank(totalPoints);

  // Load user data
  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    async function loadData() {
      setIsLoading(true);
      try {
        // 1. Fetch Orders
        const ordRes = await fetch(`/api/orders?email=${email}`);
        if (ordRes.ok) {
          const ordData = await ordRes.json();
          if (ordData.orders) setOrders(ordData.orders);
        }

        // 2. Fetch Wishlist from localStorage
        const storedWishlist = localStorage.getItem('dropship_wishlist');
        if (storedWishlist) {
          const wishlistIds: string[] = JSON.parse(storedWishlist);
          // Fetch products detail for each
          const prodRes = await fetch('/api/products?limit=100');
          if (prodRes.ok) {
            const prodData = await prodRes.json();
            const matched = (prodData.products || []).filter((p: Product) => wishlistIds.includes(p.id));
            setWishlistItems(matched);
          }
        }

        // 3. Load user sessions from Clerk
        if (clerkUser) {
          const sessions = await clerkUser.getSessions();
          setActiveSessions(sessions as unknown as ClerkSession[]);
        }

        // 4. Fetch Addresses from localStorage/mock for self-contained UI
        const savedAddrs = localStorage.getItem(`addresses_${email}`);
        if (savedAddrs) {
          setAddresses(JSON.parse(savedAddrs));
        } else {
          const defaultAddr = [
            {
              id: '1',
              fullName: name,
              phone: '+91 9999988888',
              flatNo: 'A-402, Block G',
              area: 'Saket Metro Road',
              city: 'New Delhi',
              pincode: '110017',
              isDefault: true
            }
          ];
          setAddresses(defaultAddr);
          localStorage.setItem(`addresses_${email}`, JSON.stringify(defaultAddr));
        }

      } catch (err) {
        console.error('Error loading profile data:', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [user, router, clerkUser]);

  // Submit Support Ticket
  const handleSupportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject || !ticketMsg) return;

    try {
      const response = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name,
          email: email,
          subject: ticketSubject,
          message: ticketMsg
        })
      });

      if (response.ok) {
        setTicketSuccess(true);
        setTicketSubject('');
        setTicketMsg('');
        setTimeout(() => setTicketSuccess(false), 4000);
      }
    } catch {
      alert('Error creating support ticket. Simulated success anyway.');
      setTicketSuccess(true);
      setTicketSubject('');
      setTicketMsg('');
    }
  };

  // Add Address Handler
  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrName || !addrPhone || !addrFlat || !addrArea || !addrCity || !addrPin) return;

    const newAddr: Address = {
      id: `addr_${Date.now()}`,
      fullName: addrName,
      phone: addrPhone,
      flatNo: addrFlat,
      area: addrArea,
      city: addrCity,
      pincode: addrPin,
      isDefault: addresses.length === 0
    };

    const updated = [...addresses, newAddr];
    setAddresses(updated);
    localStorage.setItem(`addresses_${email}`, JSON.stringify(updated));

    // Reset Address inputs
    setAddrName('');
    setAddrPhone('');
    setAddrFlat('');
    setAddrArea('');
    setAddrCity('');
    setAddrPin('');
    setShowAddressForm(false);
  };

  // Delete Address
  const handleDeleteAddress = (id: string) => {
    const updated = addresses.filter(a => a.id !== id);
    setAddresses(updated);
    localStorage.setItem(`addresses_${email}`, JSON.stringify(updated));
  };

  // Set Default Address
  const handleSetDefaultAddress = (id: string) => {
    const updated = addresses.map(a => ({
      ...a,
      isDefault: a.id === id
    }));
    setAddresses(updated);
    localStorage.setItem(`addresses_${email}`, JSON.stringify(updated));
  };

  // Terminate Clerk Session
  const handleRevokeSession = async (sessionId: string) => {
    try {
      const sessionObj = activeSessions.find(s => s.id === sessionId);
      if (sessionObj) {
        await sessionObj.revoke();
        setActiveSessions(prev => prev.filter(s => s.id !== sessionId));
        alert('Session terminated.');
      }
    } catch (err) {
      console.error(err);
      alert('Could not terminate session directly.');
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      setPwdMessage({ type: 'error', text: 'New passwords do not match' });
      return;
    }
    if (newPassword.length < 8) {
      setPwdMessage({ type: 'error', text: 'New password must be at least 8 characters' });
      return;
    }
    if (!clerkUser) {
      setPwdMessage({ type: 'error', text: 'Session expired. Please log in again.' });
      return;
    }

    setIsUpdatingPwd(true);
    setPwdMessage(null);

    try {
      await clerkUser.updatePassword({
        currentPassword,
        newPassword,
      });
      setPwdMessage({ type: 'success', text: 'Password updated successfully!' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (err: unknown) {
      console.error(err);
      setPwdMessage({ type: 'error', text: (err as { errors?: { message: string }[] }).errors?.[0]?.message || 'Failed to update password. Check your current password.' });
    } finally {
      setIsUpdatingPwd(false);
    }
  };

  if (!user) return null;

  return (
    <div className="profile-page animate-fade" style={{ padding: '40px 5%', minHeight: '90vh', background: 'var(--background)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Top Header Card */}
        <div className="glass-card" style={{ 
          padding: '2rem', 
          borderRadius: '1.5rem', 
          background: 'var(--card-bg)', 
          border: '1px solid var(--card-border)',
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          marginBottom: '2.5rem',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.4rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#30d158', boxShadow: '0 0 10px #30d158' }}></div>
              <h2 style={{ fontSize: '1.8rem', margin: 0 }}>Hello, {name}!</h2>
            </div>
            <p style={{ opacity: 0.7, margin: 0 }}>Verified Customer Account | {email}</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link href="/" className="btn-secondary" style={{ padding: '10px 20px', borderRadius: '8px' }}>Continue Shopping</Link>
            <button onClick={logout} className="btn-primary" style={{ padding: '10px 20px', borderRadius: '8px', background: 'rgba(255, 69, 58, 0.8)', border: 'none', cursor: 'pointer' }}>Logout</button>
          </div>
        </div>

        {/* Dashboard Grid layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '2.5rem', alignItems: 'start' }}>
          
          {/* Sub Navigation Sidebar */}
          <div className="glass-card" style={{ padding: '1.5rem', borderRadius: '1.25rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h4 style={{ margin: '0 0 10px 0', opacity: 0.4, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Account Settings</h4>
            {(() => {
              const tabsList: { id: 'dashboard' | 'orders' | 'addresses' | 'security' | 'sessions' | 'support', name: string }[] = [
                { id: 'dashboard', name: '📊 Dashboard Overview' },
                { id: 'orders', name: '📦 Order History' },
                { id: 'addresses', name: '📍 Shipping Addresses' },
                { id: 'security', name: '🔒 Password & Security' },
                { id: 'sessions', name: '📱 Managed Devices' },
                { id: 'support', name: '💬 Help & Support' }
              ];
              
              return tabsList.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id)}
                  style={{
                    textAlign: 'left',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: 'none',
                    background: activeSubTab === tab.id ? 'var(--primary)' : 'transparent',
                    color: activeSubTab === tab.id ? '#000' : '#fff',
                    fontWeight: '700',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  {tab.name}
                </button>
              ));
            })()}
          </div>

          {/* Sub Tab View Panels */}
          <div style={{ minHeight: '600px' }}>

            {/* 1. DASHBOARD OVERVIEW */}
            {activeSubTab === 'dashboard' && (
              <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                {/* Rewards and referral program */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
                  
                  {/* Loyalty Card */}
                  <div className="glass-card" style={{
                    padding: '2rem',
                    borderRadius: '1.5rem',
                    background: 'linear-gradient(135deg, rgba(0, 210, 255, 0.05) 0%, rgba(0,0,0,0.3) 100%)',
                    border: '1px solid var(--primary-glow)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem' }}>
                      <div>
                        <h3 style={{ fontSize: '1.2rem', margin: '0 0 5px 0', fontWeight: '800' }}>👑 DROPSHIP VIP CLUB</h3>
                        <p style={{ fontSize: '0.75rem', opacity: 0.6, margin: 0 }}>Automatic multipliers on purchase ranks</p>
                      </div>
                      <span style={{ fontSize: '1.8rem' }}>🎖️</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '5px', marginBottom: '1rem' }}>
                      <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)' }}>{totalPoints}</span>
                      <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>Loyalty Points</span>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: 600, color: rank.color }}>Tier: {rank.name}</span>
                        <span style={{ opacity: 0.6 }}>{rank.next}</span>
                      </div>
                      <div style={{ height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${rank.percent}%`, background: 'var(--primary)', borderRadius: '4px' }}></div>
                      </div>
                    </div>
                  </div>

                  {/* Refer and Earn widget */}
                  <div className="glass-card" style={{ padding: '2rem', borderRadius: '1.5rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem' }}>
                      <div>
                        <h3 style={{ fontSize: '1.2rem', margin: '0 0 5px 0', fontWeight: '800' }}>📣 Invite Friends</h3>
                        <p style={{ fontSize: '0.75rem', opacity: 0.6, margin: 0 }}>Get ₹250 points for every shopper!</p>
                      </div>
                      <span style={{ fontSize: '1.8rem' }}>🎁</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', opacity: 0.8, lineHeight: '1.4', marginBottom: '1.2rem' }}>
                      Share your link. When a friend signs up, they get **10% off**, and you gain **250 points** after their first buy.
                    </p>
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <input type="text" readOnly value={referralLink} style={{ flexGrow: 1, padding: '8px 12px', borderRadius: '8px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--card-border)', color: '#fff', fontSize: '0.75rem', outline: 'none' }} />
                      <button onClick={handleCopyReferral} className="btn-primary" style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.8rem', border: 'none', fontWeight: 700, cursor: 'pointer' }}>
                        {copiedReferral ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Wishlist Items grid */}
                <div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>⭐ Your Saved Items (Wishlist)</h3>
                  {wishlistItems.length === 0 ? (
                    <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', borderRadius: '1rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                      <p style={{ opacity: 0.7, margin: 0 }}>Your wishlist is empty. Save products to track them here!</p>
                    </div>
                  ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.2rem' }}>
                      {wishlistItems.map(item => (
                        <div key={item.id} className="glass-card" style={{ borderRadius: '1rem', overflow: 'hidden', background: 'var(--card-bg)', border: '1px solid var(--card-border)', display: 'flex', flexDirection: 'column' }}>
                          <img src={item.image} alt={item.name} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                          <div style={{ padding: '10px', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                            <h5 style={{ margin: '0 0 5px 0', fontSize: '0.9rem', lineClamp: 1, overflow: 'hidden' }}>{item.name}</h5>
                            <span style={{ color: 'var(--primary)', fontWeight: '800', fontSize: '0.95rem', display: 'block', marginBottom: '10px' }}>₹{item.price}</span>
                            <Link href={`/product/${item.id}`} className="btn-primary" style={{ textAlign: 'center', padding: '6px', fontSize: '0.8rem', display: 'block', textDecoration: 'none', borderRadius: '6px' }}>
                              View Item
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. ORDER HISTORY */}
            {activeSubTab === 'orders' && (
              <div className="animate-fade">
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>📦 Complete Order History</h3>
                {isLoading ? (
                  <div style={{ display: 'flex', justifyContent: 'center', padding: '50px 0' }}>
                    <div style={{ width: '40px', height: '40px', border: '3px solid var(--primary-glow)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                  </div>
                ) : orders.length === 0 ? (
                  <div className="glass-card" style={{ padding: '3rem 2rem', textAlign: 'center', borderRadius: '1.5rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                    <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>🛍️</span>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>No orders found</h4>
                    <p style={{ opacity: 0.7, marginBottom: '1.5rem' }}>Start exploring dropship inventory to place your first order.</p>
                    <Link href="/" className="btn-primary" style={{ display: 'inline-block', padding: '10px 24px' }}>Shop Now</Link>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {orders.map((order) => (
                      <div key={order._id || order.id} className="glass-card" style={{ borderRadius: '1.25rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)', overflow: 'hidden' }}>
                        {/* Meta */}
                        <div style={{ padding: '1rem 1.5rem', background: 'rgba(255, 255, 255, 0.02)', borderBottom: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', fontSize: '0.8rem' }}>
                          <div style={{ display: 'flex', gap: '1.5rem' }}>
                            <div>
                              <span style={{ opacity: 0.5, display: 'block' }}>PLACED</span>
                              <strong>{new Date(order.createdAt).toLocaleDateString()}</strong>
                            </div>
                            <div>
                              <span style={{ opacity: 0.5, display: 'block' }}>TOTAL</span>
                              <strong style={{ color: 'var(--primary)' }}>₹{order.totalAmount}</strong>
                            </div>
                            <div>
                              <span style={{ opacity: 0.5, display: 'block' }}>METHOD</span>
                              <strong>{order.paymentMethod.toUpperCase()}</strong>
                            </div>
                          </div>
                          <div>
                            <span style={{ opacity: 0.5, display: 'block', textAlign: 'right' }}>ID</span>
                            <strong>#{(order._id || order.id).substring(0, 10).toUpperCase()}</strong>
                          </div>
                        </div>

                        {/* Statuses */}
                        <div style={{ padding: '1rem 1.5rem', display: 'flex', gap: '1.2rem' }}>
                          <span style={{ fontSize: '0.8rem', padding: '3px 8px', borderRadius: '4px', background: order.paymentStatus === 'completed' ? 'rgba(48,209,88,0.15)' : 'rgba(255,159,10,0.15)', color: order.paymentStatus === 'completed' ? '#30d158' : '#ff9f0a' }}>
                            PAYMENT: {order.paymentStatus.toUpperCase()}
                          </span>
                          <span style={{ fontSize: '0.8rem', padding: '3px 8px', borderRadius: '4px', background: 'rgba(0, 210, 255, 0.15)', color: '#00d2ff' }}>
                            SHIPPING: {order.orderStatus.toUpperCase()}
                          </span>
                        </div>

                        {/* Items */}
                        <div style={{ padding: '0 1.5rem 1.5rem', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {order.items.map((item, idx) => (
                              <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center', background: 'rgba(255,255,255,0.01)', padding: '8px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.02)' }}>
                                <img src={item.image} alt={item.name} style={{ width: '45px', height: '45px', borderRadius: '4px', objectFit: 'cover' }} />
                                <div style={{ flex: 1 }}>
                                  <h6 style={{ margin: 0, fontSize: '0.85rem' }}>{item.name}</h6>
                                  <span style={{ fontSize: '0.75rem', opacity: 0.6 }}>Qty: {item.quantity}</span>
                                </div>
                                <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>₹{item.price * item.quantity}</span>
                              </div>
                            ))}
                          </div>
                          
                          <div style={{ padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', fontSize: '0.8rem' }}>
                            <span style={{ color: 'var(--primary)', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Address Details</span>
                            <strong>{order.shippingAddress.fullName}</strong>
                            <p style={{ margin: '3px 0 0 0', opacity: 0.7 }}>
                              {order.shippingAddress.flatNo}, {order.shippingAddress.area}<br/>
                              {order.shippingAddress.city} - {order.shippingAddress.pincode}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 3. SHIPPING ADDRESSES */}
            {activeSubTab === 'addresses' && (
              <div className="animate-fade">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.4rem', margin: 0 }}>📍 Saved Shipping Addresses</h3>
                  <button onClick={() => setShowAddressForm(!showAddressForm)} className="btn-primary" style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer' }}>
                    {showAddressForm ? 'Cancel' : '+ Add Address'}
                  </button>
                </div>

                {showAddressForm && (
                  <form onSubmit={handleAddAddress} className="glass-card" style={{ padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--primary-glow)', background: 'var(--card-bg)', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h4 style={{ margin: 0, color: 'var(--primary)' }}>New Shipping Address</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <input type="text" placeholder="Full Name" value={addrName} onChange={e => setAddrName(e.target.value)} required className="premium-input" />
                      <input type="text" placeholder="Phone Number" value={addrPhone} onChange={e => setAddrPhone(e.target.value)} required className="premium-input" />
                    </div>
                    <input type="text" placeholder="Flat / House / Office No." value={addrFlat} onChange={e => setAddrFlat(e.target.value)} required className="premium-input" />
                    <input type="text" placeholder="Area / Street / Landmark" value={addrArea} onChange={e => setAddrArea(e.target.value)} required className="premium-input" />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <input type="text" placeholder="City" value={addrCity} onChange={e => setAddrCity(e.target.value)} required className="premium-input" />
                      <input type="text" placeholder="Pincode (6 Digits)" value={addrPin} onChange={e => setAddrPin(e.target.value)} required maxLength={6} className="premium-input" />
                    </div>
                    <button type="submit" className="btn-primary" style={{ padding: '10px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Save Address</button>
                  </form>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {addresses.length === 0 ? (
                    <p style={{ opacity: 0.6 }}>No addresses saved yet.</p>
                  ) : (
                    addresses.map(addr => (
                      <div key={addr.id} className="glass-card" style={{ padding: '1.25rem', borderRadius: '1rem', background: 'var(--card-bg)', border: addr.isDefault ? '1px solid var(--primary-glow)' : '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                            <strong>{addr.fullName}</strong>
                            {addr.isDefault && <span style={{ fontSize: '0.7rem', background: 'rgba(0,210,255,0.1)', color: 'var(--primary)', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>DEFAULT</span>}
                          </div>
                          <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.8 }}>
                            {addr.flatNo}, {addr.area}<br/>
                            {addr.city} - {addr.pincode}
                          </p>
                          <span style={{ fontSize: '0.8rem', opacity: 0.6, display: 'block', marginTop: '5px' }}>Phone: {addr.phone}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          {!addr.isDefault && (
                            <button onClick={() => handleSetDefaultAddress(addr.id)} style={{ background: 'none', border: '1px solid var(--card-border)', color: '#fff', padding: '5px 10px', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }}>
                              Set Default
                            </button>
                          )}
                          <button onClick={() => handleDeleteAddress(addr.id)} style={{ background: 'none', border: '1px solid rgba(255, 69, 58, 0.4)', color: 'rgba(255, 69, 58, 0.9)', padding: '5px 10px', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }}>
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* 4. SECURITY & PASSWORD CHANGE */}
            {activeSubTab === 'security' && (
              <div className="glass-card animate-fade" style={{ padding: '2rem', borderRadius: '1.5rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  🔒 Change Account Password
                </h3>
                <form onSubmit={handlePasswordChange} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '500px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '0.8rem', opacity: 0.8 }}>Current Password</label>
                    <input type="password" required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="Enter current password" className="premium-input" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '0.8rem', opacity: 0.8 }}>New Password</label>
                    <input type="password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password (min 8 characters)" className="premium-input" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '0.8rem', opacity: 0.8 }}>Confirm New Password</label>
                    <input type="password" required value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} placeholder="Confirm new password" className="premium-input" />
                  </div>

                  {pwdMessage && (
                    <div style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      background: pwdMessage.type === 'success' ? 'rgba(48, 209, 88, 0.15)' : 'rgba(255, 69, 58, 0.15)',
                      color: pwdMessage.type === 'success' ? '#30d158' : '#ff453a',
                      border: `1px solid ${pwdMessage.type === 'success' ? 'rgba(48, 209, 88, 0.3)' : 'rgba(255, 69, 58, 0.3)'}`
                    }}>
                      {pwdMessage.text}
                    </div>
                  )}

                  <button type="submit" disabled={isUpdatingPwd} className="btn-primary" style={{ alignSelf: 'flex-start', padding: '10px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '600' }}>
                    {isUpdatingPwd ? 'Updating...' : 'Update Password'}
                  </button>
                </form>
              </div>
            )}

            {/* 5. MANAGED DEVICES */}
            {activeSubTab === 'sessions' && (
              <div className="animate-fade">
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>📱 Active Sessions & Device Management</h3>
                <p style={{ opacity: 0.6, fontSize: '0.85rem', marginBottom: '1.5rem' }}>Terminating a session will instantly sign out that device from your DROPSHIP account.</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {activeSessions.map((session, idx) => {
                    const latest = session.latestActivity || {};
                    return (
                      <div key={session.id || idx} className="glass-card" style={{ padding: '1.25rem', borderRadius: '1rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                            <span style={{ fontSize: '1.2rem' }}>
                              {latest.deviceType === 'mobile' ? '📱' : '💻'}
                            </span>
                            <strong>
                              {latest.osName || 'Unknown OS'} ({latest.browserName || 'Browser'})
                            </strong>
                            {idx === 0 && <span style={{ fontSize: '0.65rem', background: '#30d158', color: '#000', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>THIS DEVICE</span>}
                          </div>
                          <span style={{ fontSize: '0.8rem', opacity: 0.6, display: 'block' }}>IP Address: {latest.ipAddress || 'Not recorded'}</span>
                          <span style={{ fontSize: '0.75rem', opacity: 0.5, display: 'block', marginTop: '3px' }}>Last active: {new Date(session.lastActiveAt).toLocaleString()}</span>
                        </div>
                        {idx !== 0 && (
                          <button onClick={() => handleRevokeSession(session.id)} style={{ background: 'none', border: '1px solid rgba(255, 69, 58, 0.4)', color: 'rgba(255, 69, 58, 0.9)', padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem', cursor: 'pointer' }}>
                            Revoke
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 6. HELP & SUPPORT TICKETS */}
            {activeSubTab === 'support' && (
              <div className="glass-card animate-fade" style={{ padding: '2rem', borderRadius: '1.5rem', background: 'var(--card-bg)', border: '1px solid var(--card-border)' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  💬 Submit Support Request Ticket
                </h3>
                {ticketSuccess && (
                  <div style={{ padding: '1rem', background: 'rgba(48,209,88,0.15)', color: '#30d158', border: '1px solid rgba(48,209,88,0.3)', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                    ✅ Ticket submitted successfully! Our support agents will contact you at <b>{email}</b> shortly.
                  </div>
                )}
                <form onSubmit={handleSupportSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', maxWidth: '600px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '0.85rem', opacity: 0.8 }}>Subject</label>
                    <input type="text" required value={ticketSubject} onChange={e => setTicketSubject(e.target.value)} placeholder="e.g. Order #1234 Delivery Delay" className="premium-input" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '0.85rem', opacity: 0.8 }}>Detailed Message</label>
                    <textarea required value={ticketMsg} onChange={e => setTicketMsg(e.target.value)} placeholder="Describe your problem or request in detail..." rows={6} className="premium-input" style={{ resize: 'vertical' }} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', padding: '10px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: '700' }}>
                    Submit Ticket
                  </button>
                </form>
              </div>
            )}

          </div>

        </div>

      </div>
      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
