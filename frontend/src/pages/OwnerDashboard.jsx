import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import OwnerLayout from "../layouts/OwnerLayout";
import api from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

export default function OwnerDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [dashboard, setDashboard] = useState({
    totalVehicles: 0,
    totalBookings: 0,
    pendingBookings: 0,
    revenue: 0,
  });

  const [recentBookings, setRecentBookings] = useState([]);
  const [latestVehicles, setLatestVehicles] = useState([]);
  const [revenueSummary, setRevenueSummary] = useState({
    totalRevenue: 0,
    todayRevenue: 0,
    monthRevenue: 0,
    averageBooking: 0,
  });

  // Booking Analytics State
  const [bookingAnalytics, setBookingAnalytics] = useState({
    approved: 0,
    pending: 0,
    rejected: 0,
    successRate: "0.00"
  });

  // Monthly Revenue State
  const [monthlyRevenue, setMonthlyRevenue] = useState([]);

  // Fetch all dashboard data on mount
  useEffect(() => {
    loadDashboard();
    loadRecentBookings();
    loadLatestVehicles();
    loadRevenueSummary();
    loadBookingAnalytics();
    loadMonthlyRevenue();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get(`/dashboard/${user.id}`);
      setDashboard(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadRecentBookings = async () => {
    try {
      const res = await api.get(`/dashboard/recent/${user.id}`);
      setRecentBookings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadLatestVehicles = async () => {
    try {
      const res = await api.get(`/dashboard/vehicles/${user.id}`);
      console.log("Latest Vehicles:", res.data);
      setLatestVehicles(res.data);
    } catch (err) {
      console.log("Latest vehicle error:", err);
    }
  };

  const loadRevenueSummary = async () => {
    try {
      const res = await api.get(`/dashboard/revenue-summary/${user.id}`);
      setRevenueSummary(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadBookingAnalytics = async () => {
    try {
      const res = await api.get(`/dashboard/booking-status/${user.id}`);
      setBookingAnalytics(res.data);
    } catch (error) {
      console.log("Booking analytics error", error);
    }
  };

  // ADDED CONSOLE LOG TO INSPECT THE BACKEND API PAYLOAD
  const loadMonthlyRevenue = async () => {
    try {
      const res = await api.get(`/dashboard/monthly-revenue/${user.id}`);
      console.log("Monthly Revenue API:", res.data);
      setMonthlyRevenue(res.data);
    } catch (error) {
      console.log("Monthly revenue error", error);
    }
  };

  const cards = [
    {
      title: "Total Vehicles",
      value: dashboard.totalVehicles,
      color: "bg-blue-600",
      icon: "🚗",
    },
    {
      title: "Total Bookings",
      value: dashboard.totalBookings,
      color: "bg-green-600",
      icon: "📅",
    },
    {
      title: "Pending Requests",
      value: dashboard.pendingBookings,
      color: "bg-yellow-500",
      icon: "⏳",
    },
    {
      title: "Revenue",
      value: `₹${dashboard.revenue}`,
      color: "bg-purple-600",
      icon: "💰",
    },
  ];

  const statusBadge = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  return (
    <OwnerLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Owner Dashboard
        </h1>
        <p className="text-gray-500 mt-2">
          Welcome back, {user?.name}
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`${card.color} text-white rounded-xl shadow-lg p-6 hover:scale-105 transition duration-300`}
          >
            <div className="text-5xl">{card.icon}</div>
            <h2 className="mt-4 text-lg font-semibold">{card.title}</h2>
            <p className="text-3xl font-bold mt-2">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Booking Analytics */}
      <div className="col-span-4 mt-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Booking Analytics
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div className="bg-green-100 p-5 rounded-xl shadow">
            <h3 className="text-green-700 font-semibold">✅ Approved</h3>
            <p className="text-3xl font-bold text-green-800 mt-2">
              {bookingAnalytics.approved}
            </p>
          </div>

          <div className="bg-yellow-100 p-5 rounded-xl shadow">
            <h3 className="text-yellow-700 font-semibold">⏳ Pending</h3>
            <p className="text-3xl font-bold text-yellow-800 mt-2">
              {bookingAnalytics.pending}
            </p>
          </div>

          <div className="bg-red-100 p-5 rounded-xl shadow">
            <h3 className="text-red-700 font-semibold">❌ Rejected</h3>
            <p className="text-3xl font-bold text-red-800 mt-2">
              {bookingAnalytics.rejected}
            </p>
          </div>

          <div className="bg-blue-100 p-5 rounded-xl shadow">
            <h3 className="text-blue-700 font-semibold">📈 Success Rate</h3>
            <p className="text-3xl font-bold text-blue-800 mt-2">
              {bookingAnalytics.successRate}%
            </p>
          </div>
        </div>
      </div>

      {/* Monthly Revenue Chart */}
      <div className="bg-white rounded-xl shadow-lg mt-10 p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-5">
          Monthly Revenue
        </h2>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyRevenue}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 20,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `₹${value}`} />
              <Tooltip
                formatter={(value) => {
                  return [`₹${value}`, "Revenue"];
                }}
              />
              <Bar
                dataKey="revenue"
                fill="#2563eb"
                radius={[10, 10, 0, 0]}
                barSize={60}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Revenue Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
        <div className="bg-green-100 p-6 rounded-xl shadow">
          <h3 className="font-semibold text-green-700">💰 Total Revenue</h3>
          <p className="text-3xl font-bold mt-3">
            ₹{revenueSummary.totalRevenue}
          </p>
        </div>

        <div className="bg-blue-100 p-6 rounded-xl shadow">
          <h3 className="font-semibold text-blue-700">📅 Month Revenue</h3>
          <p className="text-3xl font-bold mt-3">
            ₹{revenueSummary.monthRevenue}
          </p>
        </div>

        <div className="bg-yellow-100 p-6 rounded-xl shadow">
          <h3 className="font-semibold text-yellow-700">🔥 Today Revenue</h3>
          <p className="text-3xl font-bold mt-3">
            ₹{revenueSummary.todayRevenue}
          </p>
        </div>

        <div className="bg-purple-100 p-6 rounded-xl shadow">
          <h3 className="font-semibold text-purple-700">📊 Average Booking</h3>
          <p className="text-3xl font-bold mt-3">
            ₹{revenueSummary.averageBooking}
          </p>
        </div>
      </div>

      {/* Dashboard Summary */}
      <div className="bg-white rounded-xl shadow-lg mt-10 p-6">
        <h2 className="text-2xl font-bold mb-4">Dashboard Summary</h2>
        <div className="space-y-3 text-gray-700">
          <p>
            🚗 Total Vehicles :
            <span className="font-semibold ml-2">
              {dashboard.totalVehicles}
            </span>
          </p>
          <p>
            📅 Total Bookings :
            <span className="font-semibold ml-2">
              {dashboard.totalBookings}
            </span>
          </p>
          <p>
            ⏳ Pending Requests :
            <span className="font-semibold ml-2">
              {dashboard.pendingBookings}
            </span>
          </p>
          <p>
            💰 Revenue :
            <span className="font-semibold text-green-600 ml-2">
              ₹{dashboard.revenue}
            </span>
          </p>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-xl shadow-lg mt-10 p-6">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold">Recent Bookings</h2>
          <Link
            to="/owner/bookings"
            className="text-blue-600 font-semibold hover:underline"
          >
            View All
          </Link>
        </div>

        {recentBookings.length === 0 ? (
          <div className="text-center text-gray-500 py-10">
            No recent bookings found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 text-left">Customer</th>
                  <th className="px-4 py-3 text-left">Vehicle</th>
                  <th className="px-4 py-3 text-left">Start</th>
                  <th className="px-4 py-3 text-left">End</th>
                  <th className="px-4 py-3 text-left">Amount</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((booking) => (
                  <tr key={booking.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{booking.customer_name}</td>
                    <td className="px-4 py-3">{booking.vehicle_name}</td>
                    <td className="px-4 py-3">
                      {booking.start_date?.split("T")[0]}
                    </td>
                    <td className="px-4 py-3">
                      {booking.end_date?.split("T")[0]}
                    </td>
                    <td className="px-4 py-3 font-semibold text-green-600">
                      ₹{booking.total_amount}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${statusBadge(
                          booking.status
                        )}`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Latest Uploaded Vehicles */}
      <div className="bg-white rounded-xl shadow-lg mt-10 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Latest Uploaded Vehicles
          </h2>
          <Link
            to="/owner/vehicles"
            className="mt-3 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
          >
            View All Vehicles
          </Link>
        </div>

        {latestVehicles.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No vehicles uploaded yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
            {latestVehicles.map((vehicle) => (
              <div
                key={vehicle.id}
                className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition"
              >
                <img
                  src={`http://localhost:5000/uploads/${vehicle.image}`}
                  alt={vehicle.vehicle_name}
                  className="w-full h-44 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800">
                    {vehicle.vehicle_name}
                  </h3>
                  <p className="text-gray-500 mt-1">
                    {vehicle.brand} • {vehicle.model}
                  </p>
                  <p className="text-green-600 font-bold text-lg mt-3">
                    ₹{vehicle.price} / day
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    📍 {vehicle.location}
                  </p>
                  <div className="mt-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        vehicle.status === "Available"
                          ? "bg-green-100 text-green-700"
                          : vehicle.status === "Booked"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {vehicle.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </OwnerLayout>
  );
}