import React from "react";
import axios from 'axios'
import { useEmg } from "./hooks/userEmg";
import { BACKEND_URL } from "../../config";
import toast from "react-hot-toast";


export default function EmergencyPage() {
 
  const emgergencies = useEmg();
  console.log("emergency:",emgergencies);
  

  return (
    <div className="p-6 bg-gradient-to-b from-orange-50 to-white dark:from-transparent dark:to-transparent">
      <h1 className="text-2xl font-bold text-red-700 mb-6 text-center">
        🚨 Emergency Activities
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
        {emgergencies.map((e) => (
          <div
            key={e._id}
            className="p-4 border rounded-xl shadow bg-white  hover:shadow-xl transition flex flex-col"
          >
            {/* Emergency tag */}
            <span className="inline-block px-2 py-1 text-xs font-bold bg-red-600 text-white rounded self-start">
              Emergency
            </span>

            {/* Title */}
            <h3 className="font-semibold text-lg mt-2">{e.title}</h3>

            {/* Description */}
            <p className="text-sm text-slate-700 mt-1">{e.necessity}</p>

            {/* Location */}
            <p className="text-sm text-slate-600 mt-2">
              📍 <span className="font-medium">{e.location}</span>
            </p>

            {/* Contact */}
            <p className="text-sm text-slate-600">
              ☎️ <span className="font-medium">{e.emgContact}</span>
            </p>

            {/* Timestamp */}
            <p className="text-xs text-slate-500 mt-2">
              Created at {new Date(e.date).toLocaleString()}
            </p>

            {/* Join Button */}
            <button
              onClick={async () => {
                try {
                  //console.log("activity name:",activity.name);
                  //console.log("token",localStorage.getItem("token"));
                  
                  const response = await axios.post(`${BACKEND_URL}/volunteer/emergency/register`, {
                    eventName: e.title
                  }, {
                    headers: {
                      "token": localStorage.getItem("token")
                    }
                  })
                  //console.log(response.data.message);
                  
                  if (response.status == 200) {
                    toast.success(response.data.message || "Registered successfully");
                  }
                } catch (err) {
                  console.error(err);
                  toast.error(err.response?.data?.message || "Please Register to our Website");
                }
              }
              }
              className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Join
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
