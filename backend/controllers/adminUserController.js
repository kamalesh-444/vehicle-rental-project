const db = require("../config/db");

// ================= Get All Users =================

exports.getAllUsers = (req, res) => {

  const search = req.query.search || "";

  const sql = `
    SELECT
      id,
      name,
      email,
      phone,
      role
    FROM users
    WHERE
      name LIKE ?
      OR email LIKE ?
      OR phone LIKE ?
      OR role LIKE ?
    ORDER BY id DESC
  `;

  db.query(
    sql,
    [
      `%${search}%`,
      `%${search}%`,
      `%${search}%`,
      `%${search}%`
    ],
    (err, result) => {

      if (err) {
        console.log("Get Users Error:", err);

        return res.status(500).json({
          success: false,
          message: "Database Error"
        });
      }

      res.json(result);

    }
  );

};

// ================= Delete User =================

exports.deleteUser = (req, res) => {

  const id = req.params.id;

  db.query(
    "SELECT * FROM users WHERE id=?",
    [id],
    (err, result) => {

      if (err) {

        console.log("Find User Error:", err);

        return res.status(500).json({
          success: false,
          message: "Database Error"
        });

      }

      if (result.length === 0) {

        return res.status(404).json({
          success: false,
          message: "User not found"
        });

      }

      // Prevent deleting Admin
      if (result[0].role === "admin") {

        return res.status(400).json({
          success: false,
          message: "Admin cannot be deleted"
        });

      }

      db.query(
        "DELETE FROM users WHERE id=?",
        [id],
        (err) => {

          if (err) {

            console.log("Delete User Error:", err);

            return res.status(500).json({
              success: false,
              message: "Database Error"
            });

          }

          res.json({
            success: true,
            message: "User deleted successfully"
          });

        }
      );

    }
  );

};