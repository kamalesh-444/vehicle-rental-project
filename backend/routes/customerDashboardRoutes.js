const express = require("express");
const router = express.Router();

const {
    getCustomerDashboard
} = require("../controllers/customerDashboardController");

// ======================================
// Customer Dashboard
// GET /api/customer/dashboard/:customerId
// ======================================
router.get("/:customerId", getCustomerDashboard);

module.exports = router;