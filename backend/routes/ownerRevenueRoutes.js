const express = require("express");

const router = express.Router();

const {
    getRevenueDashboard
} = require("../controllers/ownerRevenueController");

router.get(
    "/:ownerId",
    getRevenueDashboard
);

module.exports = router;