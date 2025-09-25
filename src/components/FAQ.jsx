// src/components/FAQ.jsx
import React, { useState } from "react";

const FAQ = () => {
  const faqs = [
    {
      q: "How can I volunteer?",
      a: "You can sign up via the Volunteer button — we'll follow up with details.",
    },
    {
      q: "Where do donations go?",
      a: "Donations are routed to field programmes, partner organisations and community events.",
    },
    {
      q: "Can I partner with you?",
      a: "Yes — use the contact form or email us and we'll share partnership packages.",
    },
  ];
  const [openIdx, setOpenIdx] = useState(null);
  return (
    <section className="py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h3 className="text-2xl font-bold mb-6 dark:text-white">
          Frequently Asked Questions
        </h3>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow"
            >
              <button
                className="w-full text-left flex justify-between items-center"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                <span className="font-medium dark:text-white">{f.q}</span>
                <span className="text-xs text-gray-500">
                  {openIdx === i ? "−" : "+"}
                </span>
              </button>
              {openIdx === i && (
                <p className="mt-2 text-gray-600 dark:text-gray-300">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
