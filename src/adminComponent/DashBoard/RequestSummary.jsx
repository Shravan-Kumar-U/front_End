import React from "react";

export default function RequestSummary({
  emergencyCalls,
  volunteerRequests,
  fundRequests,
}) {
  return (
    <div className="p-4 rounded shadow bg-white">
      <h2 className="font-semibold text-lg">Requests Summary</h2>
      <p className="mt-2 text-sm">Total Emergencies: {emergencyCalls.length}</p>
      <p className="text-sm">
        Total Volunteer Requests: {volunteerRequests.length}
      </p>
      <p className="text-sm">Total Fund Requests: {fundRequests.length}</p>
    </div>
  );
}
