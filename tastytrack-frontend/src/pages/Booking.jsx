import { useState } from 'react';
import axios from 'axios';

const bookingOptions = [
  {
    id: 1,
    name: 'Table',
    image: 'http://localhost:3000/images/table.jpg',
    description: 'Book a table for dining. Suitable for small groups and families.'
  },
  {
    id: 2,
    name: 'Seminar Hall',
    image: 'http://localhost:3000/images/seminar-hall.jpg',
    description: 'Spacious seminar hall for meetings, workshops, and conferences.'
  },
  {
    id: 3,
    name: 'Party Hall',
    image: 'http://localhost:3000/images/party-hall.jpg',
    description: 'Large party hall for celebrations, birthdays, and events.'
  }
];

function Booking() {
  const [selected, setSelected] = useState(bookingOptions[0]);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    people: '',
    date: '',
    time: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalOption, setModalOption] = useState(null);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setSubmitted(false);
    setError('');
    try {
      const res = await axios.post('http://localhost:3000/booking', {
        name: form.name,
        phone: form.phone,
        email: form.email,
        people: form.people,
        booked_date: form.date,
        booked_time: form.time,
        type: selected.name
      });
      if (res.data && res.data.message) {
        setSubmitted(true);
        setForm({ name: '', phone: '', email: '', people: '', date: '', time: '' });
      } else {
        setError('Booking failed. Please try again.');
      }
    } catch (err) {
      setError('Booking failed. Please try again.');
    }
  };

  const openModal = option => {
    setModalOption(option);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalOption(null);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f6f3ee', padding: '2rem 0' }}>
      <div style={{ width: '100%', maxWidth: 1400, margin: '2rem auto', background: '#fff8f0', borderRadius: 20, boxShadow: '0 4px 24px rgba(184,134,11,0.08)', padding: '2.5rem 2vw' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem', color: '#2d2d2d', fontWeight: 700, letterSpacing: 1 }}>Book Your Experience</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '2rem', marginBottom: '2.5rem', width: '100%' }}>
          {bookingOptions.map(option => (
            <div key={option.id} style={{
              border: selected.id === option.id ? '3px solid #b8860b' : '2px solid #eee',
              borderRadius: 16,
              padding: 10,
              cursor: 'pointer',
              background: selected.id === option.id ? '#fffbe9' : '#f6f3ee',
              boxShadow: selected.id === option.id ? '0 4px 16px #b8860b22' : 'none',
              transition: 'all 0.2s',
              minWidth: 170,
              maxWidth: 340,
              textAlign: 'center',
              position: 'relative',
              outline: selected.id === option.id ? '2px solid #b8860b' : 'none',
              margin: '0 auto'
            }}
              onClick={() => setSelected(option)}
              onDoubleClick={() => openModal(option)}
            >
              <img src={option.image} alt={option.name} style={{ width: '100%', height: 110, objectFit: 'cover', borderRadius: 12, marginBottom: 8, boxShadow: '0 2px 8px #b8860b22' }} />
              <div style={{ fontWeight: 700, fontSize: 17, color: selected.id === option.id ? '#b8860b' : '#333' }}>{option.name}</div>
              <button type="button" onClick={e => { e.stopPropagation(); openModal(option); }} style={{
                marginTop: 6,
                background: '#b8860b',
                color: '#fff',
                border: 'none',
                borderRadius: 6,
                padding: '2px 10px',
                fontSize: 13,
                cursor: 'pointer',
                fontWeight: 600
              }}>View</button>
            </div>
          ))}
        </div>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 18 }}>
            <label style={{ color: '#2d2d2d', fontWeight: 500 }}>Name<br />
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Enter your name" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16, marginTop: 4 }} />
            </label>
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ color: '#2d2d2d', fontWeight: 500 }}>Phone<br />
              <input name="phone" value={form.phone} onChange={handleChange} required placeholder="Enter your phone number" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16, marginTop: 4 }} />
            </label>
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ color: '#2d2d2d', fontWeight: 500 }}>Email<br />
              <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Enter your email (optional)" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16, marginTop: 4 }} />
            </label>
          </div>
          <div style={{ marginBottom: 18 }}>
            <label style={{ color: '#2d2d2d', fontWeight: 500 }}>Estimated No. of People<br />
              <input name="people" value={form.people} onChange={handleChange} type="number" min="1" required placeholder="e.g. 4" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16, marginTop: 4 }} />
            </label>
          </div>
          <div style={{ marginBottom: 18, display: 'flex', gap: 18 }}>
            <label style={{ flex: 1, color: '#2d2d2d', fontWeight: 500 }}>Date<br />
              <input name="date" value={form.date} onChange={handleChange} type="date" required placeholder="Select date" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16, marginTop: 4 }} />
            </label>
            <label style={{ flex: 1, color: '#2d2d2d', fontWeight: 500 }}>Time<br />
              <input name="time" value={form.time} onChange={handleChange} type="time" required placeholder="Select time" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1.5px solid #b8860b', fontSize: 16, marginTop: 4 }} />
            </label>
          </div>
          <div style={{ marginBottom: 22, color: '#b8860b', fontWeight: 500, fontSize: 15 }}>
            * Cancellation must be done at least 2 hours before the booking time.
          </div>
          <button type="submit" style={{ width: '100%', background: '#b8860b', color: '#fff', fontWeight: 700, fontSize: 20, border: 'none', borderRadius: 10, padding: '0.9rem 0', cursor: 'pointer', letterSpacing: 1 }}>
            Book Now
          </button>
        </form>
        {submitted && (
          <div style={{ marginTop: 28, color: 'green', fontWeight: 700, textAlign: 'center', fontSize: 18 }}>
            Booking successful! We look forward to serving you.
          </div>
        )}
        {error && (
          <div style={{ marginTop: 28, color: 'red', fontWeight: 700, textAlign: 'center', fontSize: 18 }}>
            {error}
          </div>
        )}
      </div>
      {showModal && modalOption && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000
        }}>
          <div style={{
            background: '#fff', borderRadius: 20, padding: 32, minWidth: 340, maxWidth: '60vw', boxShadow: '0 4px 32px rgba(184,134,11,0.18)', position: 'relative', textAlign: 'center', width: '100%'
          }}>
            <button onClick={closeModal} style={{ position: 'absolute', top: 14, right: 18, background: 'none', border: 'none', fontSize: 30, cursor: 'pointer', color: '#b8860b' }}>&times;</button>
            <img src={modalOption.image} alt={modalOption.name} style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 14, marginBottom: 18 }} />
            <h2 style={{ margin: '1rem 0 0.5rem 0', color: '#b8860b' }}>{modalOption.name}</h2>
            <div style={{ fontSize: '1.1rem', color: '#444', marginBottom: 12 }}>{modalOption.description}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Booking;