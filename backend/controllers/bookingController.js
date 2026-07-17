const db = require("../config/db");

// ==========================
// Create Booking
// ==========================
exports.createBooking = (req, res) => {
  const {
    vehicle_id,
    customer_id,
    owner_id,
    start_date,
    end_date,
    total_amount,
  } = req.body;

  const checkSql = `
    SELECT *
    FROM bookings
    WHERE vehicle_id = ?
      AND status IN ('Pending','Approved')
      AND (
        (? BETWEEN start_date AND end_date)
        OR
        (? BETWEEN start_date AND end_date)
        OR
        (start_date BETWEEN ? AND ?)
      )
  `;

  db.query(
    checkSql,
    [vehicle_id, start_date, end_date, start_date, end_date],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          success: false,
          message: "Database Error",
        });
      }

      if (result.length > 0) {
        return res.status(400).json({
          success: false,
          message: "Vehicle is already booked for the selected dates.",
        });
      }

      const insertSql = `
        INSERT INTO bookings
        (vehicle_id, customer_id, owner_id, start_date, end_date, total_amount)
        VALUES (?, ?, ?, ?, ?, ?)
      `;

      db.query(
        insertSql,
        [
          vehicle_id,
          customer_id,
          owner_id,
          start_date,
          end_date,
          total_amount,
        ],
        (err) => {
          if (err) {
            console.log(err);
            return res.status(500).json({
              success: false,
              message: "Booking Failed",
            });
          }

          res.json({
            success: true,
            message: "Booking Request Sent Successfully",
          });
        }
      );
    }
  );
};

// ==========================
// Owner Booking Requests
// ==========================
exports.getOwnerBookings = (req, res) => {
  const ownerId = req.params.ownerId;

  const sql = `
    SELECT
      bookings.*,
      vehicles.vehicle_name,
      vehicles.image,
      users.name AS customer_name
    FROM bookings
    JOIN vehicles ON bookings.vehicle_id = vehicles.id
    JOIN users ON bookings.customer_id = users.id
    WHERE bookings.owner_id = ?
    ORDER BY bookings.id DESC
  `;

  db.query(sql, [ownerId], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Database Error",
      });
    }

    res.json(result);
  });
};

// ==========================
// Customer Booking History
// ==========================
exports.getCustomerBookings = (req, res) => {
  const customerId = req.params.customerId;

  const sql = `
    SELECT
      bookings.*,
      vehicles.vehicle_name,
      vehicles.image,
      vehicles.location
    FROM bookings
    JOIN vehicles ON bookings.vehicle_id = vehicles.id
    WHERE bookings.customer_id = ?
    ORDER BY bookings.id DESC
  `;

  db.query(sql, [customerId], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        success: false,
        message: "Database Error",
      });
    }

    res.json(result);
  });
};

// ==========================
// Approve / Reject Booking
// ==========================
exports.updateBookingStatus = (req, res) => {
  const bookingId = req.params.id;
  const status = req.body.status;

  db.query(
    "UPDATE bookings SET status=? WHERE id=?",
    [status, bookingId],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          success: false,
          message: "Status Update Failed",
        });
      }

      // If approved, mark vehicle as Booked
      if (status === "Approved") {
        db.query(
          `UPDATE vehicles
           SET status='Booked'
           WHERE id=(
             SELECT vehicle_id
             FROM bookings
             WHERE id=?
           )`,
          [bookingId]
        );
      }

      // If rejected, mark vehicle as Available
      if (status === "Rejected") {
        db.query(
          `UPDATE vehicles
           SET status='Available'
           WHERE id=(
             SELECT vehicle_id
             FROM bookings
             WHERE id=?
           )`,
          [bookingId]
        );
      }

      res.json({
        success: true,
        message: `Booking ${status} Successfully`,
      });
    }
  );
};