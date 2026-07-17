import { useEffect, useState } from "react";
import api from "../services/api";

export default function ReviewSection({ vehicleId }) {
  const user = JSON.parse(localStorage.getItem("user"));

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [average, setAverage] = useState(0);

  useEffect(() => {
    loadReviews();
    loadAverage();
  }, []);

  const loadReviews = async () => {
    try {
      const res = await api.get(`/reviews/${vehicleId}`);
      setReviews(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const loadAverage = async () => {
    try {
      const res = await api.get(`/reviews/average/${vehicleId}`);
      setAverage(res.data.average || 0);
    } catch (err) {
      console.log(err);
    }
  };

  const submitReview = async () => {
    try {
      await api.post("/reviews/add", {
        vehicle_id: vehicleId,
        customer_id: user.id,
        rating,
        review,
      });

      alert("Review Added Successfully");

      setReview("");
      setRating(5);

      loadReviews();
      loadAverage();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-3">
        ⭐ Average Rating : {average}/5
      </h2>

      <div className="bg-white rounded-xl shadow p-6">

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="5">⭐⭐⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="2">⭐⭐</option>
          <option value="1">⭐</option>
        </select>

        <textarea
          placeholder="Write your review..."
          value={review}
          onChange={(e) => setReview(e.target.value)}
          className="border rounded p-3 mt-4 w-full"
          rows="4"
        />

        <button
          onClick={submitReview}
          className="bg-blue-700 text-white px-5 py-3 rounded mt-4"
        >
          Submit Review
        </button>

      </div>

      <div className="mt-8">

        {reviews.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow p-5 mb-4"
          >
            <h3 className="font-bold">
              {item.name}
            </h3>

            <p className="text-yellow-500">
              {"⭐".repeat(item.rating)}
            </p>

            <p className="mt-2">
              {item.review}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}