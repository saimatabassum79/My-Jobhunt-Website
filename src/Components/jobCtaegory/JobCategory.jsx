import React from "react";
import { useParams } from "react-router-dom";
import jobsData from "../../../public/categories.json";
import { FaBuilding, FaUsers, FaCog, FaMoneyBillWave, FaDesktop, FaChartLine, FaAward, FaGlobe } from "react-icons/fa";
const iconMap = {
    construction: <FaBuilding size={30} className="text-indigo-500 mx-auto mb-2" />,
    coordinator: <FaUsers size={30} className="text-indigo-500 mx-auto mb-2" />,
    employer: <FaCog size={30} className="text-indigo-500 mx-auto mb-2" />,
    "financial-career": <FaMoneyBillWave size={30} className="text-indigo-500 mx-auto mb-2" />,
    "information-technology": <FaDesktop size={30} className="text-indigo-500 mx-auto mb-2" />,
    marketing: <FaChartLine size={30} className="text-indigo-500 mx-auto mb-2" />,
    "quality-check": <FaAward size={30} className="text-indigo-500 mx-auto mb-2" />,
    "real-estate": <FaGlobe size={30} className="text-indigo-500 mx-auto mb-2" />
};

const CategoryJobs = () => {
    const { slug } = useParams();

    const categories = jobsData.filter(
        (job) => job.categorySlug === slug
    );

    return (
        <div className="container mx-auto px-6 pt-20 py-12">
            <h1 className="text-3xl font-bold mb-6 capitalize">
                {slug.replace("-", " ")} Jobs
            </h1>

            {categories.length === 0 ? (
                <p>No jobs available for this category.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {categories.map((cat) => (
                        <div key={cat.id} className="p-6 border rounded-lg">
                            {iconMap[cat.slug]}
                            <h3>{cat.name}</h3>
                            <p>{cat.positions} open positions</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CategoryJobs;
