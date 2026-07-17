import { Link } from "react-router-dom";


export default function CustomerVehicleCard({ vehicle }) {


  return (

    <div

      className="
      bg-white
      rounded-2xl
      shadow-lg
      overflow-hidden
      hover:shadow-xl
      transition
      duration-300
      "

    >


      {/* Image */}

      <img

        src={
          vehicle.image
          ?
          `http://localhost:5000/uploads/${vehicle.image}`
          :
          "https://via.placeholder.com/400x250"
        }

        alt={vehicle.vehicle_name}

        className="
        w-full
        h-48
        object-cover
        "

      />





      <div className="p-5">



        {/* Name and Status */}

        <div className="flex justify-between items-start">


          <div>


            <h2 className="text-xl font-bold text-gray-800">

              {vehicle.vehicle_name}

            </h2>


            <p className="text-gray-500 text-sm">

              {vehicle.brand} {vehicle.model}

            </p>


          </div>





          <span

          className="
          bg-green-100
          text-green-700
          px-3
          py-1
          rounded-full
          text-sm
          font-semibold
          "

          >

            Available

          </span>



        </div>







        {/* Details */}


        <div className="mt-4 space-y-2 text-gray-600">


          <p>
            🚗 <b>Type:</b> {vehicle.vehicle_type}
          </p>


          <p>
            📍 <b>Location:</b> {vehicle.location}
          </p>


          <p>
            📅 <b>Year:</b> {vehicle.year}
          </p>



        </div>







        {/* Price */}


        <div

        className="
        mt-4
        text-blue-600
        text-2xl
        font-bold
        "

        >

          ₹ {vehicle.price}

          <span className="text-gray-500 text-sm">

            /day

          </span>


        </div>







        {/* Buttons */}


        <div className="grid grid-cols-2 gap-3 mt-5">



          <Link

          to={`/vehicle/${vehicle.id}`}

          className="
          bg-gray-200
          hover:bg-gray-300
          text-center
          py-2
          rounded-lg
          font-semibold
          "

          >

            👁 Details

          </Link>






          <Link

          to={`/customer/book/${vehicle.id}`}

          className="
          bg-blue-600
          hover:bg-blue-700
          text-white
          text-center
          py-2
          rounded-lg
          font-semibold
          "

          >

            🚗 Book

          </Link>




        </div>




      </div>



    </div>

  );

}