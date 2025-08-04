function MenuItemModal({ item, onClose }) {
  if (!item) return null;
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
    }}>
      <div style={{
        background: '#fff', borderRadius: 16, padding: 32, minWidth: 320, maxWidth: 400, boxShadow: '0 4px 24px rgba(0,0,0,0.18)', position: 'relative', textAlign: 'center'
      }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 12, right: 16, background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: '#b8860b' }}>&times;</button>
        <img src={`http://localhost:3000${item.image}`} alt={item.name} style={{
          width: '100%',
          aspectRatio: '4/3',
          objectFit: 'cover',
          borderRadius: 10,
          marginBottom: 16,
          background: '#eee',
          display: 'block',
          padding: 0
        }} />
        <h2 style={{ margin: '1rem 0 0.5rem 0' }}>{item.name}</h2>
        <div style={{ color: '#b8860b', fontWeight: 600, marginBottom: '0.5rem', fontSize: 20 }}>
          NPR {item.price}
        </div>
        <div style={{ fontSize: '1rem', color: '#444', marginBottom: 12 }}>{item.description}</div>
      </div>
    </div>
  );
}

export default MenuItemModal; 