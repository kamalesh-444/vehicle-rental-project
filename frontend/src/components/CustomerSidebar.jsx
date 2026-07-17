import { Link } from "react-router-dom";


export default function CustomerSidebar(){


return (

<div className="fixed left-0 top-0 w-64 h-screen bg-white shadow-lg p-6">


<h2 className="text-2xl font-bold text-blue-600 mb-8">
Car Rental
</h2>



<nav className="space-y-4">


<Link

to="/customer/dashboard"

className="block p-3 rounded-lg hover:bg-blue-100"

>

🏠 Dashboard

</Link>




<Link

to="/customer/vehicles"

className="block p-3 rounded-lg hover:bg-blue-100"

>

🚗 Browse Vehicles

</Link>





<Link

to="/customer/my-bookings"

className="block p-3 rounded-lg hover:bg-blue-100"

>

📖 My Bookings

</Link>






<Link

to="/customer/profile"

className="block p-3 rounded-lg hover:bg-blue-100"

>

👤 Profile

</Link>






<Link

to="/customer/notifications"

className="block p-3 rounded-lg hover:bg-blue-100"

>

🔔 Notifications

</Link>



</nav>


</div>

);


}