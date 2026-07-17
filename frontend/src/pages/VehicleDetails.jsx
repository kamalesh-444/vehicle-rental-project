import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import ReviewSection from "../components/ReviewSection";

export default function VehicleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [vehicle, setVehicle] = useState(null);

  const [booking, setBooking] = useState({
    start_date: "",
    end_date: "",
  });

  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchVehicle();
  }, []);

  const fetchVehicle = async () => {
    try {
      const res = await api.get(`/vehicles/single/${id}`);
      setVehicle(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (
      booking.start_date &&
      booking.end_date &&
      vehicle
    ) {
      const start = new Date(booking.start_date);
      const end = new Date(booking.end_date);

      const diff =
        Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

      if (diff > 0) {
        setTotal(diff * vehicle.price);
      } else {
        setTotal(0);
      }
    }
  }, [booking, vehicle]);

  const handleBooking = async () => {
    if (!booking.start_date || !booking.end_date) {
      alert("Please select booking dates");
      return;
    }

    try {
      const res = await api.post("/bookings/add", {
        vehicle_id: vehicle.id,
        customer_id: user.id,
        owner_id: vehicle.owner_id,
        start_date: booking.start_date,
        end_date: booking.end_date,
        total_amount: total,
      });

      alert(res.data.message);
      navigate("/customer");
    } catch (err) {
      console.log(err);

      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Booking Failed");
      }
    }
  };

  if (!vehicle) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">

      <div className="max-w-6xl mx-auto">

        <button
          onClick={() => navigate(-1)}
          className="mb-5 bg-gray-700 text-white px-5 py-2 rounded hover:bg-gray-800"
        >
          ← Back
        </button>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">

          <img
            src={`http://localhost:5000/uploads/${vehicle.image}`}
            alt={vehicle.vehicle_name}
            className="w-full h-96 object-cover"
          />

          <div className="p-8">

            <div className="flex justify-between items-center">

              <div>

                <h1 className="text-4xl font-bold">
                  {vehicle.vehicle_name}
                </h1>

                <p className="text-gray-500 mt-2 text-lg">
                  {vehicle.brand} {vehicle.model}
                </p>

              </div>

              <span
                className={`px-5 py-2 rounded-full text-white font-semibold ${
                  vehicle.status === "Available"
                    ? "bg-green-600"
                    : "bg-red-600"
                }`}
              >
                {vehicle.status}
              </span>

            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-10">

              <div>

                <p className="mb-3">
                  <b>Vehicle Type :</b> {vehicle.vehicle_type}
                </p>

                <p className="mb-3">
                  <b>Brand :</b> {vehicle.brand}
                </p>

                <p className="mb-3">
                  <b>Model :</b> {vehicle.model}
                </p>

                <p className="mb-3">
                  <b>Year :</b> {vehicle.year}
                </p>

                <p className="mb-3">
                  <b>Location :</b> {vehicle.location}
                </p>

              </div>

              <div>

                <h2 className="text-4xl text-green-600 font-bold">
                  ₹ {vehicle.price}
                </h2>

                <p className="text-gray-500">
                  Per Day
                </p>

              </div>

            </div>

            <div className="mt-10">

              <h2 className="text-2xl font-bold mb-3">
                Description
              </h2>

              <p className="text-gray-600 leading-7">
                {vehicle.description}
              </p>

            </div>

            <div className="grid md:grid-cols-2 gap-5 mt-10">

              <div>

                <label className="font-semibold">
                  Start Date
                </label>

                <input
                  type="date"
                  value={booking.start_date}
                  onChange={(e) =>
                    setBooking({
                      ...booking,
                      start_date: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg p-3 mt-2"
                />

              </div>

              <div>

                <label className="font-semibold">
                  End Date
                </label>

                <input
                  type="date"
                  value={booking.end_date}
                  onChange={(e) =>
                    setBooking({
                      ...booking,
                      end_date: e.target.value,
                    })
                  }
                  className="w-full border rounded-lg p-3 mt-2"
                />

              </div>

            </div>

            <div className="mt-8">

              <h2 className="text-2xl font-bold">
                Total Amount
              </h2>

              <p className="text-4xl text-blue-700 font-bold mt-2">
                ₹ {total}
              </p>

            </div>

            {vehicle.status === "Available" ? (

              <button
                onClick={handleBooking}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-lg mt-8 text-xl"
              >
                Book Now
              </button>

            ) : (

              <button
                disabled
                className="w-full bg-gray-500 text-white py-4 rounded-lg mt-8 text-xl cursor-not-allowed"
              >
                Vehicle Already Booked
              </button>

            )}

          </div>

        </div>

        {/* Review Section */}

        <ReviewSection vehicleId={vehicle.id} />

      </div>

    </div>
  );
}