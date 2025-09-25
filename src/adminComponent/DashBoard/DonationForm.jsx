import React, { useState } from "react";

export default function DonationForm({ donationNeeds = [], setDonationNeeds }) {
  const [form, setForm] = useState({ title: "", description: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title) return alert("Title required");
    const need = { id: "don_" + Math.random().toString(36).slice(2, 9), ...form };
    setDonationNeeds([need, ...donationNeeds]);
    setForm({ title: "", description: "" });
  };

  return (
    <div className="p-4 rounded shadow bg-white">
      <h2 className="font-semibold text-lg">Publish Donation Requirement</h2>
      <form onSubmit={handleSubmit} className="mt-3 flex flex-col md:flex-row gap-3">
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Title"
          className="p-2 border rounded flex-1"
        />
        <input
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Description"
          className="p-2 border rounded flex-1"
        />
        <button className="px-3 py-2 bg-purple-600 text-white rounded">Publish</button>
      </form>
    </div>
  );
}
