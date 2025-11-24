import React from "react";
import { FaSignal, FaRocket, FaDiceD20, FaFlask } from "react-icons/fa";

const CompaniesHelped = () => {
  const companies = [
    { id: 1, icon: <FaSignal size={40} className="text-green-500" /> },
    { id: 2, icon: <FaRocket size={40} className="text-yellow-500" /> },
    { id: 3, icon: <FaDiceD20 size={40} className="text-purple-500" /> },
    { id: 4, icon: <FaSignal size={40} className="text-blue-500" /> },
    { id: 5, icon: <FaFlask size={40} className="text-red-500" /> },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900">
          Companies We’ve Helped
        </h2>
        <p className="text-gray-600 mt-2">
          Some of the companies we’ve helped recruit excellent applicants over the years.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 px-6">
        {companies.map((company) => (
          <div
            key={company.id}
            className="p-6 bg-white border pl-20 border-gray-300 rounded-xl shadow-sm hover:shadow-md text-center transition"
          >
            {company.icon}
          </div>
        ))}
      </div>
    </section>
  );
};

export default CompaniesHelped;
