const express = require('express');
const router = express.Router();
const alertController = require('../controllers/alertController');

router.get('/', alertController.getAllAlerts);
router.patch('/:id', alertController.updateAlertStatus);

exports.router = router;
