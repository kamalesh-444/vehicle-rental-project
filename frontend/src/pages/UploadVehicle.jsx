import { useState } from "react";
import OwnerLayout from "../layouts/OwnerLayout";
import api from "../services/api";

export default function UploadVehicle() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [form, setForm] = useState({
    vehicle_name: "",
    vehicle_type: "Bike",
    brand: "",
    model: "",
    year: "",
    price: "",
    location: "",
    description: "",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const uploadVehicle = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("owner_id", user.id);

    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });

    formData.append("image", image);

    try {
      const res = await api.post("/vehicles/add", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert(res.data.message);

      setForm({
        vehicle_name: "",
        vehicle_type: "Bike",
        brand: "",
        model: "",
        year: "",
        price: "",
        location: "",
        description: "",
      });

      setImage(null);

    } catch (err) {
      alert(err.response?.data?.message || "Upload Failed");
    }
  };

  return (
    <OwnerLayout>
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-3xl font-bold mb-6">
          Upload Vehicle
        </h1>

        <form
          onSubmit={uploadVehicle}
          className="grid grid-cols-2 gap-4"
        >

          <input
            name="vehicle_name"
            placeholder="Vehicle Name"
            className="border p-3 rounded"
            value={form.vehicle_name}
            onChange={handleChange}
            required
          />

          <select
            name="vehicle_type"
            className="border p-3 rounded"
            value={form.vehicle_type}
            onChange={handleChange}
          >
            <option>Bike</option>
            <option>Car</option>
            <option>Scooter</option>
            <option>Auto</option>
          </select>

          <input
            name="brand"
            placeholder="Brand"
            className="border p-3 rounded"
            value={form.brand}
            onChange={handleChange}
            required
          />

          <input
            name="model"
            placeholder="Model"
            className="border p-3 rounded"
            value={form.model}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="year"
            placeholder="Year"
            className="border p-3 rounded"
            value={form.year}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price Per Day"
            className="border p-3 rounded"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            name="location"
            placeholder="Location"
            className="border p-3 rounded col-span-2"
            value={form.location}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            className="border p-3 rounded col-span-2"
            rows="4"
            value={form.description}
            onChange={handleChange}
          />

          <input
            type="file"
            accept="image/*"
            className="col-span-2"
            onChange={(e) => setImage(e.target.files[0])}
            required
          />

          <button
            className="bg-blue-600 text-white py-3 rounded col-span-2 hover:bg-blue-700"
          >
            Upload Vehicle
          </button>

        </form>

      </div>
    </OwnerLayout>
  );
}