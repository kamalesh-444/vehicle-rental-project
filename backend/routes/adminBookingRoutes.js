const express = require("express");

const router = express.Router();

const {
  getAllBookings,
} = require("../controllers/adminBookingController");

router.get("/", getAllBookings);

module.exports = router;