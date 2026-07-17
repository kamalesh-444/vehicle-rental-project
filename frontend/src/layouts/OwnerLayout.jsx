import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function OwnerLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 flex-1 flex flex-col">

        {/* Top Navbar */}
        <Navbar />

        {/* Quick Navigation */}
        <div className="bg-white shadow-sm border-b px-8 py-4 flex justify-end gap-4">

          <Link
            to="/owner"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition"
          >
            🏠 Dashboard
          </Link>

          <Link
            to="/profile"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold transition"
          >
            👤 Profile
          </Link>

        </div>

        {/* Page Content */}
        <main className="flex-1 p-8">
          {children}
        </main>

      </div>

    </div>
  );
}