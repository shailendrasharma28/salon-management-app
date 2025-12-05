const express = require("express");
const userController = require("../controllers/userController");
const authMiddleware = require("../../middlewares/authMiddleware");
const router = express.Router();

router.post("/signup", userController.signUp);
router.post("/login", userController.login);
router.get("/", authMiddleware.protect, userController.getAllUsers);
router.get("/profile", authMiddleware.protect, userController.getUserDetailsById);
router.put("/profile/update", authMiddleware.protect, userController.update);

module.exports = router;