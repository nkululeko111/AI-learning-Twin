const express = require('express');
const router = express.Router();
const learnerController = require('../controllers/learnerController');

router.post('/', learnerController.createLearner);
router.get('/:id', learnerController.getLearnerById);
router.post('/:id/event', learnerController.addLearningEvent);
router.get('/:id/insights', learnerController.getInsights);

module.exports = router;
