const express = require("express");

const router = express.Router();



const {

makePayment,
getPaymentHistory

}=require("../controllers/paymentController");





router.put(

"/pay/:bookingId",

makePayment

);




router.get(

"/history/:customerId",

getPaymentHistory

);




module.exports = router;