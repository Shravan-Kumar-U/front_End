// src/components/Navbar.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sun, Moon } from "lucide-react";
import Button from "./Button";
import { FALLBACK_IMG } from "../data";
import { Link } from "react-router-dom"; // 👈 import Link

const Navbar = ({ onOpenLogin, theme, toggleTheme, onOpenVolunteer }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavLink = ({ children, to = "/" }) => (
    <Link
      to={to}
      className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-orange-600"
    >
      {children}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="logo.png"
              alt="Bhumi style logo"
              className="h-8 w-8 rounded-full"
              onError={(e) => (e.currentTarget.src = FALLBACK_IMG)}
            />
            <span className="font-extrabold text-xl tracking-tight dark:text-white">
              Relief Hands
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About Us</NavLink>
            {/*<NavLink to="/work">Our Work</NavLink>
            <NavLink to="/involved">Get Involved</NavLink>*/}
            <NavLink to="/blog">Blogs</NavLink>
            <NavLink to="/contact">Contact Us</NavLink>
            <NavLink to="/contactNgo">Contact Ngo</NavLink>

            {/* Search */}
            <div className="mx-2 flex items-center rounded-full border bg-gray-50 dark:bg-gray-800 px-3 py-1.5 text-sm">
              <Search className="h-4 w-4 mr-2 text-gray-600 dark:text-gray-200" />
              <input
                placeholder="Search"
                className="bg-transparent outline-none w-40 text-sm dark:text-gray-100"
              />
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="mr-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
              title="Toggle dark / light"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5 text-yellow-400" />
              ) : (
                <Moon className="h-5 w-5 text-gray-600" />
              )}
            </button>
            <Button
              className="bg-orange-500 text-white hover:bg-orange-600"
              onClick={onOpenLogin}
            >
              Volunteer Now ↗
            </Button>
          </nav>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <button
              className="p-2 rounded-lg border"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t bg-white dark:bg-gray-800"
          >
            <div className="px-4 py-3 space-y-2">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Our Work", "/work"],
                ["Get Involved", "/involved"],
                ["Blogs", "/blogs"],
                ["Contact Us", "/contact"],
              ].map(([label, to]) => (
                <Link
                  key={label}
                  to={to}
                  className="block py-1 text-gray-700 dark:text-gray-200"
                  onClick={() => setMobileOpen(false)} // close menu on click
                >
                  {label}
                </Link>
              ))}

              {/* Search + Theme toggle in mobile */}
              <div className="flex items-center gap-2 rounded-lg border bg-gray-50 px-3 py-2">
                <Search className="h-4 w-4" />
                <input
                  placeholder="Search"
                  className="bg-transparent outline-none w-full"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  className="w-full bg-orange-500 text-white"
                  onClick={onOpenLogin}
                >
                  Volunteer Now ↗
                </Button>
                <button
                  onClick={toggleTheme}
                  className="w-12 rounded-full border flex items-center justify-center"
                >
                  {theme === "dark" ? (
                    <Sun className="h-5 w-5" />
                  ) : (
                    <Moon className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
