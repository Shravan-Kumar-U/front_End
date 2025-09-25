// src/components/Newsletter.jsx
import React from "react";
import { Send } from "lucide-react";

const Newsletter = () => (
  <section className="bg-gradient-to-r from-green-700 to-green-500 text-white">
    <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 items-center gap-6">
      <h3 className="text-3xl font-extrabold">Get Latest Updates From Us.</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Subscribed!");
        }}
        className="flex bg-white rounded-full overflow-hidden w-full max-w-xl ml-auto"
      >
        <input
          required
          type="email"
          placeholder="Enter Your E-Mail Id"
          className="flex-1 px-4 py-3 text-gray-800 outline-none"
        />
        <button className="px-5">
          <Send className="h-6 w-6 text-green-700" />
        </button>
      </form>
    </div>
  </section>
);

export default Newsletter;
