const bookingOptions = require('../data/bookingOptions');
const { pool } = require('../config/db');

exports.getBookingOptions = (req, res) => {
  res.json(bookingOptions);
};

exports.getBookingOptionById = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const option = bookingOptions.find(opt => opt.id === id);
  if (!option) {
    return res.status(404).json({ error: 'Booking option not found' });
  }
  res.json(option);
};

exports.createBooking = async (req, res) => {
  const { name, phone, email, type, people, booked_date, booked_time } = req.body;
  if (!name || !phone || !type || !people || !booked_date || !booked_time) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    // Check if booking already exists for this time and type
    const [existingBookings] = await pool.execute(
      'SELECT * FROM bookings WHERE type = ? AND booked_date = ? AND booked_time = ? AND status != "cancelled"',
      [type, booked_date, booked_time]
    );

    if (existingBookings.length > 0) {
      return res.status(400).json({ error: 'This time slot is already booked. Please choose a different time.' });
    }

    const [result] = await pool.execute(
      'INSERT INTO bookings (name, phone, email, type, people, booked_date, booked_time, status) VALUES (?, ?, ?, ?, ?, ?, ?, "pending")',
      [name, phone, email, type, people, booked_date, booked_time]
    );

    // Increment ordered_booked_number in users table
    if (email || phone) {
      await pool.execute(
        'INSERT INTO users (name, phone, email, ordered_booked_number) VALUES (?, ?, ?, 1) ON DUPLICATE KEY UPDATE ordered_booked_number = ordered_booked_number + 1',
        [name, phone, email]
      );
    }

    res.json({
      message: 'Booking successful!',
      bookingId: result.insertId
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create booking.' });
  }
}; 