const express = require("express");
const router = express.Router();
const staffController = require("../controllers/staffController");
const auth = require("../../middlewares/authMiddleware");

router.get("/:salonId", auth.protect, staffController.getStaff);

router.post("/add", auth.protect, staffController.addStaff);

router.put("/:id", auth.protect, staffController.updateStaff);

router.delete("/:id", auth.protect, staffController.deleteStaff);

module.exports = router;
