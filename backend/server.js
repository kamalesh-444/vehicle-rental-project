require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// ===============================
// Database
// ===============================
require("./config/db");

// ===============================
// Routes Import
// ===============================

// Authentication
const authRoutes = require("./routes/authRoutes");

// Vehicles
const vehicleRoutes = require("./routes/vehicleRoutes");

// Bookings
const bookingRoutes = require("./routes/bookingRoutes");

// Payments
const paymentRoutes = require("./routes/paymentRoutes");

// Notifications
const notificationRoutes = require("./routes/notificationRoutes");

// Reviews
const reviewRoutes = require("./routes/reviewRoutes");

// Dashboard
const dashboardRoutes = require("./routes/dashboardRoutes");

// Customer
const customerDashboardRoutes = require("./routes/customerDashboardRoutes");
const customerVehicleRoutes = require("./routes/customerVehicleRoutes");
const customerBookingRoutes = require("./routes/customerBookingRoutes");
const customerBookingHistoryRoutes = require("./routes/customerBookingHistoryRoutes");

// Owner
const ownerBookingRoutes = require("./routes/ownerBookingRoutes");
const ownerRevenueRoutes = require("./routes/ownerRevenueRoutes");

// Admin
const adminRoutes = require("./routes/adminRoutes");
const adminUserRoutes = require("./routes/adminUserRoutes");
const adminVehicleRoutes = require("./routes/adminVehicleRoutes");
const adminBookingRoutes = require("./routes/adminBookingRoutes");
const adminRevenueRoutes = require("./routes/adminRevenueRoutes");

// ===============================
// Middleware
// ===============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================
// Static Folders
// ===============================
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ===============================
// Route Validator & Mounter (Prevents Crashes)
// ===============================
const routesMapping = [
  { path: "/api/auth", router: authRoutes, name: "authRoutes" },
  { path: "/api/customer/dashboard", router: customerDashboardRoutes, name: "customerDashboardRoutes" },
  { path: "/api/customer/vehicles", router: customerVehicleRoutes, name: "customerVehicleRoutes" },
  { path: "/api/customer/bookings", router: customerBookingRoutes, name: "customerBookingRoutes" },
  { path: "/api/customer/booking-history", router: customerBookingHistoryRoutes, name: "customerBookingHistoryRoutes" },
  { path: "/api/vehicles", router: vehicleRoutes, name: "vehicleRoutes" },
  { path: "/api/bookings", router: bookingRoutes, name: "bookingRoutes" },
  { path: "/api/payment", router: paymentRoutes, name: "paymentRoutes" },
  { path: "/api/owner/bookings", router: ownerBookingRoutes, name: "ownerBookingRoutes" },
  { path: "/api/owner/revenue", router: ownerRevenueRoutes, name: "ownerRevenueRoutes" },
  { path: "/api/admin", router: adminRoutes, name: "adminRoutes" },
  { path: "/api/admin/users", router: adminUserRoutes, name: "adminUserRoutes" },
  { path: "/api/admin/vehicles", router: adminVehicleRoutes, name: "adminVehicleRoutes" },
  { path: "/api/admin/bookings", router: adminBookingRoutes, name: "adminBookingRoutes" },
  { path: "/api/admin/revenue", router: adminRevenueRoutes, name: "adminRevenueRoutes" },
  { path: "/api/notifications", router: notificationRoutes, name: "notificationRoutes" },
  { path: "/api/dashboard", router: dashboardRoutes, name: "dashboardRoutes" },
  { path: "/api/reviews", router: reviewRoutes, name: "reviewRoutes" }
];

routesMapping.forEach(({ path, router, name }) => {
  if (!router || typeof router !== "function") {
    console.error(`❌ CRITICAL ERROR: The router file "${name}" is not exporting a valid Express router function! Check module.exports at the bottom of that file.`);
    process.exit(1); 
  }
  app.use(path, router);
});

// ===============================
// Home Route
// ===============================
app.get("/", (req, res) => {
  res.send("🚗 RideShare Backend Running...");
});

// ===============================
// 404 Handler
// ===============================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found",
  });
});

// ===============================
// Global Error Handler
// ===============================
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

// ===============================
// Start Server
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("=================================");
  console.log("🚀 RideShare Backend Started");
  console.log(`🌐 Server : http://localhost:${PORT}`);
  console.log("🔔 Notification API Enabled");
  console.log("=================================");
});