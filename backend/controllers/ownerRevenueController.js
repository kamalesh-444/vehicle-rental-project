const db = require("../config/db");

// ================= Owner Revenue Dashboard =================

exports.getRevenueDashboard = (req, res) => {

    const ownerId = req.params.ownerId;

    const dashboard = {
        totalRevenue: 0,
        paidBookings: 0,
        pendingPayments: 0,
        totalBookings: 0
    };

    // Total Revenue
    db.query(
        `
        SELECT IFNULL(SUM(total_amount),0) AS totalRevenue
        FROM bookings
        WHERE owner_id=?
        AND payment_status='Paid'
        `,
        [ownerId],
        (err, revenue) => {

            if (err)
                return res.status(500).json(err);

            dashboard.totalRevenue = revenue[0].totalRevenue;

            // Paid Bookings
            db.query(
                `
                SELECT COUNT(*) AS total
                FROM bookings
                WHERE owner_id=?
                AND payment_status='Paid'
                `,
                [ownerId],
                (err, paid) => {

                    if (err)
                        return res.status(500).json(err);

                    dashboard.paidBookings = paid[0].total;

                    // Pending Payments
                    db.query(
                        `
                        SELECT COUNT(*) AS total
                        FROM bookings
                        WHERE owner_id=?
                        AND status='Approved'
                        AND payment_status='Pending'
                        `,
                        [ownerId],
                        (err, pending) => {

                            if (err)
                                return res.status(500).json(err);

                            dashboard.pendingPayments = pending[0].total;

                            // Total Bookings
                            db.query(
                                `
                                SELECT COUNT(*) AS total
                                FROM bookings
                                WHERE owner_id=?
                                `,
                                [ownerId],
                                (err, bookings) => {

                                    if (err)
                                        return res.status(500).json(err);

                                    dashboard.totalBookings = bookings[0].total;

                                    res.json(dashboard);

                                }
                            );

                        }
                    );

                }
            );

        }
    );

};