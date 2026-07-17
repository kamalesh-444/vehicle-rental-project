const db = require("../config/db");

// ================= Get Notifications =================

exports.getNotifications = (req, res) => {

    const ownerId = req.params.userId;

    db.query(
        `
        SELECT *
        FROM notifications
        WHERE owner_id = ?
        ORDER BY id DESC
        `,
        [ownerId],
        (err, result) => {

            if (err) {
                console.log("Notification Error:", err);

                return res.status(500).json({
                    success: false,
                    message: err.sqlMessage,
                });
            }

            res.json(result);
        }
    );

};

// ================= Mark Notification Read =================

exports.markRead = (req, res) => {

    db.query(
        `
        UPDATE notifications
        SET is_read = 1
        WHERE id = ?
        `,
        [req.params.id],
        (err) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: err.sqlMessage,
                });

            }

            res.json({
                success: true,
                message: "Notification marked as read",
            });

        }
    );

};