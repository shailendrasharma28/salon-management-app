const express = require('express');
const authMiddleware = require('../../middlewares/authMiddleware');
const salonController = require('../controllers/salonController');
const fileUpload = require('../../middlewares/fileUploadHelper');
const router = express.Router();

router.post('/add', authMiddleware.protect, fileUpload.single("image"), salonController.addSalon);
router.post('/action/favorites', authMiddleware.protect, salonController.markAsFovoriteSalon);
router.post('/action/remove/favorites', authMiddleware.protect, salonController.removeFovoriteSalon);
router.get('/get-all', authMiddleware.protect, salonController.getAllSalon);
router.get('/get/favorites', authMiddleware.protect, salonController.getFavoriteSalons);
router.get('/get', authMiddleware.protect, salonController.getSalon);
router.get('/:id', authMiddleware.protect, salonController.getSalonById);
router.put('/update', authMiddleware.protect, fileUpload.single("image"), salonController.updateSalon);
router.delete('/delete', authMiddleware.protect, salonController.deleteSalon);

module.exports = router;