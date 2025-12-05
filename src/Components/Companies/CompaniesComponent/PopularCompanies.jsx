import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Building2 } from "lucide-react";
import { Link } from "react-router";
import   companiesData from '../../../../public/companies.json'

// Sample categories
const categories = [
  { id: 0, name: "All", slug: "all" },
  { id: 1, name: "Information Technology", slug: "it" },
  { id: 2, name: "Marketing", slug: "marketing" },
  { id: 3, name: "Construction", slug: "construction" },
  { id: 4, name: "Finance", slug: "finance" }
];

// Sample companies data


export default function PopularCompanies() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filteredCompanies = companiesData.filter((c) => {
    const matchesCategory = selectedCategory === "all" || c.categorySlug === selectedCategory;
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Top Hiring Companies</h2>
          <p className="text-gray-600 text-lg">Filter, explore & find companies currently hiring.</p>
        </div>

        {/* Search Bar */}
        <div className="flex justify-center mb-10">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search companies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none shadow-sm"
            />
          </div>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-6 py-2 rounded-full border transition-all text-sm md:text-base
                ${selectedCategory === cat.slug
                  ? "bg-indigo-600 text-white border-indigo-600 shadow"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-indigo-100"}
              `}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Companies Grid */}
        {filteredCompanies.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">No companies match your search.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {filteredCompanies.map((company) => (
              <motion.div
                key={company.id}
                whileHover={{ scale: 1.03 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition  border border-gray-100"
              >
                <div className="w-28 h-28 mx-auto mb-6 rounded-xl overflow-hidden shadow">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="text-xl font-semibold text-gray-800 text-center">{company.name}</h3>
                <p className="text-indigo-500 font-medium text-center capitalize mt-1">{company.categorySlug}</p>

                <div className="mt-4 text-sm text-gray-600 flex flex-col items-center gap-1">
                  <p><Building2 className="inline mr-1 w-4 h-4" /> {company.employees}</p>
                  <p>📍 {company.location}</p>
                </div>

                {/* Details Button */}
                <Link to={`/company/${company.id}`}><button className="mt-6 w-full py-2 bg-indigo-600 text-white cursor-pointer rounded-xl hover:bg-indigo-700 text-sm font-medium">
                  View Details
                </button></Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}