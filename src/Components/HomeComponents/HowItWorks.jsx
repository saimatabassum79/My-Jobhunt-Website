// HowItWorks.jsx
import React from "react";
import { FiSearch, FiUserCheck, FiBriefcase, FiCheckCircle } from "react-icons/fi";

const steps = [
  {
    id: 1,
    title: "Search Jobs",
    desc: "Easily find jobs that match your skills and preferences.",
    icon: <FiSearch className="w-8 h-8 text-white" />,
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Create Profile",
    desc: "Set up your profile to showcase your experience and skills.",
    icon: <FiUserCheck className="w-8 h-8 text-white" />,
    color: "bg-green-500",
  },
  {
    id: 3,
    title: "Apply Easily",
    desc: "Apply to your desired jobs in just a few clicks.",
    icon: <FiBriefcase className="w-8 h-8 text-white" />,
    color: "bg-purple-500",
  },
  {
    id: 4,
    title: "Get Hired",
    desc: "Receive offers and start your dream career with confidence.",
    icon: <FiCheckCircle className="w-8 h-8 text-white" />,
    color: "bg-red-500",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-gray-50 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-20">
      <div className=" text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800">How It Works</h2>
        <p className="text-gray-600 mt-2">
          Follow these simple steps to land your dream job easily.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step) => (
          <div
            key={step.id}
            className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300"
          >
            <div className={`p-4 rounded-full mb-4 ${step.color}`}>
              {step.icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {step.title}
            </h3>
            <p className="text-gray-600">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
