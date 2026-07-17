const db = require("../config/db");

// ================= Admin Dashboard =================

exports.getDashboard = (req, res) => {

  const dashboard = {
    totalUsers: 0,
    totalOwners: 0,
    totalCustomers: 0,
    totalVehicles: 0,
    totalBookings: 0,
    totalRevenue: 0
  };

  // Total Users
  db.query(
    "SELECT COUNT(*) AS total FROM users",
    (err, users) => {

      if (err) return res.status(500).json(err);

      dashboard.totalUsers = users[0].total;

      // Total Owners
      db.query(
        "SELECT COUNT(*) AS total FROM users WHERE role='owner'",
        (err, owners) => {

          if (err) return res.status(500).json(err);

          dashboard.totalOwners = owners[0].total;

          // Total Customers
          db.query(
            "SELECT COUNT(*) AS total FROM users WHERE role='customer'",
            (err, customers) => {

              if (err) return res.status(500).json(err);

              dashboard.totalCustomers = customers[0].total;

              // Total Vehicles
              db.query(
                "SELECT COUNT(*) AS total FROM vehicles",
                (err, vehicles) => {

                  if (err) return res.status(500).json(err);

                  dashboard.totalVehicles = vehicles[0].total;

                  // Total Bookings
                  db.query(
                    "SELECT COUNT(*) AS total FROM bookings",
                    (err, bookings) => {

                      if (err) return res.status(500).json(err);

                      dashboard.totalBookings = bookings[0].total;

                      // Total Revenue
                      db.query(
                        `
                        SELECT IFNULL(SUM(total_amount),0) AS revenue
                        FROM bookings
                        WHERE status='Approved'
                        `,
                        (err, revenue) => {

                          if (err) return res.status(500).json(err);

                          dashboard.totalRevenue = revenue[0].revenue;

                          res.json(dashboard);

                        }
                      );

                    }
                  );

                }
              );

            }
          );

        }
      );

    }
  );

};