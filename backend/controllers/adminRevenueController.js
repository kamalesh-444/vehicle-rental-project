const db = require("../config/db");

// ================= Admin Revenue =================

exports.getRevenue = (req, res) => {

  const revenue = {
    totalRevenue: 0,
    todayRevenue: 0,
    monthRevenue: 0,
    totalBookings: 0
  };

  db.query(
    `
    SELECT IFNULL(SUM(total_amount),0) totalRevenue
    FROM bookings
    WHERE payment_status='Paid'
    `,
    (err, total) => {

      if (err) return res.status(500).json(err);

      revenue.totalRevenue = total[0].totalRevenue;

      db.query(
        `
        SELECT IFNULL(SUM(total_amount),0) todayRevenue
        FROM bookings
        WHERE payment_status='Paid'
        AND DATE(created_at)=CURDATE()
        `,
        (err, today) => {

          if (err) return res.status(500).json(err);

          revenue.todayRevenue = today[0].todayRevenue;

          db.query(
            `
            SELECT IFNULL(SUM(total_amount),0) monthRevenue
            FROM bookings
            WHERE payment_status='Paid'
            AND MONTH(created_at)=MONTH(CURDATE())
            AND YEAR(created_at)=YEAR(CURDATE())
            `,
            (err, month) => {

              if (err) return res.status(500).json(err);

              revenue.monthRevenue = month[0].monthRevenue;

              db.query(
                `
                SELECT COUNT(*) totalBookings
                FROM bookings
                `,
                (err, booking) => {

                  if (err) return res.status(500).json(err);

                  revenue.totalBookings = booking[0].totalBookings;

                  res.json(revenue);

                }
              );

            }
          );

        }
      );

    }
  );

};