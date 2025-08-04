const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Menu Management Routes
router.post('/menu', adminController.addMenuItem);
router.put('/menu/:id', adminController.updateMenuItem);
router.delete('/menu/:id', adminController.deleteMenuItem);

// Offers Management Routes
router.post('/offers', adminController.addOffer);
router.put('/offers/:id', adminController.updateOffer);
router.delete('/offers/:id', adminController.deleteOffer);

// Booking Management Routes
router.get('/bookings', adminController.getAllBookings);
router.put('/bookings/:id', adminController.updateBookingStatus);
router.get('/bookings/availability', adminController.checkBookingAvailability);

// Order Management Route
router.get('/orders', adminController.getAllOrders);

// Database Table Management
router.get('/tables', adminController.getAllTableNames);
router.get('/table/:table', adminController.getTableData);

// User Management Routes
router.get('/users', adminController.getAllUsers);
router.get('/users/:id', adminController.getUserById);

module.exports = router; 