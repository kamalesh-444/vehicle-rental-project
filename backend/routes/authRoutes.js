const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
  register,
  login,
 getProfile,
  updateProfile,
  uploadProfileImage,
} = require("../controllers/authController");

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// Profile
router.get("/profile/:id", getProfile);

router.put("/profile/:id", updateProfile);

// Upload Profile Image
router.post(
  "/profile/upload/:id",
  upload.single("image"),
  uploadProfileImage
);

module.exports = router;