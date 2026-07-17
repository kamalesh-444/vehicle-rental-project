const express = require("express");

const router = express.Router();

const {
  createBooking,
  getOwnerBookings,
  getCustomerBookings,
  updateBookingStatus,
} = require("../controllers/bookingController");

router.post("/add", createBooking);

router.get("/owner/:ownerId", getOwnerBookings);

router.get("/customer/:customerId", getCustomerBookings);

router.put("/:id", updateBookingStatus);

module.exports = router;