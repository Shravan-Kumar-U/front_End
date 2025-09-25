// src/components/Hero.jsx
import React from "react";
import Button from "./Button";
import { motion } from "framer-motion";

const Hero = ({ onVolunteerClick }) => (
  <section id="home" className="relative overflow-hidden">
    {/* Gradient background only */}
    <div className="absolute inset-0 bg-gradient-to-b from-green-700 to-green-500" />

    <div className="relative flex flex-col items-center justify-center text-center p-6 min-h-[80vh] space-y-6">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-xl"
      >
        Volunteer to Transform India
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-lg md:text-2xl text-white/90 max-w-2xl"
      >
        Join hands with us to make a real difference in society. Together, we
        can build a brighter future.
      </motion.p>
      
      {/* Collage Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-12 flex gap-4 flex-wrap justify-center"
      >
        {["front1.jpeg", "front2.jpeg", "front3.jpeg", "front4.jpeg"].map(
          (file, i) => (
            <motion.img
              key={i}
              loading="lazy"
              src={`/${file}`}
              className="h-32 w-32 md:h-40 md:w-40 object-cover rounded-2xl shadow-lg transform hover:scale-105 transition duration-300"
              alt={`volunteer collage ${i + 1}`}
              onError={(e) => (e.currentTarget.src = "/logo.png")}
              whileHover={{ rotate: i % 2 === 0 ? 2 : -2 }}
            />
          )
        )}
      </motion.div>
    </div>
  </section>
);

export default Hero;
