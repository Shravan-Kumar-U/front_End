import React, { useState } from "react";

export default function EmergencyForm({
  emergencyCalls = [],
  setEmergencyCalls,
}) {
  const [form, setForm] = useState({ title: "", description: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title) return alert("Title required");
    const call = {
      id: "emg_" + Math.random().toString(36).slice(2, 9),
      ...form,
      createdAt: new Date().toISOString(),
    };
    setEmergencyCalls([call, ...emergencyCalls]);
    setForm({ title: "", description: "" });
  };

  return (
    <div className="p-4 rounded shadow bg-white">
      <h2 className="font-semibold text-lg">Call for Emergency Activity</h2>
      <form
        onSubmit={handleSubmit}
        className="mt-3 flex flex-col md:flex-row gap-3"
      >
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Emergency title"
          className="p-2 border rounded flex-1"
        />
        <input
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Description"
          className="p-2 border rounded flex-1"
        />
        <button className="px-3 py-2 bg-red-600 text-white rounded">
          Publish
        </button>
      </form>
      <ul className="mt-4 space-y-2">
        {emergencyCalls.map((c) => (
          <li key={c.id} className="p-2 border rounded">
            <p className="font-medium">{c.title}</p>
            <p className="text-sm text-slate-600">{c.description}</p>
            <p className="text-xs text-slate-500">
              Called at {new Date(c.createdAt).toLocaleString()}
            </p>
          </li>
        ))}
        {emergencyCalls.length === 0 && (
          <p className="text-sm text-slate-500">No emergencies yet</p>
        )}
      </ul>
    </div>
  );
}
