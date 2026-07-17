const db = require("../config/db");







// ================= Get Owner Bookings =================



exports.getOwnerBookings = (req, res) => {



    const ownerId = req.params.ownerId;





    const sql = `



    SELECT



    bookings.id,



    bookings.vehicle_id,



    users.name AS customer_name,



    users.email AS customer_email,



    vehicles.vehicle_name,



    vehicles.brand,



    vehicles.status AS vehicle_status,



    bookings.start_date,



    bookings.end_date,



    bookings.total_amount,



    bookings.status,



    bookings.created_at





    FROM bookings





    JOIN users



    ON bookings.customer_id = users.id





    JOIN vehicles



    ON bookings.vehicle_id = vehicles.id





    WHERE bookings.owner_id=?





    ORDER BY bookings.created_at DESC



    `;







    db.query(

        sql,

        [ownerId],

        (err,result)=>{





            if(err){



                console.log(

                    "Get Owner Bookings Error:",

                    err

                );



                return res.status(500).json(err);



            }







            res.json(result);





        }

    );





};

















// ================= Update Booking Status =================



exports.updateBookingStatus = (req,res)=>{





    const bookingId = req.params.bookingId;



    const {status} = req.body;









    const getBooking = `



    SELECT vehicle_id



    FROM bookings



    WHERE id=?



    `;







    db.query(



        getBooking,



        [bookingId],



        (err,booking)=>{





            if(err){



                console.log(err);



                return res.status(500).json(err);



            }









            if(booking.length===0){



                return res.status(404).json({



                    message:"Booking not found"



                });



            }









            const vehicleId =

            booking[0].vehicle_id;











            // Update booking status



            const updateBooking = `



            UPDATE bookings



            SET status=?



            WHERE id=?



            `;









            db.query(



                updateBooking,



                [

                    status,

                    bookingId

                ],



                (err)=>{





                    if(err){



                        console.log(err);



                        return res.status(500).json(err);



                    }











                    // APPROVE



                    if(status==="Approved"){





                        const sql = `



                        UPDATE vehicles



                        SET status='Booked'



                        WHERE id=?



                        `;







                        db.query(



                            sql,



                            [vehicleId],



                            (err)=>{





                                if(err){



                                    return res.status(500).json(err);



                                }







                                res.json({



                                    message:

                                    "Booking approved and vehicle booked"



                                });





                            }



                        );





                    }











                    // REJECT



                    else if(status==="Rejected"){





                        const sql = `



                        UPDATE vehicles



                        SET status='Available'



                        WHERE id=?



                        `;







                        db.query(



                            sql,



                            [vehicleId],



                            (err)=>{





                                if(err){



                                    return res.status(500).json(err);



                                }









                                res.json({



                                    message:

                                    "Booking rejected"



                                });





                            }



                        );





                    }











                    else{





                        res.json({



                            message:

                            "Booking status updated"



                        });





                    }









                }



            );







        }



    );





};

















// ================= Release Vehicle =================



exports.releaseVehicle = (req,res)=>{





    const vehicleId = req.params.vehicleId;







    const sql = `



    UPDATE vehicles



    SET status='Available'



    WHERE id=?



    `;







    db.query(



        sql,



        [vehicleId],



        (err,result)=>{





            if(err){



                console.log(

                    "Release Vehicle Error:",

                    err

                );



                return res.status(500).json(err);



            }









            res.json({



                message:

                "Vehicle is now available"



            });







        }



    );





};