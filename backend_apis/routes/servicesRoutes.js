const router = require('express').Router();
const authMiddleware = require('../../middlewares/authMiddleware');
const servicesController = require('../controllers/servicesController');

router.use(authMiddleware.protect);

router.post('/', servicesController.create);
router.get('/', servicesController.getAll);
router.get('/:id', servicesController.getById);
router.put('/:id', servicesController.update);
router.delete('/:id', servicesController.delete);

module.exports = router;
