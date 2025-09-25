// src/components/Card.jsx
import React from "react";
import { motion } from "framer-motion";
import { FALLBACK_IMG } from "../data";

const Card = ({ item, onOpen }) => (
  <motion.button
    className="group text-left bg-white dark:bg-gray-800 rounded-3xl p-5 border dark:border-gray-700 shadow-sm hover:shadow-xl focus:shadow-xl focus:outline-none"
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.99 }}
    onClick={onOpen}
  >
    <div className="overflow-hidden rounded-2xl">
      <img
        loading="lazy"
        src={item.img}
        alt={item.title}
        className="h-40 w-full object-cover group-hover:scale-105 transition"
        onError={(e) => (e.currentTarget.src = FALLBACK_IMG)}
      />
    </div>
    <h4 className="mt-3 text-lg font-semibold dark:text-white">{item.title}</h4>
    <p className="text-sm text-gray-600 dark:text-gray-300">{item.desc}</p>
    <span className="inline-block mt-3 text-pink-600 font-medium">
      Know More →
    </span>
  </motion.button>
);

export default Card;
