import { useEffect, useState } from "react";
import api from "../services/api";


export default function OwnerBookings(){

const user = JSON.parse(
localStorage.getItem("user")
);


const [bookings,setBookings] = useState([]);



// Load bookings

useEffect(()=>{

loadBookings();

},[]);



const loadBookings = async()=>{

try{

const res = await api.get(
`/owner/bookings/${user.id}`
);


setBookings(res.data);


}catch(error){

console.log(
"Booking loading error",
error
);

}

};





// Update Status

const updateStatus = async(
bookingId,
status
)=>{


try{


await api.put(

`/owner/bookings/status/${bookingId}`,

{
status
}

);



alert(
`Booking ${status}`
);



loadBookings();



}catch(error){

console.log(error);

}

};






// Release Vehicle

const releaseVehicle = async(vehicleId)=>{


try{


await api.put(

`/owner/bookings/release/${vehicleId}`

);



alert(
"Vehicle is Available now"
);



loadBookings();



}catch(error){

console.log(error);

}

};






return(

<div className="p-8 bg-gray-100 min-h-screen">


<h1 className="text-3xl font-bold mb-6">

Owner Bookings

</h1>



<div className="bg-white rounded-xl shadow overflow-x-auto">


<table className="w-full">


<thead className="bg-gray-200">

<tr>

<th className="p-3 text-left">
Customer
</th>

<th className="p-3 text-left">
Vehicle
</th>

<th className="p-3 text-left">
Dates
</th>

<th className="p-3 text-left">
Amount
</th>

<th className="p-3 text-left">
Status
</th>

<th className="p-3 text-left">
Action
</th>

</tr>

</thead>




<tbody>


{
bookings.map((booking)=>(


<tr
key={booking.id}
className="border-b"
>


<td className="p-3">

{booking.customer_name}

<br/>

<span className="text-sm text-gray-500">

{booking.customer_email}

</span>

</td>




<td className="p-3">

{booking.vehicle_name}

<br/>

{booking.brand}

</td>




<td className="p-3">

{booking.start_date?.split("T")[0]}

<br/>

to

<br/>

{booking.end_date?.split("T")[0]}

</td>




<td className="p-3 font-bold text-green-600">

₹{booking.total_amount}

</td>





<td className="p-3">


<span

className={

`px-3 py-1 rounded-full text-sm font-semibold

${

booking.status==="Approved"

?

"bg-green-100 text-green-700"

:

booking.status==="Rejected"

?

"bg-red-100 text-red-700"

:

"bg-yellow-100 text-yellow-700"

}

`

}

>

{booking.status}

</span>



</td>







<td className="p-3 space-x-2">


{

booking.status==="Pending" &&

<>


<button

onClick={()=>updateStatus(
booking.id,
"Approved"
)}

className="bg-green-600 text-white px-3 py-2 rounded"

>

Approve

</button>




<button

onClick={()=>updateStatus(
booking.id,
"Rejected"
)}

className="bg-red-600 text-white px-3 py-2 rounded"

>

Reject

</button>


</>

}







{

booking.status==="Approved" &&


<button

onClick={()=>releaseVehicle(
booking.vehicle_id
)}

className="bg-blue-600 text-white px-3 py-2 rounded"

>

Release Vehicle

</button>


}



</td>



</tr>


))

}



</tbody>


</table>


</div>


</div>

);


}