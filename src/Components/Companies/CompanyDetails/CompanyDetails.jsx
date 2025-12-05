import React from "react";
import { useParams } from "react-router-dom";
import { Building2, Users, Briefcase, Globe2 } from "lucide-react";
import  companiesData  from "../../../../public/companies.json";

export default function CompanyDetails() {
  const { id } = useParams();
  const company = companiesData.find((c) => c.id === Number(id));

  if (!company) {
    return (
      <p className="text-center py-32 text-gray-600 text-2xl font-medium">
        Company not found.
      </p>
    );
  }

  return (
    <section className="bg-gray-100 min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl  p-12">
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
          <div className="w-59 h-59 rounded-2xl overflow-hidden shadow-xl">
            <img
              src={company.logo}
              alt={company.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1">
            <h1 className="text-4xl font-extrabold text-gray-900">{company.name}</h1>
            <p className="text-indigo-600 font-semibold text-xl mt-2 capitalize">
              {company.categorySlug} Company
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 text-lg">
              <p className="flex items-center gap-2"><Users className="w-6 h-6 text-indigo-500" /> {company.employees}</p>
              <p className="flex items-center gap-2"><Globe2 className="w-6 h-6 text-indigo-500" /> {company.location}</p>
              <p className="flex items-center gap-2"><Briefcase className="w-6 h-6 text-indigo-500" /> Hiring Status: Active</p>
            </div>
          </div>
        </div>

        {/* ABOUT SECTION */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">About the Company</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            {company.name} is a leading company in the {company.categorySlug} industry. This
            section can contain real details, mission, vision, achievements, and leadership
            information. You can extend this further by connecting APIs or adding your own
            dynamic data to give users a more authentic experience.
          </p>
        </div>

        {/* JOB OPENINGS */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Current Job Openings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3].map((job) => (
              <div
                key={job}
                className="p-6 border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition bg-gray-50"
              >
                <h3 className="text-xl font-semibold text-gray-800">Job Position {job}</h3>
                <p className="text-gray-600 mt-1">Full-time · On-site · Competitive Salary</p>
                <button className="mt-4 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium">
                  View Job Details
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* COMPANY BENEFITS */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Employee Benefits</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-lg text-gray-700">
            <li>✔ Health & Life Insurance</li>
            <li>✔ 2 Festival Bonuses</li>
            <li>✔ Paid Annual Leaves</li>
            <li>✔ Remote Work Options</li>
            <li>✔ Performance Bonus</li>
            <li>✔ Friendly Work Environment</li>
          </ul>
        </div>

        {/* APPLY BUTTON */}
        <div className="mt-16">
          <button className="w-40 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xl font-semibold shadow-lg">
            Apply Now
          </button>
        </div>
      </div>
    </section>
  );
}
