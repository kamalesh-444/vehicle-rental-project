import {
  FaHome,
  FaCar,
  FaUpload,
  FaClipboardList,
  FaDollarSign,
  FaSignOutAlt,
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-blue-700 text-white fixed">

      {/* Logo */}
      <div className="text-3xl font-bold text-center py-6 border-b">
        RideShare
      </div>

      {/* Menu */}
      <nav className="mt-8 flex flex-col">

        {/* Dashboard */}
        <Link
          to="/owner"
          className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 transition"
        >
          <FaHome />
          Dashboard
        </Link>

        {/* Upload Vehicle */}
        <Link
          to="/upload"
          className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 transition"
        >
          <FaUpload />
          Upload Vehicle
        </Link>

        {/* My Vehicles */}
        <Link
          to="/vehicles"
          className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 transition"
        >
          <FaCar />
          My Vehicles
        </Link>

        {/* Booking Requests */}
        <Link
          to="/bookings"
          className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 transition"
        >
          <FaClipboardList />
          Booking Requests
        </Link>

        {/* Revenue Dashboard */}
        <Link
          to="/owner/revenue"
          className="flex items-center gap-3 px-6 py-4 hover:bg-blue-800 transition"
        >
          <FaDollarSign />
          Revenue
        </Link>

        {/* Logout */}
        <Link
          to="/"
          className="flex items-center gap-3 px-6 py-4 hover:bg-red-600 transition mt-auto"
        >
          <FaSignOutAlt />
          Logout
        </Link>

      </nav>

    </div>
  );
}