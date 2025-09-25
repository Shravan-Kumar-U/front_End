import React, { useState } from "react";

export default function ContactNGOPage() {
  const [activeNGO, setActiveNGO] = useState(null);
  const [message, setMessage] = useState("");

  // Expanded NGO list with details
  const ngos = [
    {
      id: 1,
      name: "Relief Hands Foundation",
      logo: "Ngo1.jpeg",
      contact: "+91 98765 43210",
      address: "Kochi, Kerala",
      description: "Specialized in disaster relief and emergency support.",
    },
    {
      id: 2,
      name: "Green Earth Volunteers",
      logo: "ngo2.jpeg",
      contact: "+91 91234 56789",
      address: "Bengaluru, Karnataka",
      description: "Focused on environmental protection and tree plantation.",
    },
    {
      id: 3,
      name: "Health Aid Trust",
      logo: "ngo3.png",
      contact: "+91 99887 76655",
      address: "Delhi, India",
      description:
        "Providing medical aid and free health camps in rural areas.",
    },
    {
      id: 4,
      name: "Education For All",
      logo: "ngo4.png",
      contact: "+91 90011 22334",
      address: "Lucknow, Uttar Pradesh",
      description: "Specialized in child education and literacy programs.",
    },
    {
      id: 5,
      name: "Food Share Network",
      logo: "ngo5.png",
      contact: "+91 87878 45454",
      address: "Hyderabad, Telangana",
      description: "Works on food distribution for underprivileged families.",
    },
    {
      id: 6,
      name: "Women Empowerment Cell",
      logo: "ngo6.jpeg",
      contact: "+91 99999 55555",
      address: "Jaipur, Rajasthan",
      description: "Empowering women through education and skill development.",
    },
    {
      id: 7,
      name: "Animal Care Society",
      logo: "ngo7.png",
      contact: "+91 70707 60606",
      address: "Chennai, Tamil Nadu",
      description: "Dedicated to animal welfare and rescue operations.",
    },
    {
      id: 8,
      name: "Youth For Change",
      logo: "ngo8.jpeg",
      contact: "+91 80000 11223",
      address: "Mumbai, Maharashtra",
      description: "Youth-driven NGO focusing on community development.",
    },
    {
      id: 9,
      name: "Senior Care Foundation",
      logo: "ngo9.jpeg",
      contact: "+91 73333 82222",
      address: "Kolkata, West Bengal",
      description: "Specialized in elderly care and support homes.",
    },
    {
      id: 10,
      name: "Clean Water Mission",
      logo: "ngo10.png",
      contact: "+91 76666 14444",
      address: "Pune, Maharashtra",
      description: "Ensuring access to clean drinking water in rural areas.",
    },
    {
      id: 11,
      name: "Hope Foundation",
      logo: "ngo11.png",
      contact: "+91 95555 32323",
      address: "Ahmedabad, Gujarat",
      description:
        "Specialized in uplifting poor families with livelihood projects.",
    },
    {
      id: 12,
      name: "Disaster Aid India",
      logo: "ngo12.png",
      contact: "+91 96666 21212",
      address: "Patna, Bihar",
      description: "Quick response team for floods and earthquakes.",
    },
  ];

  const handleSend = (ngoName) => {
    if (!message.trim()) {
      alert("⚠️ Please type a message before sending.");
      return;
    }
    alert(`✅ Message sent to ${ngoName}: ${message}`);
    setMessage("");
    setActiveNGO(null); // close message box
  };

  return (
    <div className="p-6 bg-slate-100 min-h-screen dark:bg-gray-800">
      {/* Main Heading */}
      <h1 className="text-3xl font-bold text-center mb-2 dark:text-white">
        📞 Contact NGOs
      </h1>
      <p className="text-center text-slate-600 mb-6 dark:text-white">
        🤝 Together we can make a difference. Reach out directly to NGOs and
        support their mission!
      </p>

      {/* NGO Cards */}
      <div className="space-y-4 dark:text-black">
        {ngos.map((ngo) => (
          <div
            key={ngo.id}
            className="flex items-center justify-between p-6 border rounded-xl shadow bg-white flex-col sm:flex-row "
          >
            {/* NGO Details */}
            <div className="flex items-center gap-6 w-full sm:w-auto">
              <img
                src={ngo.logo}
                alt={ngo.name}
                className="w-20 h-20 rounded-full border"
              />
              <div>
                <h2 className="text-xl font-bold">{ngo.name}</h2>
                <p className="text-sm text-slate-600">📞 {ngo.contact}</p>
                <p className="text-sm text-slate-600">📍 {ngo.address}</p>
                <p className="text-sm text-slate-700 mt-1">{ngo.description}</p>
              </div>
            </div>

            {/* Contact Button */}
            <button
              className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              onClick={() => setActiveNGO(activeNGO === ngo.id ? null : ngo.id)}
            >
              Contact NGO
            </button>

            {/* Floating Message Box (only for active NGO) */}
            {activeNGO === ngo.id && (
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-xl shadow-lg w-96 relative">
                  <h3 className="font-semibold text-lg mb-2">
                    Write a message
                  </h3>
                  <textarea
                    className="w-full border rounded-lg p-2 mb-3 h-28 resize-none"
                    placeholder="Type your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
                      onClick={() => setActiveNGO(null)}
                    >
                      Cancel
                    </button>
                    <button
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                      onClick={() => handleSend(ngo.name)}
                    >
                      Send
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
