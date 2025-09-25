import React from "react";

export default function ActivityList({
  activities = [],
  pastActivities = [],
  setActivities,
  setPastActivities,
  registrations,
  setRegistrations,
}) {
  const markComplete = (id) => {
    const act = activities.find((a) => a.id === id);
    if (!act) return;
    setPastActivities([act, ...pastActivities]);
    setActivities(activities.filter((a) => a.id !== id));
  };

  const registerCandidate = (activity) => {
    const name = prompt("Enter candidate name");
    if (!name) return;
    const reg = {
      id: "reg_" + Math.random().toString(36).slice(2, 9),
      name,
      activityId: activity.id,
      activityTitle: activity.title,
    };
    setRegistrations([reg, ...registrations]);
    alert(`${name} registered for ${activity.title}`);
  };

  return (
    <div className="p-4 rounded shadow bg-white">
      <h2 className="font-semibold text-lg">Upcoming Activities</h2>
      <ul className="mt-3 space-y-2">
        {activities.map((a) => (
          <li
            key={a.id}
            className="p-2 border rounded flex flex-col md:flex-row md:items-center justify-between"
          >
            <div>
              <p className="font-medium">{a.title}</p>
              <p className="text-sm text-slate-600">
                {a.date} @ {a.location}
              </p>
            </div>
            <div className="flex gap-2 mt-2 md:mt-0">
              <button
                onClick={() => registerCandidate(a)}
                className="px-2 py-1 bg-blue-600 text-white rounded text-sm"
              >
                Register
              </button>
              <button
                onClick={() => markComplete(a.id)}
                className="px-2 py-1 bg-emerald-600 text-white rounded text-sm"
              >
                Complete
              </button>
            </div>
          </li>
        ))}
        {activities.length === 0 && (
          <p className="text-sm text-slate-500">No upcoming activities</p>
        )}
      </ul>

      <h2 className="font-semibold text-lg mt-6">Past Activities</h2>
      <ul className="mt-3 space-y-2">
        {pastActivities.map((a) => (
          <li key={a.id} className="p-2 border rounded">
            <p className="font-medium">{a.title}</p>
            <p className="text-sm text-slate-600">
              {a.date} @ {a.location}
            </p>
            <p className="text-xs text-slate-500">Completed</p>
          </li>
        ))}
        {pastActivities.length === 0 && (
          <p className="text-sm text-slate-500">No past activities</p>
        )}
      </ul>
    </div>
  );
}
