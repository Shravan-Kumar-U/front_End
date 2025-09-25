import React, { useEffect, useState } from "react";
import ActivityForm from "./ActivityForm";
import ActivityList from "./ActivityList";
import DonationForm from "./DonationForm";
import DonationList from "./DonationList";
import EmergencyForm from "./EmergencyForm";
import VolunteerForm from "./VolunteerForm";
import FundForm from "./FundForm";
import RegistrationList from "./RegistrationList";
import RequestSummary from "./RequestSummary";
import { generateCertificate } from "./CertificateGenerator";

export default function NGOAdminDashboard() {
  const [activities, setActivities] = useState([]);
  const [pastActivities, setPastActivities] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [donationNeeds, setDonationNeeds] = useState([]);
  const [donationSignups, setDonationSignups] = useState([]);
  const [volunteerRequests, setVolunteerRequests] = useState([]);
  const [fundRequests, setFundRequests] = useState([]);
  const [emergencyCalls, setEmergencyCalls] = useState([]);

  useEffect(() => {
    const load = (key) => {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : [];
      } catch (error) {
        console.error(`Error loading state from localStorage for key "${key}":`, error);
        return [];
      }
    };
    setActivities(load("ngo_activities"));
    setPastActivities(load("ngo_past_activities"));
    setRegistrations(load("ngo_registrations"));
    setDonationNeeds(load("ngo_donation_needs"));
    setDonationSignups(load("ngo_donation_signups"));
    setVolunteerRequests(load("ngo_volunteer_requests"));
    setFundRequests(load("ngo_fund_requests"));
    setEmergencyCalls(load("ngo_emergency_calls"));
  }, []);

  useEffect(() => {
    localStorage.setItem("ngo_activities", JSON.stringify(activities));
    localStorage.setItem("ngo_past_activities", JSON.stringify(pastActivities));
    localStorage.setItem("ngo_registrations", JSON.stringify(registrations));
    localStorage.setItem("ngo_donation_needs", JSON.stringify(donationNeeds));
    localStorage.setItem("ngo_donation_signups", JSON.stringify(donationSignups));
    localStorage.setItem("ngo_volunteer_requests", JSON.stringify(volunteerRequests));
    localStorage.setItem("ngo_fund_requests", JSON.stringify(fundRequests));
    localStorage.setItem("ngo_emergency_calls", JSON.stringify(emergencyCalls));
  }, [activities, pastActivities, registrations, donationNeeds, donationSignups, volunteerRequests, fundRequests, emergencyCalls]);

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased p-6">
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between py-8">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-800">NGO Admin Dashboard</h1>
            <p className="text-sm text-gray-500 mt-2">
              Manage activities, donations, volunteers, and emergencies.
            </p>
          </div>
        </header>
        
        <main className="flex flex-wrap lg:flex-nowrap gap-8">
          {/* Left Column: Forms and lists that take up more space */}
          <div className="w-full lg:w-2/3 space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <ActivityForm activities={activities} setActivities={setActivities} />
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <DonationForm donationNeeds={donationNeeds} setDonationNeeds={setDonationNeeds} />
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex flex-col md:flex-row flex-wrap gap-4">
                <div className="flex-1">
                  <EmergencyForm emergencyCalls={emergencyCalls} setEmergencyCalls={setEmergencyCalls} />
                </div>
                <div className="flex-1">
                  <VolunteerForm volunteerRequests={volunteerRequests} setVolunteerRequests={setVolunteerRequests} />
                </div>
                <div className="flex-1">
                  <FundForm fundRequests={fundRequests} setFundRequests={setFundRequests} />
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <ActivityList
                activities={activities}
                pastActivities={pastActivities}
                setActivities={setActivities}
                setPastActivities={setPastActivities}
                registrations={registrations}
                setRegistrations={setRegistrations}
              />
            </div>
          </div>

          {/* Right Column: Summaries and simple lists */}
          <div className="w-full lg:w-1/3 space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <RegistrationList registrations={registrations} />
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <DonationList
                donationNeeds={donationNeeds}
                setDonationNeeds={setDonationNeeds}
                donationSignups={donationSignups}
                setDonationSignups={setDonationSignups}
              />
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <RequestSummary
                volunteerRequests={volunteerRequests}
                fundRequests={fundRequests}
                emergencyCalls={emergencyCalls}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}