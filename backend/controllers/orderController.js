const { pool } = require('../config/db');

exports.createOrder = async (req, res) => {
  const { name, phone, address, items, email, paymentMethod } = req.body;

  if (!name || !phone || !address || !items) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  // Convert items array to JSON string for storage
  const ordered_item = JSON.stringify(items);
  // Calculate order total
  const orderTotal = Array.isArray(items) ? items.reduce((sum, i) => sum + (i.price * i.qty), 0) : 0;

  try {
    const [result] = await pool.execute(
      'INSERT INTO orders (name, phone, ordered_item, address, email, order_total) VALUES (?, ?, ?, ?, ?, ?)',
      [name, phone, ordered_item, address, email, orderTotal]
    );

    // Update user order stats
    if (email || phone) {
      // Increment ordered_booked_number and total_ordered_amount
      await pool.execute(
        'INSERT INTO users (name, phone, email, ordered_booked_number, total_ordered_amount) VALUES (?, ?, ?, 1, ?) ON DUPLICATE KEY UPDATE ordered_booked_number = ordered_booked_number + 1, total_ordered_amount = total_ordered_amount + ?',
        [name, phone, email, orderTotal, orderTotal]
      );
      // Calculate this user's monthly order total
      const [orders] = await pool.execute(
        'SELECT SUM(order_total) as monthly_total FROM orders WHERE (email = ? OR phone = ?) AND MONTH(created_at) = MONTH(CURRENT_DATE()) AND YEAR(created_at) = YEAR(CURRENT_DATE())',
        [email, phone]
      );
      let monthlyTotal = 0;
      if (orders && orders[0] && orders[0].monthly_total) {
        monthlyTotal = Number(orders[0].monthly_total);
      }
      // Update membership_status
      await pool.execute(
        'UPDATE users SET membership_status = ? WHERE (email = ? OR phone = ?)',
        [monthlyTotal >= 4000 ? 'member' : 'regular', email, phone]
      );
      // Note: monthly_order_total column doesn't exist in database, skipping this update
    }

    const response = {
      message: 'Order placed successfully!',
      orderId: result.insertId,
      paymentMethod: paymentMethod || 'on delivery',
      status: 'pending'
    };
    if (paymentMethod === 'online') {
      response.qrImage = '/images/qr.jpg';
      response.qrNote = 'Scan this QR code to pay online.';
    }
    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to place order.' });
  }
};

exports.getOrderHistory = async (req, res) => {
  const { email, phone } = req.query;
  if (!email && !phone) {
    return res.status(400).json({ error: 'Email or phone is required.' });
  }
  try {
    const [orders] = await pool.execute(
      'SELECT id, name, phone, address, email, ordered_item, created_at FROM orders WHERE (email = ? OR phone = ?) ORDER BY created_at DESC',
      [email || '', phone || '']
    );
    // Parse ordered_item JSON for each order
    const parsedOrders = orders.map(order => ({
      ...order,
      ordered_item: JSON.parse(order.ordered_item)
    }));
    res.json(parsedOrders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch order history.' });
  }
}; 