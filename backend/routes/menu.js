const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');

// Get all menu items grouped by category
router.get('/', menuController.getMenu);

// Get details for a specific dish by id
router.get('/:id', menuController.getDishById);

module.exports = router; 