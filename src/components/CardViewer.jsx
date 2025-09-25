// src/components/CardViewer.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { FALLBACK_IMG } from "../data";

const CardViewer = ({ item, onClose }) => (
  <AnimatePresence>
    {item && (
      <motion.div
        className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="relative max-w-3xl w-full bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-2xl"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.95 }}
        >
          <button
            className="absolute right-3 top-3 bg-white/80 p-2 rounded-full shadow"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={item.img || FALLBACK_IMG}
            alt=""
            className="h-80 w-full object-cover"
            onError={(e) => (e.currentTarget.src = FALLBACK_IMG)}
          />
          <div className="p-6">
            <h3 className="text-2xl font-bold dark:text-white">{item.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mt-2">{item.desc}</p>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              This program engages local communities, volunteers and partners to
              create lasting impact.
            </p>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default CardViewer;
