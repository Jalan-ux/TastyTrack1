import { useEffect, useState } from 'react';
import axios from 'axios';
import MenuItemModal from '../components/MenuItemModal';

function Menu() {
  const [menu, setMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3000/menu')
      .then(res => {
        setMenu(res.data);
        setLoading(false);
      })
      .catch(err => {
        setLoading(false);
        setMenu(null);
      });
  }, []);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Loading menu...</div>;
  if (!menu) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Failed to load menu.</div>;

  return (
    <div style={{ width: '100%', margin: '2rem 0', padding: 0 }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Our Menu</h1>
      {Object.entries(menu).map(([category, items]) => (
        <div key={category} style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ color: '#b8860b', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            marginTop: '1rem',
            width: '100%'
          }}>
            {items.map(item => (
              <div key={item.id} style={{
                background: '#fff',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                width: '100%',
                padding: '1rem',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'transform 0.15s'
              }}
                onClick={() => setSelectedItem(item)}
              >
                <img
                  src={`http://localhost:3000${item.image}`}
                  alt={item.name}
                  style={{
                    width: '100%',
                    aspectRatio: '4/3',
                    objectFit: 'cover',
                    display: 'block',
                    borderRadius: '8px',
                    background: '#eee',
                    margin: 0,
                    padding: 0
                  }}
                />
                <div style={{
                  margin: '1rem 0 0.5rem 0',
                  fontWeight: 600,
                  fontSize: '1.1rem',
                  color: '#222'
                }}>
                  {item.name}
                  <div style={{ color: '#b8860b', fontWeight: 600 }}>
                    NPR {item.price}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <MenuItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}

export default Menu;