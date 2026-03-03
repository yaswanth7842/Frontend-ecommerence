import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:8087"; // your review API

export default function Review({ productId }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    rating: 0,
    qualityGood: false,
    durable: false,
    attractiveDesign: false,
    sizeAccurate: false,
    comfortable: false,
    deliveredOnTime: false,
    worthPrice: false,
    comment: ""
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");   // auth token
    const userId = localStorage.getItem("userId"); // user ID

    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    if (!userId) {
      alert("User ID not found. Please login again.");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token
        },
        body: JSON.stringify({
          productId: Number(productId),
          userId: Number(userId),
          rating: Number(form.rating),
          qualityGood: form.qualityGood,
          durable: form.durable,
          attractiveDesign: form.attractiveDesign,
          sizeAccurate: form.sizeAccurate,
          comfortable: form.comfortable,
          deliveredOnTime: form.deliveredOnTime,
          worthPrice: form.worthPrice,
          comment: form.comment
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText);
      }

      alert("Review submitted successfully ✅");

      // Reset form
      setForm({
        rating: 0,
        qualityGood: false,
        durable: false,
        attractiveDesign: false,
        sizeAccurate: false,
        comfortable: false,
        deliveredOnTime: false,
        worthPrice: false,
        comment: ""
      });

    } catch (error) {
      console.error("Review error:", error);
      alert("Failed to submit review");
    }
  };

  return (
    <div className="pt-8">
      <h2 className="text-2xl font-bold mb-4">Write a Review</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block mb-1">Rating (1-5)</label>
          <input
            type="number"
            name="rating"
            min="1"
            max="5"
            value={form.rating}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        {/* Checkboxes */}
        {[
          "qualityGood",
          "durable",
          "attractiveDesign",
          "sizeAccurate",
          "comfortable",
          "deliveredOnTime",
          "worthPrice"
        ].map(field => (
          <label key={field} className="flex items-center gap-2">
            <input
              type="checkbox"
              name={field}
              checked={form[field]}
              onChange={handleChange}
            />
            {field}
          </label>
        ))}

        <div>
          <label className="block mb-1">Comment</label>
          <textarea
            name="comment"
            value={form.comment}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            rows="4"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Submit Review
        </button>

      </form>
    </div>
  );
}