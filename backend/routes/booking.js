const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');

// Get all booking options
router.get('/options', bookingController.getBookingOptions);

// Get details for a specific booking option by id
router.get('/options/:id', bookingController.getBookingOptionById);

// Create a new booking
router.post('/', bookingController.createBooking);

module.exports = router; 