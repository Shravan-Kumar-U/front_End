// src/components/FloatingFeedback.jsx
import React from "react";

const FloatingFeedback = () => (
  <button
    onClick={() => alert("Thanks for your feedback! (Wire up to your backend)")}
    className="fixed bottom-6 right-5 bg-green-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-green-700 z-40"
  >
    Feedback
  </button>
);

export default FloatingFeedback;
