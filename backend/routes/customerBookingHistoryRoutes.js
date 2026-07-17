const express = require("express");

const router = express.Router();


const controller =
require("../controllers/customerBookingHistoryController");



router.get(

"/:customerId",

controller.getCustomerBookingHistory

);



module.exports = router;