const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;
const menuRoutes = require('./routes/menu');
const bookingRoutes = require('./routes/booking');
const orderRoutes = require('./routes/order');
const authRoutes = require('./routes/auth');
const offersRoutes = require('./routes/offers');
const membershipRoutes = require('./routes/membership');
const adminRoutes = require('./routes/admin');

app.use(cors());
app.use(express.json()); // <-- Move this up before routes

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.use('/menu', menuRoutes);
app.use('/images', express.static('images'));
app.use('/booking', bookingRoutes);
app.use('/order', orderRoutes);
app.use('/auth', authRoutes);
app.use('/offers', offersRoutes);
app.use('/membership', membershipRoutes);
app.use('/admin', adminRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 