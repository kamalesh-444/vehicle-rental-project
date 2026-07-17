const express = require("express");

const router = express.Router();

const {
  getDashboard,
  getRecentBookings,
  getLatestVehicles,
  getRevenueSummary,
  getBookingStatusAnalytics,
  getMonthlyRevenue
} = require("../controllers/dashboardController");


// ================= Dashboard Statistics =================

router.get(
  "/:ownerId",
  getDashboard
);


// ================= Recent Bookings =================

router.get(
  "/recent/:ownerId",
  getRecentBookings
);


// ================= Latest Uploaded Vehicles =================

router.get(
  "/vehicles/:ownerId",
  getLatestVehicles
);


// ================= Revenue Summary =================

router.get(
  "/revenue-summary/:ownerId",
  getRevenueSummary
);


// ================= Booking Status Analytics =================

router.get(
  "/booking-status/:ownerId",
  getBookingStatusAnalytics
);


// ================= Monthly Revenue Chart =================

router.get(
  "/monthly-revenue/:ownerId",
  getMonthlyRevenue
);


module.exports = router;