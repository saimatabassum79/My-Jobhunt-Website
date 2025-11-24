import React from "react";
import { Link } from "react-router-dom";
import {
  FaBuilding, FaUsers, FaCog, FaMoneyBillWave,
  FaDesktop, FaChartLine, FaAward, FaGlobe
} from "react-icons/fa";

const categories = [
  { id: 1, slug: "construction", name: "Construction", positions: 2, icon: <FaBuilding size={30} className="text-indigo-500 mx-auto mb-2" /> },
  { id: 2, slug: "coordinator", name: "Coordinator", positions: 1, icon: <FaUsers size={30} className="text-indigo-500 mx-auto mb-2" /> },
  { id: 3, slug: "employer", name: "Employer", positions: 4, icon: <FaCog size={30} className="text-indigo-500 mx-auto mb-2" /> },
  { id: 4, slug: "finance", name: "Financial Career", positions: 1, icon: <FaMoneyBillWave size={30} className="text-indigo-500 mx-auto mb-2" /> },
  { id: 5, slug: "it", name: "Information Technology", positions: 4, icon: <FaDesktop size={30} className="text-indigo-500 mx-auto mb-2" /> },
  { id: 6, slug: "marketing", name: "Marketing", positions: 3, icon: <FaChartLine size={30} className="text-indigo-500 mx-auto mb-2" /> },
  { id: 7, slug: "quality-check", name: "Quality Check", positions: 1, icon: <FaAward size={30} className="text-indigo-500 mx-auto mb-2" /> },
  { id: 8, slug: "real-estate", name: "Real Estate", positions: 1, icon: <FaGlobe size={30} className="text-indigo-500 mx-auto mb-2" /> },
];

const PopularCategories = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-20 text-center">
        <h2 className="text-3xl font-bold mb-2">Popular Categories</h2>
        <p className="text-gray-500 mb-10">
          37 jobs live - 10 added today.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              to={`/jobs/category/${category.slug}`}
              key={category.id}
              className="p-6 border border-gray-300 rounded-lg hover:shadow-lg transition cursor-pointer block"
            >
              {category.icon}
              <h3 className="text-lg font-semibold">{category.name}</h3>
              <p className="text-red-500 text-sm">
                {category.positions} open position{category.positions > 1 ? "s" : ""}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <button className="px-6 py-3 border border-indigo-500 text-indigo-500 rounded-lg hover:bg-indigo-50 transition">
            Browse All Categories
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularCategories;
