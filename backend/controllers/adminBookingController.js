const db = require("../config/db");

// ================= Get All Bookings =================

exports.getAllBookings = (req, res) => {

  const sql = `
    SELECT
      bookings.id,
      users.name AS customer_name,
      vehicles.vehicle_name,
      vehicles.brand,
      owner.name AS owner_name,
      bookings.start_date,
      bookings.end_date,
      bookings.total_amount,
      bookings.status,
      bookings.payment_status,
      bookings.created_at
    FROM bookings

    JOIN users
      ON bookings.customer_id = users.id

    JOIN vehicles
      ON bookings.vehicle_id = vehicles.id

    JOIN users AS owner
      ON bookings.owner_id = owner.id

    ORDER BY bookings.created_at DESC
  `;

  db.query(sql, (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);

  });

};