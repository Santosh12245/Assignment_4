"use client";

import { Star } from "lucide-react";

export default function FeedbackList({ feedbacks }) {
  return (
    <div className="h-[400px] overflow-y-auto space-y-3 pr-2">

      {feedbacks.length === 0 && (
        <p className="text-gray-500 text-center">
          No feedback yet 🚀
        </p>
      )}

      {feedbacks.map((item) => (
        <div
          key={item.id}
          className={`p-4 rounded-xl shadow border ${
            item.optimistic
              ? "bg-yellow-50 border-yellow-200"
              : "bg-white border-gray-200"
          }`}
        >
          {/* ✅ TEXT FIX */}
          <p className="text-gray-800">{item.text}</p>

          <div className="flex items-center justify-between mt-2 hover:scale-110">
            
          
            <div className="flex gap-1 hover:scale-110">
              {[...Array(item.rating)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className="text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>

            {item.optimistic && (
              <span className="text-xs text-gray-400">
                Sending...
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}