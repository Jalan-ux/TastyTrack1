const { pool, databaseName } = require('../config/db');
const menu = require('../data/menu');
const memberOffers = require('../data/memberOffers');

// Menu Management
exports.addMenuItem = async (req, res) => {
  const { name, price, category, description, image } = req.body;
  
  if (!name || !price || !category || !description || !image) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    // Generate new ID
    const newId = Math.max(...Object.values(menu).flat().map(item => item.id)) + 1;
    
    const newItem = {
      id: newId,
      name,
      price: parseInt(price),
      description,
      image
    };

    // Add to menu data
    if (!menu[category]) {
      menu[category] = [];
    }
    menu[category].push(newItem);

    res.json({ message: 'Menu item added successfully!', item: newItem });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add menu item.' });
  }
};

exports.updateMenuItem = async (req, res) => {
  const { id } = req.params;
  const { name, price, category, description, image } = req.body;
  
  if (!name || !price || !category || !description || !image) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    // Find and update item
    let found = false;
    for (const cat in menu) {
      const itemIndex = menu[cat].findIndex(item => item.id === parseInt(id));
      if (itemIndex !== -1) {
        menu[cat][itemIndex] = {
          id: parseInt(id),
          name,
          price: parseInt(price),
          description,
          image
        };
        found = true;
        break;
      }
    }

    if (!found) {
      return res.status(404).json({ error: 'Menu item not found.' });
    }

    res.json({ message: 'Menu item updated successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update menu item.' });
  }
};

exports.deleteMenuItem = async (req, res) => {
  const { id } = req.params;

  try {
    // Find and delete item
    let found = false;
    for (const cat in menu) {
      const itemIndex = menu[cat].findIndex(item => item.id === parseInt(id));
      if (itemIndex !== -1) {
        menu[cat].splice(itemIndex, 1);
        found = true;
        break;
      }
    }

    if (!found) {
      return res.status(404).json({ error: 'Menu item not found.' });
    }

    res.json({ message: 'Menu item deleted successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete menu item.' });
  }
};

// Offers Management
exports.addOffer = async (req, res) => {
  const { name, price, discount, eligibility, image } = req.body;
  
  if (!name || !price || !discount || !eligibility || !image) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    // Generate new ID
    const newId = Math.max(...memberOffers.map(offer => offer.id)) + 1;
    
    const newOffer = {
      id: newId,
      name,
      price: parseInt(price),
      discount: parseInt(discount),
      eligibility,
      image
    };

    memberOffers.push(newOffer);

    res.json({ message: 'Offer added successfully!', offer: newOffer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add offer.' });
  }
};

exports.updateOffer = async (req, res) => {
  const { id } = req.params;
  const { name, price, discount, eligibility, image } = req.body;
  
  if (!name || !price || !discount || !eligibility || !image) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const offerIndex = memberOffers.findIndex(offer => offer.id === parseInt(id));
    
    if (offerIndex === -1) {
      return res.status(404).json({ error: 'Offer not found.' });
    }

    memberOffers[offerIndex] = {
      id: parseInt(id),
      name,
      price: parseInt(price),
      discount: parseInt(discount),
      eligibility,
      image
    };

    res.json({ message: 'Offer updated successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update offer.' });
  }
};

exports.deleteOffer = async (req, res) => {
  const { id } = req.params;

  try {
    const offerIndex = memberOffers.findIndex(offer => offer.id === parseInt(id));
    
    if (offerIndex === -1) {
      return res.status(404).json({ error: 'Offer not found.' });
    }

    memberOffers.splice(offerIndex, 1);

    res.json({ message: 'Offer deleted successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete offer.' });
  }
};

// Booking Management
exports.getAllBookings = async (req, res) => {
  try {
    const [bookings] = await pool.execute(
      'SELECT * FROM bookings ORDER BY id DESC'
    );
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch bookings.' });
  }
};

exports.updateBookingStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: 'Status is required.' });
  }

  try {
    const [result] = await pool.execute(
      'UPDATE bookings SET status = ? WHERE id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Booking not found.' });
    }

    res.json({ message: 'Booking status updated successfully!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update booking status.' });
  }
};

// Check booking availability
exports.checkBookingAvailability = async (req, res) => {
  const { type, date, time } = req.query;

  if (!type || !date || !time) {
    return res.status(400).json({ error: 'Type, date, and time are required.' });
  }

  try {
    const [bookings] = await pool.execute(
      'SELECT * FROM bookings WHERE type = ? AND booked_date = ? AND booked_time = ? AND status != "cancelled"',
      [type, date, time]
    );

    const isAvailable = bookings.length === 0;
    res.json({ 
      available: isAvailable,
      message: isAvailable ? 'Available for booking' : 'Already booked at this time'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to check booking availability.' });
  }
}; 

// Order Management
exports.getAllOrders = async (req, res) => {
  try {
    const [orders] = await pool.execute(
      'SELECT id, name, phone, address, email, ordered_item, paymentMethod, created_at FROM orders ORDER BY created_at DESC'
    );
    // Parse ordered_item JSON for each order
    const parsedOrders = orders.map(order => ({
      ...order,
      ordered_item: JSON.parse(order.ordered_item)
    }));
    res.json(parsedOrders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch orders.' });
  }
}; 

// List all table names in the database
exports.getAllTableNames = async (req, res) => {
  try {
    const [tables] = await pool.execute('SHOW TABLES');
    // The key is 'Tables_in_<database>'
    const key = `Tables_in_${databaseName}`;
    const tableNames = tables.map(row => row[key]);
    res.json({ tables: tableNames });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch table names.' });
  }
};

// Fetch all data from a given table
exports.getTableData = async (req, res) => {
  const { table } = req.params;
  try {
    // Prevent SQL injection by only allowing alphanumeric and underscore
    if (!/^[a-zA-Z0-9_]+$/.test(table)) {
      return res.status(400).json({ error: 'Invalid table name.' });
    }
    const [rows] = await pool.execute(`SELECT * FROM \`${table}\``);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch table data.' });
  }
}; 

// User Management
exports.getAllUsers = async (req, res) => {
  try {
    const [users] = await pool.execute('SELECT * FROM users ORDER BY id DESC');
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch users.' });
  }
};

exports.getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const [users] = await pool.execute('SELECT * FROM users WHERE id = ?', [id]);
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found.' });
    }
    res.json(users[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch user.' });
  }
}; 