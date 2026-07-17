import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function EditVehicle() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState({
    vehicle_name: "",
    vehicle_type: "",
    brand: "",
    model: "",
    year: "",
    price: "",
    location: "",
    description: "",
  });

  useEffect(() => {
    loadVehicle();
  }, []);

  const loadVehicle = async () => {
    try {
      const res = await api.get(`/vehicles/single/${id}`);
      setVehicle(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setVehicle({
      ...vehicle,
      [e.target.name]: e.target.value,
    });
  };

  const updateVehicle = async (e) => {
    e.preventDefault();

    try {
      const res = await api.put(`/vehicles/${id}`, vehicle);

      alert(res.data.message);

      navigate("/vehicles");
    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-8 text-center">
          Edit Vehicle
        </h1>

        <form
          onSubmit={updateVehicle}
          className="space-y-5"
        >

          <input
            type="text"
            name="vehicle_name"
            placeholder="Vehicle Name"
            value={vehicle.vehicle_name}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <select
            name="vehicle_type"
            value={vehicle.vehicle_type}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          >
            <option value="">Select Vehicle Type</option>
            <option value="Bike">Bike</option>
            <option value="Car">Car</option>
            <option value="Scooter">Scooter</option>
          </select>

          <input
            type="text"
            name="brand"
            placeholder="Brand"
            value={vehicle.brand}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="text"
            name="model"
            placeholder="Model"
            value={vehicle.model}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="number"
            name="year"
            placeholder="Year"
            value={vehicle.year}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price Per Day"
            value={vehicle.price}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={vehicle.location}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={vehicle.description}
            onChange={handleChange}
            rows="5"
            className="w-full border rounded-lg p-3"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold"
          >
            Update Vehicle
          </button>

        </form>

      </div>

    </div>
  );
}