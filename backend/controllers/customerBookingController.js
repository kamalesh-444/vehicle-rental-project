const db = require("../config/db");


// =====================================
// CREATE BOOKING
// =====================================

exports.createBooking = (req,res)=>{


    const {
        customer_id,
        vehicle_id,
        start_date,
        end_date,
        total_amount
    } = req.body;



    if(
        !customer_id ||
        !vehicle_id ||
        !start_date ||
        !end_date
    ){

        return res.status(400).json({

            success:false,
            message:"Missing booking details"

        });

    }



    // Check vehicle already booked

    const checkSQL = `

        SELECT id 
        FROM bookings

        WHERE vehicle_id=?

        AND status IN ('Pending','Approved')

        AND start_date <= ?

        AND end_date >= ?

    `;



    db.query(

        checkSQL,

        [
            vehicle_id,
            end_date,
            start_date
        ],

        (err,result)=>{


            if(err){

                console.log(err);

                return res.status(500).json({

                    message:"Database error"

                });

            }



            if(result.length > 0){

                return res.status(400).json({

                    message:"Vehicle already booked for selected dates"

                });

            }



            // Get owner id

            db.query(

                "SELECT owner_id FROM vehicles WHERE id=?",

                [vehicle_id],

                (err,vehicle)=>{


                    if(err){

                        return res.status(500).json(err);

                    }



                    if(vehicle.length===0){

                        return res.status(404).json({

                            message:"Vehicle not found"

                        });

                    }



                    const owner_id =
                    vehicle[0].owner_id;



                    // Insert booking


                    const insertSQL = `

                    INSERT INTO bookings

                    (
                        customer_id,
                        vehicle_id,
                        owner_id,
                        start_date,
                        end_date,
                        total_amount,
                        status,
                        created_at
                    )

                    VALUES(?,?,?,?,?,?,?,NOW())

                    `;



                    db.query(

                        insertSQL,

                        [

                            customer_id,
                            vehicle_id,
                            owner_id,
                            start_date,
                            end_date,
                            total_amount,
                            "Pending"

                        ],

                        (err,data)=>{


                            if(err){

                                console.log(
                                    "Insert Booking Error:",
                                    err
                                );

                                return res.status(500).json(err);

                            }



                            res.json({

                                success:true,

                                message:"Booking created successfully",

                                bookingId:data.insertId

                            });


                        }

                    );



                }

            );



        }

    );


};






// =====================================
// GET CUSTOMER BOOKINGS
// =====================================


exports.getCustomerBookings=(req,res)=>{


    const customerId=req.params.customerId;



    const sql=`

    SELECT

    b.id,

    DATE_FORMAT(b.start_date,'%Y-%m-%d') AS start_date,

    DATE_FORMAT(b.end_date,'%Y-%m-%d') AS end_date,

    b.total_amount,

    b.status,

    b.created_at,


    v.vehicle_name,

    v.brand,

    v.model,

    v.image


    FROM bookings b


    INNER JOIN vehicles v

    ON b.vehicle_id=v.id


    WHERE b.customer_id=?


    ORDER BY b.created_at DESC


    `;



    db.query(

        sql,

        [customerId],

        (err,result)=>{


            if(err){

                console.log(
                    "Booking History Error:",
                    err
                );


                return res.status(500).json({

                    success:false,

                    message:"Database Error"

                });

            }



            res.json(result);


        }

    );


};