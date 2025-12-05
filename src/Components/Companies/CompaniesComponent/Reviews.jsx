// ReviewsSection.jsx
import React from 'react';

const reviews = [
  { id: 1, name: 'Alice Johnson', position: 'Software Engineer', review: 'Working here has boosted my skills and career opportunities tremendously!' },
  { id: 2, name: 'David Smith', position: 'Marketing Manager', review: 'Amazing company culture and great leadership. Highly recommended.' },
  { id: 3, name: 'Sara Lee', position: 'Financial Analyst', review: 'Supportive team and lots of learning opportunities. Great place to grow!' },
];

const ReviewsSection = () => {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12 text-gray-800">What People Say About Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <p className="text-gray-700 mb-4">“{review.review}”</p>
              <h4 className="text-lg font-semibold text-gray-900">{review.name}</h4>
              <p className="text-indigo-500 text-sm">{review.position}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;