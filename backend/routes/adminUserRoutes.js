const express = require("express");

const router = express.Router();

const adminUserController = require("../controllers/adminUserController");

// ================= Get All Users =================
router.get("/", adminUserController.getAllUsers);

// ================= Delete User =================
router.delete("/:id", adminUserController.deleteUser);

module.exports = router;