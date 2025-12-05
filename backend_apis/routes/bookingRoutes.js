const express = require("express");
const router = express.Router();
const appointmentController = require("../controllers/appointmentController");
const authMiddleware = require("../../middlewares/authMiddleware");

router.use(authMiddleware.protect);

router.post("/", appointmentController.create);
router.get("/", appointmentController.getAll);
router.get("/salon", appointmentController.getBookingsBySalon);
router.get("/stats", appointmentController.getStats);
router.get("/:id", appointmentController.getById);
router.put("/:id", appointmentController.update);
router.patch("/:id/cancel", appointmentController.cancel);
router.delete("/:id", appointmentController.remove);

module.exports = router;
