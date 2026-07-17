const db = require("../config/db");


// ================= Make Payment =================

exports.makePayment = (req,res)=>{


const bookingId = req.params.bookingId;



const sql = `

UPDATE bookings

SET payment_status='Paid'

WHERE id=?

AND status='Approved'

`;



db.query(

sql,

[bookingId],

(err,result)=>{


if(err){

console.log(
"Payment Error:",
err
);

return res.status(500).json(err);

}




if(result.affectedRows===0){

return res.status(400).json({

message:
"Payment allowed only for approved bookings"

});

}




res.json({

message:
"Payment successful"

});



}

);



};





// ================= Payment History =================

exports.getPaymentHistory = (req,res)=>{


const customerId = req.params.customerId;



const sql = `

SELECT

bookings.id,

vehicles.vehicle_name,

bookings.total_amount,

bookings.payment_status,

bookings.created_at


FROM bookings


JOIN vehicles

ON bookings.vehicle_id=vehicles.id


WHERE bookings.customer_id=?


ORDER BY bookings.created_at DESC

`;



db.query(

sql,

[customerId],

(err,result)=>{


if(err){

return res.status(500).json(err);

}



res.json(result);



}

);



};