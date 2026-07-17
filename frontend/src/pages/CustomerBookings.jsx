import { useEffect, useState } from "react";
import api from "../services/api";


export default function CustomerBookings(){


const user = JSON.parse(
    localStorage.getItem("user")
);



const [bookings,setBookings] = useState([]);





useEffect(()=>{

loadBookings();

},[]);





const loadBookings = async()=>{


try{


const res = await api.get(

`/customer/bookings/${user.id}`

);


setBookings(res.data);



}catch(error){

console.log(error);

}


};







const makePayment = async(bookingId)=>{


try{


const res = await api.put(

`/payment/pay/${bookingId}`

);



alert(
res.data.message
);



loadBookings();



}catch(error){


console.log(error.response?.data);


alert(

error.response?.data?.message ||

"Payment failed"

);


}


};







return(

<div className="min-h-screen bg-gray-100 p-8">


<h1 className="text-3xl font-bold mb-6">

My Bookings

</h1>





{
bookings.length===0 ?


<div className="bg-white p-10 rounded-xl shadow text-center">

No bookings found

</div>



:



<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">


{

bookings.map((booking)=>(


<div

key={booking.id}

className="bg-white rounded-xl shadow p-5"

>



<img

src={
`http://localhost:5000/uploads/${booking.image}`
}

className="w-full h-48 object-cover rounded-lg"

alt="vehicle"

/>



<h2 className="text-xl font-bold mt-4">

{booking.vehicle_name}

</h2>



<p className="text-gray-600">

{booking.brand}

</p>




<div className="mt-4 space-y-2">


<p>

📅 {booking.start_date?.split("T")[0]}

</p>


<p>

📅 {booking.end_date?.split("T")[0]}

</p>


<p className="font-bold text-green-600">

₹{booking.total_amount}

</p>


</div>






<div className="mt-4">


<span

className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700"

>

{booking.status}

</span>



</div>







{

booking.status==="Approved" &&


<button

onClick={()=>makePayment(booking.id)}

className="mt-5 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"

>


{

booking.payment_status==="Paid"

?

"Paid ✅"

:

"Pay Now 💳"

}


</button>



}





</div>



))

}



</div>



}



</div>

);


}