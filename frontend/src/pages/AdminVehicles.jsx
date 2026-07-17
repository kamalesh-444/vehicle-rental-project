import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../layouts/AdminLayout";

export default function AdminVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      const res = await api.get("/admin/vehicles");
      setVehicles(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  const deleteVehicle = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this vehicle?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/admin/vehicles/${id}`);

      alert("Vehicle deleted successfully");

      loadVehicles();
    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
    <AdminLayout>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Manage Vehicles
        </h1>

        <button
          onClick={loadVehicles}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Refresh
        </button>

      </div>

      {loading ? (
        <div className="text-center py-10">
          Loading...
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg overflow-x-auto">

          <table className="min-w-full">

            <thead className="bg-gray-100">

              <tr>

                <th className="px-4 py-3">Image</th>

                <th className="px-4 py-3">Vehicle</th>

                <th className="px-4 py-3">Brand</th>

                <th className="px-4 py-3">Owner</th>

                <th className="px-4 py-3">Price</th>

                <th className="px-4 py-3">Status</th>

                <th className="px-4 py-3">Action</th>

              </tr>

            </thead>

            <tbody>

              {vehicles.map((vehicle) => (

                <tr
                  key={vehicle.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="px-4 py-3">

                    <img
                      src={`http://localhost:5000/uploads/${vehicle.image}`}
                      alt=""
                      className="w-20 h-14 object-cover rounded"
                    />

                  </td>

                  <td className="px-4 py-3 font-semibold">
                    {vehicle.vehicle_name}
                  </td>

                  <td className="px-4 py-3">
                    {vehicle.brand}
                  </td>

                  <td className="px-4 py-3">
                    {vehicle.owner_name}
                  </td>

                  <td className="px-4 py-3">
                    ₹{vehicle.price}
                  </td>

                  <td className="px-4 py-3">

                    <span
                      className={`px-3 py-1 rounded-full text-white ${
                        vehicle.status === "Available"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    >
                      {vehicle.status}
                    </span>

                  </td>

                  <td className="px-4 py-3">

                    <button
                      onClick={() =>
                        deleteVehicle(vehicle.id)
                      }
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      )}

    </AdminLayout>
  );
}