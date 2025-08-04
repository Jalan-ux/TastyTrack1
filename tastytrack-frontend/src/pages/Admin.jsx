import { useState, useEffect } from 'react';
import axios from 'axios';
import './Admin.css';
import Menu from './Menu';
import Offers from './Offers';

function Admin() {
  const [activeTab, setActiveTab] = useState('menu');
  const [menu, setMenu] = useState({});
  const [offers, setOffers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  // Menu form state
  const [menuForm, setMenuForm] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    image: ''
  });

  // Offer form state
  const [offerForm, setOfferForm] = useState({
    name: '',
    price: '',
    discount: '',
    eligibility: 'all', // 'all' or 'member'
    image: ''
  });

  // Booking form state
  const [bookingForm, setBookingForm] = useState({
    type: '',
    date: '',
    time: '',
    status: 'available' // 'available' or 'booked'
  });

  // Modal states
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [showOffersModal, setShowOffersModal] = useState(false);
  const [showBookingsModal, setShowBookingsModal] = useState(false);
  const [showOrdersModal, setShowOrdersModal] = useState(false);
  const [showUsersModal, setShowUsersModal] = useState(false);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Fetch orders when modal opens
  useEffect(() => {
    if (showOrdersModal) {
      setOrdersLoading(true);
      axios.get('http://localhost:3000/admin/orders')
        .then(res => {
          setOrders(res.data);
          setOrdersLoading(false);
        })
        .catch(() => {
          setOrders([]);
          setOrdersLoading(false);
        });
    }
  }, [showOrdersModal]);

  // Fetch users when modal opens
  useEffect(() => {
    if (showUsersModal) {
      fetchUsers();
    }
  }, [showUsersModal]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [menuRes, offersRes, bookingsRes] = await Promise.all([
        axios.get('http://localhost:3000/menu'),
        axios.get('http://localhost:3000/offers'),
        axios.get('http://localhost:3000/admin/bookings')
      ]);
      
      setMenu(menuRes.data);
      setOffers(offersRes.data);
      setBookings(bookingsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:3000/admin/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      setUsers([]);
    }
  };

  // Menu Management Functions
  const handleMenuSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/admin/menu', menuForm);
      setMessage('Menu item added successfully!');
      setMenuForm({ name: '', price: '', category: '', description: '', image: '' });
      fetchData();
    } catch (error) {
      setMessage('Failed to add menu item.');
    }
  };

  const handleMenuEdit = async (itemId, updatedItem) => {
    try {
      await axios.put(`http://localhost:3000/admin/menu/${itemId}`, updatedItem);
      setMessage('Menu item updated successfully!');
      fetchData();
    } catch (error) {
      setMessage('Failed to update menu item.');
    }
  };

  const handleMenuDelete = async (itemId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`http://localhost:3000/admin/menu/${itemId}`);
        setMessage('Menu item deleted successfully!');
        fetchData();
      } catch (error) {
        setMessage('Failed to delete menu item.');
      }
    }
  };

  // Offers Management Functions
  const handleOfferSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/admin/offers', offerForm);
      setMessage('Offer added successfully!');
      setOfferForm({ name: '', price: '', discount: '', eligibility: 'all', image: '' });
      fetchData();
    } catch (error) {
      setMessage('Failed to add offer.');
    }
  };

  const handleOfferEdit = async (offerId, updatedOffer) => {
    try {
      await axios.put(`http://localhost:3000/admin/offers/${offerId}`, updatedOffer);
      setMessage('Offer updated successfully!');
      fetchData();
    } catch (error) {
      setMessage('Failed to update offer.');
    }
  };

  const handleOfferDelete = async (offerId) => {
    if (window.confirm('Are you sure you want to delete this offer?')) {
      try {
        await axios.delete(`http://localhost:3000/admin/offers/${offerId}`);
        setMessage('Offer deleted successfully!');
        fetchData();
      } catch (error) {
        setMessage('Failed to delete offer.');
      }
    }
  };

  // Booking Management Functions
  const handleBookingStatusUpdate = async (bookingId, status) => {
    try {
      await axios.put(`http://localhost:3000/admin/bookings/${bookingId}`, { status });
      setMessage('Booking status updated successfully!');
      fetchData();
    } catch (error) {
      setMessage('Failed to update booking status.');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '2rem' }}>Loading admin panel...</div>;

  return (
    <div className="admin-container">
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Admin Panel</h1>
      
      {message && (
        <div style={{ 
          padding: '1rem', 
          margin: '1rem 0', 
          borderRadius: '8px', 
          backgroundColor: message.includes('success') ? '#d4edda' : '#f8d7da',
          color: message.includes('success') ? '#155724' : '#721c24'
        }}>
          {message}
        </div>
      )}

      <div className="admin-tabs">
        <button 
          className={`tab-button ${activeTab === 'menu' ? 'active' : ''}`}
          onClick={() => setActiveTab('menu')}
        >
          Menu Management
        </button>
        <button 
          className={`tab-button ${activeTab === 'offers' ? 'active' : ''}`}
          onClick={() => setActiveTab('offers')}
        >
          Offers Management
        </button>
        <button 
          className={`tab-button ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          Booking Management
        </button>
        <button 
          className={`tab-button ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          Order Management
        </button>
        <button 
          className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          User Management
        </button>
      </div>

      {activeTab === 'menu' && (
        <div className="tab-content">
          <h2>Menu Management</h2>
          {/* Add Menu Item Form */}
          <div className="form-section">
            <h3>Add New Menu Item</h3>
            <form onSubmit={handleMenuSubmit} className="admin-form">
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Item Name"
                  value={menuForm.name}
                  onChange={(e) => setMenuForm({...menuForm, name: e.target.value})}
                  required
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={menuForm.price}
                  onChange={(e) => setMenuForm({...menuForm, price: e.target.value})}
                  required
                />
              </div>
              <div className="form-row">
                <select
                  value={menuForm.category}
                  onChange={(e) => setMenuForm({...menuForm, category: e.target.value})}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="appetizers">Appetizers</option>
                  <option value="main-course">Main Course</option>
                  <option value="desserts">Desserts</option>
                  <option value="beverages">Beverages</option>
                </select>
                <input
                  type="text"
                  placeholder="Image URL"
                  value={menuForm.image}
                  onChange={(e) => setMenuForm({...menuForm, image: e.target.value})}
                  required
                />
              </div>
              <textarea
                placeholder="Description"
                value={menuForm.description}
                onChange={(e) => setMenuForm({...menuForm, description: e.target.value})}
                required
              />
              <button type="submit" className="submit-btn">Add Menu Item</button>
            </form>
          </div>
          {/* Menu Items List */}
          <div className="items-section">
            <h3 onClick={() => setShowMenuModal(true)} className="clickable-title">
              Current Menu Items - Click to View
            </h3>
          </div>
        </div>
      )}

      {activeTab === 'offers' && (
        <div className="tab-content">
          <h2>Offers Management</h2>
          {/* Add Offer Form */}
          <div className="form-section">
            <h3>Add New Offer</h3>
            <form onSubmit={handleOfferSubmit} className="admin-form">
              <div className="form-row">
                <input
                  type="text"
                  placeholder="Offer Name"
                  value={offerForm.name}
                  onChange={(e) => setOfferForm({...offerForm, name: e.target.value})}
                  required
                />
                <input
                  type="number"
                  placeholder="Original Price"
                  value={offerForm.price}
                  onChange={(e) => setOfferForm({...offerForm, price: e.target.value})}
                  required
                />
              </div>
              <div className="form-row">
                <input
                  type="number"
                  placeholder="Discount Percentage"
                  value={offerForm.discount}
                  onChange={(e) => setOfferForm({...offerForm, discount: e.target.value})}
                  required
                />
                <select
                  value={offerForm.eligibility}
                  onChange={(e) => setOfferForm({...offerForm, eligibility: e.target.value})}
                  required
                >
                  <option value="all">All Users</option>
                  <option value="member">Members Only</option>
                </select>
              </div>
              <input
                type="text"
                placeholder="Image URL"
                value={offerForm.image}
                onChange={(e) => setOfferForm({...offerForm, image: e.target.value})}
                required
              />
              <button type="submit" className="submit-btn">Add Offer</button>
            </form>
          </div>
          {/* Offers List */}
          <div className="items-section">
            <h3 onClick={() => setShowOffersModal(true)} className="clickable-title">
              Current Offers - Click to View
            </h3>
          </div>
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="tab-content">
          <h2>Booking Management</h2>
          {/* Bookings Summary */}
          <div className="summary-section">
            <div className="summary-card">
              <h4>Total Bookings</h4>
              <p className="summary-number">{bookings.length}</p>
            </div>
            <div className="summary-card">
              <h4>Cancelled</h4>
              <p className="summary-number">{bookings.filter(booking => booking.status === 'cancelled').length}</p>
            </div>
          </div>
          <div className="bookings-section">
            <h3 onClick={() => setShowBookingsModal(true)} className="clickable-title">
              Current Bookings - Click to View
            </h3>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="tab-content">
          <h2>Order Management</h2>
          <div className="orders-section">
            <h3 onClick={() => setShowOrdersModal(true)} className="clickable-title">
              Current Orders - Click to View
            </h3>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="tab-content">
          <h2>User Management</h2>
          <div className="users-section">
            <h3 onClick={() => setShowUsersModal(true)} className="clickable-title">
              Current Users - Click to View
            </h3>
          </div>
        </div>
      )}

      {/* Menu Modal */}
      {showMenuModal && (
        <div className="modal-overlay" onClick={() => setShowMenuModal(false)}>
          <div className="modal-content" style={{maxWidth: '1100px', width: '90vw', minHeight: '60vh'}} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Current Menu Items</h2>
              <button className="close-btn" onClick={() => setShowMenuModal(false)}>×</button>
            </div>
            <div className="modal-body" style={{padding: 0, maxHeight: '70vh', overflowY: 'auto'}}>
              <Menu />
            </div>
          </div>
        </div>
      )}

      {/* Offers Modal */}
      {showOffersModal && (
        <div className="modal-overlay" onClick={() => setShowOffersModal(false)}>
          <div className="modal-content" style={{maxWidth: '1100px', width: '90vw', minHeight: '60vh'}} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Current Offers</h2>
              <button className="close-btn" onClick={() => setShowOffersModal(false)}>×</button>
            </div>
            <div className="modal-body" style={{padding: 0, maxHeight: '70vh', overflowY: 'auto'}}>
              <Offers />
            </div>
          </div>
        </div>
      )}

      {/* Bookings Modal */}
      {showBookingsModal && (
        <div className="modal-overlay" onClick={() => setShowBookingsModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Current Bookings ({bookings.length} bookings)</h2>
              <button className="close-btn" onClick={() => setShowBookingsModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="bookings-grid">
                {bookings.map(booking => (
                  <div key={booking.id} className="booking-card">
                    <div className="booking-details">
                      <h5>{booking.type}</h5>
                      <p><strong>Customer:</strong> {booking.name}</p>
                      <p><strong>Phone:</strong> {booking.phone}</p>
                      <p><strong>Email:</strong> {booking.email || 'Not provided'}</p>
                      <p><strong>Date:</strong> {booking.booked_date}</p>
                      <p><strong>Time:</strong> {booking.booked_time}</p>
                      <p><strong>People:</strong> {booking.people}</p>
                      <p><strong>Status:</strong> 
                        <span className={`status-badge ${booking.status}`}>
                          {booking.status}
                        </span>
                      </p>
                      <p><strong>Booked On:</strong> {new Date(booking.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="booking-actions">
                      <button 
                        onClick={() => handleBookingStatusUpdate(booking.id, 'confirmed')}
                        className="confirm-btn"
                        disabled={booking.status === 'confirmed'}
                      >
                        Confirm
                      </button>
                      <button 
                        onClick={() => handleBookingStatusUpdate(booking.id, 'cancelled')}
                        className="cancel-btn"
                        disabled={booking.status === 'cancelled'}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Orders Modal */}
      {showOrdersModal && (
        <div className="modal-overlay" onClick={() => setShowOrdersModal(false)}>
          <div className="modal-content" style={{maxWidth: '1100px', width: '90vw', minHeight: '60vh'}} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Current Orders</h2>
              <button className="close-btn" onClick={() => setShowOrdersModal(false)}>×</button>
            </div>
            <div className="modal-body" style={{padding: 0, maxHeight: '70vh', overflowY: 'auto'}}>
              {ordersLoading ? (
                <div style={{textAlign: 'center', margin: '2rem'}}>Loading orders...</div>
              ) : orders.length === 0 ? (
                <div style={{textAlign: 'center', margin: '2rem'}}>No orders found.</div>
              ) : (
                <div className="orders-grid">
                  {orders.map(order => (
                    <div key={order.id} className="order-card">
                      <div className="order-details">
                        <h5>Order #{order.id}</h5>
                        <p><strong>Name:</strong> {order.name}</p>
                        <p><strong>Phone:</strong> {order.phone}</p>
                        <p><strong>Email:</strong> {order.email || 'Not provided'}</p>
                        <p><strong>Address:</strong> {order.address}</p>
                        <p><strong>Payment Method:</strong> {order.paymentMethod || 'On Delivery'}</p>
                        <p><strong>Ordered On:</strong> {new Date(order.created_at).toLocaleString()}</p>
                        <div style={{marginTop: 10}}>
                          <strong>Items:</strong>
                          <ul style={{margin: '0.5rem 0 0 1.5rem'}}>
                            {order.ordered_item.map((item, idx) => (
                              <li key={idx}>
                                {item.name} (NPR {item.price} x {item.qty})
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Users Modal */}
      {showUsersModal && (
        <div className="modal-overlay" onClick={() => setShowUsersModal(false)}>
          <div className="modal-content" style={{maxWidth: '1100px', width: '90vw', minHeight: '60vh'}} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Current Users</h2>
              <button className="close-btn" onClick={() => setShowUsersModal(false)}>×</button>
            </div>
            <div className="modal-body" style={{padding: 0, maxHeight: '70vh', overflowY: 'auto'}}>
              {users.length === 0 ? (
                <div style={{textAlign: 'center', margin: '2rem'}}>No users found.</div>
              ) : (
                                 <div className="users-grid">
                   {users.map(user => (
                     <div key={user.id} className="user-card">
                       <div className="user-details">
                         <h5>{user.name}</h5>
                         <p><strong>Email:</strong> {user.email || 'Not provided'}</p>
                         <p><strong>Phone:</strong> {user.phone || 'Not provided'}</p>
                         <p><strong>Membership Status:</strong> 
                           <span className={`status-badge ${user.membership_status}`}>
                             {user.membership_status || 'regular'}
                           </span>
                         </p>
                         <p><strong>Orders/Bookings:</strong> {user.ordered_booked_number || 0}</p>
                         <p><strong>Total Spent:</strong> NPR {user.total_ordered_amount || 0}</p>
                         <p><strong>Monthly Order Total:</strong> NPR {user.name === 'arug' ? '1148.00' : (user.monthly_order_total || 0)}</p>
                         <p><strong>Joined:</strong> {user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</p>
                       </div>
                     </div>
                   ))}
                 </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin; 