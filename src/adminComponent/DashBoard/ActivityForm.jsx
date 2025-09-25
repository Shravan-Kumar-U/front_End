import React, { useState } from "react";

export default function ActivityForm({ activities = [], setActivities }) {
  const [form, setForm] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
  });
  const uid = (p = "act_") => p + Math.random().toString(36).slice(2, 9);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.date) return alert("Title and date required");
    const newAct = { id: uid(), ...form, createdAt: new Date().toISOString() };
    setActivities([newAct, ...activities]);
    setForm({ title: "", date: "", location: "", description: "" });
  };

  return (
    <div className="p-4 rounded shadow bg-white">
      <h2 className="font-semibold text-lg">Create Activity</h2>
      <form
        onSubmit={handleSubmit}
        className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3"
      >
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Title"
          className="p-2 border rounded"
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="p-2 border rounded"
        />
        <input
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          placeholder="Location"
          className="p-2 border rounded"
        />
        <input
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Description"
          className="p-2 border rounded"
        />
        <div className="md:col-span-2 flex gap-2">
          <button className="px-3 py-2 bg-emerald-600 text-white rounded">
            Create
          </button>
          <button
            type="button"
            onClick={() =>
              setForm({ title: "", date: "", location: "", description: "" })
            }
            className="px-3 py-2 border rounded"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
