const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");


const {

  addVehicle,

  getVehicles,

  getAllVehicles,

  getBookedVehicles,

  getVehicleById,

  updateVehicle,

  deleteVehicle


} = require("../controllers/vehicleController");





// ==========================
// Upload Vehicle (Owner)
// ==========================

router.post(
  "/add",
  upload.single("image"),
  addVehicle
);







// ==========================
// Get Vehicles Uploaded By Owner
// ==========================

router.get(
  "/owner/:ownerId",
  getVehicles
);







// ==========================
// Get All Vehicles (Customer)
// ==========================

router.get(
  "/all",
  getAllVehicles
);







// ==========================
// Get Booked Vehicles (Customer)
// ==========================

router.get(
  "/booked",
  getBookedVehicles
);







// ==========================
// Get Single Vehicle Details
// ==========================

router.get(
  "/single/:id",
  getVehicleById
);







// ==========================
// Update Vehicle
// ==========================

router.put(
  "/:id",
  updateVehicle
);







// ==========================
// Delete Vehicle
// ==========================

router.delete(
  "/:id",
  deleteVehicle
);





module.exports = router;