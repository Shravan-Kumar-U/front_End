// src/components/Footer.jsx
import React from "react";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import Button from "./Button";

const Footer = () => (
  <footer className="bg-slate-900 text-slate-300">
    <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8 text-sm">
      <div>
        <h4 className="font-bold text-white mb-3">About Us</h4>
        <p>
          RELIEF HANDS is a top Indian NGO, driving volunteering for education,
          environment and civic initiatives.
        </p>
        <Button className="mt-4 bg-gray-700 text-white">
          Download Annual Report
        </Button>
      </div>
      <div>
        <h4 className="font-bold text-white mb-3">Get Involved</h4>
        <ul className="space-y-2">
          <li>
            <a href="#involved" className="hover:text-white">
              Volunteer
            </a>
          </li>
          <li>
            <a href="#work" className="hover:text-white">
              Our Programs
            </a>
          </li>
          <li>
            <a href="#partner" className="hover:text-white">
              Partner
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-white mb-3">Join Us</h4>
        <ul className="space-y-2">
          <li>
            <a href="#careers" className="hover:text-white">
              Careers
            </a>
          </li>
          <li>
            <a href="#csr" className="hover:text-white">
              CSR
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-white mb-3">Follow Us</h4>
        <div className="flex gap-3">
          <a
            aria-label="Facebook"
            href="#"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <a
            aria-label="Instagram"
            href="#"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            aria-label="LinkedIn"
            href="#"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            aria-label="YouTube"
            href="#"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20"
          >
            <Youtube className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
    <div className="text-center text-xs text-slate-400 pb-8">
      © {new Date().getFullYear()} RELIEF HANDS-Inspired NGO UI. All rights
      reserved.
    </div>
  </footer>
);

export default Footer;
