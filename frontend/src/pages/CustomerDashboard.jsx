import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import CustomerVehicleCard from "../components/CustomerVehicleCard";

export default function CustomerDashboard() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [dashboard, setDashboard] = useState({
    totalBookings: 0,
    approvedBookings: 0,
    pendingBookings: 0,
    rejectedBookings: 0,
    totalSpent: 0
  });

  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (user?.id) {
      loadDashboard();
      loadVehicles();
      loadBookings();
    }
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get(`/customer/dashboard/${user.id}`);

      if (res.data.success) {
        setDashboard({
          totalBookings: res.data.data.totalBookings || 0,
          approvedBookings: res.data.data.approvedBookings || 0,
          pendingBookings: res.data.data.pendingBookings || 0,
          rejectedBookings: res.data.data.rejectedBookings || 0,
          totalSpent: res.data.data.totalSpent || 0,
        });
      }
    } catch (error) {
      console.log("Dashboard Error:", error);
    }
  };

  const loadVehicles = async () => {
    try {
      const res = await api.get("/vehicles/all");

      if (Array.isArray(res.data)) {
        setVehicles(res.data.slice(0, 4));
      } else if (res.data.success) {
        setVehicles(res.data.data.slice(0, 4));
      }
    } catch (error) {
      console.log("Vehicle Loading Error:", error);
    }
  };

  const loadBookings = async () => {
    try {
      const res = await api.get(`/customer/booking-history/${user.id}`);

      if (Array.isArray(res.data)) {
        setBookings(res.data);
      } else if (res.data.success) {
        setBookings(res.data.data);
      }
    } catch (error) {
      console.log("Booking History Error:", error);
    }
  };

  const cards = [
    {
      title: "Total Bookings",
      value: dashboard.totalBookings,
      icon: "📅",
      color: "from-blue-500 to-blue-700"
    },
    {
      title: "Approved",
      value: dashboard.approvedBookings,
      icon: "✅",
      color: "from-green-500 to-green-700"
    },
    {
      title: "Pending",
      value: dashboard.pendingBookings,
      icon: "⏳",
      color: "from-yellow-400 to-orange-500"
    },
    {
      title: "Rejected",
      value: dashboard.rejectedBookings,
      icon: "❌",
      color: "from-red-500 to-red-700"
    },
    {
      title: "Total Spent",
      value: `₹${dashboard.totalSpent}`,
      icon: "💰",
      color: "from-purple-500 to-purple-700"
    }
  ];

  return (
    <div>
      {/* Welcome */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">
          Welcome back, {user?.name} 👋
        </h1>
        <p className="mt-2 opacity-90">
          Book your next ride quickly and easily.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${card.color} text-white rounded-xl p-6 shadow-lg hover:scale-105 transition`}
          >
            <div className="text-4xl">{card.icon}</div>
            <p className="mt-4 text-sm">{card.title}</p>
            <h2 className="text-3xl font-bold">{card.value}</h2>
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
            to="/customer/vehicles"
            className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition"
          >
            <h3 className="text-xl font-bold">🚗 Browse Vehicles</h3>
            <p className="text-gray-500 mt-2">
              Find available cars and book instantly.
            </p>
          </Link>

          <Link
            to="/customer/my-bookings"
            className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition"
          >
            <h3 className="text-xl font-bold">📖 My Bookings</h3>
            <p className="text-gray-500 mt-2">
              Check your booking history.
            </p>
          </Link>

          <Link
            to="/customer/profile"
            className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition"
          >
            <h3 className="text-xl font-bold">👤 Profile</h3>
            <p className="text-gray-500 mt-2">
              Manage your account details.
            </p>
          </Link>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-5">Recent Bookings</h2>
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-left">Vehicle</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Amount</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-6 text-center text-gray-500">
                    No bookings found
                  </td>
                </tr>
              ) : (
                bookings.map((booking) => (
                  <tr key={booking.id} className="border-t hover:bg-gray-50">
                    <td className="p-4">
                      <p className="font-semibold">{booking.vehicle_name}</p>
                      <p className="text-sm text-gray-500">
                        {booking.brand} {booking.model}
                      </p>
                    </td>
                    <td className="p-4">
                      {new Date(booking.start_date).toLocaleDateString("en-IN")}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          booking.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : booking.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-blue-600">
                      ₹{booking.total_amount}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vehicles */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-5">
          Available Vehicles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {vehicles.map((vehicle) => (
            <CustomerVehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </div>
    </div>
  );
}