import { Link } from "react-router-dom";

export default function VehicleItem({ vehicle }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition duration-300">

      {/* Vehicle Image */}
      <img
        src={`http://localhost:5000/uploads/${vehicle.image}`}
        alt={vehicle.vehicle_name}
        className="h-56 w-full object-cover"
      />

      <div className="p-5">

        {/* Vehicle Name */}
        <div className="flex justify-between items-start">

          <div>
            <h2 className="text-2xl font-bold">
              {vehicle.vehicle_name}
            </h2>

            <p className="text-gray-500">
              {vehicle.brand}
            </p>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${
              vehicle.status === "Available"
                ? "bg-green-600"
                : "bg-red-600"
            }`}
          >
            {vehicle.status}
          </span>

        </div>

        {/* Vehicle Details */}
        <div className="mt-4 space-y-2 text-gray-700">

          <p>
            🚗 <strong>Type:</strong> {vehicle.vehicle_type}
          </p>

          <p>
            📍 <strong>Location:</strong> {vehicle.location}
          </p>

          <p>
            📅 <strong>Year:</strong> {vehicle.year}
          </p>

          <p className="text-yellow-500 font-semibold">
            ⭐ Customer Reviews Available
          </p>

        </div>

        {/* Price */}
        <div className="mt-5 flex justify-between items-center">

          <div>
            <p className="text-3xl font-bold text-green-600">
              ₹ {vehicle.price}
            </p>

            <p className="text-gray-500 text-sm">
              Per Day
            </p>
          </div>

          <Link
            to={`/vehicle/${vehicle.id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition"
          >
            View Details
          </Link>

        </div>

      </div>

    </div>
  );
}