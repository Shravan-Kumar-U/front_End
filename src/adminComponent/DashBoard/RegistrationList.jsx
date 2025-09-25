import React from "react";

export default function RegistrationList({ registrations = [] }) {
  return (
    <div className="p-4 rounded shadow bg-white">
      <h2 className="font-semibold text-lg">Activity Registrations</h2>
      <ul className="mt-3 space-y-2">
        {registrations.map((r) => (
          <li key={r.id} className="p-2 border rounded">
            <p className="font-medium">{r.name}</p>
            <p className="text-sm text-slate-600">
              Registered for: {r.activityTitle}
            </p>
          </li>
        ))}
        {registrations.length === 0 && (
          <p className="text-sm text-slate-500">No registrations yet</p>
        )}
      </ul>
    </div>
  );
}
