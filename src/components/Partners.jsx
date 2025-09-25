// src/components/Partners.jsx
import React from "react";
import { FALLBACK_IMG } from "../data";

const Partners = () => {
  const logos = [
    "volunteer1.jpeg",
    "volunteer2.jpeg",
    "volunteer3.png",
    "volunteer4.jpeg",
  ];
  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-2xl font-bold text-center mb-6 dark:text-white">
          Our Supporters & Partners
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          {logos.map((src, i) => (
            <div
              key={i}
              className="p-4 bg-white dark:bg-gray-800 rounded-lg flex items-center justify-center shadow"
            >
              <img
                loading="lazy"
                src={src}
                alt={`partner-${i}`}
                className="h-12 object-contain"
                onError={(e) => (e.currentTarget.src = FALLBACK_IMG)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
