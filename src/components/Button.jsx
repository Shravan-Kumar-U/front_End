// src/components/Button.jsx
import React from "react";

const Button = ({ children, className = "", ...props }) => (
  <button
    className={`px-5 py-2 rounded-2xl shadow hover:shadow-lg active:scale-[.98] focus:outline-none focus:ring ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
