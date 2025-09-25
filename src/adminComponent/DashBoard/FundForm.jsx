import React, { useState } from "react";

export default function FundForm({ fundRequests = [], setFundRequests }) {
  const [form, setForm] = useState({ title: "", amount: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return alert("All fields required");
    const req = {
      id: "fund_" + Math.random().toString(36).slice(2, 9),
      ...form,
      createdAt: new Date().toISOString(),
    };
    setFundRequests([req, ...fundRequests]);
    setForm({ title: "", amount: "" });
  };

  return (
    <div className="p-4 rounded shadow bg-white">
      <h2 className="font-semibold text-lg">Funding Requests</h2>
      <form
        onSubmit={handleSubmit}
        className="mt-3 flex flex-col md:flex-row gap-3"
      >
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Funding purpose"
          className="p-2 border rounded flex-1"
        />
        <input
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          placeholder="Amount required"
          className="p-2 border rounded flex-1"
        />
        <button className="px-3 py-2 bg-green-600 text-white rounded">
          Request
        </button>
      </form>
      <ul className="mt-4 space-y-2">
        {fundRequests.map((f) => (
          <li key={f.id} className="p-2 border rounded">
            <p className="font-medium">{f.title}</p>
            <p className="text-sm text-slate-600">Amount: ₹{f.amount}</p>
            <p className="text-xs text-slate-500">
              Requested at {new Date(f.createdAt).toLocaleString()}
            </p>
          </li>
        ))}
        {fundRequests.length === 0 && (
          <p className="text-sm text-slate-500">No funding requests yet</p>
        )}
      </ul>
    </div>
  );
}
