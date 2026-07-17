const express = require("express");

const router = express.Router();

const {
  getAllVehicles,
  deleteVehicle,
} = require("../controllers/adminVehicleController");

router.get("/", getAllVehicles);

router.delete("/:id", deleteVehicle);

module.exports = router;