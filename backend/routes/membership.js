const express = require('express');
const router = express.Router();
const membershipController = require('../controllers/membershipController');

// Get member offers (requires email in query or body)
router.get('/offers', membershipController.getMemberOffers);

module.exports = router; 