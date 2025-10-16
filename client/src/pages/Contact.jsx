// components/HelpSupportPage.js
import React, { useState, Suspense } from "react";
import {
  FaQuestionCircle,
  FaPhoneAlt,
  FaEnvelope,
  FaInfoCircle,
  FaBug,
  FaClipboardList,
} from "react-icons/fa";

export default function HelpSupportPage() {
  const [activeTab, setActiveTab] = useState("form");
  const [trackId, setTrackId] = useState("");

  const tabs = [
    { id: "form", label: "Submit Complaint", icon: FaClipboardList },
    { id: "track", label: "Track Complaint", icon: FaBug },
    { id: "faq", label: "FAQs", icon: FaQuestionCircle },
    { id: "contact", label: "Contact", icon: FaPhoneAlt },
    { id: "about", label: "About Us", icon: FaInfoCircle },
    { id: "troubleshoot", label: "Troubleshoot", icon: FaEnvelope },
  ];

  const faqItems = [
    { q: "How do I submit a complaint?", a: "Login, go to Submit Complaint, fill in the details, and submit." },
    { q: "Can I track my complaint?", a: "Yes, use the Track Complaint section with your complaint ID." },
    { q: "What issues can I raise?", a: "Examination, facility, academics, and placements-related issues." },
    { q: "How long does resolution take?", a: "Depends on severity. Critical issues are flagged and resolved sooner." },
    { q: "Can I give feedback after resolution?", a: "Yes, students can provide feedback once their complaint is resolved." },
  ];

  return (
    <Suspense fallback={<div className="text-center p-6">Loading...</div>}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Help & Support
        </h1>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-lg shadow-md transition-all text-sm font-medium ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white scale-105"
                  : "bg-white text-gray-700 hover:bg-blue-100"
              }`}
            >
              <tab.icon className="text-lg" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
          {activeTab === "form" && (
  <div className="space-y-4">
    <h2 className="text-xl font-semibold mb-4">How CampusCare Works</h2>
    <ol className="list-decimal list-inside space-y-2 text-gray-700">
      <li>
        <strong>Log in to CampusCare:</strong> Use your student credentials to access your personalized portal.
      </li>
      <li>
        <strong>Choose a Category:</strong> Select the type of issue – hostel, mess, facilities, security, or academics.
      </li>
      <li>
        <strong>Describe Your Issue:</strong> Fill in the details clearly, and attach any supporting files if needed.
      </li>
      <li>
        <strong>Submit Your Complaint:</strong> Once submitted, your grievance is logged and assigned a unique ID for tracking.
      </li>
      <li>
        <strong>Track Progress:</strong> Follow the status of your complaint in real-time through your dashboard.
      </li>
      <li>
        <strong>Resolution & Feedback:</strong> Once resolved, you can provide feedback to help us improve the system.
      </li>
    </ol>
    <p className="mt-4 text-gray-600">
      CampusCare is here to ensure your concerns are heard and addressed promptly – because your campus experience matters!
    </p>
  </div>
)}


          {activeTab === "track" && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Track Your Complaint</h2>
              <input
                type="text"
                placeholder="Enter Complaint ID"
                value={trackId}
                onChange={(e) => setTrackId(e.target.value)}
                className="w-full p-3 border rounded-lg mb-4"
              />
              {trackId && (
                <div className="bg-gray-100 p-4 rounded-lg mt-4">
                  <h4 className="font-semibold">Status: In Progress</h4>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                    <div className="bg-blue-600 h-2.5 rounded-full w-2/3"></div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "faq" && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <details
                    key={index}
                    className="bg-gray-100 p-4 rounded-lg transition-all duration-300"
                  >
                    <summary className="font-semibold cursor-pointer hover:text-blue-600">
                      {item.q}
                    </summary>
                    <p className="mt-2 text-gray-700">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          )}

          {activeTab === "contact" && (
  <div className="space-y-4">
    <h2 className="text-xl font-semibold mb-4">Contact CampusCare</h2>
    <p className="text-gray-700">
      We’re here to help you with any hostel or campus-related concerns. Reach out anytime!
    </p>
    <div className="bg-green-50 p-4 rounded-lg shadow-sm space-y-2">
      <p>📞 <strong>Phone:</strong> +91 94223 70964</p>
      <p>📧 <strong>Email:</strong> support@campuscare.com</p>
      <p>🚨 <strong>Emergency Support:</strong> Dial 100</p>
    </div>
    <p className="text-gray-600 mt-2">
      Our team is always ready to assist you and ensure a safe, comfortable campus experience.
    </p>
  </div>
)}


          {activeTab === "about" && (
  <div>
    <h2 className="text-xl font-semibold mb-4">About CampusCare</h2>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
        <h4 className="font-semibold">Our Purpose</h4>
        <p className="text-gray-700 mt-2">
          At <strong>CampusCare</strong>, we want every student to feel heard and supported. 
          This platform makes it easy to share your concerns, so help is always just a few clicks away.
        </p>
      </div>
      <div className="bg-purple-50 p-4 rounded-lg shadow-sm">
        <h4 className="font-semibold">How We Help You</h4>
        <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
          <li>💌 Submit Complaints Easily – Share your concerns quickly and without hassle.</li>
          <li>⚡ Priority Attention – Urgent issues get faster support.</li>
          <li>🛠️ Dedicated Resolution – Your concerns are routed to the right team.</li>
          <li>📊 Track Progress – Follow the status of your complaint in real-time.</li>
          <li>📝 Share Feedback – Let us know how we did so we can improve.</li>
          <li>📈 Campus Insights – Helps the campus improve student life through smarter reporting.</li>
        </ul>
      </div>
    </div>
  </div>
)}


          {activeTab === "troubleshoot" && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Troubleshooting</h2>
              <p>If you face login issues, try resetting your password.</p>
              <p className="mt-2">For technical support, contact the admin team.</p>
            </div>
          )}
        </div>
      </div>
    </Suspense>
  );
}
