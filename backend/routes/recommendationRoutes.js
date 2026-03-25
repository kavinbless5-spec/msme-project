const express = require('express');
const router = express.Router();
const recommendationController = require('../controllers/recommendationController');

router.get('/', recommendationController.getAllRecommendations);
router.patch('/:id', recommendationController.updateRecommendationStatus);
router.post('/:id/approve', (req, res, next) => {
    req.body.status = 'approved';
    recommendationController.updateRecommendationStatus(req, res, next);
});

exports.router = router;
