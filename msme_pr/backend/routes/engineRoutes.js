const express = require('express');
const router = express.Router();
const balancingEngine = require('../engine/balancingEngine');
const response = require('../utils/response');

router.post('/run', async (req, res, next) => {
    try {
        const result = await balancingEngine.runBalancing();
        return response.success(res, 'Balancing engine run successfully', result);
    } catch (error) {
        next(error);
    }
});

router.get('/projections/:productId', async (req, res, next) => {
    try {
        const { productId } = req.params;
        const projections = await balancingEngine.calculateProjections(productId);
        return response.success(res, 'Projections retrieved successfully', projections);
    } catch (error) {
        next(error);
    }
});

exports.router = router;
