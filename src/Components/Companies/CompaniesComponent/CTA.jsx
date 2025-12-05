// CTASection.jsx
import React from 'react';

const CTASection = () => {
  return (
    <section className="py-20 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-gray-900">Take Your Career to the Next Level</h2>
        <p className="text-gray-700 text-lg mb-8">Discover opportunities at top companies and apply to grow your professional journey.</p>
        <button className="px-8 py-4 border border-indigo-500 text-indigo-500 font-semibold rounded-full hover:bg-indigo-50 transition">
          Explore Jobs
        </button>
      </div>
    </section>
  );
};

export default CTASection;