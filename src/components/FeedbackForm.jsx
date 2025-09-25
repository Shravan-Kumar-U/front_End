import React, { useState } from "react";

const FeedbackForm = () => {
  const [show, setShow] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    feedback: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Feedback Submitted:", formData);
    setFormData({ name: "", feedback: "" });
    setShow(false);
  };

  return (
    <>
      {/* Feedback Button */}
      <button
        onClick={() => setShow(true)}
        className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-green-700 transition dark:text-black"
      >
        Feedback
      </button>

      {/* Popup */}
      {show && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white w-96 rounded-2xl shadow-lg overflow-hidden">
            {/* Header */}
            <div className="bg-green-600 text-white p-4 flex justify-between items-center">
              <h2 className="text-lg font-semibold">
                Your Feedback Matters to Us
              </h2>
              <button onClick={() => setShow(false)} className="text-white">
                ✖
              </button>
            </div>

            {/* Body */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block mb-1 font-medium dark:text-black">Name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-green-300"
                  required
                />
              </div>

              <div>
                <label className="block mb-1 font-medium dark:text-black">Feedback:</label>
                <textarea
                  name="feedback"
                  value={formData.feedback}
                  onChange={handleChange}
                  placeholder="Share your thoughts with us..."
                  rows="4"
                  className="w-full px-3 py-2 border rounded-lg focus:ring focus:ring-green-300"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
                onClick={() =>
                  alert("Thanks for your feedback! (Wire up to your backend)")
                }
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default FeedbackForm;
