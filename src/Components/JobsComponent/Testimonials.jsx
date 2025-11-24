import React from "react";

// Sample testimonials
const testimonials = [
  {
    id: 1,
    name: "John Doe",
    company: "TechNova Solutions",
    comment: "Amazing company culture and growth opportunities!",
    img: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    id: 2,
    name: "Jane Smith",
    company: "BuildX",
    comment: "Professional environment and supportive team.",
    img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
  {
    id: 3,
    name: "Alex Johnson",
    company: "MarketPro",
    comment: "Great work-life balance and learning opportunities.",
    img: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=100"
  },
];

export default function EnhancedTestimonials() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">What People Say</h2>
        <p className="text-gray-600 mb-12">Hear from our amazing employees and clients.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300"
            >
              <div className="flex items-center mb-4">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-16 h-16 rounded-full mr-4 object-cover"
                />
                <div className="text-left">
                  <h3 className="text-xl font-semibold text-gray-800">{t.name}</h3>
                  <p className="text-indigo-500 font-medium text-sm">{t.company}</p>
                </div>
              </div>
              <p className="text-gray-600 text-left italic">"{t.comment}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
