import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import AdminLayout from "../layouts/AdminLayout";

export default function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    totalOwners: 0,
    totalCustomers: 0,
    totalVehicles: 0,
    totalBookings: 0,
    totalRevenue: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get("/admin/dashboard");
      setDashboard(res.data);
    } catch (err) {
      console.log("Dashboard Error:", err);
    }
  };

  const cards = [
    {
      title: "Total Users",
      value: dashboard.totalUsers,
      color: "bg-blue-600",
      icon: "👥",
    },
    {
      title: "Owners",
      value: dashboard.totalOwners,
      color: "bg-green-600",
      icon: "🏢",
    },
    {
      title: "Customers",
      value: dashboard.totalCustomers,
      color: "bg-yellow-500",
      icon: "🙍",
    },
    {
      title: "Vehicles",
      value: dashboard.totalVehicles,
      color: "bg-purple-600",
      icon: "🚗",
    },
    {
      title: "Bookings",
      value: dashboard.totalBookings,
      color: "bg-pink-600",
      icon: "📅",
    },
    {
      title: "Revenue",
      value: `₹${dashboard.totalRevenue}`,
      color: "bg-indigo-600",
      icon: "💰",
    },
  ];

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Admin Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Welcome back, {user?.name}
          </p>
        </div>

        <button
          onClick={loadDashboard}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
        >
          Refresh
        </button>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`${card.color} text-white rounded-xl shadow-lg p-6 hover:scale-105 transition duration-300`}
          >
            <div className="text-5xl">{card.icon}</div>

            <h2 className="text-xl font-semibold mt-4">
              {card.title}
            </h2>

            <p className="text-4xl font-bold mt-2">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-5">
          Quick Actions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <Link
            to="/admin/users"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <h3 className="text-xl font-bold text-blue-700">
              👥 Manage Users
            </h3>

            <p className="text-gray-500 mt-2">
              View and manage all registered users.
            </p>
          </Link>

          <Link
            to="/admin/vehicles"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <h3 className="text-xl font-bold text-green-700">
              🚗 Manage Vehicles
            </h3>

            <p className="text-gray-500 mt-2">
              View all uploaded vehicles.
            </p>
          </Link>

          <Link
            to="/admin/bookings"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <h3 className="text-xl font-bold text-purple-700">
              📅 Manage Bookings
            </h3>

            <p className="text-gray-500 mt-2">
              Monitor every booking in the system.
            </p>
          </Link>

        </div>
      </div>
    </AdminLayout>
  );
}