const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');

// Supplier routes
router.get('/', supplierController.getAllSuppliers);
router.post('/', supplierController.createSupplier);
router.delete('/:id', supplierController.deleteSupplier);

// PO routes
router.get('/pos', supplierController.getAllPurchaseOrders);
router.post('/pos', supplierController.createPurchaseOrder);
router.patch('/pos/:id', supplierController.updatePurchaseOrderStatus);
router.post('/pos/:po_id/report-damage', supplierController.reportDamage);
router.delete('/pos/:id', supplierController.deletePurchaseOrder);

exports.router = router;
