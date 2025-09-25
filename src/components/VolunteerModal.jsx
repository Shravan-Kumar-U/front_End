// src/components/VolunteerModal.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Button from "./Button";

const VolunteerModal = ({ open, onClose }) => {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    if (!open) return;
    setForm({ name: "", email: "", phone: "" });
  }, [open]);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return alert("Please add name & email");
    alert("Thanks! We'll contact you soon.");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal
            className="relative w-full max-w-md rounded-xl bg-white dark:bg-gray-800 p-6 shadow-lg"
            initial={{ y: 20 }}
            animate={{ y: 0 }}
          >
            <button
              onClick={onClose}
              className="absolute right-3 top-3 p-1 rounded-full bg-white dark:bg-gray-700"
            >
              <X />
            </button>
            <h3 className="text-xl font-bold mb-3">Volunteer Signup</h3>
            <form onSubmit={submit} className="grid gap-3">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Full name"
                className="border rounded px-3 py-2 bg-white dark:bg-gray-700"
              />
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
                type="email"
                className="border rounded px-3 py-2 bg-white dark:bg-gray-700"
              />
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Phone"
                className="border rounded px-3 py-2 bg-white dark:bg-gray-700"
              />
              <div className="flex gap-2">
                <Button className="bg-green-600 text-white" type="submit">
                  Sign up isn
                </Button>
                <Button className="bg-gray-200" type="button" onClick={onClose}>
                  Cancel
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VolunteerModal;
