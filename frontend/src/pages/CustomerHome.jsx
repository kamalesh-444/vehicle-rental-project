import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import VehicleItem from "../components/VehicleItem";

export default function CustomerHome() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [vehicles, setVehicles] = useState([]);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [availability, setAvailability] = useState("");
  const [sortPrice, setSortPrice] = useState("");

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      const res = await api.get("/vehicles/all");
      setVehicles(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const filteredVehicles = [...vehicles]
    .filter((vehicle) => {
      const matchesSearch =
        search === "" ||
        vehicle.vehicle_name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        vehicle.brand
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesLocation =
        location === "" ||
        vehicle.location
          .toLowerCase()
          .includes(location.toLowerCase());

      const matchesType =
        vehicleType === "" ||
        vehicle.vehicle_type === vehicleType;

      const matchesAvailability =
        availability === "" ||
        vehicle.status === availability;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesType &&
        matchesAvailability
      );
    })
    .sort((a, b) => {
      if (sortPrice === "low") return a.price - b.price;
      if (sortPrice === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-blue-700 shadow-lg text-white">

        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">

          <div>
            <h1 className="text-3xl font-bold">
              🚗 RideShare
            </h1>

            <p className="mt-1">
              Welcome,
              <span className="font-semibold">
                {" "}
                {user?.name}
              </span>
            </p>
          </div>

          <div className="flex gap-3">

            <Link
              to="/notifications"
              className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg font-semibold"
            >
              🔔 Notifications
            </Link>

            <Link
              to="/my-bookings"
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg font-semibold"
            >
              📖 My Bookings
            </Link>

            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-semibold"
            >
              🚪 Logout
            </button>

          </div>

        </div>

      </div>

      {/* Search & Filters */}

      <div className="max-w-7xl mx-auto mt-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">

          <input
            type="text"
            placeholder="🔍 Search Vehicle"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg p-3 shadow"
          />

          <input
            type="text"
            placeholder="📍 Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="border rounded-lg p-3 shadow"
          />

          <select
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            className="border rounded-lg p-3 shadow"
          >
            <option value="">All Types</option>
            <option value="Bike">Bike</option>
            <option value="Car">Car</option>
            <option value="Scooter">Scooter</option>
          </select>

          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="border rounded-lg p-3 shadow"
          >
            <option value="">All Status</option>
            <option value="Available">Available</option>
            <option value="Booked">Booked</option>
          </select>

          <select
            value={sortPrice}
            onChange={(e) => setSortPrice(e.target.value)}
            className="border rounded-lg p-3 shadow"
          >
            <option value="">Sort Price</option>
            <option value="low">Low → High</option>
            <option value="high">High → Low</option>
          </select>

          <button
            onClick={() => {
              setSearch("");
              setLocation("");
              setVehicleType("");
              setAvailability("");
              setSortPrice("");
            }}
            className="bg-red-600 hover:bg-red-700 text-white rounded-lg p-3"
          >
            Clear Filters
          </button>

        </div>

        {/* Vehicle Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredVehicles.length === 0 ? (

            <div className="col-span-3 text-center text-xl text-gray-500">
              No vehicles found.
            </div>

          ) : (

            filteredVehicles.map((vehicle) => (
              <VehicleItem
                key={vehicle.id}
                vehicle={vehicle}
              />
            ))

          )}

        </div>

      </div>

    </div>
  );
}