import React, { useState } from "react";

const categories = [
  { id: 0, name: "All", slug: "all" },
  { id: 1, name: "Information Technology", slug: "it" },
  { id: 2, name: "Marketing", slug: "marketing" },
  { id: 3, name: "Construction", slug: "construction" },
  { id: 4, name: "Finance", slug: "finance" }
];


const jobsData = [
  { id: 1, title: "Frontend Developer", company: "TechNova Solutions", categorySlug: "it", img: "https://images.pexels.com/photos/3184293/pexels-photo-3184293.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 2, title: "Backend Developer", company: "TechNova Solutions", categorySlug: "it", img: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 3, title: "Marketing Specialist", company: "MarketPro", categorySlug: "marketing", img: "https://images.pexels.com/photos/3184313/pexels-photo-3184313.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 4, title: "Sales Manager", company: "BuildX", categorySlug: "marketing", img: "https://images.pexels.com/photos/3184310/pexels-photo-3184310.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 5, title: "Construction Engineer", company: "BuildX", categorySlug: "construction", img: "https://images.pexels.com/photos/3183171/pexels-photo-3183171.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 6, title: "Finance Analyst", company: "FinanceCorp", categorySlug: "finance", img: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 7, title: "UI/UX Designer", company: "DesignPro", categorySlug: "it", img: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 8, title: "Financial Advisor", company: "FinanceCorp", categorySlug: "finance", img: "https://images.pexels.com/photos/3184295/pexels-photo-3184295.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 9, title: "Project Coordinator", company: "BuildX", categorySlug: "construction", img: "https://images.pexels.com/photos/3184290/pexels-photo-3184290.jpeg?auto=compress&cs=tinysrgb&w=400" }
];

export default function EnhancedCompanyJobs() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredJobs =
    selectedCategory === "all"
      ? jobsData
      : jobsData.filter((job) => job.categorySlug === selectedCategory);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-center font-bold text-3xl my-10">Comapany Categories</h1>
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.slug)}
            className={`px-6 py-3 rounded-full border border-gray-300 transition 
              ${selectedCategory === cat.slug ? "bg-indigo-500 text-white border-indigo-500" : "bg-white text-gray-700 border-gray-300 hover:bg-indigo-100"}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Jobs */}
      {filteredJobs.length === 0 ? (
        <p className="text-center text-gray-500">No jobs available in this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="border border-gray-300 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition cursor-pointer overflow-hidden"
            >
              <div className="w-full h-48">
                <img
                  src={job.img}
                  alt={job.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col justify-between">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">{job.title}</h3>
                <p className="text-gray-600 mb-1">{job.company}</p>
                <p className="text-indigo-500 font-medium capitalize">{job.categorySlug}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
