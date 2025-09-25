import React, { useState } from "react";

export default function VolunteerForm({
  volunteerRequests = [],
  setVolunteerRequests,
}) {
  const [form, setForm] = useState({ resource: "", description: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.resource) return alert("Resource required");
    const req = {
      id: "vol_" + Math.random().toString(36).slice(2, 9),
      ...form,
      createdAt: new Date().toISOString(),
    };
    setVolunteerRequests([req, ...volunteerRequests]);
    setForm({ resource: "", description: "" });
  };

  return (
    <div className="p-4 rounded shadow bg-white">
      <h2 className="font-semibold text-lg">Request Volunteers / Resources</h2>
      <form
        onSubmit={handleSubmit}
        className="mt-3 flex flex-col md:flex-row gap-3"
      >
        <input
          value={form.resource}
          onChange={(e) => setForm({ ...form, resource: e.target.value })}
          placeholder="Resource"
          className="p-2 border rounded flex-1"
        />
        <input
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Description"
          className="p-2 border rounded flex-1"
        />
        <button className="px-3 py-2 bg-amber-600 text-white rounded">
          Request
        </button>
      </form>
      <ul className="mt-4 space-y-2">
        {volunteerRequests.map((v) => (
          <li key={v.id} className="p-2 border rounded">
            <p className="font-medium">{v.resource}</p>
            <p className="text-sm text-slate-600">{v.description}</p>
            <p className="text-xs text-slate-500">
              Requested at {new Date(v.createdAt).toLocaleString()}
            </p>
          </li>
        ))}
        {volunteerRequests.length === 0 && (
          <p className="text-sm text-slate-500">No requests yet</p>
        )}
      </ul>
    </div>
  );
}
