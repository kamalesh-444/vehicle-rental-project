const db = require("../config/db");

// ================= Customer Booking History =================

exports.getCustomerBookingHistory = (req, res) => {
  const customerId = req.params.customerId;

  const sql = `
    SELECT
      b.id,
      b.vehicle_id,
      v.vehicle_name,
      v.brand,
      v.model,
      v.image,
      b.start_date,
      b.end_date,
      b.total_amount,
      b.status,
      b.created_at
    FROM bookings b
    INNER JOIN vehicles v
      ON b.vehicle_id = v.id
    WHERE b.customer_id = ?
    ORDER BY b.created_at DESC
  `;

  db.query(sql, [customerId], (err, result) => {
    if (err) {
      console.log("Customer Booking History Error:", err);

      return res.status(500).json({
        success: false,
        message: "Database Error",
      });
    }

    res.json(result);
  });
};