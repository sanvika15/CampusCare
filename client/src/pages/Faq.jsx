import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const FAQ = () => {
  const [activeQuestion, setActiveQuestion] = useState(null);

  const faqs = [
    {
      question: "How does CampusCare use AI to resolve grievances?",
      answer:
        "CampusCare uses AI algorithms to categorize, prioritize, and escalate grievances automatically for faster resolution."
    },
    {
      question: "Can I submit complaints anonymously?",
      answer:
        "Yes, your identity is hidden from authorities, but valid student credentials are required to ensure authenticity."
    },
    {
      question: "What if my grievance is not resolved?",
      answer:
        "The system will automatically escalate the issue to higher authorities if it remains unresolved beyond the set timeframe."
    },
    {
      question: "Can I track my grievance in real-time?",
      answer:
        "Yes, you can log in anytime to see live updates on your grievance status and actions taken by authorities."
    },
    {
      question: "Are there limits to how many grievances I can file?",
      answer:
        "There is no strict limit, but we encourage students to raise only genuine issues for effective resolution."
    },
    {
      question: "What happens if someone files a false complaint?",
      answer:
        "False or misleading complaints may lead to disciplinary action and suspension of complaint privileges."
    }
  ];

  const toggleQuestion = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-100 py-12">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Frequently Asked Questions
        </h1>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border rounded-lg transition-all duration-300 ${
                activeQuestion === index
                  ? "border-blue-500 shadow-lg bg-white"
                  : "border-gray-300 bg-white hover:shadow-md"
              }`}
            >
              <button
                className="w-full text-left p-5 flex justify-between items-center focus:outline-none"
                onClick={() => toggleQuestion(index)}
              >
                <h3 className="text-lg font-semibold text-gray-800">
                  {faq.question}
                </h3>
                {activeQuestion === index ? (
                  <FaChevronUp className="text-blue-600" />
                ) : (
                  <FaChevronDown className="text-blue-600" />
                )}
              </button>
              <AnimatePresence>
                {activeQuestion === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-4 bg-gray-50 rounded-b-lg">
                      <p className="text-gray-700">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
