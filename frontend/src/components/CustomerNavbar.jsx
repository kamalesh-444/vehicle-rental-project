import { 
  FaBell,
  FaUserCircle,
  FaSignOutAlt
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";



export default function CustomerNavbar(){


const navigate = useNavigate();


const user = JSON.parse(
    localStorage.getItem("user")
);



const logout = ()=>{


localStorage.removeItem("user");

localStorage.removeItem("token");


navigate("/");


};





return (

<nav

className="
fixed
top-0
right-0
left-64
h-20
bg-white
shadow-md
z-50
flex
items-center
justify-between
px-8
"

>


{/* Left */}

<div>


<h1

className="
text-2xl
font-bold
text-blue-600
"

>

Customer Dashboard

</h1>


</div>





{/* Right */}

<div

className="
flex
items-center
gap-6
"

>




{/* Notification */}

<button

className="
relative
text-gray-600
hover:text-blue-600
text-xl
"

>


<FaBell/>


<span

className="
absolute
-top-2
-right-2
bg-red-500
text-white
text-xs
rounded-full
w-5
h-5
flex
items-center
justify-center
"

>

3

</span>


</button>







{/* Profile */}


<div

className="
flex
items-center
gap-3
"

>


{

user?.profile_image

?

<img

src={
`http://localhost:5000/uploads/${user.profile_image}`
}

className="
w-11
h-11
rounded-full
object-cover
border
"

alt="profile"

/>


:

<FaUserCircle

className="
text-4xl
text-gray-400
"

/>

}





<div>


<p className="
font-semibold
text-gray-800
">

{user?.name}

</p>


<p className="
text-sm
text-gray-500
">

Customer

</p>


</div>



</div>








{/* Logout */}


<button


onClick={logout}


className="
flex
items-center
gap-2
bg-red-600
hover:bg-red-700
text-white
px-4
py-2
rounded-lg
transition
"


>


<FaSignOutAlt/>

Logout


</button>





</div>





</nav>


);


}