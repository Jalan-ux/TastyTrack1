import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../components/CartContext';
import CartSidebar from '../components/CartSidebar';

function Order() {
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', payment: 'cod' });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const { cart, addToCart, clearCart } = useCart();

  useEffect(() => {
    axios.get('http://localhost:3000/menu')
      .then(res => {
        setMenu(res.data);
        setLoading(false);
      })
      .catch(() => {
        setMenu(null);
        setLoading(false);
      });
  }, []);

  function handleAdd(item) {
    addToCart(item);
    setSidebarOpen(true);
  }

  function handleCheckout() {
    setCheckout(true);
    setSidebarOpen(false);
  }

  function handleFormChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handlePlaceOrder(e) {
    e.preventDefault();
    // Send order to backend
    axios.post('http://localhost:3000/order', {
      name: form.name,
      phone: form.phone,
      address: form.address,
      email: form.email || '',
      paymentMethod: form.payment,
      items: cart.map(item => ({ id: item.id, name: item.name, price: item.price, qty: item.qty }))
    })
      .then(res => {
        setOrderPlaced(true);
        clearCart();
        setCheckout(false);
      })
      .catch(() => {
        alert('Failed to place order. Please try again.');
      });
  }

  if (loading) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Loading menu...</div>;
  if (!menu) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Failed to load menu.</div>;

  if (orderPlaced) return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h2>Thank you for your order!</h2>
      <p>We have received your order and will process it soon.</p>
    </div>
  );

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={{ maxWidth: 1400, margin: '2rem auto', padding: '1rem 2vw', transition: 'margin-right 0.3s', marginRight: sidebarOpen ? 400 : 0 }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Order Online</h1>
      {!checkout && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {Object.entries(menu).flatMap(([cat, items]) =>
              items.map(item => (
                <div key={item.id} style={{ background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', padding: '1rem', textAlign: 'center' }}>
                  <img src={`http://localhost:3000${item.image}`} alt={item.name} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 8, marginBottom: 12 }} />
                  <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: 6 }}>{item.name}</div>
                  <div style={{ color: '#b8860b', fontWeight: 600, marginBottom: 10 }}>NPR {item.price}</div>
                  <button onClick={() => handleAdd(item)} style={{ background: '#b8860b', color: '#fff', border: 'none', borderRadius: 8, padding: '0.6rem 1.2rem', fontWeight: 600, cursor: 'pointer' }}>Order Now</button>
                </div>
              ))
            )}
          </div>
          <button onClick={() => setSidebarOpen(true)} style={{ position: 'fixed', bottom: 32, right: 32, background: '#b8860b', color: '#fff', border: 'none', borderRadius: '50%', width: 60, height: 60, fontSize: 28, fontWeight: 700, boxShadow: '0 4px 16px #b8860b44', cursor: 'pointer', zIndex: 2100 }}>
            🛒
          </button>
          <CartSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onCheckout={handleCheckout} />
        </>
      )}
      {checkout && (
        <form onSubmit={handlePlaceOrder} style={{ maxWidth: 500, margin: '2rem auto', background: '#f6f3ee', borderRadius: 16, boxShadow: '0 2px 16px #b8860b22', padding: '2rem', position: 'relative' }}>
          <button type="button" onClick={() => { setCheckout(false); setSidebarOpen(true); }}
            style={{ position: 'absolute', top: 18, left: 18, background: 'none', border: 'none', color: '#b8860b', fontSize: 28, fontWeight: 700, cursor: 'pointer' }}
            aria-label="Back to cart"
          >&#8592;</button>
          <h2 style={{ textAlign: 'center', marginBottom: 24, color: '#111' }}>Checkout</h2>
          <div style={{ marginBottom: 18 }}>
            <label style={{ color: '#111', fontWeight: 600 }}>Name<br />
              <input name="name" value={form.name} onChange={handleFormChange} required placeholder="Enter your name" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16, marginTop: 4, color: '#222', background: '#fff' }} />
            </label>
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ color: '#111', fontWeight: 600 }}>Phone<br />
              <input name="phone" value={form.phone} onChange={handleFormChange} required placeholder="Enter your phone number" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16, marginTop: 4, color: '#222', background: '#fff' }} />
            </label>
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ color: '#111', fontWeight: 600 }}>Address<br />
              <input name="address" value={form.address} onChange={handleFormChange} required placeholder="Enter your address" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16, marginTop: 4, color: '#222', background: '#fff' }} />
            </label>
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ color: '#111', fontWeight: 600 }}>Payment Method<br />
              <select name="payment" value={form.payment} onChange={handleFormChange} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16, marginTop: 4, color: '#222', background: '#fff' }}>
                <option value="cod">Cash on Delivery</option>
                <option value="online">Online Payment</option>
              </select>
            </label>
          </div>
          {form.payment === 'online' && (
            <div style={{ textAlign: 'center', margin: '1.5rem 0' }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Scan to Pay</div>
              <img src="/qr.jpg" alt="QR Code" style={{ width: 180, height: 180, objectFit: 'contain', borderRadius: 12, background: '#eee', margin: '0 auto' }} />
            </div>
          )}
          <div style={{ marginBottom: 24 }}>
            {cart.length === 0 ? (
              <div style={{ color: '#888', textAlign: 'center' }}>Your cart is empty.</div>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} style={{ display: 'flex', alignItems: 'center', marginBottom: 12, background: '#fff', borderRadius: 10, boxShadow: '0 1px 6px #b8860b11', padding: '8px 12px' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 16, color: '#2d2100' }}>{item.name}</div>
                      <div style={{ color: '#2d2100', fontWeight: 600, fontSize: 15 }}>NPR {item.price} x {item.qty}</div>
                    </div>
                  </div>
                ))}
                <div style={{ textAlign: 'right', fontWeight: 800, color: '#b8860b', fontSize: 18, marginTop: 8, marginRight: 4 }}>
                  Total: NPR {total}
                </div>
              </>
            )}
          </div>
          <button type="submit" style={{ width: '100%', background: '#b8860b', color: '#fff', fontWeight: 700, fontSize: 20, border: 'none', borderRadius: 10, padding: '0.9rem 0', cursor: 'pointer', letterSpacing: 1, marginTop: 18 }}>
            Place Order
          </button>
        </form>
      )}
    </div>
  );
}

export default Order;