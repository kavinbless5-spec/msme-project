const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');

router.get('/', inventoryController.getAllInventory);
router.get('/:productId', inventoryController.getInventoryByProductId);
router.patch('/:id', inventoryController.updateInventory);

exports.router = router;
