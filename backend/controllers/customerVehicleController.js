const db = require("../config/db");


// ================= Get All Available Vehicles =================

exports.getAvailableVehicles = (req, res) => {

  const sql = `
    SELECT
      id,
      vehicle_name,
      brand,
      model,
      price,
      image,
      location,
      status

    FROM vehicles

    WHERE status='Available'

    ORDER BY id DESC
  `;


  db.query(sql, (err, result) => {

    if (err) {

      console.log("Available Vehicles Error:", err);

      return res.status(500).json(err);

    }


    res.json(result);

  });

};




// ================= Get Single Vehicle Details =================

exports.getVehicleById = (req, res) => {

  const vehicleId = req.params.id;


  const sql = `
    SELECT
      id,
      vehicle_name,
      brand,
      model,
      price,
      image,
      location,
      status,
      owner_id

    FROM vehicles

    WHERE id=?
  `;


  db.query(sql, [vehicleId], (err, result) => {


    if (err) {

      console.log("Vehicle Details Error:", err);

      return res.status(500).json(err);

    }



    if (result.length === 0) {

      return res.status(404).json({
        message: "Vehicle not found"
      });

    }



    res.json(result[0]);


  });

};