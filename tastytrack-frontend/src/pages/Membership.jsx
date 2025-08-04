import { useState } from 'react';
import axios from 'axios';
import { useUser } from '../components/UserContext';

function Membership() {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [message, setMessage] = useState('');
  const { user, login } = useUser();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSignup(e) {
    e.preventDefault();
    axios.post('http://localhost:3000/auth/signup', form)
      .then(res => {
        setMessage('Signup successful! Please log in.');
        setIsSignup(false);
        setForm({ name: '', email: '', phone: '', password: '' });
      })
      .catch(() => setMessage('Signup failed. Please try again.'));
  }

  function handleLogin(e) {
    e.preventDefault();
    axios.post('http://localhost:3000/auth/login', { identifier: form.email || form.phone, password: form.password })
      .then(res => {
        // Assume backend returns user info: { name, email, phone }
        login(res.data.user || { name: 'User', email: form.email, phone: form.phone });
        setMessage('Login successful!');
      })
      .catch(() => setMessage('Login failed. Please try again.'));
  }

  if (user) return (
    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
      <h2>Welcome, {user.name}!</h2>
      <div style={{ marginTop: 16, color: '#333' }}>Email: {user.email}</div>
      <div style={{ color: '#333' }}>Phone: {user.phone}</div>
    </div>
  );

  return (
    <div style={{ maxWidth: 400, margin: '3rem auto', background: '#fff', borderRadius: 16, boxShadow: '0 2px 16px #b8860b22', padding: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <button onClick={() => { setIsSignup(false); setMessage(''); }} style={{ marginRight: 12, fontWeight: !isSignup ? 700 : 400 }}>Login</button>
        <button onClick={() => { setIsSignup(true); setMessage(''); }} style={{ fontWeight: isSignup ? 700 : 400 }}>Signup</button>
      </div>
      {isSignup ? (
        <form onSubmit={handleSignup}>
          <div style={{ marginBottom: 16 }}>
            <input name="name" value={form.name} onChange={handleChange} required placeholder="Name" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16 }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <input name="email" value={form.email} onChange={handleChange} required placeholder="Email" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16 }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <input name="phone" value={form.phone} onChange={handleChange} required placeholder="Phone" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16 }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <input name="password" value={form.password} onChange={handleChange} required placeholder="Password" type="password" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16 }} />
          </div>
          <button type="submit" style={{ width: '100%', background: '#b8860b', color: '#fff', fontWeight: 700, fontSize: 18, border: 'none', borderRadius: 8, padding: '0.8rem 0', cursor: 'pointer' }}>Signup</button>
        </form>
      ) : (
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: 16 }}>
            <input name="email" value={form.email} onChange={handleChange} required placeholder="Email or Phone" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16 }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <input name="password" value={form.password} onChange={handleChange} required placeholder="Password" type="password" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16 }} />
          </div>
          <button type="submit" style={{ width: '100%', background: '#b8860b', color: '#fff', fontWeight: 700, fontSize: 18, border: 'none', borderRadius: 8, padding: '0.8rem 0', cursor: 'pointer' }}>Login</button>
        </form>
      )}
      {message && <div style={{ marginTop: 18, color: message.includes('success') ? 'green' : 'red', textAlign: 'center' }}>{message}</div>}
    </div>
  );
}

export default Membership;