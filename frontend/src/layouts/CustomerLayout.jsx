import { Outlet } from "react-router-dom";

import CustomerSidebar from "../components/CustomerSidebar";
import CustomerNavbar from "../components/CustomerNavbar";


export default function CustomerLayout(){


return (

<div className="min-h-screen bg-gray-100">


{/* Sidebar */}

<CustomerSidebar />



{/* Navbar */}

<CustomerNavbar />





{/* Main Content */}

<main

className="
ml-64
pt-24
px-8
pb-8
min-h-screen
"

>


<Outlet />


</main>



</div>

);


}