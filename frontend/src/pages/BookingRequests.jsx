import { useEffect, useState } from "react";
import api from "../services/api";
import OwnerLayout from "../layouts/OwnerLayout";

export default function BookingRequests() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const res = await api.get(`/bookings/owner/${user.id}`);
      setBookings(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/bookings/${id}`, {
        status,
      });

      alert(`Booking ${status}`);

      loadBookings();
    } catch (err) {
      console.log(err);
      alert("Failed");
    }
  };

  return (
    <OwnerLayout>
      <h1 className="text-3xl font-bold mb-8">
        Booking Requests
      </h1>

      {bookings.length === 0 ? (
        <h2 className="text-gray-500">
          No Booking Requests
        </h2>
      ) : (
        <div className="space-y-6">

          {bookings.map((booking) => (

            <div
              key={booking.id}
              className="bg-white rounded-xl shadow-lg p-6 flex gap-6"
            >

              <img
                src={`http://localhost:5000/uploads/${booking.image}`}
                alt=""
                className="w-44 h-32 rounded object-cover"
              />

              <div className="flex-1">

                <h2 className="text-2xl font-bold">
                  {booking.vehicle_name}
                </h2>

                <p>
                  Customer :
                  <b> {booking.customer_name}</b>
                </p>

                <p>
                  Start :
                  <b> {booking.start_date}</b>
                </p>

                <p>
                  End :
                  <b> {booking.end_date}</b>
                </p>

                <p>
                  Total :
                  <b> ₹{booking.total_amount}</b>
                </p>

                <p>
                  Status :
                  <span
                    className={`font-bold ${
                      booking.status === "Approved"
                        ? "text-green-600"
                        : booking.status === "Rejected"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {" "}
                    {booking.status}
                  </span>
                </p>

                {booking.status === "Pending" && (

                  <div className="flex gap-4 mt-4">

                    <button
                      onClick={() =>
                        updateStatus(
                          booking.id,
                          "Approved"
                        )
                      }
                      className="bg-green-600 text-white px-6 py-2 rounded"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(
                          booking.id,
                          "Rejected"
                        )
                      }
                      className="bg-red-600 text-white px-6 py-2 rounded"
                    >
                      Reject
                    </button>

                  </div>

                )}

              </div>

            </div>

          ))}

        </div>
      )}
    </OwnerLayout>
  );
}