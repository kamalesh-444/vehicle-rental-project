import { BrowserRouter, Routes, Route } from "react-router-dom";


// ================= Authentication =================

import Login from "./pages/Login";
import Register from "./pages/Register";



// ================= Layouts =================

import CustomerLayout from "./layouts/CustomerLayout";



// ================= Customer Pages =================

import CustomerDashboard from "./pages/CustomerDashboard";
import CustomerVehicles from "./pages/CustomerVehicles";
import CustomerBooking from "./pages/CustomerBooking";
import CustomerBookings from "./pages/CustomerBookings";
import MyBookings from "./pages/MyBookings";



// ================= Owner Pages =================

import OwnerDashboard from "./pages/OwnerDashboard";
import UploadVehicle from "./pages/UploadVehicle";
import MyVehicles from "./pages/MyVehicles";
import BookingRequests from "./pages/BookingRequests";
import OwnerBookings from "./pages/OwnerBookings";
import OwnerRevenue from "./pages/OwnerRevenue";
import EditVehicle from "./pages/EditVehicle";



// ================= Vehicle =================

import VehicleDetails from "./pages/VehicleDetails";



// ================= Common =================

import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";



// ================= Admin =================

import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminVehicles from "./pages/AdminVehicles";
import AdminBookings from "./pages/AdminBookings";
import AdminRevenue from "./pages/AdminRevenue";





function App(){


return (

<BrowserRouter>


<Routes>



{/* ================= AUTH ================= */}


<Route
path="/"
element={<Login />}
/>


<Route
path="/register"
element={<Register />}
/>





{/* ================= CUSTOMER ================= */}


<Route

path="/customer"

element={<CustomerLayout />}

>


<Route

path="dashboard"

element={<CustomerDashboard />}

/>



<Route

path="vehicles"

element={<CustomerVehicles />}

/>



<Route

path="book/:vehicleId"

element={<CustomerBooking />}

/>



<Route

path="bookings"

element={<CustomerBookings />}

/>



<Route

path="my-bookings"

element={<MyBookings />}

/>



<Route

path="profile"

element={<Profile />}

/>



<Route

path="notifications"

element={<Notifications />}

/>


</Route>








{/* ================= OWNER ================= */}



<Route

path="/owner"

element={<OwnerDashboard />}

/>



<Route

path="/upload"

element={<UploadVehicle />}

/>



<Route

path="/vehicles"

element={<MyVehicles />}

/>



<Route

path="/bookings"

element={<BookingRequests />}

/>



<Route

path="/owner/bookings"

element={<OwnerBookings />}

/>



<Route

path="/owner/revenue"

element={<OwnerRevenue />}

/>



<Route

path="/edit-vehicle/:id"

element={<EditVehicle />}

/>







{/* ================= VEHICLE ================= */}



<Route

path="/vehicle/:id"

element={<VehicleDetails />}

/>








{/* ================= ADMIN ================= */}



<Route

path="/admin"

element={<AdminDashboard />}

/>



<Route

path="/admin/users"

element={<AdminUsers />}

/>



<Route

path="/admin/vehicles"

element={<AdminVehicles />}

/>



<Route

path="/admin/bookings"

element={<AdminBookings />}

/>



<Route

path="/admin/revenue"

element={<AdminRevenue />}

/>








{/* ================= 404 ================= */}


<Route

path="*"

element={

<div className="flex items-center justify-center min-h-screen text-3xl font-bold">

Page Not Found

</div>

}

/>



</Routes>


</BrowserRouter>


);


}


export default App;