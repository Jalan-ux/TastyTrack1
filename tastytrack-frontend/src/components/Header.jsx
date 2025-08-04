import './Header.css';
import { useUser } from './UserContext';
import { useState } from 'react';
import axios from 'axios';
import React from 'react';
import { FaUserCircle } from 'react-icons/fa';

function Header() {
  const { user, logout } = useUser();
  const [showHistory, setShowHistory] = useState(false);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function fetchOrderHistory() {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('http://localhost:3000/order/history', {
        params: { email: user.email, phone: user.phone }
      });
      setOrders(res.data);
    } catch (err) {
      setError('Failed to fetch order history.');
    }
    setLoading(false);
  }

  // Fetch order history when modal opens
  React.useEffect(() => {
    if (showHistory) fetchOrderHistory();
    // eslint-disable-next-line
  }, [showHistory]);

  function OrderHistoryModal() {
    return (
      <div className="tt-order-history-modal">
        <div className="tt-order-history-content">
          <button onClick={() => setShowHistory(false)} style={{ float: 'right', fontSize: 22, background: 'none', border: 'none', color: '#b8860b', cursor: 'pointer' }}>&times;</button>
          <div className="tt-account-info" style={{ marginBottom: 18, background: '#2d2100', color: '#fff', textAlign: 'left' }}>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{user.name}</div>
            <div style={{ color: '#e5d6b2', fontSize: 15 }}>{user.email}</div>
            <div style={{ color: '#e5d6b2', fontSize: 15 }}>{user.phone}</div>
          </div>
          <button className="tt-account-btn" onClick={() => setShowHistory(true)} style={{ marginBottom: 10, width: '100%' }}>Order History</button>
          <button className="tt-logout-btn" onClick={logout} style={{ width: '100%' }}>Logout</button>
          <h3 style={{ margin: '18px 0 10px 0', color: '#b8860b' }}>Order History</h3>
          {loading ? (
            <div style={{ color: '#b8860b', textAlign: 'center', fontWeight: 600 }}>Loading...</div>
          ) : error ? (
            <div style={{ color: 'red', textAlign: 'center' }}>{error}</div>
          ) : orders.length === 0 ? (
            <div style={{ color: '#888', textAlign: 'center' }}>No orders found.</div>
          ) : (
            <div style={{ maxHeight: 220, overflowY: 'auto' }}>
              {orders.map(order => (
                <div key={order.id} style={{ background: '#fff', borderRadius: 10, boxShadow: '0 1px 6px #b8860b11', padding: '12px 18px', marginBottom: 14 }}>
                  <div style={{ fontWeight: 700, color: '#b8860b', fontSize: 15, marginBottom: 2 }}>Order #{order.id} &nbsp; <span style={{ color: '#888', fontWeight: 400, fontSize: 13 }}>{new Date(order.created_at).toLocaleString()}</span></div>
                  <div style={{ marginBottom: 6 }}>
                    {order.ordered_item.map((item, idx) => (
                      <div key={idx} style={{ color: '#2d2100', fontWeight: 600, fontSize: 15 }}>
                        {item.name} <span style={{ color: '#b8860b', fontWeight: 700 }}>x{item.qty}</span> <span style={{ color: '#888', fontWeight: 400 }}>NPR {item.price}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ textAlign: 'right', color: '#b8860b', fontWeight: 800, fontSize: 15 }}>
                    Total: NPR {order.ordered_item.reduce((sum, i) => sum + i.price * i.qty, 0)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <header className="tt-header">
      <div className="tt-logo-nav" style={{ justifyContent: user ? 'flex-start' : 'space-between' }}>
        <img src="/logo.jpg" alt="TastyTrack Logo" className="tt-logo" />
        <nav className="tt-nav" style={user ? { margin: '0 auto' } : {}}>
          <a href="/">Home</a>
          <a href="/menu">Menu</a>
          <a href="/order">Order</a>
          <a href="/booking">Booking</a>
          <a href="/membership">Membership</a>
          <a href="/offers">Offers</a>
          {user && user.role === 'admin' && (
            <a href="/admin">Admin</a>
          )}
        </nav>
        {user && (
          <div className="tt-account-section">
            <button className="tt-account-trigger" onClick={() => setShowHistory(true)} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', gap: 8 }}>
              <FaUserCircle size={28} color="#e5d6b2" />
              <span style={{ fontWeight: 700, color: '#fff', fontSize: 16 }}>{user.name}</span>
            </button>
          </div>
        )}
      </div>
      {showHistory && <OrderHistoryModal />}
    </header>
  );
}

export default Header;