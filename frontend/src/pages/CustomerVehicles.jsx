import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";


export default function CustomerVehicles() {


  const [vehicles, setVehicles] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");



  useEffect(() => {

    loadVehicles();

  }, []);





  const loadVehicles = async () => {


    try {


      setLoading(true);


      const res = await api.get("/vehicles/all");


      console.log(
        "Vehicle API Response:",
        res.data
      );



      setVehicles(
        Array.isArray(res.data)
        ? res.data
        : []
      );


    } 


    catch (err) {


      console.log(
        "Vehicle loading error:",
        err.response?.data || err.message
      );


      setError(
        "Unable to load vehicles"
      );


    }


    finally {


      setLoading(false);


    }


  };







  if(loading){


    return (

      <div className="p-10 text-center text-xl font-semibold">

        Loading Vehicles...

      </div>

    );


  }








  return (


    <div className="min-h-screen bg-gray-100 p-8">



      <h1 className="text-4xl font-bold text-gray-800 mb-8">

        Available Vehicles 🚗

      </h1>






      {
        error && (

          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">

            {error}

          </div>

        )

      }








      {
        vehicles.length === 0 ? (


          <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">

            No vehicles available

          </div>


        )

        :



        (


        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">



          {

          vehicles.map((vehicle)=>(



            <div

              key={vehicle.id}

              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"


            >




              <img


                src={

                  vehicle.image

                  ?

                  `http://localhost:5000/uploads/${vehicle.image}`

                  :

                  "https://via.placeholder.com/400x250"

                }


                alt={vehicle.vehicle_name || "Vehicle"}

                className="w-full h-52 object-cover"


              />








              <div className="p-5">



                <h2 className="text-xl font-bold">

                  {vehicle.vehicle_name}

                </h2>






                <p className="text-gray-500">

                  {vehicle.brand} • {vehicle.model}

                </p>







                <p className="text-green-600 text-xl font-bold mt-3">

                  ₹{vehicle.price} / day

                </p>






                <p className="text-gray-500 mt-2">

                  📍 {vehicle.location}

                </p>







                <Link


                  to={`/customer/book/${vehicle.id}`}


                  className="block text-center mt-5 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"


                >

                  Book Now

                </Link>






              </div>




            </div>



          ))


          }



        </div>


        )

      }




    </div>


  );


}