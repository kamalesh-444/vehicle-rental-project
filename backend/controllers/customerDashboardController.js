const db = require("../config/db");


// ======================================
// GET CUSTOMER DASHBOARD
// ======================================

const getCustomerDashboard = (req,res)=>{


    const customerId = req.params.customerId;



    if(!customerId){

        return res.status(400).json({

            success:false,

            message:"Customer ID required"

        });

    }




    const sql = `

    SELECT


        COUNT(*) AS totalBookings,


        SUM(
            CASE
            WHEN status='Approved'
            THEN 1
            ELSE 0
            END
        ) AS approvedBookings,



        SUM(
            CASE
            WHEN status='Pending'
            THEN 1
            ELSE 0
            END
        ) AS pendingBookings,



        SUM(
            CASE
            WHEN status='Rejected'
            THEN 1
            ELSE 0
            END
        ) AS rejectedBookings,



        IFNULL(
            SUM(
                CASE
                WHEN payment_status='Paid'
                THEN total_amount
                ELSE 0
                END
            ),
            0
        ) AS totalSpent



    FROM bookings


    WHERE customer_id=?


    `;



    db.query(

        sql,

        [customerId],


        (err,result)=>{


            if(err){

                console.log(
                    "Dashboard Fetch Error:",
                    err
                );


                return res.status(500).json({

                    success:false,

                    message:"Database Error"

                });

            }




            res.status(200).json({

                success:true,

                data:{

                    totalBookings:
                    result[0].totalBookings || 0,


                    approvedBookings:
                    result[0].approvedBookings || 0,


                    pendingBookings:
                    result[0].pendingBookings || 0,


                    rejectedBookings:
                    result[0].rejectedBookings || 0,


                    totalSpent:
                    result[0].totalSpent || 0

                }

            });



        }

    );


};



// ======================================
// EXPORT
// ======================================

module.exports = {

    getCustomerDashboard

};