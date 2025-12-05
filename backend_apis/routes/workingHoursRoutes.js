const express = require('express');
const authMiddleware = require('../../middlewares/authMiddleware');
const workingHoursController = require('../controllers/workingHoursController');
const router = express.Router();

router.post('/add', authMiddleware.protect, workingHoursController.create);
router.get('/get-all', authMiddleware.protect, workingHoursController.getAll);

module.exports = router;