import React from "react";

export default function DonationList({
  donationNeeds = [],
  setDonationNeeds,
  donationSignups = [],
  setDonationSignups,
}) {
  const signupDonor = (need) => {
    const name = prompt("Enter donor name");
    if (!name) return;
    const signup = {
      id: "donor_" + Math.random().toString(36).slice(2, 9),
      name,
      needId: need.id,
      needTitle: need.title,
    };
    setDonationSignups([signup, ...donationSignups]);
    alert(`${name} signed up to donate for ${need.title}`);
  };

  return (
    <div className="p-4 rounded shadow bg-white">
      <h2 className="font-semibold text-lg">Donation Requirements</h2>
      <ul className="mt-3 space-y-2">
        {donationNeeds.map((d) => (
          <li
            key={d.id}
            className="p-2 border rounded flex flex-col md:flex-row md:items-center justify-between"
          >
            <div>
              <p className="font-medium">{d.title}</p>
              <p className="text-sm text-slate-600">{d.description}</p>
            </div>
            <button
              onClick={() => signupDonor(d)}
              className="px-2 py-1 bg-indigo-600 text-white rounded text-sm mt-2 md:mt-0"
            >
              Sign up
            </button>
          </li>
        ))}
        {donationNeeds.length === 0 && (
          <p className="text-sm text-slate-500">No donation needs published</p>
        )}
      </ul>

      <h2 className="font-semibold text-lg mt-6">Donor Signups</h2>
      <ul className="mt-3 space-y-2">
        {donationSignups.map((s) => (
          <li key={s.id} className="p-2 border rounded">
            <p>
              {s.name} → {s.needTitle}
            </p>
          </li>
        ))}
        {donationSignups.length === 0 && (
          <p className="text-sm text-slate-500">No signups yet</p>
        )}
      </ul>
    </div>
  );
}
