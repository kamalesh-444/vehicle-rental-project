import { useEffect, useState } from "react";
import api from "../services/api";

export default function MyBookings() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {

    const res = await api.get(
      `/bookings/customer/${user.id}`
    );

    setBookings(res.data);
  };

  return (

<div className="min-h-screen bg-gray-100">

<div className="max-w-6xl mx-auto py-10">

<h1 className="text-4xl font-bold mb-8">

My Bookings

</h1>

<div className="space-y-6">

{bookings.map((booking)=>(

<div
key={booking.id}
className="bg-white rounded-xl shadow-lg p-5 flex gap-5"
>

<img
src={`http://localhost:5000/uploads/${booking.image}`}
className="w-44 h-32 rounded object-cover"
/>

<div>

<h2 className="text-2xl font-bold">

{booking.vehicle_name}

</h2>

<p>

📍 {booking.location}

</p>

<p>

{booking.start_date} - {booking.end_date}

</p>

<p>

₹ {booking.total_amount}

</p>

<p>

Status :
<span
className={`font-bold ${
booking.status==="Approved"
?"text-green-600"
:booking.status==="Rejected"
?"text-red-600"
:"text-yellow-600"
}`}
>

{" "}
{booking.status}

</span>

</p>

</div>

</div>

))}

</div>

</div>

</div>

);

}