const express = require('express');
const router = express.Router();
const trustController = require('../controllers/trustController');

router.get('/escrow', trustController.getEscrowSummary);
router.post('/escrow/hold', trustController.holdPayment);
router.post('/shipment/generate-qr', trustController.generateShipmentQR);
router.post('/shipment/verify', trustController.verifyDelivery);
router.get('/history', trustController.getTrustHistory);
router.get('/summary', trustController.getTrustSummary);

exports.router = router;
