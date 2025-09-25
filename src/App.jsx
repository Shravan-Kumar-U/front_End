// src/App.jsx
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EmergencyPage from "./components/EmergencyPage.jsx";
import ContactNGOPage from "./components/pages/ContactNGOPage.jsx";

import Partners from "./components/Partners";
import FAQ from "./components/FAQ";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import FloatingFeedback from "./components/FloatingFeedback";
import LoginModal from "./components/LoginModal";
import VolunteerModal from "./components/VolunteerModal";
import Card from "./components/Card";
import CardViewer from "./components/CardViewer";
import { WHAT_WE_DO } from "./data";
import UpcomingActivities from "./components/UpcomingActivities";
import AboutUs from "./components/pages/AboutUs.jsx";
import Blog from "./components/pages/Blog.jsx";
import ContactUs from "./components/pages/ContactUs.jsx";
import FeedbackForm from "./components/FeedbackForm.jsx";


import NGOAdminDashboard from "./adminComponent/DashBoard/NGOAdminDashboard.jsx";
import ActivityForm from "./adminComponent/DashBoard/ActivityForm.jsx";
import ActivityList from "./adminComponent/DashBoard/ActivityList.jsx";
import { generateCertificate } from "./adminComponent/DashBoard/CertificateGenerator.js";
import DonationForm from "./adminComponent/DashBoard/DonationForm.jsx";
import DonationList from "./adminComponent/DashBoard/DonationList.jsx";
import EmergencyForm from "./adminComponent/DashBoard/EmergencyForm.jsx";
import FundForm from "./adminComponent/DashBoard/FundForm.jsx";
import RegistrationList from "./adminComponent/DashBoard/RegistrationList.jsx";
import RequestSummary from "./adminComponent/DashBoard/RequestSummary.jsx";
import VolunteerForm from "./adminComponent/DashBoard/VolunteerForm.jsx";
import { Toaster } from "react-hot-toast";
import { Error } from "./components/Error.jsx";

export default function App() {
  // Theme init
  const preferred =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || (preferred ? "dark" : "light");
    } catch {
      return preferred ? "dark" : "light";
    }
  });

  useEffect(() => {
    try {
      if (theme === "dark") document.documentElement.classList.add("dark");
      else document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const [loginOpen, setLoginOpen] = useState(true);
  const [volunteerOpen, setVolunteerOpen] = useState(false);
  const [viewerItem, setViewerItem] = useState(null);

  // 👇 Home page layout (your original content moved here)
  const Home = () => (
    <>
      <Hero onVolunteerClick={() => setVolunteerOpen(true)} />
      <EmergencyPage />
      <UpcomingActivities />

      {/* What we do */}
      <section
        id="work"
        className="py-16 bg-gradient-to-b from-orange-50 to-white dark:from-transparent dark:to-transparent"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
            What We Do
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHAT_WE_DO.map((item) => (
              <Card
                key={item.title}
                item={item}
                onOpen={() => setViewerItem(item)}
              />
            ))}
          </div>
        </div>
      </section>

      <Partners />

      {/* Volunteer / Get Involved */}
      <section id="involved" className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold">
              Volunteer to Transform India
            </h3>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              Join our nation-wide network of volunteers creating equitable
              access to education and essential services.
            </p>
            <div className="mt-6 flex gap-3">
              
              <button
      
              className="px-5 py-2 rounded-2xl bg-orange-500 text-white">
                Donate
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1519750783826-e2420f4d687f?q=80&w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=600&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=600&auto=format&fit=crop",
            ].map((src, i) => (
              <img
                key={i}
                loading="lazy"
                src={src}
                className={`h-40 md:h-52 w-full object-cover rounded-2xl ${
                  i % 3 === 0 ? "col-span-2" : ""
                }`}
                onError={(e) =>
                  (e.currentTarget.src =
                    "https://via.placeholder.com/600x400?text=Image+not+available")
                }
              />
            ))}
          </div>
        </div>
      </section>

      <FAQ />
      <Newsletter />
    </>
  );

  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
        <Navbar
          onOpenLogin={() => setLoginOpen(true)}
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenVolunteer={() => setVolunteerOpen(true)}
        />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/contactNgo" element={<ContactNGOPage />} />
            <Route path="/adminDashboard" element={<NGOAdminDashboard />} />
            <Route path="*" element={<Error/>}/>
          </Routes>
        </main>

        <Footer />

        {/* Floating controls */}
        <BackToTop />
        <FeedbackForm />

        {/* Modals */}
        <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
        <VolunteerModal
          open={volunteerOpen}
          onClose={() => setVolunteerOpen(false)}
        />
        <CardViewer item={viewerItem} onClose={() => setViewerItem(null)} />
        <Toaster
        position="top-center"
        toastOptions={{
          success: {
            style: {
              background: "#16a34a", // green-600
              color: "white",
              fontWeight: "bold",
            },
          },
          error: {
            style: {
              background: "#dc2626", // red-600
              color: "white",
              fontWeight: "bold",
            },
          },
        }}
      />
      </div>
    </Router>
  );
}
