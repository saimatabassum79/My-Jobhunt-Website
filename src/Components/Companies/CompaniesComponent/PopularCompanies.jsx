import React, { useState } from "react";

// Sample categories
const categories = [
  { id: 0, name: "All", slug: "all" },
  { id: 1, name: "Information Technology", slug: "it" },
  { id: 2, name: "Marketing", slug: "marketing" },
  { id: 3, name: "Construction", slug: "construction" },
  { id: 4, name: "Finance", slug: "finance" }
];

// Sample companies with category and image
const companiesData = [
  { id: 1, name: "TechNova Solutions", categorySlug: "it", logo: "https://images.pexels.com/photos/3184293/pexels-photo-3184293.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { id: 2, name: "BuildX", categorySlug: "construction", logo: "https://images.pexels.com/photos/3184310/pexels-photo-3184310.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { id: 3, name: "MarketPro", categorySlug: "marketing", logo: "https://images.pexels.com/photos/3184313/pexels-photo-3184313.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { id: 4, name: "Rtan Jewels", categorySlug: "marketing", logo: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { id: 5, name: "Narine Stewardship Council", categorySlug: "finance", logo: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300" },
  { id: 6, name: "Local Telecom Services", categorySlug: "it", logo: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=300" }
];

export default function EnhancedPopularCompanies() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredCompanies =
    selectedCategory === "all"
      ? companiesData
      : companiesData.filter((c) => c.categorySlug === selectedCategory);

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">Popular Companies</h2>
        <p className="text-gray-600 mb-10 text-lg">Discover top companies by category.</p>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-6 py-3 rounded-full border transition 
                ${selectedCategory === cat.slug ? "bg-indigo-500 text-white border-indigo-500" : "bg-white text-gray-700 border-gray-300 hover:bg-indigo-100"}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Companies Grid */}
        {filteredCompanies.length === 0 ? (
          <p className="text-center text-gray-500">No companies in this category.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredCompanies.map((company) => (
              <div
                key={company.id}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition cursor-pointer flex flex-col items-center"
              >
                <div className="w-32 h-32 mb-6">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">{company.name}</h3>
                <p className="text-indigo-500 font-medium capitalize">{company.categorySlug}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
