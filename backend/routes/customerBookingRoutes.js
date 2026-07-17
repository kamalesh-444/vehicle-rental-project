const express = require("express");

const router = express.Router();


const customerBookingController = require("../controllers/customerBookingController");




// ======================================
// Get Customer Booking History
// GET /api/customer/bookings/:customerId
// ======================================

router.get(

    "/:customerId",

    customerBookingController.getCustomerBookings

);





// ======================================
// Create New Booking
// POST /api/customer/bookings
// ======================================

router.post(

    "/",

    customerBookingController.createBooking

);





module.exports = router;