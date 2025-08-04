const express = require('express');
const router = express.Router();
const memberOffers = require('../data/memberOffers');

// Get all offers
router.get('/', (req, res) => {
  res.json(memberOffers);
});

module.exports = router; 