import { useEffect, useState } from "react";
import api from "../services/api";
import AdminLayout from "../layouts/AdminLayout";

export default function AdminBookings() {

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const res = await api.get("/admin/bookings");
      setBookings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <AdminLayout>

      <h1 className="text-4xl font-bold mb-8">
        Manage Bookings
      </h1>

      <div className="bg-white rounded-xl shadow overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-gray-100">

            <tr>
              <th className="p-3">Customer</th>
              <th className="p-3">Owner</th>
              <th className="p-3">Vehicle</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Booking</th>
              <th className="p-3">Payment</th>
            </tr>

          </thead>

          <tbody>

            {bookings.map((b) => (

              <tr key={b.id} className="border-b">

                <td className="p-3">{b.customer_name}</td>

                <td className="p-3">{b.owner_name}</td>

                <td className="p-3">
                  {b.vehicle_name}
                </td>

                <td className="p-3">
                  ₹{b.total_amount}
                </td>

                <td className="p-3">

                  <span
                    className={`px-3 py-1 rounded text-white ${
                      b.status === "Approved"
                        ? "bg-green-500"
                        : b.status === "Pending"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                  >
                    {b.status}
                  </span>

                </td>

                <td className="p-3">

                  <span
                    className={`px-3 py-1 rounded text-white ${
                      b.payment_status === "Paid"
                        ? "bg-blue-600"
                        : "bg-gray-500"
                    }`}
                  >
                    {b.payment_status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </AdminLayout>
  );
}