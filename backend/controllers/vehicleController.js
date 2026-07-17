const db = require("../config/db");



// ==========================
// Upload Vehicle
// ==========================

exports.addVehicle = (req, res) => {


  try {


    const {

      owner_id,
      vehicle_name,
      vehicle_type,
      brand,
      model,
      year,
      price,
      location,
      description,

    } = req.body;



    if (!req.file) {

      return res.status(400).json({

        success:false,

        message:"Vehicle image is required"

      });

    }



    const image = req.file.filename;



    const sql = `

      INSERT INTO vehicles

      (
        owner_id,
        vehicle_name,
        vehicle_type,
        brand,
        model,
        year,
        price,
        location,
        description,
        image
      )

      VALUES (?,?,?,?,?,?,?,?,?,?)

    `;



    db.query(

      sql,

      [

        owner_id,
        vehicle_name,
        vehicle_type,
        brand,
        model,
        year,
        price,
        location,
        description,
        image

      ],


      (err,result)=>{


        if(err){

          console.log(err);

          return res.status(500).json({

            message:"Database Error"

          });

        }



        res.status(201).json({

          success:true,

          message:"Vehicle Uploaded Successfully",

          vehicleId:result.insertId

        });



      }


    );



  }

  catch(error){


    console.log(error);


    res.status(500).json({

      message:"Server Error"

    });


  }


};









// ==========================
// Get Owner Vehicles
// ==========================


exports.getVehicles = (req,res)=>{


const ownerId=req.params.ownerId;



db.query(

"SELECT * FROM vehicles WHERE owner_id=? ORDER BY id DESC",

[ownerId],

(err,result)=>{


if(err){

console.log(err);

return res.status(500).json(err);

}


res.json(result);


}


);


};









// ==========================
// Get All Vehicles
// ==========================


exports.getAllVehicles = (req,res)=>{


db.query(

"SELECT * FROM vehicles ORDER BY id DESC",

(err,result)=>{


if(err){

console.log(err);

return res.status(500).json(err);

}


res.json(result);


}


);


};









// ==========================
// Get Booked Vehicles
// ==========================


exports.getBookedVehicles = (req,res)=>{


const sql = `


SELECT


v.id,

v.vehicle_name,

v.vehicle_type,

v.brand,

v.model,

v.price,

v.location,

v.image,


b.start_date,

b.end_date,

b.status



FROM vehicles v



INNER JOIN bookings b


ON v.id=b.vehicle_id



WHERE b.status IN ('Pending','Approved')



ORDER BY b.created_at DESC



`;





db.query(

sql,

(err,result)=>{


if(err){

console.log(
"Booked Vehicle Error:",
err
);


return res.status(500).json({

message:"Database Error"

});


}



res.json(result);



}


);



};









// ==========================
// Get Single Vehicle
// ==========================


exports.getVehicleById=(req,res)=>{


const id=req.params.id;



db.query(

"SELECT * FROM vehicles WHERE id=?",

[id],

(err,result)=>{


if(err){

return res.status(500).json(err);

}



if(result.length===0){

return res.status(404).json({

message:"Vehicle Not Found"

});

}



res.json(result[0]);


}


);


};









// ==========================
// Delete Vehicle
// ==========================


exports.deleteVehicle=(req,res)=>{


const id=req.params.id;



db.query(

"DELETE FROM vehicles WHERE id=?",

[id],

(err)=>{


if(err){

return res.status(500).json(err);

}



res.json({

success:true,

message:"Vehicle Deleted Successfully"

});


}


);



};









// ==========================
// Update Vehicle
// ==========================


exports.updateVehicle=(req,res)=>{


const {id}=req.params;



const {

vehicle_name,

vehicle_type,

brand,

model,

year,

price,

location,

description


}=req.body;



const sql=`


UPDATE vehicles

SET

vehicle_name=?,

vehicle_type=?,

brand=?,

model=?,

year=?,

price=?,

location=?,

description=?


WHERE id=?


`;



db.query(

sql,

[

vehicle_name,

vehicle_type,

brand,

model,

year,

price,

location,

description,

id

],


(err)=>{


if(err){

return res.status(500).json(err);

}



res.json({

success:true,

message:"Vehicle Updated Successfully"

});


}



);



};