import { Link } from "react-router-dom";
import api from "../services/api";

export default function VehicleCard({ vehicle, refresh }) {
  const deleteVehicle = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vehicle?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/vehicles/${vehicle.id}`);

      alert("Vehicle Deleted Successfully");

      refresh();
    } catch (err) {
      console.log(err);
      alert("Failed to delete vehicle");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">

      {/* Vehicle Image */}
      <img
        src={`http://localhost:5000/uploads/${vehicle.image}`}
        alt={vehicle.vehicle_name}
        className="h-56 w-full object-cover"
      />

      <div className="p-5">

        {/* Vehicle Name & Status */}
        <div className="flex justify-between items-start">

          <div>
            <h2 className="text-2xl font-bold">
              {vehicle.vehicle_name}
            </h2>

            <p className="text-gray-500">
              {vehicle.brand} {vehicle.model}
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
        <div className="mt-4 space-y-2">

          <p>
            🚗 <strong>Type:</strong> {vehicle.vehicle_type}
          </p>

          <p>
            📍 <strong>Location:</strong> {vehicle.location}
          </p>

          <p>
            📅 <strong>Year:</strong> {vehicle.year}
          </p>

          <p className="text-green-600 text-2xl font-bold">
            ₹ {vehicle.price}
            <span className="text-gray-500 text-sm font-normal">
              {" "}
              / day
            </span>
          </p>

        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-6">

          <Link
            to={`/edit-vehicle/${vehicle.id}`}
            className="bg-yellow-500 hover:bg-yellow-600 text-white text-center py-2 rounded-lg font-semibold transition"
          >
            ✏️ Edit
          </Link>

          <button
            onClick={deleteVehicle}
            className="bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-semibold transition"
          >
            🗑 Delete
          </button>

        </div>

      </div>

    </div>
  );
}