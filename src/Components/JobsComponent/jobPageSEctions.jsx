import React from "react";

const companies = [
  { id: 1, name: "Tech Solutions Inc.", logo: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150" },
  { id: 2, name: "Global Marketing Co.", logo: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=150" },
  { id: 3, name: "Data Insights Ltd.", logo: "https://images.pexels.com/photos/3184293/pexels-photo-3184293.jpeg?auto=compress&cs=tinysrgb&w=150" },
  { id: 4, name: "Creative Agency", logo: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=150" },
  { id: 5, name: "Finance Corp.", logo: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=150" },
  { id: 6, name: "HealthTech Ltd.", logo: "https://images.pexels.com/photos/3184300/pexels-photo-3184300.jpeg?auto=compress&cs=tinysrgb&w=150" },
  { id: 7, name: "EduTech Inc.", logo: "https://images.pexels.com/photos/3184295/pexels-photo-3184295.jpeg?auto=compress&cs=tinysrgb&w=150" }
];

export default function JobPageSectionsV2() {
  return (
    <div className="bg-gray-50">
      {/* Companies Hiring Section - 6-7 companies */}
      <section className="bg-white py-16">
        <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Companies Hiring</h2>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-8 items-center">
          {companies.map((company) => (
            <div key={company.id} className="flex flex-col items-center p-4 rounded-lg hover:shadow-lg transition cursor-pointer">
              <img src={company.logo} alt={company.name} className="w-20 h-20 object-cover mb-2 rounded-full" />
              <p className="text-gray-700 text-sm text-center">{company.name}</p>
            </div>
          ))}
        </div>
      </section>
     

      
    </div>
  );
}
