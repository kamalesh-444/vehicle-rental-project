import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";


export default function CustomerBooking() {


  const { vehicleId } = useParams();

  const navigate = useNavigate();


  const user = JSON.parse(
    localStorage.getItem("user")
  );



  const [vehicle,setVehicle] = useState(null);

  const [startDate,setStartDate] = useState("");

  const [endDate,setEndDate] = useState("");

  const [days,setDays] = useState(0);

  const [total,setTotal] = useState(0);




  // Load vehicle details

  useEffect(()=>{

    loadVehicle();

  },[]);



  const loadVehicle = async()=>{

    try{

      const res = await api.get(
        `/customer/vehicles/${vehicleId}`
      );

      setVehicle(res.data);


    }catch(error){

      console.log(
        "Vehicle loading error:",
        error
      );

    }

  };





  // Calculate days and amount

  useEffect(()=>{


    if(startDate && endDate && vehicle){


      const start =
      new Date(startDate);


      const end =
      new Date(endDate);



      const difference =
      (end-start) /
      (1000*60*60*24);



      if(difference > 0){


        setDays(difference);


        setTotal(
          difference *
          Number(vehicle.price)
        );


      }
      else{


        setDays(0);

        setTotal(0);


      }


    }


  },[
    startDate,
    endDate,
    vehicle
  ]);







  // Confirm Booking

  const confirmBooking = async()=>{


    try{


      if(!startDate || !endDate){

        alert(
          "Please select booking dates"
        );

        return;

      }



      const today =
      new Date()
      .toISOString()
      .split("T")[0];



      if(startDate < today){

        alert(
          "Start date cannot be in the past"
        );

        return;

      }




      if(days <= 0){

        alert(
          "Please select valid dates"
        );

        return;

      }





      await api.post(

        "/customer/bookings",

        {

          customer_id:user.id,

          vehicle_id:vehicle.id,


          start_date:startDate,


          end_date:endDate,


          total_amount:total

        }

      );




      alert(
        "Booking request sent successfully"
      );



      navigate(
        "/customer/vehicles"
      );



    }

    catch(error){


      console.log(
        "Booking error:",
        error.response?.data || error
      );



      alert(

        error.response?.data?.message ||

        "Booking failed"

      );


    }


  };







  if(!vehicle){

    return(

      <div className="p-10 text-center text-xl">

        Loading...

      </div>

    );

  }






  return (

    <div className="min-h-screen bg-gray-100 p-8">


      <div className="bg-white max-w-xl mx-auto rounded-xl shadow-lg p-6">


        <h1 className="text-3xl font-bold mb-5">

          Book Vehicle

        </h1>




        <img

          src={
            `http://localhost:5000/uploads/${vehicle.image}`
          }

          alt={vehicle.vehicle_name}

          className="w-full h-60 object-cover rounded-lg"

        />





        <h2 className="text-2xl font-bold mt-5">

          {vehicle.vehicle_name}

        </h2>



        <p className="text-gray-600">

          {vehicle.brand} • {vehicle.model}

        </p>




        <p className="text-green-600 text-xl font-bold mt-3">

          ₹{vehicle.price} / day

        </p>







        <label className="block mt-5 font-semibold">

          Start Date

        </label>


        <input

          type="date"

          value={startDate}

          onChange={
            e=>setStartDate(e.target.value)
          }

          className="border p-3 w-full rounded"

        />







        <label className="block mt-5 font-semibold">

          End Date

        </label>


        <input

          type="date"

          value={endDate}

          onChange={
            e=>setEndDate(e.target.value)
          }

          className="border p-3 w-full rounded"

        />







        <div className="mt-6 bg-gray-100 p-4 rounded-lg">


          <p>

            Booking Days:

            <b className="ml-2">

              {days}

            </b>

          </p>




          <p className="mt-2">

            Total Amount:

            <b className="ml-2 text-green-600 text-xl">

              ₹{total}

            </b>

          </p>


        </div>







        <button

          onClick={confirmBooking}

          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"

        >

          Confirm Booking

        </button>




      </div>


    </div>

  );

}