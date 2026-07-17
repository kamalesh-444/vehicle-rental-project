import { useEffect, useState } from "react";
import api from "../services/api";
import OwnerLayout from "../layouts/OwnerLayout";
import VehicleCard from "../components/VehicleCard";

export default function MyVehicles() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadVehicles = async () => {
    try {
      console.log("Logged in User:", user);

      const res = await api.get(`/vehicles/owner/${user.id}`);

      console.log("Vehicles API Response:", res.data);

      setVehicles(res.data);
    } catch (error) {
      console.error("Error Loading Vehicles:", error);
      alert("Failed to load vehicles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      loadVehicles();
    }
  }, []);

  return (
    <OwnerLayout>
      <h1 className="text-3xl font-bold mb-8">My Vehicles</h1>

      {loading ? (
        <h2 className="text-xl text-gray-500">Loading...</h2>
      ) : vehicles.length === 0 ? (
        <div className="text-center text-gray-500 text-xl">
          No vehicles uploaded yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              refresh={loadVehicles}
            />
          ))}
        </div>
      )}
    </OwnerLayout>
  );
}