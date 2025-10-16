// components/MainFooter.js
import React from "react";
import { Link } from "react-router-dom";

export default function MainFooter() {
  return (
    <footer className="mt-auto w-full bg-gradient-to-r from-blue-200 to-purple-200 text-gray-800 py-6 shadow-inner">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center px-6">
        
        {/* Left Side */}
        <div className="text-center sm:text-left mb-4 sm:mb-0">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} CampusCare: Smart Grievance Resolution | Developed by{" "}
            <span className="font-semibold text-blue-700">Sanvika Dakhale</span>
          </p>
        </div>

        {/* Right Side */}
        <div className="flex space-x-6 text-sm">
          <Link to="/faq" className="hover:text-blue-600">FAQ</Link>
          <Link to="/help" className="hover:text-blue-600">Help</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact Us</Link>
        </div>
      </div>
    </footer>
  );
}
