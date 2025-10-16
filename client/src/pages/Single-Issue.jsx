import React, { useState, useEffect } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../store/auth";

const GrievanceViewPublic = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [grievance, setGrievance] = useState(null);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const { API } = useAuth();

  useEffect(() => {
    const fetchGrievance = async () => {
      try {
        const response = await fetch(`${API}/api/user/get-issue/${id}`);
        if (!response.ok) {
          throw new Error("Failed to fetch grievance data");
        }
        const data = await response.json();
        setGrievance(data?.document || null);
        setCategory(data?.category || "Uncategorized");
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGrievance();
  }, [id, API]);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600 text-lg">Loading grievance details...</p>
      </div>
    );
  }

  if (!grievance) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-600 font-semibold">No grievance found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        
        {/* Header */}
        <header className="bg-blue-600 py-6">
          <h1 className="text-3xl font-bold text-center text-white">
            Grievance Details
          </h1>
        </header>

        {/* Category */}
        <div className="mb-6 text-center bg-yellow-200">
          <p className="text-2xl p-2 text-black font-bold">
            Category: {category}
          </p>
        </div>

        {/* Back Button */}
        <div className="flex justify-end items-center mr-2">
          <Link to="/">
            <button className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-300">
              <IoMdArrowRoundBack className="mr-2" />
              Back to Home Page
            </button>
          </Link>
        </div>

        {/* Main Content */}
        <div className="p-6">
          <p className="text-sm text-gray-500 mb-4">
            Grievance ID: {grievance?._id}
          </p>

          {/* Complaints List */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Complaints:</h2>
            <ul className="list-disc pl-5">
              {grievance?.complaint?.length > 0 ? (
                grievance.complaint.map((item, index) => (
                  <li key={index} className="text-gray-700">
                    {item}
                  </li>
                ))
              ) : (
                <li className="text-gray-500 italic">No complaints listed</li>
              )}
            </ul>
          </div>

          {/* User & Dates */}
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm text-gray-600">
              User ID: {grievance?.user?._id || "Anonymous"}
            </span>
            <div className="text-right">
              <p className="text-sm text-gray-600">
                Created: {formatDate(grievance?.createdAt)}
              </p>
              <p className="text-sm text-gray-600">
                Updated: {formatDate(grievance?.updatedAt)}
              </p>
            </div>
          </div>

          {/* Status */}
          <div className="mb-6">
            <span
              className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                grievance?.status === "Resolved"
                  ? "bg-green-200 text-green-800"
                  : grievance?.status === "Not Processed"
                  ? "bg-yellow-200 text-yellow-800"
                  : "bg-blue-200 text-blue-800"
              }`}
            >
              {grievance?.status || "Pending"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrievanceViewPublic;
