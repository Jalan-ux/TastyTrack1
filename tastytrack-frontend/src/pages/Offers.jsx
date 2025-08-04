import { useEffect, useState } from 'react';
import { useCart } from '../components/CartContext';
import CartSidebar from '../components/CartSidebar';
import axios from 'axios';

function Offers() {
  const [offers, setOffers] = useState([]);
  const [user] = useState({ loggedIn: false, membership_status: 'regular' });
  const { addToCart, cart, clearCart, total } = useCart();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', payment: 'cod' });
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:3000/offers')
      .then(res => setOffers(res.data))
      .catch(() => setOffers([]));
  }, []);

  function handleCheckout() {
    setCheckout(true);
    setSidebarOpen(false);
  }

  function handleFormChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handlePlaceOrder(e) {
    e.preventDefault();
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

  // Filter offers based on eligibility
  const visibleOffers = offers.filter(
    offer => offer.eligibility === 'all' || (user.loggedIn && user.membership_status === 'member')
  );

  return (
    <div style={{
      maxWidth: 1400,
      margin: '2rem auto',
      padding: '1rem 2vw',
      background: 'linear-gradient(135deg, #f9f6f1 60%, #f6e9d7 100%)',
      borderRadius: 24,
      boxShadow: '0 8px 32px rgba(184,134,11,0.10), 0 2px 8px #b8860b22',
    }}>
      {orderPlaced ? (
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <h2>Thank you for your order!</h2>
          <p>We have received your order and will process it soon.</p>
        </div>
      ) : checkout ? (
        <form onSubmit={handlePlaceOrder} style={{ maxWidth: 500, margin: '2rem auto', background: '#f6f3ee', borderRadius: 16, boxShadow: '0 2px 16px #b8860b22', padding: '2rem', position: 'relative' }}>
          <button type="button" onClick={() => { setCheckout(false); setSidebarOpen(true); }}
            style={{ position: 'absolute', top: 18, left: 18, background: 'none', border: 'none', color: '#b8860b', fontSize: 28, fontWeight: 700, cursor: 'pointer' }}
            aria-label="Back to cart"
          >&#8592;</button>
          <h2 style={{ textAlign: 'center', marginBottom: 24, color: '#111' }}>Checkout</h2>
          {/* Cart summary */}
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
          <button type="submit" style={{ width: '100%', background: '#b8860b', color: '#fff', fontWeight: 700, fontSize: 20, border: 'none', borderRadius: 10, padding: '0.9rem 0', cursor: 'pointer', letterSpacing: 1, marginTop: 18 }}>
            Place Order
          </button>
        </form>
      ) : (
        <>
          <h1 style={{
            textAlign: 'center',
            marginBottom: '1.5rem',
            fontSize: '2.8rem',
            fontWeight: 800,
            letterSpacing: 1,
            fontFamily: 'Playfair Display, serif',
            color: '#b8860b',
            textShadow: '0 2px 12px #f6e9d7',
          }}>Exclusive Offers</h1>
          <div style={{ textAlign: 'center', marginBottom: 18, color: '#b8860b', fontWeight: 600, fontSize: 18 }}>
            All offers are visible. <span style={{ color: '#b8860b' }}>Member-only</span> offers can only be ordered by members. Become a member to unlock all discounts!
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
            {offers.map(offer => {
              const discounted = Math.round(offer.price * (1 - offer.discount / 100));
              const isMemberOnly = offer.eligibility === 'member';
              const canOrder = !isMemberOnly || (user.loggedIn && user.membership_status === 'member');
              return (
                <div
                  key={offer.id}
                  style={{
                    background: 'linear-gradient(120deg, #fffbe9 80%, #f6e9d7 100%)',
                    borderRadius: 18,
                    boxShadow: '0 6px 32px rgba(184,134,11,0.10), 0 1.5px 6px #b8860b22',
                    padding: '2rem 1.5rem 1.5rem 1.5rem',
                    textAlign: 'center',
                    position: 'relative',
                    border: '1.5px solid #e5d6b2',
                    transition: 'transform 0.18s, box-shadow 0.18s',
                    cursor: canOrder ? 'pointer' : 'not-allowed',
                    minHeight: 420,
                    marginBottom: 8,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-6px) scale(1.03)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
                >
                  <img
                    src={offer.image.startsWith('http') ? offer.image : `http://localhost:3000${offer.image}`}
                    alt={offer.name}
                    style={{
                      width: '100%',
                      height: 220,
                      objectFit: 'contain',
                      objectPosition: 'center',
                      borderRadius: 14,
                      marginBottom: 12,
                      boxShadow: '0 2px 12px rgba(184,134,11,0.10)',
                      border: '2px solid #f6f3ee',
                      background: '#fff',
                      display: 'block',
                    }}
                  />
                  <div style={{
                    fontWeight: 700,
                    fontSize: '1.45rem',
                    marginBottom: 6,
                    color: '#111',
                    letterSpacing: 0.5,
                    fontFamily: 'Playfair Display, serif',
                    textShadow: '0 1px 6px #f6e9d7',
                  }}>{offer.name}</div>
                  <div style={{ color: '#b8860b', fontWeight: 700, marginBottom: 6, fontSize: 18 }}>
                    <span style={{ textDecoration: 'line-through', color: '#888', marginRight: 8, fontWeight: 500 }}>NPR {offer.price}</span>
                    <span>NPR {discounted}</span>
                  </div>
                  <div style={{
                    color: isMemberOnly ? '#b8860b' : '#228B22',
                    fontWeight: 700,
                    marginBottom: 8,
                    fontSize: 18,
                    fontFamily: 'Playfair Display, serif',
                    letterSpacing: 0.5,
                    textShadow: isMemberOnly ? '0 1px 6px #f6e9d7' : 'none',
                  }}>
                    {isMemberOnly ? 'Members Only' : 'Available for All'}
                  </div>
                  <div style={{ background: 'linear-gradient(90deg, #b8860b 60%, #e5d6b2 100%)', color: '#fff', borderRadius: 20, padding: '6px 18px', fontWeight: 700, display: 'inline-block', marginBottom: 10, fontSize: 16, boxShadow: '0 1.5px 6px #b8860b22' }}>
                    {offer.discount}% OFF
                  </div>
                  <br />
                  <button
                    disabled={!canOrder}
                    style={{
                      marginTop: 14,
                      width: '100%',
                      background: canOrder ? 'linear-gradient(90deg, #b8860b 60%, #e5d6b2 100%)' : '#ccc',
                      color: canOrder ? '#fff' : '#888',
                      fontWeight: 800,
                      fontSize: 18,
                      border: 'none',
                      borderRadius: 12,
                      padding: '1rem 0',
                      cursor: canOrder ? 'pointer' : 'not-allowed',
                      opacity: canOrder ? 1 : 0.7,
                      boxShadow: canOrder ? '0 2px 12px #b8860b22' : 'none',
                      letterSpacing: 1,
                      transition: 'background 0.18s, color 0.18s',
                    }}
                    title={isMemberOnly && !canOrder ? 'Only members can order this offer.' : ''}
                    onClick={() => {
                      if (canOrder) {
                        let imageUrl = offer.image;
                        if (!imageUrl.startsWith('http')) {
                          imageUrl = `http://localhost:3000${imageUrl}`;
                        }
                        addToCart({
                          id: offer.id,
                          name: offer.name,
                          price: discounted,
                          image: imageUrl,
                          qty: 1
                        });
                        setSidebarOpen(true);
                      }
                    }}
                  >
                    {canOrder ? 'Order Now' : 'Members Only'}
                  </button>
                </div>
              );
            })}
          </div>
          <CartSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onCheckout={handleCheckout} />
        </>
      )}
    </div>
  );
}

export default Offers;