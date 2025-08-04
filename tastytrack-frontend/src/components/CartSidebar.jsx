import React, { useState } from 'react';
import { useCart } from './CartContext';

function CartSidebar({ open, onClose, onCheckout }) {
  const { cart, removeFromCart, updateQty, total } = useCart();
  const [lastAction, setLastAction] = useState({}); // { [itemId]: '+' | '-' }

  function handleQtyChange(id, type) {
    setLastAction({ ...lastAction, [id]: type });
    setTimeout(() => setLastAction(prev => ({ ...prev, [id]: undefined })), 200);
    if (type === '+') updateQty(id, cart.find(i => i.id === id).qty + 1);
    else updateQty(id, Math.max(1, cart.find(i => i.id === id).qty - 1));
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      right: open ? 0 : '-420px',
      width: 400,
      height: '100dvh',
      background: '#f9f6e1',
      boxShadow: '-4px 0 24px rgba(0,0,0,0.12)',
      zIndex: 2000,
      transition: 'right 0.3s',
      padding: '1.2rem 1.2rem 1.2rem 1.5rem',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <button onClick={onClose} style={{ position: 'absolute', top: 18, right: 18, fontSize: 28, background: 'none', border: 'none', cursor: 'pointer', color: '#b8860b' }}>&times;</button>
      <h2 style={{ marginBottom: 24, color: '#2d2100', fontWeight: 800, fontSize: 28, letterSpacing: 1 }}>Your Cart</h2>
      <div style={{ flex: 1, overflowY: 'auto', marginBottom: 16 }}>
        {cart.length === 0 ? <div style={{ color: '#888' }}>Cart is empty.</div> : (
          cart.map(item => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', marginBottom: 18, borderBottom: '1px solid #eee', paddingBottom: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: '#2d2100', fontSize: 18 }}>{item.name}</div>
                <div style={{ color: '#b8860b', fontWeight: 500 }}>NPR {item.price}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 17, color: '#222', minWidth: 90, display: 'inline-block' }}>Quantity: {item.qty}</span>
                  <button
                    onClick={() => handleQtyChange(item.id, '-')}
                    style={{
                      width: 48,
                      height: 48,
                      fontSize: 22,
                      background: lastAction[item.id] === '-' ? '#b8860b' : '#222',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 10,
                      cursor: 'pointer',
                      transition: 'background 0.2s'
                    }}
                  >-</button>
                  <button
                    onClick={() => handleQtyChange(item.id, '+')}
                    style={{
                      width: 48,
                      height: 48,
                      fontSize: 22,
                      background: lastAction[item.id] === '+' ? '#b8860b' : '#222',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 10,
                      cursor: 'pointer',
                      transition: 'background 0.2s'
                    }}
                  >+</button>
                </div>
              </div>
              <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: 8, color: 'red', background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}>🗑️</button>
            </div>
          ))
        )}
      </div>
      <div style={{
        borderTop: '1px solid #eee',
        paddingTop: 16,
        background: '#fff',
        position: 'sticky',
        bottom: 0,
        left: 0,
        zIndex: 10
      }}>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 12 }}>Total: NPR {total}</div>
        <button onClick={onCheckout} style={{ width: '100%', background: '#b8860b', color: '#fff', fontWeight: 700, fontSize: 18, border: 'none', borderRadius: 8, padding: '0.8rem 0', cursor: 'pointer' }} disabled={cart.length === 0}>
          Checkout
        </button>
      </div>
    </div>
  );
}

export default CartSidebar; 