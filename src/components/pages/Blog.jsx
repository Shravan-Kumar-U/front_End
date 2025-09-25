// src/pages/Blogs.jsx
import React, { useState } from "react";

const blogs = [
  {
    id: 1,
    title: "The Importance of Volunteering",
    description:
      "Volunteering has become an essential part of community development. This article explores its role...",
    fullContent:
      "Volunteering has become an essential part of community development. It helps people connect, grow skills, and contribute to meaningful causes. When individuals volunteer, they foster empathy and create long-lasting social change. Beyond just giving time, volunteering builds stronger, more resilient communities.",
    image: "blog-1.png",
    date: "September 15, 2025",
  },
  {
    id: 2,
    title: "Benefits of Joining Environmental Campaigns",
    description:
      "Environmental campaigns play a crucial role in addressing climate change. Learn how you can contribute...",
    fullContent:
      "Environmental campaigns are critical in addressing climate change, pollution, and biodiversity loss. By joining campaigns, you raise awareness, plant trees, reduce waste, and encourage sustainable living. Every small step, when multiplied, makes a big difference for our planet.",
    image: "blog-2.png",
    date: "September 16, 2025",
  },
  {
    id: 3,
    title: "Ways to Make Donations Effectively",
    description:
      "Donations are a powerful way to contribute to a cause. Here are some tips to make your contributions impactful...",
    fullContent:
      "Donations are powerful tools for creating change, but effectiveness matters. Research organizations before donating, ensure transparency, and align your contributions with causes you care about. Even small, regular donations can have a long-term positive impact.",
    image: "blog-3.png",
    date: "September 17, 2025",
  },
  {
    id: 4,
    title: "Empowering Women Through Education",
    description:
      "Education is a key driver for women empowerment. Here’s how NGOs are making a ...",
    fullContent:
      "Education plays a transformative role in empowering women. NGOs are setting up schools, vocational training, and awareness programs that help women gain independence and leadership roles in society. Empowered women not only uplift themselves but also their families and communities, creating a ripple effect of progress.",
    image: "blog-4.png",
    date: "September 21, 2025",
  },
  {
    id: 5,
    title: "The Role of Technology in NGOs",
    description:
      "From digital fundraising to volunteer apps, technology is changing how NGOs work...",
    fullContent:
      "Technology is revolutionizing how NGOs operate. Tools like online fundraising platforms, volunteer management systems, and social media campaigns help NGOs expand their reach and impact. By adopting digital solutions, NGOs can become more transparent, efficient, and effective in achieving their goals.",
    image: "blog-5.png",
    date: "September 22, 2025",
  },
  {
    id: 6,
    title: "Health Camps in Rural India",
    description:
      "Health camps have become a lifeline for rural communities with limited medical access...",
    fullContent:
      "In rural areas where healthcare facilities are scarce, NGOs organize health camps that provide free check-ups, medicines, and awareness about hygiene. These camps help detect diseases early and save lives. Beyond medical care, they also educate communities about nutrition and preventive health practices.",
    image: "blog-6.png",
    date: "September 23, 2025",
  },

  // ... keep other blogs same with "fullContent"
];

const Blogs = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);

  return (
    <div className="bg-white dark:bg-gray-800 min-h-screen">
      {/* Header */}
      <div className="bg-green-600 dark:bg-gray-500 py-10 text-center text-white">
        <h1 className="text-4xl font-bold">Blogs</h1>
      </div>

      {/* Blog Cards */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white shadow-md rounded-2xl overflow-hidden border hover:shadow-lg transition"
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-48 object-cover dark:text-black"
            />
            <div className="p-5">
              <h2 className="text-xl font-semibold text-gray-900">
                {blog.title}
              </h2>
              <p className="text-gray-600 text-sm mt-2">{blog.description}</p>
              <p className="text-gray-400 text-xs mt-3">{blog.date}</p>
              <button
                onClick={() => setSelectedBlog(blog)}
                className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                READ MORE
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedBlog && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setSelectedBlog(null)} // closes on outside click
        >
          <div
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg max-w-3xl w-full p-6 relative"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside modal
          >
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
              onClick={() => setSelectedBlog(null)}
            >
              ✕
            </button>
            <img
              src={selectedBlog.image}
              alt={selectedBlog.title}
              className="w-full h-64 object-cover rounded-xl"
            />
            <h2 className="text-2xl font-bold mt-4">{selectedBlog.title}</h2>
            <p className="text-gray-400 text-sm mt-1">{selectedBlog.date}</p>
            <p className="text-gray-700 dark:text-gray-300 mt-4 text-justify leading-relaxed">
              {selectedBlog.fullContent}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blogs;
