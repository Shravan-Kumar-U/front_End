import React from "react";
import { useGetEvent } from "./hooks/useGetEvent";
import axios from "axios";
import { BACKEND_URL } from "../../config";
import toast from "react-hot-toast";

const UpcomingActivities = () => {
  const events = useGetEvent();
  //console.log("frontEnd: ", events);



  return (
    <section className=" py-12 px-6 bg-gradient-to-b from-orange-50 to-white dark:from-transparent dark:to-transparent">
      <h2 className="text-3xl font-bold text-center mb-8 text-[#1e3a8a]">
        Upcoming Activities
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {events.map((activity) => (
          <div
            key={activity._id}
            className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl hover:-translate-y-2 transition transform duration-300 border border-gray-200 relative"
          >
            <span className="absolute top-3 right-3 bg-[#ffed67] text-white text-xs font-semibold px-3 py-1 rounded-full">
              {activity.category}
            </span>

            <h3 className="text-xl font-semibold text-[#1e40af] mb-2 ">
              {activity.name}
            </h3>
            <p className="text-sm text-gray-600 mb-1">
              📅 {new Date(activity.date).toLocaleDateString()}
            </p>
            <p className="text-sm text-gray-600 mb-3">📍 {activity.location}</p>
            <p className="text-sm text-grey-600 mb-3">🕒{activity.duration}</p>
            <p className="text-gray-700 mb-3">{activity.description}</p>
            <button
              onClick={async () => {
                try {
                  //console.log("activity name:",activity.name);
                  //console.log("token",localStorage.getItem("token"));
                  
                  const response = await axios.post(`${BACKEND_URL}/volunteer/register`, {
                    eventName: activity.name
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
              className="w-full py-2 rounded-lg bg-[#2563eb] text-white font-medium hover:bg-[#1e40af] transition">
              Join Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UpcomingActivities;
