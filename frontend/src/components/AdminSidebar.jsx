import {
  FaHome,
  FaUsers,
  FaCar,
  FaClipboardList,
  FaDollarSign,
  FaSignOutAlt,
} from "react-icons/fa";

import { Link, useLocation, useNavigate } from "react-router-dom";

export default function AdminSidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  const menuClass = (path) =>
    `flex items-center gap-3 px-6 py-4 rounded-lg transition duration-300 ${
      location.pathname === path
        ? "bg-blue-600 text-white"
        : "hover:bg-gray-800 text-gray-200"
    }`;

  return (
    <div className="w-64 h-screen bg-gray-900 text-white fixed flex flex-col shadow-xl">

      {/* Logo */}
      <div className="py-6 border-b border-gray-700 text-center">
        <h1 className="text-3xl font-bold text-blue-400">
          RideShare
        </h1>

        <p className="text-sm text-gray-400 mt-2">
          Admin Panel
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-6 px-3 space-y-2">

        <Link
          to="/admin"
          className={menuClass("/admin")}
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/admin/users"
          className={menuClass("/admin/users")}
        >
          <FaUsers />
          Manage Users
        </Link>

        <Link
          to="/admin/vehicles"
          className={menuClass("/admin/vehicles")}
        >
          <FaCar />
          Manage Vehicles
        </Link>

        <Link
          to="/admin/bookings"
          className={menuClass("/admin/bookings")}
        >
          <FaClipboardList />
          Manage Bookings
        </Link>

        <Link
          to="/admin/revenue"
          className={menuClass("/admin/revenue")}
        >
          <FaDollarSign />
          Revenue
        </Link>

      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 py-3 rounded-lg transition duration-300"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>

    </div>
  );
}