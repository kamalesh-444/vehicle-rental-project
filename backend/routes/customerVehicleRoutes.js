const express = require("express");

const router = express.Router();

const {
    getAvailableVehicles,
    getVehicleById
} = require("../controllers/customerVehicleController");


// All available vehicles

router.get(
    "/",
    getAvailableVehicles
);


// Single vehicle details

router.get(
    "/:id",
    getVehicleById
);


module.exports = router;