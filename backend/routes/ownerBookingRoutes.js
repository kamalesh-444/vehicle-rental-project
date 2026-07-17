const express = require("express");

const router = express.Router();


const {
    getOwnerBookings,
    updateBookingStatus,
    releaseVehicle
} = require("../controllers/ownerBookingController");




// ================= Get Owner Bookings =================

router.get(
    "/:ownerId",
    getOwnerBookings
);




// ================= Update Booking Status =================

router.put(
    "/status/:bookingId",
    updateBookingStatus
);




// ================= Release Vehicle =================

router.put(
    "/release/:vehicleId",
    releaseVehicle
);



module.exports = router;