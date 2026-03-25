const express = require('express');
const router = express.Router();
const capacityController = require('../controllers/capacityController');

router.get('/', capacityController.getAllCapacities);
router.put('/:id', capacityController.updateCapacity);

exports.router = router;
