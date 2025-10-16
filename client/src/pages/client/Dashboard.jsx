import React, { useEffect, useState } from "react";
import {
  FaBuilding,
  FaWifi,
  FaWater,
  FaCar,
  FaUsers,
  FaCalendarAlt,
  FaExclamationCircle,
  FaCheckCircle,
  FaUserCog,
  FaUser,
} from "react-icons/fa";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../store/auth";

const Dashboard = () => {
  const { isLoggedIn, user, API } = useAuth();
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [complaintData, setComplaintData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?._id) {
      setUserId(user._id);
      getComplaints(user._id);
    }
  }, [isLoggedIn, user]);

  const getComplaints = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`${API}/api/user/get-all-issue/${id}`);
      if (!response.ok) throw new Error("Failed to fetch complaints");
      const data = await response.json();
      setComplaintData(data);
    } catch (error) {
      console.error("Error fetching complaints:", error);
    } finally {
      setLoading(false);
    }
  };

  // CampusCare categories
  const grievanceCategories = [
    {
      section: "Facility-related Issues",
      items: [
        { name: "Washrooms", icon: <FaBuilding /> },
        { name: "Wi-Fi", icon: <FaWifi /> },
        { name: "Water Supply", icon: <FaWater /> },
        { name: "Parking Problems", icon: <FaCar /> },
      ],
    },
    {
      section: "Other Issues",
      items: [
        { name: "New Clubs Request", icon: <FaUsers /> },
        { name: "Event Requests", icon: <FaCalendarAlt /> },
      ],
    },
    {
      section: "Attendance & Punctuality",
      items: [
        { name: "Late to Classes/Labs", icon: <FaCalendarAlt /> },
        { name: "Phone Use in Class", icon: <FaUsers /> },
        { name: "Attendance Manipulation", icon: <FaCheckCircle /> },
      ],
    },
    {
      section: "Behavior Issues",
      items: [
        { name: "Disrespect to Faculty", icon: <FaUserCog /> },
        { name: "Misbehavior in Class", icon: <FaExclamationCircle /> },
        { name: "Inappropriate Language", icon: <FaExclamationCircle /> },
        { name: "Disobedience", icon: <FaUser /> },
      ],
    },
  ];

  const statistics = [
    {
      label: "Total Complaints",
      value: complaintData.length,
      icon: <FaExclamationCircle />,
    },
    {
      label: "Resolved",
      value: complaintData.filter((g) => g.status === "Resolved").length,
      icon: <FaCheckCircle />,
    },
    {
      label: "Pending",
      value: complaintData.filter(
        (g) => g.status === "Not Processed" || g.status === "Pending"
      ).length,
      icon: <FaExclamationCircle />,
    },
  ];

  return (
    <div className="bg-blue-50 min-h-screen p-8">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-blue-700">
          CampusCare Dashboard
        </h1>
        <p className="text-lg text-gray-700 mt-2">
          Welcome back, {user?.username}!
        </p>
        <div className="sm:w-[60%] mx-auto flex justify-evenly items-center text-lg mt-4">
          <div className="flex items-center font-medium text-blue-700">
            <FaUser className="mr-2" /> {user?.username}
          </div>
          <div className="flex items-center font-medium text-purple-700">
            <FaBuilding className="mr-2" /> {user?.hostelId}
          </div>
          <div className="flex items-center font-medium text-orange-700">
            <FaBuilding className="mr-2" /> {user?.room}
          </div>
        </div>
      </header>

      {loading && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <AiOutlineLoading3Quarters className="text-white text-5xl animate-spin" />
        </div>
      )}

      {/* Categories */}
      {grievanceCategories.map((section, idx) => (
        <section key={idx} className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-blue-800">
            {section.section}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {section.items.map((item, index) => (
              <div
                key={index}
                className="flex flex-col justify-between bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-4xl mb-4 text-blue-600">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                <button
                  className="self-center bg-blue-600 w-[70%] text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors duration-300"
                  onClick={() =>
                    navigate(`/client/${userId}/issue/${item.name.toLowerCase().replace(/ /g, "-")}`)
                  }
                >
                  Raise Issue
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* Statistics */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-blue-800">
          Statistics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statistics.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-center">
              <div className="text-4xl mr-4 text-blue-600">{stat.icon}</div>
              <div>
                <p className="text-xl font-semibold">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-blue-800">Quick Links</h2>
        <div className="flex flex-wrap gap-4">
          {[
            { label: "FAQ", link: "/faq" },
            { label: "Support", link: "/support" },
            { label: "Policies", link: "/policies" },
          ].map((link, idx) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-lg shadow-md flex items-center hover:shadow-lg transition-shadow"
            >
              <p className="text-xl font-semibold">
                <Link to={link.link}>{link.label}</Link>
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
