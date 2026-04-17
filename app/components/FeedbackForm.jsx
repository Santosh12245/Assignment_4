"use client";

import { useState } from "react";
import { Send, Star } from "lucide-react";

export default function FeedbackForm({ addOptimistic, replaceFeedback }) {
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false); // ✅ NEW

  async function handleSubmit(e) {
    e.preventDefault();

    if (!text) return;

    const tempId = Date.now();

    // ✅ optimistic item
    addOptimistic({
      id: tempId,
      text,
      rating,
      optimistic: true,
    });

    setLoading(true); // ✅ show "Submitting..."

    // ⏳ simulate server delay (1s)
    await new Promise((res) => setTimeout(res, 1000));

    setLoading(false);

    // ✅ replace optimistic with confirmed
    replaceFeedback(tempId, {
      id: tempId,
      text,
      rating,
      optimistic: false,
      status: "submitted",
    });

    setText("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-5 rounded-xl shadow border border-gray-200"
    >
      <h2 className="font-semibold text-gray-800 mb-3">
        Share your feedback
      </h2>

      <input
        type="text"
        placeholder="Write feedback..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-2 mb-3 
                   text-black placeholder-gray-400 
                   focus:ring-2 focus:ring-indigo-400 outline-none"
      />

      {/* ⭐ Rating */}
      <div className="flex gap-2 mb-4">
        {[1,2,3,4,5].map((r) => (
          <Star
            key={r}
            onClick={() => setRating(r)}
            className={`cursor-pointer transition ${
              r <= rating
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex items-center justify-center gap-2 w-full 
                   bg-indigo-600 hover:bg-indigo-700 
                   text-white py-2 rounded-lg transition"
      >
        <Send size={16} />
        {loading ? "Submitting..." : "Submit Feedback"}
      </button>
    </form>
  );
}