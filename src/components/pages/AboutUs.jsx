import React from "react";

function AboutUs() {
  return (
    <div className="bg-yellow-200 text-black grid md:grid-cols-2 gap-8 items-center px-8 py-16 dark:bg-gray-700">
      {/* Image */}
      <div className="flex justify-center">
        <img src="SiteName.png" alt="Dog" className="rounded-lg max-w-full" />
      </div>

      {/* Text Content */}
      <div className="max-w-md">
        <h1 className="text-3xl font-bold mb-4 dark:text-white">
          Keep Connecting.
        </h1>
        <p className="text-black-300 leading-relaxed dark:text-white">
          Relief Hand Foundation is dedicated to connecting passionate
          volunteers with NGOs that are making a real difference in society. Our
          platform makes it simple for NGOs to share their activities and for
          volunteers to find opportunities that match their skills, interests,
          and availability. We believe in the power of service, teamwork, and
          compassion to create lasting change. Together, we aim to make
          volunteering more accessible, organized, and impactful for everyone.
        </p>
        <p className="text-black-300 leading-relaxed dark:text-white">
          At Relief Hand Foundation, we believe that every helping hand can
          create waves of change. Our mission is to bridge the gap between
          passionate volunteers and dedicated NGOs by providing a smart,
          organized, and user-friendly platform that makes volunteer management
          seamless. We understand the challenges faced by NGOs in finding the
          right volunteers and the difficulty volunteers sometimes face in
          finding opportunities that align with their interests and skills.
          That’s why we’ve created a system that allows NGOs to post upcoming
          activities, events, and causes, while giving volunteers the freedom to
          choose where and how they want to contribute.
        </p>
      </div>
    </div>
  );
}

export default AboutUs;
