// src/pages/ContactUs.jsx
import React from "react";

const ContactUs = () => {
  return (
    <div className="bg-green-900  dark:bg-gray-700 min-h-screen flex flex-col items-center">
      {/* Header */}
      <div className="w-full text-center py-10 text-white">
        <h1 className="text-4xl font-bold">GET IN TOUCH</h1>
        <div className="mt-4 text-lg">
          <p>📞 Phone: +91 123456789</p>
          <p>
            ✉️ Email:{" "}
            <a
              href="mailto:hamdy.mostafa@legaliacorp.com"
              className="text-orange-300"
            >
              support@reliefhands.org
            </a>
          </p>
          <p>📍 Address: 13 Street, off 26th July Street, Bantwal, Manglore</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="w-full max-w-5xl px-6 pb-16">
        <form className="bg-white p-8 rounded-xl shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Side */}
            <div className="space-y-4">
              <input
                type="text"
                placeholder="YOUR NAME *"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 border-solid"
              />
              <input
                type="email"
                placeholder="YOUR EMAIL *"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="text"
                placeholder="YOUR PHONE *"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Right Side */}
            <div>
              <textarea
                rows="7"
                placeholder="YOUR MESSAGE *"
                className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              ></textarea>
            </div>
          </div>

          {/* Button */}
          <div className="text-center mt-8">
            <button
              type="submit"
              className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition"
            >
              SEND MESSAGE
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
