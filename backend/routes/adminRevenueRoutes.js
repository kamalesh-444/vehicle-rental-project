const express = require("express");

const router = express.Router();

const {
  getRevenue
} = require("../controllers/adminRevenueController");

router.get("/", getRevenue);

module.exports = router;