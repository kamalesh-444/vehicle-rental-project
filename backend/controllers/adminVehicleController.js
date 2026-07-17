const db = require("../config/db");

// ================= Get All Vehicles =================

exports.getAllVehicles = (req, res) => {
  const sql = `
    SELECT
      vehicles.id,
      vehicles.vehicle_name,
      vehicles.brand,
      vehicles.model,
      vehicles.price,
      vehicles.location,
      vehicles.status,
      vehicles.image,
      users.name AS owner_name,
      users.email AS owner_email
    FROM vehicles
    JOIN users
      ON vehicles.owner_id = users.id
    ORDER BY vehicles.id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

// ================= Delete Vehicle =================

exports.deleteVehicle = (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM vehicles WHERE id=?",
    [id],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Vehicle deleted successfully",
      });
    }
  );
};