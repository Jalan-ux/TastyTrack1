const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// Place a new order
router.post('/', orderController.createOrder);

// Get order history for a user
router.get('/history', orderController.getOrderHistory);

module.exports = router; 