import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../layouts/AdminLayout";

export default function AdminRevenue() {

  const [revenue, setRevenue] = useState({
    totalRevenue: 0,
    todayRevenue: 0,
    monthRevenue: 0,
    totalBookings: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRevenue();
  }, []);

  const loadRevenue = async () => {
    try {

      const res = await api.get("/admin/revenue");

      setRevenue(res.data);

      setLoading(false);

    } catch (err) {

      console.log(err);

      setLoading(false);

    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <h1 className="text-3xl font-bold">
          Loading...
        </h1>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Revenue Report
        </h1>

        <button
          onClick={loadRevenue}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          Refresh
        </button>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-green-600 text-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl">
            Total Revenue
          </h2>

          <p className="text-3xl font-bold mt-3">
            ₹{revenue.totalRevenue}
          </p>

        </div>

        <div className="bg-blue-600 text-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl">
            Today Revenue
          </h2>

          <p className="text-3xl font-bold mt-3">
            ₹{revenue.todayRevenue}
          </p>

        </div>

        <div className="bg-purple-600 text-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl">
            Monthly Revenue
          </h2>

          <p className="text-3xl font-bold mt-3">
            ₹{revenue.monthRevenue}
          </p>

        </div>

        <div className="bg-orange-500 text-white rounded-xl shadow-lg p-6">

          <h2 className="text-xl">
            Total Bookings
          </h2>

          <p className="text-3xl font-bold mt-3">
            {revenue.totalBookings}
          </p>

        </div>

      </div>

    </AdminLayout>
  );
}