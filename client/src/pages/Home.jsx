import React from "react";
import { FaQuestionCircle, FaInfoCircle, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useAuth } from "../store/auth";

const HeroSection = () => {
  const { isLoggedIn } = useAuth();

  return (
    <div
      className="relative min-h-screen flex items-center justify-center
                 bg-gradient-to-r from-[#0cebeb] via-[#20e3b2] to-[#29ffc6]
                 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1350&q=80')]
                 bg-cover bg-center"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10"></div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          
          {/* Left Side (Text) */}
          <div className="w-full lg:w-1/2 text-center lg:text-left mb-8 lg:mb-0">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
              CampusCare: Smart Grievance Resolution
            </h1>
            <p className="text-xl sm:text-2xl text-gray-200 mb-8">
              Revolutionizing campus grievance management with{" "}
              <span className="font-semibold text-yellow-400">AI</span>.  
              A secure and transparent way to submit, track, and resolve all your
              campus-related concerns.
            </p>

            {isLoggedIn ? (
              <Link to={`/client/dashboard`}>
                <button className="bg-gradient-to-r from-yellow-400 to-orange-400
                                   hover:from-yellow-500 hover:to-orange-500
                                   text-white font-bold py-3 px-8 rounded-full
                                   transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
                >
                  Submit Your Grievance Now
                </button>
              </Link>
            ) : (
              <Link to="/login">
                <button className="bg-gradient-to-r from-yellow-400 to-orange-400
                                   hover:from-yellow-500 hover:to-orange-500
                                   text-white font-bold py-3 px-8 rounded-full
                                   transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
                >
                  Submit Your Grievance Now
                </button>
              </Link>
            )}

            {/* Links */}
            <div className="mt-8 flex justify-center lg:justify-start space-x-6">
              <Link
                to="contact"
                className="flex items-center text-white hover:text-yellow-300 transition duration-300"
              >
                <FaQuestionCircle className="mr-2" />
                How It Works
              </Link>
              <Link
                to="faq"
                className="flex items-center text-white hover:text-yellow-300 transition duration-300"
              >
                <FaInfoCircle className="mr-2" />
                View FAQ
              </Link>
              <Link
                to="/contact"
                className="flex items-center bg-gradient-to-r from-[#0cebeb] via-[#20e3b2] to-[#29ffc6] bg-clip-text text-transparent transition duration-300 hover:brightness-125"
              >
                <FaEnvelope className="mr-2" />
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right Side (Image) */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end px-4 sm:px-6">
            <img
              src="/src/assets/p2.png"
              alt="AI-powered grievance system illustration"
              className="max-w-full h-auto rounded-lg shadow-2xl"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default HeroSection;
