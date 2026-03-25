const express = require('express');
const router = express.Router();
const response = require('../utils/response');

const productRoutes = require('./productRoutes');
const inventoryRoutes = require('./inventoryRoutes');
const orderRoutes = require('./orderRoutes');
const supplierRoutes = require('./supplierRoutes');
const capacityRoutes = require('./capacityRoutes');
const engineRoutes = require('./engineRoutes');
const alertRoutes = require('./alertRoutes');
const recommendationRoutes = require('./recommendationRoutes');
const trustRoutes = require('./trustRoutes');

router.get('/health', (req, res) => {
    return response.success(res, 'System is healthy');
});

router.use('/products', productRoutes.router);
router.use('/inventory', inventoryRoutes.router);
router.use('/orders', orderRoutes.router);
router.use('/suppliers', supplierRoutes.router);
router.use('/capacity', capacityRoutes.router);
router.use('/engine', engineRoutes.router);
router.use('/alerts', alertRoutes.router);
router.use('/recommendations', recommendationRoutes.router);
router.use('/trust', trustRoutes.router);

exports.router = router;
